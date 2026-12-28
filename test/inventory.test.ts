import * as path from "path";
import * as inventory from "../src/inventory";
import { toProjectType } from "../src/inventory";

const result = inventory.discover();

test("read manifest - no compression", () => {
  const manifest = inventory.readManifest(
    path.join(__dirname, "inventory/no_compression"),
  );

  expect(manifest.schema).toEqual("jsii/0.10.0");
  expect(manifest.compression).toEqual("none");
});

test("read manifest - gzip compression", () => {
  const manifest = inventory.readManifest(
    path.join(__dirname, "inventory/gzip_compression"),
  );

  expect(manifest.schema).toEqual("jsii/0.10.0");
  expect(manifest.compression).toEqual("gzip");
});

test("project id", () => {
  expect(result.map((x) => x.pjid).sort()).toContain("jsii");
  expect(result.map((x) => x.pjid).sort()).toContain("awscdk-construct");
  expect(result.map((x) => x.pjid).sort()).toContain("typescript");
});

test("inventory", () => {
  expect(result).toMatchSnapshot();
});

test("remote discover project id simulation", () => {
  const remoteDiscoverResult = inventory.discover(path.join(__dirname, ".."));
  expect(remoteDiscoverResult.map((x) => x.pjid).sort()).toContain("jsii");
  expect(remoteDiscoverResult.map((x) => x.pjid).sort()).toContain(
    "awscdk-construct",
  );
  expect(remoteDiscoverResult.map((x) => x.pjid).sort()).toContain(
    "typescript",
  );
});

test("renderable default values simulation", () => {
  const baseOption = {
    path: ["myOption"],
    name: "myOption",
    switch: "my-option",
    simpleType: "boolean",
    type: { primitive: "boolean" },
    parent: "MyModule",
  };
  expect(() => throwIfNotRenderable(baseOption)).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "undefined" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "$BASEDIR" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: '{ "a": 3 }' }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "2048" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "true" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: '["a", "b", "c"]' }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "[1, 2, 3]" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "[true, false, true]" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "[]" }),
  ).not.toThrow();

  expect(() =>
    throwIfNotRenderable({
      ...baseOption,
      default: "MyEnum.OptionA",
      simpleType: "MyEnum",
    }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "MyEnum.OptionA" }),
  ).toThrow();
  expect(() =>
    throwIfNotRenderable({
      ...baseOption,
      default: "MyEnum.OptionA",
      simpleType: "BaseEnum",
    }),
  ).toThrow();

  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "- current year" }),
  ).not.toThrow();
  expect(() =>
    throwIfNotRenderable({ ...baseOption, default: "current year" }),
  ).toThrow();
});

describe("all default values in docstrings are renderable JS values", () => {
  result.forEach((project) => {
    project.options.forEach((option) => {
      test(`${project.pjid}:${option.path.join(".")}=${option.default}`, () => {
        expect(() => throwIfNotRenderable(option)).not.toThrow();
      });
    });
  });
});

test("@pjnew is parsed as initial value", () => {
  const option = result
    .find((p) => p.pjid === "typescript")
    ?.options.find((o) => o.name === "projenrcTs");

  expect(option?.initialValue).toBe("true");
});

test("all allowed default values can be discovered and rendered", () => {
  const defaultOptionsManifest = inventory.readManifest(
    path.join(__dirname, "inventory/renderable-defaults"),
  );
  const testProject = toProjectType(
    defaultOptionsManifest.types,
    "test.TestProject",
  );
  testProject.options.forEach((option) => {
    expect(() => throwIfNotRenderable(option)).not.toThrow();
  });
});

describe("project option documentation overrides", () => {
  function struct(
    name: string,
    parents: string[],
    summary?: string,
    overrides?: string,
  ) {
    return {
      name,
      assembly: "test",
      fqn: `test.${name}`,
      kind: "interface",
      interfaces: parents.map((p) => `test.${p}`),
      properties: summary
        ? [
            {
              name: "marker",
              docs: { summary, default: overrides ? "false" : "true" },
              optional: true,
              type: { primitive: "boolean" },
              overrides,
            },
          ]
        : [],
    };
  }

  function discover(parents: string[]) {
    const { types } = inventory.readManifest(
      path.join(__dirname, "inventory/renderable-defaults"),
    );
    // Reuse the fixture's Project and its initializer.
    return toProjectType(
      {
        ...types,
        "test.Base": struct("Base", [], "base docs"),
        "test.Middle": struct("Middle", ["Base"], "middle docs", "test.Base"),
        "test.Child": struct("Child", ["Middle"], "child docs", "test.Middle"),
        "test.Left": struct("Left", ["Child"]),
        "test.Right": struct("Right", ["Child"]),
        "test.Other": struct("Other", [], "other docs"),
        "test.OtherBranch": struct("OtherBranch", ["Other"]),
        "test.Combined": struct(
          "Combined",
          ["Base", "OtherBranch"],
          "combined docs",
          "test.Base",
        ),
        "test.TestProjectOptions": struct("TestProjectOptions", parents),
      },
      "test.TestProject",
    ).options;
  }

  test.each([
    ["Child", "Base"],
    ["Base", "Child"],
    ["Left", "Right"],
  ])("uses the most specific docs with parents %s and %s", (first, second) => {
    expect(discover([first, second])).toEqual([
      expect.objectContaining({
        name: "marker",
        parent: "Child",
        docs: "child docs",
        default: "false",
      }),
    ]);
  });

  test("rejects unrelated declarations with the same name", () => {
    expect(() => discover(["Other", "Base"])).toThrow(
      'duplicate option "marker" in test.TestProject (already declared in Other)',
    );
  });

  test("a child redeclaration covers both branches although jsii names one base", () => {
    expect(discover(["Combined"])).toEqual([
      expect.objectContaining({
        name: "marker",
        parent: "Combined",
        docs: "combined docs",
      }),
    ]);
  });

  test("an override does not resolve a collision with an unrelated sibling", () => {
    expect(() => discover(["Child", "Other"])).toThrow(
      'duplicate option "marker" in test.TestProject (already declared in Child)',
    );
  });
});

describe("project option struct defaults", () => {
  const baseTypes = {
    "projen.Project": {
      assembly: "projen",
      name: "Project",
      fqn: "projen.Project",
      kind: "class",
    },
    "test.TestProject": {
      assembly: "test",
      name: "TestProject",
      fqn: "test.TestProject",
      kind: "class",
      base: "projen.Project",
      initializer: {
        parameters: [
          {
            name: "options",
            type: { fqn: "test.TestProjectOptions" },
          },
        ],
      },
    },
    "test.JavaPackageInfo": {
      assembly: "test",
      datatype: true,
      fqn: "test.JavaPackageInfo",
      kind: "interface",
      name: "JavaPackageInfo",
      properties: [
        {
          name: "nested",
          docs: {},
          optional: true,
          type: { fqn: "test.JavaPackageInfo" },
        },
        {
          name: "mode",
          docs: {},
          optional: true,
          type: { fqn: "test.SomeEnum" },
        },
        {
          name: "behavior",
          docs: {},
          optional: true,
          type: { fqn: "test.BehavioralInterface" },
        },
        {
          name: "instances",
          docs: {},
          optional: true,
          type: {
            collection: { kind: "map", elementtype: { fqn: "test.SomeClass" } },
          },
        },
        {
          name: "groupId",
          docs: {},
          optional: true,
          type: { primitive: "string" },
        },
        {
          name: "artifactId",
          docs: {},
          optional: true,
          type: { primitive: "string" },
        },
        {
          name: "enabled",
          docs: {},
          optional: true,
          type: { primitive: "boolean" },
        },
        {
          name: "tags",
          docs: {},
          optional: true,
          type: {
            collection: { kind: "array", elementtype: { primitive: "string" } },
          },
        },
        {
          name: "release",
          docs: {},
          optional: true,
          type: { fqn: "test.ReleaseInfo" },
        },
      ],
    },
    "test.VersionInfo": {
      assembly: "test",
      datatype: true,
      fqn: "test.VersionInfo",
      kind: "interface",
      name: "VersionInfo",
      properties: [
        {
          name: "version",
          docs: {},
          type: { primitive: "string" },
        },
      ],
    },
    "test.ReleaseInfo": {
      assembly: "test",
      datatype: true,
      fqn: "test.ReleaseInfo",
      interfaces: ["test.VersionInfo"],
      kind: "interface",
      name: "ReleaseInfo",
      properties: [
        {
          name: "channel",
          docs: {},
          type: { primitive: "string" },
        },
        {
          name: "notes",
          docs: {},
          optional: true,
          type: { primitive: "string" },
        },
      ],
    },
    "test.PublishInfo": {
      assembly: "test",
      datatype: true,
      fqn: "test.PublishInfo",
      kind: "interface",
      name: "PublishInfo",
      properties: [
        {
          name: "mode",
          docs: {},
          type: { fqn: "test.SomeEnum" },
        },
      ],
    },
    "test.ReleaseHolder": {
      assembly: "test",
      datatype: true,
      fqn: "test.ReleaseHolder",
      kind: "interface",
      name: "ReleaseHolder",
      properties: [
        {
          name: "release",
          docs: {},
          type: { fqn: "test.ReleaseInfo" },
        },
      ],
    },
    "test.BehavioralInterface": {
      assembly: "test",
      fqn: "test.BehavioralInterface",
      kind: "interface",
      name: "BehavioralInterface",
    },
    "test.SomeClass": {
      assembly: "test",
      fqn: "test.SomeClass",
      kind: "class",
      name: "SomeClass",
    },
    "test.SomeEnum": {
      assembly: "test",
      fqn: "test.SomeEnum",
      kind: "enum",
      name: "SomeEnum",
    },
  };

  function discoverOption(property: any) {
    return toProjectType(
      {
        ...baseTypes,
        "test.TestProjectOptions": {
          assembly: "test",
          datatype: true,
          fqn: "test.TestProjectOptions",
          kind: "interface",
          name: "TestProjectOptions",
          properties: [property],
        },
      },
      "test.TestProject",
    ).options[0];
  }

  test.each([
    [{ nested: { mode: "VALUE" } }, "settings.nested.mode", "test.SomeEnum"],
    [
      { instances: { first: {} } },
      "settings.instances[first]",
      "test.SomeClass",
    ],
    [{ behavior: {} }, "settings.behavior", "test.BehavioralInterface"],
  ])("rejects unsafe struct value %j", (value, memberPath, fqn) => {
    expect(() =>
      discoverOption({
        name: "settings",
        type: { fqn: "test.JavaPackageInfo" },
        docs: { default: JSON.stringify(value) },
      }),
    ).toThrow(
      new Error(
        `Cannot render ${memberPath} of type ${fqn} as JSON. Remove ${memberPath} from the @default value, or remove @default.`,
      ),
    );
  });

  test.each([
    [
      "a missing property",
      "test.ReleaseInfo",
      { version: "1.0.0" },
      'settings is missing required property "channel". Add "channel" to the @default value, or remove @default.',
    ],
    [
      "a missing inherited property",
      "test.ReleaseInfo",
      { channel: "stable" },
      'settings is missing required property "version". Add "version" to the @default value, or remove @default.',
    ],
    [
      "a missing nested property",
      "test.JavaPackageInfo",
      { release: { version: "1.0.0" } },
      'settings.release is missing required property "channel". Add "channel" to the @default value, or remove @default.',
    ],
    [
      "an unknown property",
      "test.JavaPackageInfo",
      { groupID: "com.example" },
      'settings has unknown property "groupID". Remove "groupID" from the @default value.',
    ],
    [
      "an unknown nested property",
      "test.JavaPackageInfo",
      { nested: { extra: true } },
      'settings.nested has unknown property "extra". Remove "extra" from the @default value.',
    ],
    [
      "a required member that cannot be written as JSON",
      "test.PublishInfo",
      { mode: "VALUE" },
      "Cannot render settings.mode of type test.SomeEnum as JSON. Remove @default.",
    ],
    [
      "a string for a nested struct",
      "test.JavaPackageInfo",
      { release: "1.0.0" },
      'settings.release must be a JSON object. Found: "1.0.0". Set settings.release to an object, or remove it from the @default value.',
    ],
    [
      "null for a nested struct",
      "test.JavaPackageInfo",
      { release: null },
      "settings.release must be a JSON object. Found: null. Set settings.release to an object, or remove it from the @default value.",
    ],
    [
      "an array for a required nested struct",
      "test.ReleaseHolder",
      { release: [] },
      "settings.release must be a JSON object. Found: []. Set settings.release to an object, or remove @default.",
    ],
  ])("rejects a struct value with %s", (_label, fqn, value, message) => {
    expect(() =>
      discoverOption({
        name: "settings",
        type: { fqn },
        docs: { default: JSON.stringify(value) },
      }),
    ).toThrow(new Error(message));
  });

  test("struct errors name the @pjnew tag when it sets the value", () => {
    expect(() =>
      discoverOption({
        name: "settings",
        optional: true,
        type: { fqn: "test.JavaPackageInfo" },
        docs: { custom: { pjnew: JSON.stringify({ groupID: "com.example" }) } },
      }),
    ).toThrow(
      new Error(
        'settings has unknown property "groupID". Remove "groupID" from the @pjnew value.',
      ),
    );
  });

  test("accepts a struct value that sets inherited and own required properties", () => {
    const value = { version: "1.0.0", channel: "stable" };
    const option = discoverOption({
      name: "settings",
      type: { fqn: "test.ReleaseInfo" },
      docs: { default: JSON.stringify(value) },
    });

    expect(JSON.parse(option.initialValue!)).toEqual(value);
  });

  test("accepts a JSON object default for a required struct option", () => {
    const option = discoverOption({
      name: "javaPackage",
      docs: { default: '{"groupId":"com.example","artifactId":"demo"}' },
      type: { fqn: "test.JavaPackageInfo" },
    });

    expect(option.initialValue).toBe(
      '{"groupId":"com.example","artifactId":"demo"}',
    );
    expect(JSON.parse(option.initialValue!)).toEqual({
      groupId: "com.example",
      artifactId: "demo",
    });
    expect(option.jsonLike).toBe(true);
  });

  test.each([
    [
      "nested object",
      '{"groupId":"com.example","nested":{"enabled":true,"tags":["a","b"]}}',
      { groupId: "com.example", nested: { enabled: true, tags: ["a", "b"] } },
    ],
    ["empty object", "{}", {}],
  ])("accepts %s for a required struct option", (_label, raw, expected) => {
    const option = discoverOption({
      name: "javaPackage",
      docs: { default: raw },
      type: { fqn: "test.JavaPackageInfo" },
    });

    expect(JSON.parse(option.initialValue!)).toEqual(expected);
  });

  test.each([
    ["malformed JSON", "{invalid}"],
    ["descriptive prose", "- default options"],
    ["null", "null"],
    ["empty array", "[]"],
    ["non-empty array", '["a"]'],
    ["string scalar", '"com.example"'],
    ["number scalar", "42"],
    ["boolean scalar", "true"],
  ])("rejects %s for a required struct option", (_label, raw) => {
    expect(() =>
      discoverOption({
        name: "javaPackage",
        docs: { default: raw },
        type: { fqn: "test.JavaPackageInfo" },
      }),
    ).toThrow(
      new Error(
        `Option "javaPackage": @default must be a JSON object that sets every required property. Found: ${raw}. Alternatively, make the option optional and use @pjnew.`,
      ),
    );
  });

  test.each([
    ["class", "test.SomeClass"],
    ["behavioral interface", "test.BehavioralInterface"],
    ["enum", "test.SomeEnum"],
  ])("rejects %s as an unsupported type for @default", (_label, fqn) => {
    expect(() =>
      discoverOption({
        name: "myOption",
        docs: { default: "{}" },
        type: { fqn },
      }),
    ).toThrow(
      /must use primitive types \(string, number and boolean\), a primitive array, or a struct\..*Remove @default from "myOption", or make "myOption" optional\./,
    );
  });

  test("tells the author to remove an unsupported @pjnew", () => {
    expect(() =>
      discoverOption({
        name: "myOption",
        docs: { custom: { pjnew: "MyEnum.FOO" } },
        type: { fqn: "test.SomeEnum" },
      }),
    ).toThrow(/Remove @pjnew from "myOption"\.$/);
  });

  test("treats optional struct @default as documentation-only", () => {
    const descriptive = discoverOption({
      name: "javaPackage",
      optional: true,
      docs: { default: "- default options" },
      type: { fqn: "test.JavaPackageInfo" },
    });
    expect(descriptive.default).toBe("- default options");
    expect(descriptive.initialValue).toBeUndefined();

    const jsonDefault = discoverOption({
      name: "javaPackage",
      optional: true,
      docs: { default: '{"groupId":"com.example","artifactId":"demo"}' },
      type: { fqn: "test.JavaPackageInfo" },
    });
    expect(jsonDefault.initialValue).toBeUndefined();
  });

  test("validates @pjnew on optional struct options", () => {
    const option = discoverOption({
      name: "javaPackage",
      optional: true,
      docs: {
        default: "- default options",
        custom: { pjnew: '{"groupId":"com.example","artifactId":"demo"}' },
      },
      type: { fqn: "test.JavaPackageInfo" },
    });
    expect(JSON.parse(option.initialValue!)).toEqual({
      groupId: "com.example",
      artifactId: "demo",
    });

    expect(() =>
      discoverOption({
        name: "javaPackage",
        optional: true,
        docs: {
          custom: { pjnew: "[]" },
        },
        type: { fqn: "test.JavaPackageInfo" },
      }),
    ).toThrow(
      new Error(
        'Option "javaPackage": @pjnew must be a JSON object that sets every required property. Found: [].',
      ),
    );
  });
});

function throwIfNotRenderable(option: inventory.InventoryProjectOption) {
  return (
    option.default === undefined ||
    option.default === "undefined" ||
    option.default.startsWith("$") ||
    option.default.startsWith("-") ||
    option.default.startsWith(option.simpleType) ||
    JSON.parse(option.default)
  );
}
