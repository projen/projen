import * as path from "path";
import { TestProject } from "./util";
import {
  IniFile,
  JsonFile,
  Project,
  PropertiesFile,
  SnapshotParser,
  Testing,
  TextFile,
  TomlFile,
  XmlFile,
  YamlFile,
} from "../src";

describe("Testing.snapshot", () => {
  test("parses json files", () => {
    const project = new TestProject();
    new JsonFile(project, "file.json", {
      obj: { hello: "world", list: [1, 2] },
      marker: false,
    });

    const output = Testing.snapshot(project);

    expect(output["file.json"]).toStrictEqual({
      hello: "world",
      list: [1, 2],
    });
  });

  test("parses json files with comments", () => {
    const project = new TestProject();
    new JsonFile(project, "file.json", {
      obj: { list: [1, 2] },
      allowComments: true,
    });

    const output = Testing.snapshot(project);

    expect(output["file.json"]).toStrictEqual({ list: [1, 2] });
  });

  test("parses yaml files", () => {
    const project = new TestProject();
    const file = new YamlFile(project, "file.yml", {
      obj: { hello: "world", list: [1, 2] },
    });
    file.addOverride("nested.value", true);

    const output = Testing.snapshot(project);

    expect(output["file.yml"]).toStrictEqual({
      hello: "world",
      list: [1, 2],
      nested: { value: true },
    });
  });

  test("selects the parser by file type, not extension", () => {
    const project = new TestProject();
    new YamlFile(project, "config", { obj: { hello: "world" } });

    const output = Testing.snapshot(project);

    expect(output.config).toStrictEqual({ hello: "world" });
  });

  test("parses toml files", () => {
    const project = new TestProject();
    new TomlFile(project, "file.toml", {
      obj: { name: "test", section: { count: 2, enabled: true } },
    });

    const output = Testing.snapshot(project);

    expect(output["file.toml"]).toEqual({
      name: "test",
      section: { count: 2, enabled: true },
    });
  });

  test("parses ini files with string values", () => {
    const project = new TestProject();
    new IniFile(project, "file.ini", {
      obj: { section: { key: "value", count: 2 } },
    });

    const output = Testing.snapshot(project);

    expect(output["file.ini"]).toEqual({
      section: { key: "value", count: "2" },
    });
  });

  test("parses xml files", () => {
    const project = new TestProject();
    new XmlFile(project, "file.xml", {
      obj: { project: { "@attr": "a", name: "test" } },
      marker: false,
    });

    const output = Testing.snapshot(project);

    expect(output["file.xml"]).toEqual({
      project: { "@attr": "a", name: "test" },
    });
  });

  test("parses properties files with flattened keys", () => {
    const project = new TestProject();
    new PropertiesFile(project, "file.properties", {
      obj: { sonar: { projectKey: "test", count: 2 } },
    });

    const output = Testing.snapshot(project);

    expect(output["file.properties"]).toEqual({
      "sonar.projectKey": "test",
      "sonar.count": "2",
    });
  });

  test("keeps other files as strings", () => {
    const project = new TestProject();
    new TextFile(project, "file.json", { lines: ['{ "hello": "world" }'] });

    const output = Testing.snapshot(project);

    expect(output["file.json"]).toBe('{ "hello": "world" }');
  });

  test("returns all files as strings when parseFiles is false", () => {
    const project = new TestProject();
    new JsonFile(project, "file.json", { obj: { hello: "world" } });
    new YamlFile(project, "file.yml", { obj: { hello: "world" } });

    const output = Testing.snapshot(project, { parseFiles: false });

    expect(typeof output["file.json"]).toBe("string");
    expect(typeof output["file.yml"]).toBe("string");
  });

  test("parses files of subprojects", () => {
    const project = new TestProject();
    const subproject = new Project({
      name: "sub",
      parent: project,
      outdir: path.join("packages", "sub"),
    });
    new YamlFile(subproject, "file.yml", { obj: { hello: "sub" } });

    const output = Testing.snapshot(project);

    expect(output["packages/sub/file.yml"]).toStrictEqual({ hello: "sub" });
  });

  test("parses files with an explicit parser", () => {
    const project = new TestProject();
    new TextFile(project, "file.yml", { lines: ["hello: world"] });
    new TextFile(project, "file.json", { lines: ['{ "hello": "world" }'] });

    const output = Testing.snapshot(project, {
      parsers: {
        "file.yml": SnapshotParser.YAML,
        "file.json": SnapshotParser.JSON,
      },
    });

    expect(output["file.yml"]).toStrictEqual({ hello: "world" });
    expect(output["file.json"]).toStrictEqual({ hello: "world" });
  });

  test("explicit parsers override the file type", () => {
    const project = new TestProject();
    new YamlFile(project, "file.yml", { obj: { hello: "world" } });

    const output = Testing.snapshot(project, {
      parsers: { "file.yml": SnapshotParser.TEXT },
    });

    expect(typeof output["file.yml"]).toBe("string");
  });

  test("explicit parsers apply when parseFiles is false", () => {
    const project = new TestProject();
    new YamlFile(project, "a.yml", { obj: { hello: "a" } });
    new YamlFile(project, "b.yml", { obj: { hello: "b" } });

    const output = Testing.snapshot(project, {
      parseFiles: false,
      parsers: { "a.yml": SnapshotParser.YAML },
    });

    expect(output["a.yml"]).toStrictEqual({ hello: "a" });
    expect(typeof output["b.yml"]).toBe("string");
  });

  test("explicit parser for a missing file throws", () => {
    const project = new TestProject();

    expect(() =>
      Testing.snapshot(project, {
        parsers: { "missing.yml": SnapshotParser.YAML },
      }),
    ).toThrow(/Cannot parse "missing.yml" as yaml: no such file/);
  });
});

describe("Testing.synth", () => {
  test("parses json by extension and keeps other files as strings", () => {
    const project = new TestProject();
    new TextFile(project, "file.json", { lines: ['{ "hello": "world" }'] });
    new YamlFile(project, "file.yml", { obj: { hello: "world" } });

    const output = Testing.synth(project);

    expect(output["file.json"]).toStrictEqual({ hello: "world" });
    expect(typeof output["file.yml"]).toBe("string");
  });
});
