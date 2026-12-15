import { Testing } from "../../src";
import { PROJEN_MARKER } from "../../src/common";
import { NodePackageManager, Projenrc } from "../../src/javascript";
import type { ReactProjectOptions } from "../../src/web";
import { ReactProject } from "../../src/web";
import { execProjenCLI } from "../util";

test("defaults", () => {
  const p = new TestReactProject();
  expect(Testing.snapshot(p).text).toMatchSnapshot();
});

test("rewire creates config-overrides.js", () => {
  const p = new TestReactProject({
    rewire: {
      "module.prop1": false,
      "module.prop2": 5,
      "module.prop3": [1, 2],
      "module.prop4": { one: 2 },
      "module.prop5": "one",
    },
  });
  const snapshot =
    Testing.snapshot(p).text[".projen/react-config-overrides.js"];
  expect(snapshot.startsWith(`// ${PROJEN_MARKER}`)).toBe(true);
  expect(snapshot).toMatchSnapshot();
});

test("rewire marker uses the projenrc registered after project construction", () => {
  const p = new TestReactProject({
    projenrcJs: false,
    projenCommand: "node ./projen.js",
    rewire: { "module.prop1": false },
  });
  new Projenrc(p, { filename: "project.js" });

  const overrides =
    Testing.snapshot(p).text[".projen/react-config-overrides.js"];
  expect(overrides.split("\n")[0]).toBe(
    `// ${PROJEN_MARKER}. To modify, edit project.js and run "node ./projen.js".`,
  );
});

test("rewire omits the config-overrides.js marker when ejecting", () => {
  const previous = process.env.PROJEN_EJECTING;
  try {
    process.env.PROJEN_EJECTING = "true";
    const p = new TestReactProject({ rewire: { "module.prop1": false } });
    const overrides =
      Testing.snapshot(p).text[".projen/react-config-overrides.js"];
    expect(overrides.startsWith("/**")).toBe(true);
    expect(overrides).not.toContain(PROJEN_MARKER);
    expect(overrides).not.toContain("// undefined");
  } finally {
    if (previous === undefined) {
      delete process.env.PROJEN_EJECTING;
    } else {
      process.env.PROJEN_EJECTING = previous;
    }
  }
});

test("rewire replaces react-scripts", () => {
  const p = new TestReactProject({
    rewire: { "module.prop1": false },
  });

  function assertExec(taskName: string, script: string) {
    const task = p.tasks.tryFind(taskName);
    if (!task) {
      throw new Error(`Task not found: ${taskName}`);
    }
    expect(task.steps[task.steps.length - 1].execArgs).toEqual(
      script.split(" "),
    );
  }

  assertExec("compile", "react-app-rewired build");
  assertExec("test", "react-app-rewired test --watchAll=false");
  assertExec("dev", "react-app-rewired start");
});

test("rewire add a dependency on react-app-rewired", () => {
  const p = new TestReactProject({
    rewire: { "module.prop1": false },
  });

  expect(p.deps.getDependency("react-app-rewired")).toBeDefined();
});

test("sample code mounts the app with createRoot", () => {
  const p = new TestReactProject();
  const index = Testing.snapshot(p).text["src/index.jsx"];
  expect(index).toContain("import ReactDOM from 'react-dom/client';");
  expect(index).toContain(
    "const root = ReactDOM.createRoot(document.getElementById('root'));",
  );
  expect(index).not.toContain("ReactDOM.render(");
});

test("compiles", async () => {
  const p = new TestReactProject({
    packageManager: NodePackageManager.NPM,
  });
  p.synth();

  await execProjenCLI(p.outdir, ["compile"]);
});

class TestReactProject extends ReactProject {
  constructor(options: Partial<ReactProjectOptions> = {}) {
    super({
      ...options,
      clobber: false,
      name: "test-nextjs-project",
      defaultReleaseBranch: "main",
    });
  }
}
