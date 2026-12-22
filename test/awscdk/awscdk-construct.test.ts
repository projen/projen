import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { awscdk, LogLevel, Testing } from "../../src";
import type { AwsCdkConstructLibraryOptions } from "../../src/awscdk";
import { AwsCdkConstructLibrary } from "../../src/awscdk";
import { toDeterministicSingletonUuid } from "../../src/awscdk/internal";
import { NpmAccess } from "../../src/javascript";
import { writeFile } from "../../src/util";
import { mkdtemp } from "../util";

describe("constructs dependency selection", () => {
  test("for cdk 2.x", () => {
    // GIVEN
    const project = new TestProject({ cdkVersion: "2.0.0-alpha.5" });

    // WHEN
    const snapshot = Testing.snapshot(project).files;

    // THEN
    expect(snapshot["package.json"]?.peerDependencies?.constructs).toMatch(
      /^\^10./,
    );
    expect(snapshot["package.json"]?.peerDependencies["aws-cdk-lib"]).toMatch(
      /^\^2./,
    );
    expect(snapshot["package.json"]?.devDependencies?.constructs).toMatch(
      /^10./,
    );
    expect(snapshot["package.json"]?.devDependencies["aws-cdk-lib"]).toMatch(
      /^2./,
    );
    expect(
      snapshot["package.json"]?.devDependencies["@aws-cdk/assertions"],
    ).toBeUndefined();
    expect(snapshot["package.json"]?.dependencies?.constructs).toBeUndefined();
  });

  test("for cdk 2.x, throws if incorrect constructsVersion provided", () => {
    expect(
      () =>
        new TestProject({
          cdkVersion: "2.0.0-alpha.5",
          constructsVersion: "3.2.27",
        }),
    ).toThrow(/CDK 2.x requires constructs 10.x/);
  });

  test("for cdk 3.x (does not exist yet)", () => {
    // GIVEN
    expect(() => new TestProject({ cdkVersion: "3.1337.42" })).toThrow(
      /AWS CDK v3 is not supported/,
    );
  });
});

describe("lambda functions", () => {
  test("are auto-discovered by default", () => {
    // GIVEN
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "my.lambda.ts"), "// dummy");

    const project = new TestProject({
      cdkVersion: "2.189.1",
      libdir: "liblib",
      outdir: outdir,
      bundlerOptions: {
        assetsDir: "resources",
      },
      lambdaOptions: {
        runtime: awscdk.LambdaRuntime.NODEJS_22_X,
        bundlingOptions: {
          externals: ["foo", "bar"],
          sourcemap: true,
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
          "--outfile=resources/my.lambda/index.js",
          "--packages=bundle",
          "--tsconfig=test/tsconfig.json",
          "--external:foo",
          "--external:bar",
          "--sourcemap",
        ],
      },
    ]);
  });

  test("auto-discover can be disabled", () => {
    // GIVEN
    const project = new TestProject({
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
    expect(snapshot[".projen/tasks.json"].tasks["bundle:my"]).toBeUndefined();
  });

  test("singleton lambda auto-discover uses deterministic UUID", () => {
    const outdir = mkdtemp();
    mkdirSync(join(outdir, "src"));
    writeFileSync(join(outdir, "src", "my.singleton-lambda.ts"), "// dummy");

    const project = new TestProject({
      cdkVersion: "2.189.1",
      outdir,
      lambdaAutoDiscover: false,
      singletonLambdaAutoDiscover: true,
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/my-function.ts"];

    expect(generatedSource).toContain(
      "export class MyFunction extends lambda.SingletonFunction {",
    );
    expect(generatedSource).toContain(
      `uuid: "${toDeterministicSingletonUuid(project.name, "src/my.singleton-lambda.ts")}",`,
    );
  });
});

describe("node version in workflow", () => {
  it("does setup default version", () => {
    const project = new TestProject({ cdkVersion: "2.12.0" });
    const snapshot = Testing.snapshot(project).files;
    const buildWorkflow = snapshot[".github/workflows/build.yml"];
    expect(buildWorkflow.jobs.build).toMatchSnapshot();
    expect(buildWorkflow.jobs.build.steps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          uses: expect.stringContaining("actions/setup-node"),
          with: {
            "node-version": "lts/*",
            "package-manager-cache": false,
          },
        }),
      ]),
    );
  });

  it("does use minNodeVersion", () => {
    const project = new TestProject({
      cdkVersion: "2.12.0",
      minNodeVersion: "18.0.0",
    });
    const snapshot = Testing.snapshot(project).files;
    const buildWorkflow = snapshot[".github/workflows/build.yml"];
    expect(buildWorkflow.jobs.build).toMatchSnapshot();
    expect(buildWorkflow.jobs.build.steps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          uses: expect.stringContaining("actions/setup-node"),
          with: {
            "node-version": "18.0.0",
            "package-manager-cache": false,
          },
        }),
      ]),
    );
  });

  it("does setup a custom version", () => {
    const project = new TestProject({
      cdkVersion: "2.12.0",
      minNodeVersion: "16.0.0",
      workflowNodeVersion: "20.17.0",
    });
    const snapshot = Testing.snapshot(project).files;
    const buildWorkflow = snapshot[".github/workflows/build.yml"];
    expect(buildWorkflow.jobs.build).toMatchSnapshot();
    expect(buildWorkflow.jobs.build.steps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          uses: expect.stringContaining("actions/setup-node"),
          with: {
            "node-version": "20.17.0",
            "package-manager-cache": false,
          },
        }),
      ]),
    );
  });
});

describe("workflow container image", () => {
  it("does not use an image by default for cdk v1", () => {
    const project = new TestProject({ cdkVersion: "2.189.1" });
    const snapshot = Testing.snapshot(project).files;
    const buildWorkflow = snapshot[".github/workflows/build.yml"];
    expect(buildWorkflow.jobs.build).not.toHaveProperty("container");
  });

  it("does not use an image by default for cdk v2", () => {
    const project = new TestProject({ cdkVersion: "2.12.0" });
    const snapshot = Testing.snapshot(project).files;
    const buildWorkflow = snapshot[".github/workflows/build.yml"];
    expect(buildWorkflow.jobs.build).not.toHaveProperty("container");
  });

  it("uses the user-defined image if specified", () => {
    const project = new TestProject({
      cdkVersion: "2.12.0",
      workflowContainerImage: "my-custom-image",
    });
    const snapshot = Testing.snapshot(project).files;
    const buildWorkflow = snapshot[".github/workflows/build.yml"];
    expect(buildWorkflow.jobs.build.container.image).toStrictEqual(
      "my-custom-image",
    );
  });
});

describe("integration tests", () => {
  test("cdk.json configures watch for integ:*:watch", () => {
    // GIVEN
    const outdir = mkdtemp();
    writeFile(join(outdir, "test", "foo.integ.ts"), "// dummy");
    const project = new TestProject({ cdkVersion: "2.1.0", outdir });

    // WHEN
    const snapshot = synthSnapshot(project);

    // THEN
    expect(project.tasks.tryFind("integ:foo:watch")).toBeDefined();
    expect(snapshot["cdk.json"]).toStrictEqual({
      "//": expect.any(String),
      watch: {
        include: ["src/**/*.ts", "test/**/*.integ.ts"],
      },
    });
    expect(snapshot[".npmignore"]).toContain("/cdk.json");
  });

  test("cdk.json for integration tests added in .projenrc", () => {
    // GIVEN
    const project = new TestProject({
      cdkVersion: "2.1.0",
      integrationTestAutoDiscover: false,
    });

    // WHEN
    new awscdk.IntegrationTest(project, {
      name: "manual",
      entrypoint: "test/manual.integ.ts",
      tsconfigPath: project.tsconfigDev.fileName,
      cdkDeps: project.cdkDeps,
    });
    const snapshot = synthSnapshot(project);

    // THEN
    expect(project.tasks.tryFind("integ:manual:watch")).toBeDefined();
    expect(snapshot["cdk.json"]?.watch).toStrictEqual({
      include: ["src/**/*.ts", "test/**/*.integ.ts"],
    });
  });

  test("cdk.json runs the bundle task when the library bundles lambdas", () => {
    // GIVEN
    const outdir = mkdtemp();
    writeFile(join(outdir, "src", "my.lambda.ts"), "// dummy");
    writeFile(join(outdir, "test", "foo.integ.ts"), "// dummy");
    const project = new TestProject({ cdkVersion: "2.1.0", outdir });

    // WHEN
    const snapshot = synthSnapshot(project);

    // THEN
    expect(snapshot["cdk.json"]?.build).toBe("npx projen bundle");
  });

  test("keeps a cdk.json defined in .projenrc", () => {
    // GIVEN
    const outdir = mkdtemp();
    writeFile(join(outdir, "test", "foo.integ.ts"), "// dummy");
    const project = new TestProject({ cdkVersion: "2.1.0", outdir });

    // WHEN
    new awscdk.CdkConfig(project, {
      app: "",
      buildCommand: "npm run bundle",
      watchIncludes: ["src/**/*.ts", "test/**/*.integ.ts", "assets/**"],
    });
    const snapshot = synthSnapshot(project);

    // THEN
    expect(snapshot["cdk.json"]?.build).toBe("npm run bundle");
    expect(snapshot["cdk.json"]?.watch?.include).toStrictEqual([
      "src/**/*.ts",
      "test/**/*.integ.ts",
      "assets/**",
    ]);
  });

  test("no cdk.json without integration tests", () => {
    // GIVEN
    const project = new TestProject({ cdkVersion: "2.1.0" });

    // WHEN
    const snapshot = synthSnapshot(project);

    // THEN
    expect(snapshot["cdk.json"]).toBeUndefined();
  });
});

describe("integ-runner", () => {
  test('adds "integ-runner" to devDependencies', () => {
    const project = new TestProject({
      cdkVersion: "2.12.0",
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

  test("ignores integ test files in jest runs", () => {
    const project = new AwsCdkConstructLibrary({
      ...defaultOptions,
      cdkVersion: "2.12.0",
      jest: true,
      experimentalIntegRunner: true,
    });

    const snapshot = Testing.snapshot(project).files;

    expect(snapshot["package.json"].jest.testPathIgnorePatterns).toContain(
      "/integ\\.[^/]*\\.ts$",
    );
  });
});

it("warns the user if they add CDK v1 dependencies to a CDK v2 project", () => {
  // GIVEN
  console.error = jest.fn();
  const project = new TestProject({
    cdkVersion: "2.12.0",
    deps: [
      "@aws-cdk/core",
      "@aws-cdk/aws-s3",
      "@aws-cdk/cfnspec",
      "@aws-cdk/aws-apigatewayv2-alpha@2.25.0-alpha.0",
    ],
    logging: {
      level: LogLevel.VERBOSE,
    },
  });

  // WHEN
  Testing.snapshot(project);

  // THEN
  expect(console.error).toHaveBeenCalledWith(
    expect.stringContaining(
      `WARNING: Found CDK v1 deps in your project, even though your "cdkVersion" is 2.x: [@aws-cdk/aws-s3, @aws-cdk/core].`,
    ),
  );
});

describe("sample code", () => {
  test("generates a sample construct and test", () => {
    // GIVEN
    const project = new AwsCdkConstructLibrary({
      ...defaultOptions,
      cdkVersion: "2.1.0",
      jest: true,
    });

    // WHEN
    const snapshot = Testing.snapshot(project).text;

    // THEN
    expect(snapshot["src/index.ts"]).toContain(
      "export class MyConstruct extends Construct",
    );
    expect(snapshot["src/index.ts"]).not.toContain("sayHello");
    expect(snapshot["test/my-construct.test.ts"]).toContain(
      "new MyConstruct(stack, 'MyConstruct');",
    );
    expect(snapshot["test/hello.test.ts"]).toBeUndefined();
  });

  test("does not generate a sample test without jest", () => {
    // GIVEN
    const project = new TestProject({ cdkVersion: "2.1.0" });

    // WHEN
    const snapshot = Testing.snapshot(project).text;

    // THEN
    expect(snapshot["src/index.ts"]).toContain("class MyConstruct");
    expect(snapshot["test/my-construct.test.ts"]).toBeUndefined();
  });

  test("is not generated when sampleCode is disabled", () => {
    // GIVEN
    const project = new AwsCdkConstructLibrary({
      ...defaultOptions,
      cdkVersion: "2.1.0",
      jest: true,
      sampleCode: false,
    });

    // WHEN
    const snapshot = Testing.snapshot(project).text;

    // THEN
    expect(snapshot["src/index.ts"]).toBeUndefined();
    expect(snapshot["test/my-construct.test.ts"]).toBeUndefined();
  });

  test("is not generated when the source directory exists", () => {
    // GIVEN
    const outdir = mkdtemp();
    writeFile(join(outdir, "src", "index.ts"), "export const x = 1;");
    const project = new AwsCdkConstructLibrary({
      ...defaultOptions,
      cdkVersion: "2.1.0",
      jest: true,
      outdir,
    });

    // WHEN
    const snapshot = Testing.snapshot(project).text;

    // THEN
    expect(snapshot["src/index.ts"]).toEqual("export const x = 1;");
    expect(snapshot["test/my-construct.test.ts"]).toBeUndefined();
  });

  test("sample test is not generated when the test directory has tests", () => {
    // GIVEN
    const outdir = mkdtemp();
    writeFile(join(outdir, "test", "existing.test.ts"), "// existing");
    const project = new AwsCdkConstructLibrary({
      ...defaultOptions,
      cdkVersion: "2.1.0",
      jest: true,
      outdir,
    });

    // WHEN
    const snapshot = Testing.snapshot(project).text;

    // THEN
    expect(snapshot["src/index.ts"]).toContain("class MyConstruct");
    expect(snapshot["test/my-construct.test.ts"]).toBeUndefined();
  });
});

const defaultOptions = {
  author: "Nobody",
  authorAddress: "nobody@nowhere.com",
  clobber: false,
  defaultReleaseBranch: "main",
  jest: false,
  name: "test-project",
  npmAccess: NpmAccess.PUBLIC,
  repositoryUrl: "https://github.com/projen/projen.git",
} as const;

class TestProject extends AwsCdkConstructLibrary {
  constructor(
    options: Omit<AwsCdkConstructLibraryOptions, keyof typeof defaultOptions>,
  ) {
    super({
      ...defaultOptions,
      ...options,
    });
  }
}
