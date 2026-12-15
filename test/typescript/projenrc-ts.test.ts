import { Testing } from "../../src";
import {
  ProjenrcTs,
  TypeScriptProject,
  TypeScriptRunner,
} from "../../src/typescript";
import { simulateProjenNew, TestProject } from "../util";

describe("Creating rc file within a non-TypeScript project", () => {
  test("defaults to ts-node", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    const rc = new ProjenrcTs(p, {});

    // THEN
    const { text, files: snapshot } = Testing.snapshot(p);
    expect(rc.tsconfig).not.toBeUndefined();
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual({
      description: "Synthesize project files",
      name: "default",
      steps: [
        {
          execArgs: [
            "ts-node",
            "--project",
            "tsconfig.projen.json",
            ".projenrc.ts",
          ],
          shell: ["npx", "-y", "-p", "ts-node", "-c"],
        },
      ],
    });
    expect(text[rc.tsconfig!.fileName]).toMatchSnapshot();
    expect(snapshot[rc.tsconfig!.fileName]).toMatchObject({
      include: expect.arrayContaining([".projenrc.ts", "projenrc/**/*.ts"]),
    });
  });

  test("uses ts-node when runner is tsNode()", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, {
      runner: TypeScriptRunner.tsNode({
        tsconfig: "tsconfig.projen.json",
      }),
    });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual({
      description: "Synthesize project files",
      name: "default",
      steps: [
        {
          execArgs: [
            "ts-node",
            "--project",
            "tsconfig.projen.json",
            ".projenrc.ts",
          ],
          shell: ["npx", "-y", "-p", "ts-node", "-c"],
        },
      ],
    });
  });

  test("uses node when runner is node()", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, { runner: TypeScriptRunner.nodejs() });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual({
      description: "Synthesize project files",
      name: "default",
      steps: [
        {
          execArgs: ["node", ".projenrc.ts"],
        },
      ],
    });
  });

  test("node runner does not use npx", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, { runner: TypeScriptRunner.nodejs() });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    const step = snapshot[".projen/tasks.json"].tasks.default.steps[0];
    expect(step.execArgs).not.toContain("npx");
    expect(step.shell).toBeUndefined();
  });

  test("ts-node with swc uses npx with all deps", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, {
      runner: TypeScriptRunner.tsNode({
        swc: true,
        tsconfig: "tsconfig.projen.json",
      }),
    });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual({
      description: "Synthesize project files",
      name: "default",
      steps: [
        {
          execArgs: [
            "ts-node",
            "--swc",
            "--project",
            "tsconfig.projen.json",
            ".projenrc.ts",
          ],
          shell: ["npx", "-y", "-p", "ts-node", "-p", "@swc/core", "-c"],
        },
      ],
    });
  });

  test("works with overridden defaults", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    const rc = new ProjenrcTs(p, {
      filename: ".projenrc.foo.ts",
      projenCodeDir: ".projenrc",
      tsconfigFileName: "tsconfig.foo.json",
      runner: TypeScriptRunner.tsNode({
        tsconfig: "tsconfig.foo.json",
      }),
    });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    expect(rc.tsconfig).not.toBeUndefined();
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual({
      description: "Synthesize project files",
      name: "default",
      steps: [
        {
          execArgs: [
            "ts-node",
            "--project",
            "tsconfig.foo.json",
            ".projenrc.foo.ts",
          ],
          shell: ["npx", "-y", "-p", "ts-node", "-c"],
        },
      ],
    });
    expect(snapshot[rc.tsconfig!.fileName]).toMatchObject({
      include: expect.arrayContaining([
        ".projenrc.foo.ts",
        ".projenrc/**/*.ts",
      ]),
    });
  });

  test("tsx runner wraps step with npx", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, {
      runner: TypeScriptRunner.tsx({
        tsconfig: "tsconfig.projen.json",
      }),
    });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    const steps = snapshot[".projen/tasks.json"].tasks.default.steps;
    expect(steps).toHaveLength(1);
    expect(steps[0].execArgs).toEqual([
      "tsx",
      "--tsconfig",
      "tsconfig.projen.json",
      ".projenrc.ts",
    ]);
    expect(steps[0].shell).toEqual(["npx", "-y", "-p", "tsx", "-c"]);
  });

  test("tsx runner with typeCheck wraps all steps with npx", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, {
      runner: TypeScriptRunner.tsx({
        typeCheck: true,
        tsconfig: "tsconfig.projen.json",
      }),
    });

    // THEN
    const snapshot = Testing.snapshot(p).files;
    const steps = snapshot[".projen/tasks.json"].tasks.default.steps;
    expect(steps).toHaveLength(2);
    expect(steps[0].execArgs).toEqual([
      "tsc",
      "--noEmit",
      "-p",
      "tsconfig.projen.json",
    ]);
    expect(steps[0].name).toBe("typecheck");
    expect(steps[0].shell).toEqual(["npx", "-y", "-p", "tsx", "-c"]);
    expect(steps[1].execArgs).toEqual([
      "tsx",
      "--tsconfig",
      "tsconfig.projen.json",
      ".projenrc.ts",
    ]);
    expect(steps[1].shell).toEqual(["npx", "-y", "-p", "tsx", "-c"]);
  });

  test("mentions .projenrc.ts in the file marker", () => {
    // GIVEN
    const p = new TestProject({});

    // WHEN
    new ProjenrcTs(p, {});

    // THEN
    const snapshot = Testing.snapshot(p).text;
    expect(snapshot[".gitignore"]).toContain("To modify, edit .projenrc.ts");
  });

  test("adds .projenrc.ts to .gitignore DO NOT IGNORE and packageIgnore IGNORE", () => {
    // GIVEN
    const p = new TypeScriptProject({
      defaultReleaseBranch: "main",
      name: "test",
    });

    // WHEN
    new ProjenrcTs(p, {});

    // THEN
    const snapshot = Testing.snapshot(p).text;
    expect(snapshot[".gitignore"]).toContain("!/.projenrc.ts"); // Don't ignore here
    expect(snapshot[".npmignore"]).toContain("/.projenrc.ts"); // Ignore here
  });

  test("generates the bootstrap .projenrc.ts file on project creation", () => {
    // GIVEN
    const fqn = "projen.typescript.TypeScriptProject";
    const p = simulateProjenNew(TestProject, fqn, {
      args: { name: "test" },
    });

    // WHEN
    new ProjenrcTs(p, {});

    // THEN
    const snapshot = Testing.snapshot(p).text;
    expect(snapshot[".projenrc.ts"]).toContain("project.synth();");
    expect(snapshot[".projenrc.ts"]).toContain(fqn.split(".").pop());
  });
});
