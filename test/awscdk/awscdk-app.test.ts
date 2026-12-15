import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { Testing } from "../../src";
import {
  AwsCdkTypeScriptApp,
  CdkFeatureFlags,
  LambdaRuntime,
} from "../../src/awscdk";
import {
  FEATURE_FLAGS_V2,
  toDeterministicSingletonUuid,
} from "../../src/awscdk/internal";
import { NodePackageManager } from "../../src/javascript";
import type { SynthOutput } from "../util";
import { mkdtemp } from "../util";

describe("cdk.json", () => {
  it("app fully overridden", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      app: "bun --smol my-app.ts",
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual("bun --smol my-app.ts");
  });

  it("with bun as package manager", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      packageManager: NodePackageManager.BUN,
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "bun run --tsconfig-override=tsconfig.json ./src/main.ts",
    );
  });

  it("with pnpm as package manager", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      packageManager: NodePackageManager.PNPM,
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/main.ts",
    );
  });

  it("with npm as package manager", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      packageManager: NodePackageManager.NPM,
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/main.ts",
    );
  });

  it("with yarn berry as package manager", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      packageManager: NodePackageManager.YARN_BERRY,
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/main.ts",
    );
  });

  it("with yarn classic as package manager", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      packageManager: NodePackageManager.YARN_CLASSIC,
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/main.ts",
    );
  });

  it("with the default package manager", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/main.ts",
    );
  });

  it("with a custom appEntrypoint", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      appEntrypoint: "my-app.ts",
    });
    const files = Testing.snapshot(project).files;
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/my-app.ts",
    );
  });

  it("throws an error if both app and appEntrypoint are specified", () => {
    expect(() => {
      new AwsCdkTypeScriptApp({
        name: "hello",
        defaultReleaseBranch: "main",
        cdkVersion: "2.189.1",
        app: "bun --smol my-app.ts",
        appEntrypoint: "my-app.ts",
      });
    }).toThrow("Only one of 'app' or 'appEntrypoint' can be specified");
  });
});

describe("sample code", () => {
  it("generates the app entrypoint and matching test by default", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });

    const files = Testing.snapshot(project).text;

    expect(files["src/main.ts"]).toContain(
      "export class MyStack extends Stack",
    );
    expect(files["test/main.test.ts"]).toContain(
      "import { MyStack } from '../src/main';",
    );
  });

  it("generates a custom appEntrypoint located in a subdirectory", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      appEntrypoint: "bin/main.ts",
    });

    const files = Testing.snapshot(project).files;

    // the entrypoint must be created inside the (previously non-existent)
    // subdirectory - this used to crash because only `src` was created.
    expect(files["src/bin/main.ts"]).toContain(
      "export class MyStack extends Stack",
    );
    expect(files["test/main.test.ts"]).toContain(
      "import { MyStack } from '../src/bin/main';",
    );
    expect(files["cdk.json"].app).toStrictEqual(
      "npx ts-node -P tsconfig.json --prefer-ts-exts src/bin/main.ts",
    );
  });

  it("does not generate sample code when the source directory already contains a .ts file", () => {
    // GIVEN an unrelated source file at the top level of `src`
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "other.ts"), "// pre-existing");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      appEntrypoint: "bin/main.ts",
    });

    // THEN we don't pollute the user's source dir with sample code, and the
    // existing file is left untouched.
    const files = Testing.snapshot(project).text;
    expect(files["src/bin/main.ts"]).toBeUndefined();
    expect(files["src/other.ts"]).toStrictEqual("// pre-existing");
  });

  it("detects existing .ts files in nested subdirectories", () => {
    // GIVEN a source file nested in a subdirectory of `src`
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src", "nested"), { recursive: true });
    writeFileSync(join(outdir, "src", "nested", "other.ts"), "// pre-existing");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });

    // THEN the recursive check finds it and no sample code is generated
    const files = Testing.snapshot(project).text;
    expect(files["src/main.ts"]).toBeUndefined();
  });

  it("ignores non-.ts files when deciding whether to generate sample code", () => {
    // GIVEN only a non-TypeScript file in `src`
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "README.md"), "# not source");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });

    // THEN sample code is still generated
    const files = Testing.snapshot(project).text;
    expect(files["src/main.ts"]).toContain(
      "export class MyStack extends Stack",
    );
  });

  it("does not overwrite an existing entrypoint in a subdirectory", () => {
    // GIVEN a user-authored entrypoint at the configured location
    const outdir = mkdtemp();
    const entrypoint = join(outdir, "src", "bin", "main.ts");
    mkdirSync(dirname(entrypoint), { recursive: true });
    writeFileSync(entrypoint, "// my own entrypoint");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      appEntrypoint: "bin/main.ts",
    });

    // THEN the existing file is preserved (not overwritten with the sample)
    const files = Testing.snapshot(project).text;
    expect(files["src/bin/main.ts"]).toStrictEqual("// my own entrypoint");
  });

  it("does not overwrite an existing default entrypoint", () => {
    // GIVEN a user-authored src/main.ts
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "main.ts"), "// my own main");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });

    // THEN it is preserved
    const files = Testing.snapshot(project).text;
    expect(files["src/main.ts"]).toStrictEqual("// my own main");
  });
});

describe("lambda functions", () => {
  test("are auto-discovered by default", () => {
    // GIVEN
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "my.lambda.ts"), "// dummy");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir: outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      libdir: "liblib",
      lambdaOptions: {
        runtime: LambdaRuntime.NODEJS_22_X,
        bundlingOptions: {
          externals: ["foo", "bar"],
        },
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project).files;
    expect(snapshot["src/my-function.ts"]).not.toBeUndefined();
    expect(
      snapshot[".projen/tasks.json"].tasks["bundle:my.lambda"].steps,
    ).toStrictEqual([
      {
        execArgs: [
          "esbuild",
          "--bundle",
          "src/my.lambda.ts",
          "--target=node22",
          "--platform=node",
          "--outfile=assets/my.lambda/index.js",
          "--packages=bundle",
          "--tsconfig=test/tsconfig.json",
          "--external:foo",
          "--external:bar",
        ],
      },
    ]);
  });

  test("auto-discover can be disabled", () => {
    // GIVEN
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      lambdaAutoDiscover: false,
    });

    // WHEN
    mkdirSync(join(project.outdir, project.srcdir));
    writeFileSync(
      join(project.outdir, project.srcdir, "my.lambda.ts"),
      "// dummy",
    );

    // THEN
    const snapshot = Testing.snapshot(project).files;
    expect(snapshot["src/my-function.ts"]).toBeUndefined();
    expect(
      snapshot[".projen/tasks.json"].tasks["bundle:src/my"],
    ).toBeUndefined();
  });

  test("singleton lambda auto-discover uses deterministic UUID", () => {
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "my.singleton-lambda.ts"), "// dummy");

    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      outdir,
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
      lambdaAutoDiscover: false,
      singletonLambdaAutoDiscover: true,
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/my-function.ts"];

    expect(generatedSource).toContain(
      "export class MyFunction extends lambda.SingletonFunction {",
    );
    expect(generatedSource).toContain(
      `uuid: "${toDeterministicSingletonUuid("hello", "src/my.singleton-lambda.ts")}",`,
    );
  });
});

describe("synth", () => {
  let project: AwsCdkTypeScriptApp;
  let files: Record<string, any>;

  beforeEach(() => {
    project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });

    files = Testing.snapshot(project).files;
  });

  it('adds a "synth" task', () => {
    expect(files[".projen/tasks.json"].tasks.synth).toStrictEqual({
      name: "synth",
      description: "Synthesizes your cdk app into cdk.out",
      steps: [{ execArgs: ["cdk", "synth"] }],
    });
  });

  it('adds a "synth:silent" task', () => {
    expect(files[".projen/tasks.json"].tasks["synth:silent"]).toStrictEqual({
      name: "synth:silent",
      description:
        'Synthesizes your cdk app into cdk.out and suppresses the template in stdout (part of "yarn build")',
      steps: [{ execArgs: ["cdk", "synth", "-q"] }],
    });
  });

  it('spawns a "synth:silent" post-compile task', () => {
    expect(
      files[".projen/tasks.json"].tasks["post-compile"].steps,
    ).toStrictEqual([{ spawn: "synth:silent" }]);
  });
});

describe("watch", () => {
  let project: AwsCdkTypeScriptApp;
  let files: Record<string, any>;

  beforeEach(() => {
    project = new AwsCdkTypeScriptApp({
      name: "hello",
      defaultReleaseBranch: "main",
      cdkVersion: "2.189.1",
    });

    files = Testing.snapshot(project).files;
  });

  it('adds a "watch" task', () => {
    expect(files[".projen/tasks.json"].tasks.watch).toStrictEqual({
      name: "watch",
      description:
        "Watches changes in your source code and rebuilds and deploys to the current account",
      steps: [
        { execArgs: ["cdk", "deploy", "--hotswap"] },
        { execArgs: ["cdk", "watch"] },
      ],
    });
  });

  it('configures the "build" option in cdk.json to bundle lambda functions', () => {
    expect(files["cdk.json"].build).toStrictEqual("npx projen bundle");
  });

  it('removes the "bundle" task from pre-compile', () => {
    expect(
      files[".projen/tasks.json"].tasks["pre-compile"].steps,
    ).toBeUndefined();
  });
});

describe("integ-runner", () => {
  test('adds "integ-runner" to devDependencies', () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      cdkVersion: "2.12.0",
      defaultReleaseBranch: "main",
      experimentalIntegRunner: true,
    });

    const snapshot = Testing.snapshot(project).files;

    expect(
      snapshot["package.json"]?.devDependencies["@aws-cdk/integ-runner"],
    ).toStrictEqual("latest");
    expect(
      snapshot["package.json"]?.devDependencies["@aws-cdk/integ-tests-alpha"],
    ).toStrictEqual("latest");
    expect(project.tasks.tryFind("integ")?.steps).toEqual([
      {
        execArgs: ["integ-runner", "$@", "--language", "typescript"],
        receiveArgs: true,
      },
    ]);
    expect(project.tasks.tryFind("integ:update")?.steps).toEqual([
      {
        execArgs: [
          "integ-runner",
          "$@",
          "--language",
          "typescript",
          "--update-on-failed",
        ],
        receiveArgs: true,
      },
    ]);
    expect(project.testTask.steps).toEqual(
      expect.arrayContaining([{ spawn: "integ" }]),
    );
  });

  test("writes parallel regions to an unmarked integ.config.json", () => {
    const project = new AwsCdkTypeScriptApp({
      name: "hello",
      cdkVersion: "2.12.0",
      defaultReleaseBranch: "main",
      experimentalIntegRunner: true,
      integRunnerOptions: { parallelRegions: ["eu-west-1"] },
    });

    const snapshot = synthSnapshot(project);

    expect(snapshot["integ.config.json"]).toStrictEqual({
      parallelRegions: ["eu-west-1"],
    });
  });
});

describe("CDK v2", () => {
  let project: AwsCdkTypeScriptApp;
  let snapshot: SynthOutput;
  beforeEach(() => {
    project = new AwsCdkTypeScriptApp({
      cdkVersion: "2.0.0-rc.1",
      defaultReleaseBranch: "main",
      name: "test",
      featureFlags: CdkFeatureFlags.V2.ALL,
    });
    snapshot = Testing.snapshot(project).files;
  });
  it("has a aws-cdk-lib runtime depdendency", () => {
    expect(snapshot["package.json"].dependencies).toMatchObject({
      "aws-cdk-lib": "^2.0.0-rc.1",
    });
  });
  it("has a constructs runtime depdendency", () => {
    expect(snapshot["package.json"].dependencies).toMatchObject({
      constructs: "^10.5.1",
    });
  });
  it("has the correct import for the sample file", () => {
    expect(snapshot["src/main.ts"]).toContain(
      "import { App, Stack, StackProps } from 'aws-cdk-lib'",
    );
  });
  it("has v2 feature flags in context", () => {
    expect(snapshot["cdk.json"].context).toEqual(
      expect.objectContaining(FEATURE_FLAGS_V2),
    );
  });
});

describe("CDK CLI version", () => {
  test("can be specified", () => {
    const project = new AwsCdkTypeScriptApp({
      cdkVersion: "2.126.0",
      cdkCliVersion: "3.0.0",
      defaultReleaseBranch: "main",
      name: "test",
    });

    const snap = Testing.snapshot(project).files;
    expect(snap["package.json"].devDependencies).toEqual(
      expect.objectContaining({
        "aws-cdk": "3.0.0",
      }),
    );
  });

  test("defaults to ^2 if not specified", () => {
    const project = new AwsCdkTypeScriptApp({
      cdkVersion: "2.126.0",
      defaultReleaseBranch: "main",
      name: "test",
    });

    const snap = Testing.snapshot(project).files;
    expect(snap["package.json"].devDependencies).toEqual(
      expect.objectContaining({
        "aws-cdk": "^2",
      }),
    );
  });
});
