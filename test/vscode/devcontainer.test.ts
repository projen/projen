import { Testing } from "../../src";
import { TestProject } from "../util";

const DEVCONTAINER_FILE = ".devcontainer.json";

test("no devcontainer configured", () => {
  // GIVEN
  const project = new TestProject();

  // THEN
  expect(project.devContainer).toBe(undefined);
  expect(Testing.snapshot(project).files).not.toHaveProperty(DEVCONTAINER_FILE);
});

test("add docker image", () => {
  // GIVEN
  const project = new TestProject({
    devContainer: true,
  });

  // WHEN
  project.devContainer?.addDockerImage({
    image: "testImage",
    dockerFile: "testDockerFile",
  });

  // THEN
  const devcontainer = Testing.snapshot(project).files[DEVCONTAINER_FILE];

  expect(devcontainer).toStrictEqual({
    "//": expect.anything(),
    image: "testImage",
    build: { dockerfile: "testDockerFile" },
  });
});

test("add port", () => {
  // GIVEN
  const project = new TestProject({
    devContainer: true,
  });

  // WHEN
  project.devContainer?.addPorts("80", "443");

  // THEN
  const devcontainer = Testing.snapshot(project).files[DEVCONTAINER_FILE];

  expect(devcontainer).toStrictEqual({
    "//": expect.anything(),
    forwardPorts: ["80", "443"],
  });
});

test("add extensions", () => {
  // GIVEN
  const project = new TestProject({
    devContainer: true,
  });

  // WHEN
  project.devContainer?.addVscodeExtensions(
    "ms-vscode-remote.remote-containers",
    "VisualStudioExptTeam.vscodeintellicode",
  );

  // THEN
  const devcontainer = Testing.snapshot(project).files[DEVCONTAINER_FILE];

  expect(devcontainer).toStrictEqual({
    "//": expect.anything(),
    extensions: [
      "ms-vscode-remote.remote-containers",
      "VisualStudioExptTeam.vscodeintellicode",
    ],
  });
});

test("add postCreateCommands", () => {
  // GIVEN
  const project = new TestProject({
    devContainer: true,
  });

  // WHEN
  project.devContainer?.addTasks(
    project.addTask("testCwd1"),
    project.addTask("testCwd2"),
  );

  // THEN
  const devcontainer = Testing.snapshot(project).files[DEVCONTAINER_FILE];

  expect(devcontainer).toStrictEqual({
    "//": expect.anything(),
    postCreateCommand:
      "npm install -g projen@99.99.99 && ( projen testCwd1 ) && ( projen testCwd2 )",
  });
});

test.each([
  "npx -p projen projen",
  "node ./projen.js",
  "node scripts/run-task.cjs",
  "pnpm exec projen",
  "bunx projen",
])("postCreateCommand keeps a custom projenCommand %j", (projenCommand) => {
  // GIVEN
  const project = new TestProject({
    devContainer: true,
    projenCommand,
  });

  // WHEN
  project.devContainer?.addTasks(
    project.addTask("task1"),
    project.addTask("task2"),
  );

  // THEN
  const devcontainer = Testing.snapshot(project).files[DEVCONTAINER_FILE];
  expect(devcontainer.postCreateCommand).toBe(
    `( ${projenCommand} task1 ) && ( ${projenCommand} task2 )`,
  );
});

test("add features", () => {
  // GIVEN
  const project = new TestProject({
    devContainer: true,
  });

  // WHEN
  project.devContainer?.addFeatures(
    { name: "ghcr.io/devcontainers/features/aws-cli", version: "1" },
    { name: "ghcr.io/devcontainers-contrib/features/aws-cdk" },
  );

  // THEN
  const devcontainer = Testing.snapshot(project).files[DEVCONTAINER_FILE];

  expect(devcontainer).toStrictEqual({
    "//": expect.anything(),
    features: {
      "ghcr.io/devcontainers/features/aws-cli": {
        version: "1",
      },
      "ghcr.io/devcontainers-contrib/features/aws-cdk": {
        version: "latest",
      },
    },
  });
});
