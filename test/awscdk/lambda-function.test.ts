import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { DependencyType } from "../../src";
import * as awscdk from "../../src/awscdk";
import { AwsCdkDepsJs } from "../../src/awscdk/awscdk-deps-js";
import { Testing } from "../../src/testing";
import { TypeScriptProject } from "../../src/typescript";

describe("bundled function", () => {
  let generatedSource: string;
  let tasks: Record<string, any>;
  let npmignore: string[];
  let gitignore: string[];

  beforeEach(() => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
      bundlerOptions: {
        assetsDir: "my-assets",
      },
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      cdkDeps: cdkDepsForProject(project),
    });

    const snapshot = Testing.snapshot(project).files;

    generatedSource = snapshot["src/hello-function.ts"];
    tasks = snapshot[".projen/tasks.json"].tasks;
    npmignore = snapshot[".npmignore"].split("\n");
    gitignore = snapshot[".gitignore"].split("\n");
  });

  test("generates source code for a lambda construct", () => {
    expect(generatedSource).toMatchSnapshot();
  });

  test("creates a single project-wide bundle task", () => {
    expect(tasks.bundle).toEqual({
      description: "Prepare assets",
      name: "bundle",
      steps: [{ spawn: "bundle:hello.lambda" }],
    });
  });

  test("creates a specific bundle task for this function", () => {
    expect(tasks["bundle:hello.lambda"]).toEqual({
      description: "Create a JavaScript bundle from src/hello.lambda.ts",
      name: "bundle:hello.lambda",
      steps: [
        {
          execArgs: [
            "esbuild",
            "--bundle",
            "src/hello.lambda.ts",
            "--target=node22",
            "--platform=node",
            "--outfile=my-assets/hello.lambda/index.js",
            "--packages=bundle",
            "--tsconfig=test/tsconfig.json",
            "--external:@aws-sdk/*",
          ],
        },
      ],
    });
  });

  test("spawns the bundle task as part of pre-compilation", () => {
    expect(tasks["pre-compile"].steps).toStrictEqual([{ spawn: "bundle" }]);
  });

  test("includes the bundle directory inside the node package but not commit to source control", () => {
    expect(npmignore).toContain("!/my-assets/");
    expect(gitignore).toContain("/my-assets/");
  });
});

test("fails if entrypoint does not have the .lambda suffix", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });
  expect(
    () =>
      new awscdk.LambdaFunction(project, {
        entrypoint: join("src", "hello-no-lambda.ts"),
        cdkDeps: cdkDepsForProject(project),
      }),
  ).toThrow(
    "src/hello-no-lambda.ts must have a .lambda.ts, .edge-lambda.ts, or .singleton-lambda.ts extension",
  );
});

test("constructFile and constructName can be used to customize the generated construct", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    constructFile: "my-construct.ts",
    constructName: "MyConstruct",
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/my-construct.ts"];
  expect(generatedSource).toMatchSnapshot();
});

test("runtime can be used to customize the lambda runtime Node 14.x and esbuild target", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    runtime: awscdk.LambdaRuntime.NODEJS_14_X,
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).files;
  const generatedSource = snapshot["src/hello-function.ts"];
  const tasks = snapshot[".projen/tasks.json"].tasks;
  expect(generatedSource).toContain(
    "runtime: new lambda.Runtime('nodejs14.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true }),",
  );
  expect(generatedSource).not.toContain("props?.runtime");
  expect(tasks["bundle:hello.lambda"]).toEqual({
    description: "Create a JavaScript bundle from src/hello.lambda.ts",
    name: "bundle:hello.lambda",
    steps: [
      {
        execArgs: [
          "esbuild",
          "--bundle",
          "src/hello.lambda.ts",
          "--target=node14",
          "--platform=node",
          "--outfile=assets/hello.lambda/index.js",
          "--packages=bundle",
          "--tsconfig=test/tsconfig.json",
          "--external:aws-sdk",
        ],
      },
    ],
  });
});

test("runtime can be used to customize the lambda runtime Node 16.x and esbuild target", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    runtime: awscdk.LambdaRuntime.NODEJS_16_X,
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).files;
  const generatedSource = snapshot["src/hello-function.ts"];
  const tasks = snapshot[".projen/tasks.json"].tasks;
  expect(generatedSource).toContain(
    "runtime: new lambda.Runtime('nodejs16.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true }),",
  );
  expect(generatedSource).not.toContain("props?.runtime");
  expect(tasks["bundle:hello.lambda"]).toEqual({
    description: "Create a JavaScript bundle from src/hello.lambda.ts",
    name: "bundle:hello.lambda",
    steps: [
      {
        execArgs: [
          "esbuild",
          "--bundle",
          "src/hello.lambda.ts",
          "--target=node16",
          "--platform=node",
          "--outfile=assets/hello.lambda/index.js",
          "--packages=bundle",
          "--tsconfig=test/tsconfig.json",
          "--external:aws-sdk",
        ],
      },
    ],
  });
});

test.each([
  awscdk.LambdaRuntime.NODEJS_18_X,
  awscdk.LambdaRuntime.NODEJS_20_X,
  awscdk.LambdaRuntime.NODEJS_22_X,
  awscdk.LambdaRuntime.NODEJS_24_X,
  awscdk.LambdaRuntime.NODEJS_26_X,
])(
  "runtime can be used to customize the lambda runtime $functionRuntime and esbuild target",
  (runtime) => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      runtime,
      cdkDeps: cdkDepsForProject(project),
    });

    const snapshot = Testing.snapshot(project).files;
    const generatedSource = snapshot["src/hello-function.ts"];
    const tasks = snapshot[".projen/tasks.json"].tasks;
    expect(generatedSource).toContain(
      `runtime: new lambda.Runtime('${runtime.functionRuntime}', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true }),`,
    );
    expect(generatedSource).not.toContain("props?.runtime");
    expect(tasks["bundle:hello.lambda"]).toEqual({
      description: "Create a JavaScript bundle from src/hello.lambda.ts",
      name: "bundle:hello.lambda",
      steps: [
        {
          execArgs: [
            "esbuild",
            "--bundle",
            "src/hello.lambda.ts",
            `--target=${runtime.esbuildTarget}`,
            "--platform=node",
            "--outfile=assets/hello.lambda/index.js",
            "--packages=bundle",
            "--tsconfig=test/tsconfig.json",
            "--external:@aws-sdk/*",
          ],
        },
      ],
    });
  },
);

test("aws sdk v3 packages are considered external with NODEJS_18_X", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    runtime: awscdk.LambdaRuntime.NODEJS_18_X,
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).files;
  const tasks = snapshot[".projen/tasks.json"].tasks;
  expect(tasks["bundle:hello.lambda"]).toEqual({
    description: "Create a JavaScript bundle from src/hello.lambda.ts",
    name: "bundle:hello.lambda",
    steps: [
      {
        execArgs: [
          "esbuild",
          "--bundle",
          "src/hello.lambda.ts",
          "--target=node18",
          "--platform=node",
          "--outfile=assets/hello.lambda/index.js",
          "--packages=bundle",
          "--tsconfig=test/tsconfig.json",
          "--external:@aws-sdk/*",
        ],
      },
    ],
  });
});

test("AWS SDK connection reuse", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/hello-function.ts"];
  expect(generatedSource).toContain(
    "this.addEnvironment('AWS_NODEJS_CONNECTION_REUSE_ENABLED', '1', { removeInEdge: true });",
  );
});

test("AWS SDK connection reuse can be disabled", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
    awsSdkConnectionReuse: false,
  });

  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/hello-function.ts"];
  expect(generatedSource).not.toContain(
    "this.addEnvironment('AWS_NODEJS_CONNECTION_REUSE_ENABLED', '1', { removeInEdge: true });",
  );
});

test("Edge function", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.edge-lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
    edgeLambda: true,
  });

  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/hello-function.ts"];
  expect(generatedSource).toMatchSnapshot();

  expect(generatedSource).toContain(
    "export interface HelloFunctionProps extends lambda.FunctionOptions {",
  );
  expect(generatedSource).toContain("readonly stackId?: string;");
  expect(generatedSource).toContain(
    "export class HelloFunction extends cloudfront.experimental.EdgeFunction {",
  );
  expect(generatedSource).toContain(
    "constructor(scope: Construct, id: string, props?: HelloFunctionProps) {",
  );
  expect(generatedSource).toContain(
    "runtime: props?.runtime ?? determineLatestNodeRuntime(scope),",
  );
});

test("Singleton function", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
    singleton: true,
  });

  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/hello-function.ts"];

  expect(generatedSource).toMatchSnapshot();

  expect(generatedSource).toContain(
    "export interface HelloFunctionProps extends lambda.FunctionOptions {",
  );
  expect(generatedSource).toContain(
    "export class HelloFunction extends lambda.SingletonFunction {",
  );
  expect(generatedSource).toContain(
    "constructor(scope: Construct, id: string, props: HelloFunctionProps) {",
  );
  expect(generatedSource).toContain(
    "runtime: props?.runtime ?? determineLatestNodeRuntime(scope),",
  );
});

test("fails when singleton and edgeLambda are both enabled", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  expect(
    () =>
      new awscdk.LambdaFunction(project, {
        entrypoint: join("src", "hello.edge-lambda.ts"),
        cdkDeps: cdkDepsForProject(project),
        edgeLambda: true,
        singleton: true,
      }),
  ).toThrow("singleton cannot be used with edgeLambda");
});

test("Singleton function accepts singletonUuid", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
    singleton: true,
    singletonUuid: "34426f5a-65f4-44ff-a380-c730f26b27f5",
  });

  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/hello-function.ts"];

  expect(generatedSource).toMatchSnapshot();

  expect(generatedSource).toContain(
    "export interface HelloFunctionProps extends lambda.FunctionOptions {",
  );
  expect(generatedSource).toContain(
    "constructor(scope: Construct, id: string, props?: HelloFunctionProps) {",
  );
  expect(generatedSource).toContain(
    'uuid: "34426f5a-65f4-44ff-a380-c730f26b27f5",',
  );
  expect(generatedSource).toContain(
    "runtime: props?.runtime ?? determineLatestNodeRuntime(scope),",
  );
});

test("fails when singletonUuid is set without singleton", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  expect(
    () =>
      new awscdk.LambdaFunction(project, {
        entrypoint: join("src", "hello.lambda.ts"),
        cdkDeps: cdkDepsForProject(project),
        singletonUuid: "34426f5a-65f4-44ff-a380-c730f26b27f5",
      }),
  ).toThrow("singletonUuid can only be used with singleton");
});

test("eslint allows handlers to import dev dependencies", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "world.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).files;
  expect(
    snapshot[".eslintrc.json"].rules["import/no-extraneous-dependencies"],
  ).toStrictEqual([
    "error",
    {
      devDependencies: [
        "**/test/**",
        "**/build-tools/**",
        "src/hello.lambda.ts",
        "src/world.lambda.ts",
        ".projenrc.js",
      ],
      optionalDependencies: false,
      peerDependencies: true,
    },
  ]);
});

test("eslint ignores the generated construct files", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "world.lambda.ts"),
    constructFile: "src/custom-world.ts",
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).files;
  const ignorePatterns = snapshot[".eslintrc.json"].ignorePatterns;
  expect(ignorePatterns).toContain("src/hello-function.ts");
  expect(ignorePatterns).toContain("src/custom-world.ts");
  expect(ignorePatterns).not.toContain("src/hello.lambda.ts");
});

test("esbuild dependency is added", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "world.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).files;
  const deps = snapshot[".projen/deps.json"].dependencies;
  expect(deps.filter((d: any) => d.name === "esbuild").length).toEqual(1);
});

test("multiple functions", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });
  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "world.lambda.ts"),
    cdkDeps: cdkDepsForProject(project),
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot["src/hello-function.ts"]).toMatchSnapshot();
  expect(snapshot["src/world-function.ts"]).toMatchSnapshot();
});

test("auto-discover", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // create fake handlers
  const srcdir = join(project.outdir, project.srcdir);
  mkdirSync(join(srcdir, "subdir"), { recursive: true });
  writeFileSync(
    join(srcdir, "hello.lambda.ts"),
    "export function handler() {}",
  );
  writeFileSync(
    join(srcdir, "subdir", "world.lambda.ts"),
    "export function handler() {}",
  );
  writeFileSync(
    join(srcdir, "subdir", "jangy.lambda.ts"),
    "export function handler() {}",
  );

  new awscdk.AutoDiscover(project, {
    srcdir: project.srcdir,
    testdir: project.testdir,
    tsconfigPath: project.tsconfigDev.fileName,
    cdkDeps: new AwsCdkDepsJs(project, {
      cdkVersion: "2.189.1",
      dependencyType: DependencyType.RUNTIME,
    }),
    lambdaOptions: {
      runtime: awscdk.LambdaRuntime.NODEJS_22_X,
    },
  });

  const snapshot = Testing.snapshot(project).files;
  expect(snapshot["src/hello-function.ts"]).toMatchSnapshot();
  expect(snapshot["src/subdir/world-function.ts"]).toMatchSnapshot();
  expect(snapshot["src/subdir/jangy-function.ts"]).toMatchSnapshot();
  const tasks = snapshot[".projen/tasks.json"].tasks;
  expect(tasks.bundle).toMatchSnapshot();

  const expected = [
    "bundle:hello.lambda",
    "bundle:hello.lambda:watch",
    "bundle:subdir/jangy.lambda",
    "bundle:subdir/jangy.lambda:watch",
    "bundle:subdir/world.lambda",
    "bundle:subdir/world.lambda:watch",
  ];

  for (const name of expected) {
    expect(tasks[name]).not.toBeUndefined();
    expect(tasks[name]).toMatchSnapshot();
  }
});

test("generates cdkv2-compatible imports", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  new awscdk.LambdaFunction(project, {
    entrypoint: join("src", "hello.lambda.ts"),
    cdkDeps: cdkDepsForProject(project, "2.3.1"),
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot["src/hello-function.ts"]).toMatchSnapshot();
});

describe("NODEJS_REGIONAL_LATEST runtime", () => {
  test("generates code using determineLatestNodeRuntime() when no runtime specified", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      // No runtime specified - defaults to NODEJS_REGIONAL_LATEST with override
      cdkDeps: cdkDepsForProject(project, "2.3.1"),
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/hello-function.ts"];

    expect(generatedSource).toContain(
      "import { determineLatestNodeRuntime } from 'aws-cdk-lib/aws-lambda';",
    );
    expect(generatedSource).toContain("readonly runtime?: lambda.Runtime;");
    expect(generatedSource).toContain(
      "runtime: props?.runtime ?? determineLatestNodeRuntime(scope),",
    );
    expect(generatedSource).toMatchSnapshot();
  });

  test("explicitly set NODEJS_REGIONAL_LATEST has no override prop", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      runtime: awscdk.LambdaRuntime.NODEJS_REGIONAL_LATEST,
      cdkDeps: cdkDepsForProject(project, "2.3.1"),
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/hello-function.ts"];

    expect(generatedSource).toContain(
      "import { determineLatestNodeRuntime } from 'aws-cdk-lib/aws-lambda';",
    );
    expect(generatedSource).not.toContain("readonly runtime?: lambda.Runtime;");
    expect(generatedSource).toContain(
      "runtime: determineLatestNodeRuntime(scope),",
    );
    expect(generatedSource).toMatchSnapshot();
  });

  test("uses latest LTS (node22) esbuild target for bundling when no runtime specified", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      cdkDeps: cdkDepsForProject(project, "2.3.1"),
    });

    const snapshot = Testing.snapshot(project).files;
    const tasks = snapshot[".projen/tasks.json"].tasks;

    expect(tasks["bundle:hello.lambda"].steps[0].execArgs).toContain(
      "--target=node22",
    );
  });
});

describe("runtime override support", () => {
  test("default runtime allows consumer override", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      // No runtime specified - allows override
      cdkDeps: cdkDepsForProject(project, "2.3.1"),
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/hello-function.ts"];

    expect(generatedSource).toContain("readonly runtime?: lambda.Runtime;");
    expect(generatedSource).toContain(
      "runtime: props?.runtime ?? determineLatestNodeRuntime(scope),",
    );
  });

  test("explicitly set NODEJS_REGIONAL_LATEST does not allow override", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      runtime: awscdk.LambdaRuntime.NODEJS_REGIONAL_LATEST,
      cdkDeps: cdkDepsForProject(project, "2.3.1"),
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/hello-function.ts"];

    expect(generatedSource).not.toContain("readonly runtime?: lambda.Runtime;");
    expect(generatedSource).not.toContain("props?.runtime");
    expect(generatedSource).toContain(
      "runtime: determineLatestNodeRuntime(scope),",
    );
  });

  test("explicit runtime is hardcoded without override support", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      runtime: awscdk.LambdaRuntime.NODEJS_20_X,
      cdkDeps: cdkDepsForProject(project, "2.3.1"),
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource = snapshot["src/hello-function.ts"];

    expect(generatedSource).not.toContain("readonly runtime?: lambda.Runtime;");
    expect(generatedSource).not.toContain("props?.runtime");
    expect(generatedSource).toContain(
      "runtime: new lambda.Runtime('nodejs20.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true }),",
    );
    expect(generatedSource).toMatchSnapshot();
  });

  test("explicit runtime equals the matching lambda.Runtime constant", () => {
    const project = new TypeScriptProject({
      name: "hello",
      defaultReleaseBranch: "main",
    });

    new awscdk.LambdaFunction(project, {
      entrypoint: join("src", "hello.lambda.ts"),
      runtime: awscdk.LambdaRuntime.NODEJS_20_X,
      cdkDeps: cdkDepsForProject(project),
    });

    const snapshot = Testing.snapshot(project).text;
    const generatedSource: string = snapshot["src/hello-function.ts"];
    const expr = /runtime: (new lambda\.Runtime\(.*\)),/.exec(
      generatedSource,
    )?.[1];
    expect(expr).toBeDefined();

    const runtime = new Function("lambda", `return ${expr};`)(lambda);
    expect(runtime.runtimeEquals(lambda.Runtime.NODEJS_20_X)).toBe(true);
  });
});

function cdkDepsForProject(
  project: TypeScriptProject,
  cdkVersion = "2.189.1",
): awscdk.AwsCdkDeps {
  return new AwsCdkDepsJs(project, {
    cdkVersion: cdkVersion,
    dependencyType: DependencyType.RUNTIME,
  });
}
