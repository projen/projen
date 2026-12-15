import { SourceCode, Testing } from "../../src";
import type { PrettierOverride } from "../../src/javascript";
import { ArrowParens, NodeProject, TrailingComma } from "../../src/javascript";

describe("prettier", () => {
  test("snapshot", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
      prettierOptions: { settings: { printWidth: 140 } },
    });

    // THEN
    expect(
      Testing.snapshot(project).text[".prettierrc.json"],
    ).toMatchSnapshot();
  });

  test("snapshot with ignore", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
      prettierOptions: { settings: { printWidth: 140 } },
    });

    project.prettier?.ignoreFile?.addPatterns("build");

    // THEN
    expect(Testing.snapshot(project).text[".prettierignore"]).toMatchSnapshot();
  });

  test("snapshot with ignore pattern (via prettierOptions)", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
      prettierOptions: {
        settings: { printWidth: 140 },
        ignoreFileOptions: { ignorePatterns: ["build"] },
      },
    });

    // THEN
    expect(Testing.snapshot(project).text[".prettierignore"]).toMatchSnapshot();
  });

  test("sample config is created", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
      prettierOptions: {
        settings: {
          trailingComma: TrailingComma.ALL,
          bracketSpacing: true,
          tabWidth: 2,
          semi: true,
          singleQuote: true,
          arrowParens: ArrowParens.ALWAYS,
          printWidth: 140,
          useTabs: false,
          parser: "typescript",
        },
      },
    });

    // THEN
    expect(project.prettier?.settings).toMatchObject({
      trailingComma: "all",
      bracketSpacing: true,
      tabWidth: 2,
      semi: true,
      singleQuote: true,
      arrowParens: "always",
      printWidth: 140,
      useTabs: false,
      parser: "typescript",
    });
  });

  test("snapshot with ignore", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
    });
    new SourceCode(project, "src/example.ts");

    // THEN
    expect(Testing.snapshot(project).text[".prettierignore"]).toMatchSnapshot();
  });

  test("add ignore file to packageIgnore", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
    });
    new SourceCode(project, "src/example.ts");

    // THEN
    expect(Testing.snapshot(project).text[".npmignore"]).toContain(
      ".prettierignore",
    );
  });

  test("overrides", () => {
    // GIVEN
    const override: PrettierOverride = {
      files: "*.js",
      options: { parser: "typescript" },
    };
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
    });
    project.prettier?.addOverride(override);

    // THEN
    expect(Testing.snapshot(project).files[".prettierrc.json"]).toHaveProperty(
      "overrides",
      [override],
    );
  });

  test("can output yml instead of json", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "main",
      prettier: true,
      prettierOptions: {
        yaml: true,
      },
    });

    // THEN
    const output = Testing.snapshot(project).files;
    expect(output[".prettierrc.yml"]).toBeDefined();
    expect(output[".prettierrc.json"]).toBeUndefined();
  });

  test("add prettierrc to packageIgnore", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
    });

    // THEN
    expect(Testing.snapshot(project).text[".npmignore"]).toContain(
      "/.prettierrc.json",
    );
  });

  test("add prettierrc.yml to packageIgnore", () => {
    // GIVEN
    const project = new NodeProject({
      name: "test",
      defaultReleaseBranch: "master",
      prettier: true,
      prettierOptions: {
        yaml: true,
      },
    });

    // THEN
    expect(Testing.snapshot(project).text[".npmignore"]).toContain(
      "/.prettierrc.yml",
    );
  });
});
