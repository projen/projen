import { readFileSync } from "fs";
import { Testing } from "../../src";
import { PROJEN_MARKER } from "../../src/common";
import { JavaScriptFile } from "../../src/javascript/private/javascript-file";
import { ProjenrcTs } from "../../src/typescript";
import { mkdtemp, TestProject } from "../util";

afterEach(() => jest.restoreAllMocks());

test("adds a single // marker before the content lines by default", () => {
  const project = new TestProject();
  const lines = ["const answer = 42;", "module.exports = answer;"];
  const file = new JavaScriptFile(project, "example.js", { lines });

  expect(file.marker).toContain(PROJEN_MARKER);
  const content = Testing.snapshot(project).text["example.js"];
  expect(content.split("\n")).toEqual([
    `// ${PROJEN_MARKER}. To modify, edit .projenrc.js and run "npx projen".`,
    ...lines,
  ]);
  expect(content.match(new RegExp(PROJEN_MARKER, "g"))).toHaveLength(1);
});

test("omits the marker when explicitly disabled", () => {
  const project = new TestProject();
  const file = new JavaScriptFile(project, "example.js", {
    marker: false,
    lines: ["module.exports = 42;"],
  });

  expect(file.marker).toBeUndefined();
  expect(Testing.snapshot(project).text["example.js"]).toBe(
    "module.exports = 42;",
  );
});

test("omits the marker when ejecting", () => {
  jest.replaceProperty(process, "env", {
    ...process.env,
    PROJEN_EJECTING: "true",
  });
  const project = new TestProject();
  const file = new JavaScriptFile(project, "example.js", {
    lines: ["module.exports = 42;"],
  });

  expect(file.marker).toBeUndefined();
  expect(Testing.snapshot(project).text["example.js"]).toBe(
    "module.exports = 42;",
  );
});

test("resolves late-registered ProjenrcTs and custom projenCommand at synthesis", () => {
  const project = new TestProject({ projenCommand: "node gen.js" });
  new JavaScriptFile(project, "example.js", {
    lines: ["module.exports = 42;"],
  });
  new ProjenrcTs(project);

  expect(Testing.snapshot(project).text["example.js"]).toBe(
    `// ${PROJEN_MARKER}. To modify, edit .projenrc.ts and run "node gen.js".\nmodule.exports = 42;`,
  );
});

test("repeated synthesis emits the marker once", () => {
  jest.replaceProperty(process, "env", {
    ...process.env,
    PROJEN_DISABLE_POST: "true",
  });
  const project = new TestProject({ outdir: mkdtemp() });
  const file = new JavaScriptFile(project, "example.js", {
    lines: ["module.exports = 42;"],
  });

  project.synth();
  project.synth();

  expect(readFileSync(file.absolutePath, "utf8")).toBe(
    `// ${file.marker}\nmodule.exports = 42;`,
  );
});
