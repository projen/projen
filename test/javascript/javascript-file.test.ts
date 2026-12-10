import { PROJEN_MARKER } from "../../src/common";
import { JavaScriptFile } from "../../src/javascript/private/javascript-file";
import { synthSnapshot, TestProject } from "../util";

test("adds a marker before the content lines by default", () => {
  const project = new TestProject();
  const lines = ["const answer = 42;", "module.exports = answer;"];
  new JavaScriptFile(project, "example.js", { lines });

  expect(synthSnapshot(project)["example.js"].split("\n")).toEqual([
    `// ${PROJEN_MARKER}. To modify, edit .projenrc.js and run "npx projen".`,
    ...lines,
  ]);
});

test("omits the marker when explicitly disabled", () => {
  const project = new TestProject();
  new JavaScriptFile(project, "example.js", {
    marker: false,
    lines: ["module.exports = 42;"],
  });

  expect(synthSnapshot(project)["example.js"]).toBe("module.exports = 42;");
});

test("omits the marker when ejecting", () => {
  const previous = process.env.PROJEN_EJECTING;
  try {
    process.env.PROJEN_EJECTING = "true";
    const project = new TestProject();
    new JavaScriptFile(project, "example.js", {
      lines: ["module.exports = 42;"],
    });

    expect(synthSnapshot(project)["example.js"]).toBe("module.exports = 42;");
  } finally {
    if (previous === undefined) {
      delete process.env.PROJEN_EJECTING;
    } else {
      process.env.PROJEN_EJECTING = previous;
    }
  }
});
