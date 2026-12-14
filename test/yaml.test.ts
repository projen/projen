import { TestProject } from "./util";
import { SnapshotParser, Testing, YamlFile } from "../src";

test("yaml object can be mutated before synthesis", () => {
  const prj = new TestProject();

  const obj: any = {
    hello: "world",
  };

  new YamlFile(prj, "my/yaml/file.yaml", { obj });

  // mutate obj (should be reflected in the output)
  obj.anotherField = {
    foo: 1234,
  };

  expect(Testing.snapshot(prj)["my/yaml/file.yaml"]).toStrictEqual({
    hello: "world",
    anotherField: { foo: 1234 },
  });
});

test("yaml file can contain projen marker", () => {
  const prj = new TestProject();

  const obj: any = {};

  const file = new YamlFile(prj, "my/yaml/file-marker.yaml", {
    obj,
    marker: true,
  });

  const output = Testing.snapshot(prj, {
    parsers: { "my/yaml/file-marker.yaml": SnapshotParser.TEXT },
  })["my/yaml/file-marker.yaml"];

  const firstLine = output.split("\n")[0];

  expect(firstLine).toBe(`# ${file.marker}`);
});
