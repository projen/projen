import { readFileSync } from "fs";
import { mkdtemp, TestProject } from "./util";
import { JsonFile, Testing, TextFile } from "../src";
import { PROJEN_MARKER } from "../src/common";
import { ProjenrcTs } from "../src/typescript";

afterEach(() => jest.restoreAllMocks());

test("empty file", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  new TextFile(project, "hello/foo.txt");

  // THEN
  const output = Testing.snapshot(project).text["hello/foo.txt"];
  expect(output).toEqual("");
});

test("initialized with some lines", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  const file = new TextFile(project, "boom/boom/bam.txt", {
    lines: ["line1", "line2", "line3"],
  });

  // THEN
  const output = Testing.snapshot(project).text["boom/boom/bam.txt"];
  expect(file.marker).toBeUndefined();
  expect(output).toEqual(["line1", "line2", "line3"].join("\n"));
});

test("addLine() can add lines later", () => {
  // GIVEN
  const project = new TestProject();
  const tf = new TextFile(project, "hello-world.txt", {
    lines: ["line1", "line2"],
  });

  // WHEN
  tf.addLine("hey there");
  tf.addLine("you too");

  // THEN
  const output = Testing.snapshot(project).text["hello-world.txt"];
  expect(output).toEqual(["line1", "line2", "hey there", "you too"].join("\n"));
});

test.each([
  { marker: false },
  { marker: false, markerCommentPrefix: "//" },
  { markerCommentPrefix: "//" },
])("omits the marker with %j", (options) => {
  const project = new TestProject();
  const file = new TextFile(project, "file.txt", {
    ...options,
    lines: ["body"],
  });

  expect(file.marker).toBeUndefined();
  expect(Testing.snapshot(project).text[file.path]).toBe("body");
});

test.each([
  [undefined, "# "],
  ["//", "// "],
  ["--", "-- "],
  ["", ""],
])(
  "prepends the marker with comment prefix %p",
  (markerCommentPrefix, prefix) => {
    const project = new TestProject();
    const file = new TextFile(project, "file.txt", {
      marker: true,
      markerCommentPrefix,
      lines: ["first", "second"],
    });

    expect(file.marker).toContain(PROJEN_MARKER);
    expect(Testing.snapshot(project).text[file.path]).toBe(
      `${prefix}${file.marker}\nfirst\nsecond`,
    );
  },
);

test("an empty marked file contains only the marker line", () => {
  const project = new TestProject();
  const file = new TextFile(project, "file.txt", { marker: true });

  expect(Testing.snapshot(project).text[file.path]).toBe(`# ${file.marker}`);
});

test("ejecting omits the marker", () => {
  jest.replaceProperty(process, "env", {
    ...process.env,
    PROJEN_EJECTING: "true",
  });
  const project = new TestProject();
  const file = new TextFile(project, "file.txt", {
    marker: true,
    markerCommentPrefix: "//",
    lines: ["body"],
  });

  expect(file.marker).toBeUndefined();
  expect(Testing.snapshot(project).text[file.path]).toBe("body");
});

test("resolves the projenrc and command at synthesis", () => {
  const project = new TestProject({ projenCommand: "node gen.js" });
  const file = new TextFile(project, "file.txt", { marker: true });
  new ProjenrcTs(project);

  expect(Testing.snapshot(project).text[file.path]).toBe(
    `# ${PROJEN_MARKER}. To modify, edit .projenrc.ts and run "node gen.js".`,
  );
});

test("repeated synthesis emits the marker once", () => {
  jest.replaceProperty(process, "env", {
    ...process.env,
    PROJEN_DISABLE_POST: "true",
  });
  const project = new TestProject({ outdir: mkdtemp() });
  const file = new TextFile(project, "file.txt", {
    marker: true,
    lines: ["body"],
  });

  project.synth();
  project.synth();

  expect(readFileSync(file.absolutePath, "utf8")).toBe(
    `# ${file.marker}\nbody`,
  );
});

test("JsonFile still includes its marker by default", () => {
  const project = new TestProject();
  new JsonFile(project, "file.json", { obj: { key: "value" } });

  expect(Testing.snapshot(project).files["file.json"]["//"]).toContain(
    PROJEN_MARKER,
  );
});
