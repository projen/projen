import { SnapshotParser, Testing } from "../../src";
import { PROJEN_MARKER } from "../../src/common";
import type { Project } from "../../src/project";
import { TestProject } from "../util";

const VSCODE_EXTENSIONS_FILE = ".vscode/extensions.json";

function synthExtensions(project: Project) {
  const text: string = Testing.snapshot(project, {
    parsers: { [VSCODE_EXTENSIONS_FILE]: SnapshotParser.TEXT },
  })[VSCODE_EXTENSIONS_FILE];
  const [firstLine, ...rest] = text.split("\n");
  return { firstLine, object: JSON.parse(rest.join("\n")) };
}

test("no extensions configured", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  project.vscode?.extensions;

  // THEN
  expect(Testing.snapshot(project)).not.toHaveProperty(VSCODE_EXTENSIONS_FILE);
});

test("recommend extensions", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  project.vscode?.extensions.addRecommendations(
    "vscode.csharp",
    "dbaeumer.vscode-eslint",
  );

  // THEN
  const extensions = synthExtensions(project);
  expect(extensions.firstLine).toMatch(/^\/\/.*/);
  expect(extensions.firstLine).toContain(PROJEN_MARKER);
  expect(extensions.object).toStrictEqual({
    recommendations: ["vscode.csharp", "dbaeumer.vscode-eslint"],
  });
});

test("unwanted recommendations", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  project.vscode?.extensions.addUnwantedRecommendations(
    "amazonwebservices.aws-toolkit-vscode",
    "ms-toolsai.jupyter",
  );

  // THEN
  const extensions = synthExtensions(project);
  expect(extensions.firstLine).toMatch(/^\/\/.*/);
  expect(extensions.firstLine).toContain(PROJEN_MARKER);
  expect(extensions.object).toStrictEqual({
    unwantedRecommendations: [
      "amazonwebservices.aws-toolkit-vscode",
      "ms-toolsai.jupyter",
    ],
  });
});

test("recommended extensions and unwanted recommendations", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  project.vscode?.extensions.addRecommendations(
    "vscode.csharp",
    "dbaeumer.vscode-eslint",
  );
  project.vscode?.extensions.addUnwantedRecommendations(
    "amazonwebservices.aws-toolkit-vscode",
    "ms-toolsai.jupyter",
  );

  // THEN
  const extensions = synthExtensions(project);
  expect(extensions.firstLine).toMatch(/^\/\/.*/);
  expect(extensions.firstLine).toContain(PROJEN_MARKER);
  expect(extensions.object).toStrictEqual({
    recommendations: ["vscode.csharp", "dbaeumer.vscode-eslint"],
    unwantedRecommendations: [
      "amazonwebservices.aws-toolkit-vscode",
      "ms-toolsai.jupyter",
    ],
  });
});
