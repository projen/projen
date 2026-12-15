import { Testing } from "../../src";
import { PROJEN_MARKER } from "../../src/common";
import { NodePackageManager } from "../../src/javascript";
import type { ReactTypeScriptProjectOptions } from "../../src/web";
import { ReactTypeScriptProject } from "../../src/web";
import { execProjenCLI } from "../util";

test("defaults", () => {
  const p = new TestReactTypeScriptProject();
  expect(Testing.snapshot(p).text).toMatchSnapshot();
});

test("rewire marker names the TypeScript projenrc", () => {
  const p = new TestReactTypeScriptProject({
    projenrcTs: true,
    rewire: { "module.prop1": false },
  });
  const overrides =
    Testing.snapshot(p).text[".projen/react-config-overrides.js"];
  expect(overrides.split("\n")[0]).toBe(
    `// ${PROJEN_MARKER}. To modify, edit .projenrc.ts and run "npx projen".`,
  );
});

// see https://github.com/projen/projen/issues/1342
test("deps can be overridden", () => {
  const p = new TestReactTypeScriptProject();

  p.deps.removeDependency("react");
  p.deps.removeDependency("react-dom");
  p.deps.removeDependency("react-scripts");
  p.deps.removeDependency("web-vitals");
  p.addDevDeps(
    "react@^2",
    "react-dom@^4",
    "react-scripts@1.2.3",
    "web-vitals@7.2",
  );

  const pkg = Testing.snapshot(p).files["package.json"];

  expect(pkg.dependencies).toBeUndefined();
  expect(pkg.devDependencies.react).toStrictEqual("^2");
  expect(pkg.devDependencies["react-dom"]).toStrictEqual("^4");
  expect(pkg.devDependencies["react-scripts"]).toStrictEqual("1.2.3");
  expect(pkg.devDependencies["web-vitals"]).toStrictEqual("7.2");
});

test("eslint configured to support test cases", () => {
  const p = new TestReactTypeScriptProject();

  const rules = Testing.snapshot(p).files[".eslintrc.json"].rules;
  expect(rules).toMatchObject({
    "import/no-extraneous-dependencies": [
      "error",
      expect.objectContaining({
        devDependencies: expect.arrayContaining([
          "**/src/**/*.test.tsx",
          "**/src/setupTests.ts",
        ]),
      }),
    ],
  });
});

test("eslint.allowDevDeps() adds to the react test patterns", () => {
  const p = new TestReactTypeScriptProject();
  p.eslint?.allowDevDeps("**/src/**/*.stories.tsx");

  const rule =
    Testing.snapshot(p).files[".eslintrc.json"].rules[
      "import/no-extraneous-dependencies"
    ];
  expect(rule[1].devDependencies).toEqual(
    expect.arrayContaining([
      "**/src/**/*.test.tsx",
      "**/src/setupTests.ts",
      "**/src/**/*.stories.tsx",
    ]),
  );
});

test("CommonJS not ESnext", () => {
  const p = new TestReactTypeScriptProject();
  const out = Testing.snapshot(p).files;
  expect(out["tsconfig.json"]).toBeDefined();
  expect(out["tsconfig.json"].compilerOptions).toBeDefined();
  expect(out["tsconfig.json"].compilerOptions.module).toEqual("commonjs");
});

test("sample code mounts the app with createRoot", () => {
  const p = new TestReactTypeScriptProject();
  const index = Testing.snapshot(p).text["src/index.tsx"];
  expect(index).toContain("import ReactDOM from 'react-dom/client';");
  expect(index).toContain(
    "const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);",
  );
  expect(index).not.toContain("ReactDOM.render(");
});

test("compiles", async () => {
  const p = new TestReactTypeScriptProject({
    packageManager: NodePackageManager.NPM,
  });
  p.synth();

  await execProjenCLI(p.outdir, ["compile"]);
});

class TestReactTypeScriptProject extends ReactTypeScriptProject {
  constructor(options: Partial<ReactTypeScriptProjectOptions> = {}) {
    super({
      ...options,
      clobber: false,
      name: "test-nextjs-project",
      defaultReleaseBranch: "main",
    });
  }
}
