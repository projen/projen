import { DependencyType, Testing } from "../../src";
import type { AwsCdkDeps } from "../../src/awscdk";
import { AwsCdkDepsJs, LambdaExtension, LambdaRuntime } from "../../src/awscdk";
import { TypeScriptProject } from "../../src/typescript";

test("simplest LambdaExtension cdk v2", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // WHEN
  new LambdaExtension(project, {
    cdkDeps: cdkDepsForProject(project, "2.1.0"),
    entrypoint: "src/example.lambda-extension.ts",
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;

  const tasks = snapshot[".projen/tasks.json"].tasks;
  const bundleTaskExec =
    tasks["bundle:example.lambda-extension"].steps[0].execArgs;

  expect(bundleTaskExec).toContain(
    // Outputs `extensions/${name}` dir
    "--outfile=assets/example.lambda-extension/extensions/example",
  );
  expect(bundleTaskExec).toContain(
    // aws-sdk is external
    "--external:aws-sdk",
  );
  expect(bundleTaskExec).toContain(
    // It picked the lowest compatible runtime
    "--target=node14",
  );

  const generatedSource = snapshot["src/example-layer-version.ts"];
  expect(generatedSource).toContain(
    [
      "import * as lambda from 'aws-cdk-lib/aws-lambda';",
      "import { Construct } from 'constructs';",
    ].join("\n"),
  );
  expect(generatedSource).toContain(
    "export interface ExampleLayerVersionProps",
  );
  expect(generatedSource).toContain("export class ExampleLayerVersion");
  expect(generatedSource).toContain(
    "new lambda.Runtime('nodejs14.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true })",
  );
  expect(generatedSource).toContain(
    "new lambda.Runtime('nodejs16.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true })",
  );
  expect(generatedSource).toContain(
    "new lambda.Runtime('nodejs18.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true })",
  );
  expect(generatedSource).toMatchSnapshot();
});

test("changing compatible runtimes", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // WHEN
  new LambdaExtension(project, {
    cdkDeps: cdkDepsForProject(project),
    entrypoint: "src/example.lambda-extension.ts",
    compatibleRuntimes: [
      LambdaRuntime.NODEJS_18_X,
      LambdaRuntime.NODEJS_16_X,
      LambdaRuntime.NODEJS_14_X,
    ],
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;

  const bundleTaskExec =
    snapshot[".projen/tasks.json"].tasks["bundle:example.lambda-extension"]
      .steps[0].execArgs;

  expect(bundleTaskExec).toContain(
    // It picked the lowest compatible runtime
    "--target=node14",
  );

  const generatedSource = snapshot["src/example-layer-version.ts"];
  expect(generatedSource).toContain(
    "new lambda.Runtime('nodejs14.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true })",
  );
  expect(generatedSource).toContain(
    "new lambda.Runtime('nodejs16.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true })",
  );
  expect(generatedSource).toContain(
    "new lambda.Runtime('nodejs18.x', lambda.RuntimeFamily.NODEJS, { supportsInlineCode: true })",
  );
});

test("bundler options", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // WHEN
  new LambdaExtension(project, {
    cdkDeps: cdkDepsForProject(project),
    entrypoint: "src/example.lambda-extension.ts",
    bundlingOptions: {
      externals: ["foo"],
    },
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;

  const bundleTaskExec =
    snapshot[".projen/tasks.json"].tasks["bundle:example.lambda-extension"]
      .steps[0].execArgs;

  expect(bundleTaskExec).toContain(
    // `foo` is external
    "--external:foo",
  );
});

test("changing the extension name", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // WHEN
  new LambdaExtension(project, {
    cdkDeps: cdkDepsForProject(project),
    entrypoint: "src/example.lambda-extension.ts",
    name: "other",
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;

  const bundleTaskExec =
    snapshot[".projen/tasks.json"].tasks["bundle:example.lambda-extension"]
      .steps[0].execArgs;

  expect(bundleTaskExec).toContain(
    // Outputs `extensions/${name}` dir
    "--outfile=assets/example.lambda-extension/extensions/other",
  );
});

test("changing construct name and path", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // WHEN
  new LambdaExtension(project, {
    cdkDeps: cdkDepsForProject(project),
    entrypoint: "src/example.lambda-extension.ts",
    constructName: "Custom",
    constructFile: "src/example-extension.ts",
  });

  // THEN
  const snapshot = Testing.snapshot(project).text;
  const generatedSource = snapshot["src/example-extension.ts"];
  expect(generatedSource).toContain("export interface CustomProps");
  expect(generatedSource).toContain("export class Custom");
});

test("eslint ignores the generated construct file", () => {
  const project = new TypeScriptProject({
    name: "hello",
    defaultReleaseBranch: "main",
  });

  // WHEN
  new LambdaExtension(project, {
    cdkDeps: cdkDepsForProject(project),
    entrypoint: "src/example.lambda-extension.ts",
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;
  expect(snapshot[".eslintrc.json"].ignorePatterns).toContain(
    "src/example-layer-version.ts",
  );
});

function cdkDepsForProject(
  project: TypeScriptProject,
  cdkVersion = "2.189.1",
): AwsCdkDeps {
  return new AwsCdkDepsJs(project, {
    cdkVersion: cdkVersion,
    dependencyType: DependencyType.RUNTIME,
  });
}
