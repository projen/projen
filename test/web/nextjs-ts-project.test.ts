import { Testing } from "../../src";
import { NodePackageManager } from "../../src/javascript";
import type { NextJsTypeScriptProjectOptions } from "../../src/web";
import { NextJsTypeScriptProject } from "../../src/web";
import { execProjenCLI } from "../util";

test("defaults", () => {
  const p = new TestNextJsTypeScriptProject();
  expect(Testing.snapshot(p).text).toMatchSnapshot();
});

test("tailwind enabled", () => {
  const p = new TestNextJsTypeScriptProject();
  const out = Testing.snapshot(p).files;
  expect(out["postcss.config.json"].plugins).toStrictEqual({
    "@tailwindcss/postcss": {},
  });
  // Tailwind v4 uses CSS-first configuration, so no tailwind.config.json is generated
  expect(out["tailwind.config.json"]).toBeUndefined();
});

test("CommonJS not ESnext", () => {
  const p = new TestNextJsTypeScriptProject();
  const out = Testing.snapshot(p).files;
  expect(out["tsconfig.json"]).toBeDefined();
  expect(out["tsconfig.json"].compilerOptions).toBeDefined();
  expect(out["tsconfig.json"].compilerOptions.module).toEqual("esnext");
});

test("compiles", async () => {
  const p = new TestNextJsTypeScriptProject({
    packageManager: NodePackageManager.NPM,
  });
  p.synth();

  await execProjenCLI(p.outdir, ["compile"]);
});

test("builds", async () => {
  const p = new TestNextJsTypeScriptProject({
    packageManager: NodePackageManager.NPM,
  });
  // already synthesized below, and there is no .projenrc.js to run
  p.defaultTask?.reset();
  p.synth();

  await execProjenCLI(p.outdir, ["build"]);
});

class TestNextJsTypeScriptProject extends NextJsTypeScriptProject {
  constructor(options: Partial<NextJsTypeScriptProjectOptions> = {}) {
    super({
      ...options,
      clobber: false,
      name: "test-nextjs-project",
      defaultReleaseBranch: "main",
    });
  }
}
