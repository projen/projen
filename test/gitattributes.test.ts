import type { SynthOutput } from "./util";
import { TestProject, withProjectDir } from "./util";
import { Testing } from "../src";
import { EndOfLine } from "../src/gitattributes";

describe("GitAttributesFile", () => {
  const retrieveLines = (snap: SynthOutput): string[] => {
    return snap[".gitattributes"]
      .split("\n")
      .map((line: string) => line.trim());
  };

  test("should set endOfLine to LF by default", async () => {
    await withProjectDir(async (outdir) => {
      // The TestProject already contains a .gitattributes file
      const project = new TestProject({
        outdir,
      });

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("* text=auto eol=lf");
    });
  });

  test("does not at the endOfLine configuration when disabled", async () => {
    await withProjectDir(async (outdir) => {
      // The TestProject already contains a .gitattributes file
      const project = new TestProject({
        outdir,
        gitOptions: {
          endOfLine: EndOfLine.NONE,
        },
      });

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).not.toContain("* text=auto eol=lf");
    });
  });

  test("applies the endOfLine option when defined", async () => {
    await withProjectDir(async (outdir) => {
      // The TestProject already contains a .gitattributes file
      const project = new TestProject({
        outdir,
        gitOptions: {
          endOfLine: EndOfLine.CRLF,
        },
      });

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("* text=auto eol=crlf");
    });
  });

  test("should add attributes to files", async () => {
    await withProjectDir(async (outdir) => {
      // The TestProject already contains a .gitattributes file
      const project = new TestProject({
        outdir,
      });

      project.gitattributes.addAttributes("*.txt", "text");
      project.gitattributes.addAttributes("*.md", "text", "markdown");

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("*.md text markdown");
      expect(lines).toContain("*.txt text");
    });
  });

  test("should remove all attributes when none specified", async () => {
    await withProjectDir(async (outdir) => {
      const project = new TestProject({
        outdir,
      });

      project.gitattributes.addAttributes("*.txt", "text");
      project.gitattributes.addAttributes("*.md", "text", "markdown");
      project.gitattributes.removeAttributes("*.txt");

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("*.md text markdown");
      expect(lines).not.toContain("*.txt text");
    });
  });

  test("should remove a single attribute when specified", async () => {
    await withProjectDir(async (outdir) => {
      const project = new TestProject({
        outdir,
      });

      const attributeToRemove = "linguist-generated";
      project.gitattributes.addAttributes("*.txt", "text", attributeToRemove);
      project.gitattributes.removeAttributes("*.txt", attributeToRemove);

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("*.txt text");
    });
  });

  test("should remove the mapping when no attributes left", async () => {
    await withProjectDir(async (outdir) => {
      const project = new TestProject({
        outdir,
      });

      const attributesToRemove = ["text", "linguist-generated"];
      project.gitattributes.addAttributes("*.txt", ...attributesToRemove);
      project.gitattributes.removeAttributes("*.txt", ...attributesToRemove);

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).not.toContain("*.txt");
    });
  });

  test("should leave mapping unchanged when non-existent attributes are removed", async () => {
    await withProjectDir(async (outdir) => {
      const project = new TestProject({
        outdir,
      });

      project.gitattributes.addAttributes(
        "*.txt",
        "text",
        "linguist-generated",
      );
      project.gitattributes.removeAttributes(
        "*.txt",
        "some-attribute-1",
        "some-attribute-2",
      );

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("*.txt text linguist-generated");
    });
  });

  test("should do nothing when trying to remove attributes from a non-existent mapping", async () => {
    await withProjectDir(async (outdir) => {
      const project = new TestProject({
        outdir,
      });

      project.gitattributes.removeAttributes("foobar", "linguist-generated");

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).not.toContain("foobar");
    });
  });

  test("should add a LFS pattern", async () => {
    await withProjectDir(async (outdir) => {
      // The TestProject already contains a .gitattributes file
      const project = new TestProject({
        outdir,
      });

      project.gitattributes.addLfsPattern("*.bin");

      const snap = Testing.snapshot(project).text;
      const lines = retrieveLines(snap);

      expect(lines).toContain("*.bin filter=lfs diff=lfs merge=lfs -text");
    });
  });

  test("should have LFS patterns", () => {
    // The TestProject already contains a .gitattributes file
    const project = new TestProject();
    project.gitattributes.addLfsPattern("*.bin");

    expect(project.gitattributes.hasLfsPatterns).toBe(true);
  });

  test("should have default end of line character", () => {
    // The TestProject already contains a .gitattributes file
    const project = new TestProject();
    expect(project.gitattributes.endOfLine).toBe(EndOfLine.LF);
  });
});

describe("annotateGenerated", () => {
  test("uses normalized paths", () => {
    const project = new TestProject();
    project.annotateGenerated("\\some\\windows\\like\\path");

    const lines = Testing.snapshot(project).text[".gitattributes"].split("\n");

    expect(lines).toContain("/some/windows/like/path linguist-generated");
  });
});

test("the * line comes first, so a pattern that sorts before it can override it", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  project.gitattributes.addLfsPattern("_assets/**");
  project.gitattributes.addAttributes(".devcontainer/*.cmd", "eol=crlf");

  // THEN
  const lines = Testing.snapshot(project)
    .text[".gitattributes"].split("\n")
    .filter((line: string) => line && !line.startsWith("#"));
  expect(lines[0]).toEqual("* text=auto eol=lf");
  expect(lines).toContain("_assets/** filter=lfs diff=lfs merge=lfs -text");
  expect(lines).toContain(".devcontainer/*.cmd eol=crlf");
});
