import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { execProjenCLI, TestProject, withProjectDir } from "./util";
import { SnapshotParser, Testing } from "../src";
import { JavaProject } from "../src/java";
import { git } from "../src/util/exec";
import { ReleasableCommits, Version } from "../src/version";

describe("Version", () => {
  test("Changes to bump's env should not affect unbump and vice-versa", () => {
    // GIVEN
    const project = new TestProject();
    const version = new Version(project, {
      versionInputFile: "VERSION",
      artifactsDirectory: "artifacts",
    });

    // WHEN
    version.bumpTask.env("STEP_NAME", "bump");
    version.unbumpTask.env("STEP_NAME", "unbump");

    // THEN
    expect(version.bumpTask.envVars.STEP_NAME).toEqual("bump");
    expect(version.unbumpTask.envVars.STEP_NAME).toEqual("unbump");
  });
});

describe("with JavaProject", () => {
  test("version component can be used", () => {
    const p = new JavaProject({
      name: "test-project",
      version: "1.0.0",
      groupId: "io.github.cdklabs",
      artifactId: "projen",
    });

    new Version(p, {
      versionInputFile: "pom.xml",
      artifactsDirectory: "dist",
      bumpPackage: "foobar-bump",
    });

    const snap = Testing.snapshot(p, {
      parsers: { "pom.xml": SnapshotParser.TEXT },
    });
    const pom = snap["pom.xml"];
    const tasks = snap[".projen/tasks.json"];

    // should not be in the pom file
    expect(pom).not.toContain("foobar-bump");

    // but should be in the task environment
    expect(tasks).toMatchObject({
      tasks: {
        bump: {
          env: {
            BUMP_PACKAGE: "foobar-bump",
          },
        },
      },
    });
  });
});

describe("bump task", () => {
  test("will bump if last commit is not a tag", async () => {
    await withProjectDir(async (projectdir) => {
      const project = new TestProject({
        outdir: projectdir,
      });
      new Version(project, {
        versionInputFile: "package.json",
        artifactsDirectory: "dist",
      });

      project.synth();

      const result = await testBumpTask({
        workdir: project.outdir,
        commits: [
          { message: "chore(release): v0.1.0", tag: "v0.1.0" },
          { message: "new change" },
        ],
      });

      expect(result.version).toEqual("0.1.1");
    });
  });

  test("will not bump if last commit is a tag", async () => {
    await withProjectDir(async (projectdir) => {
      const project = new TestProject({
        outdir: projectdir,
      });
      new Version(project, {
        versionInputFile: "package.json",
        artifactsDirectory: "dist",
      });

      project.synth();

      // Bump the first time to generate the initial version
      let result = await testBumpTask({
        workdir: project.outdir,
        commits: [
          { message: "chore(release): v0.1.0", tag: "v0.1.0" },
          { message: "new change" },
        ],
      });

      // Bump again to see if the version is the same
      result = await testBumpTask({
        workdir: project.outdir,
      });

      expect(result.version).toEqual("0.1.1");
    });
  });

  test("can invoke a shell command to come up with the next version", async () => {
    await withProjectDir(async (projectdir) => {
      const project = new TestProject({
        outdir: projectdir,
      });
      new Version(project, {
        versionInputFile: "package.json",
        artifactsDirectory: "dist",
        nextVersionCommand: "echo major",
      });

      project.synth();

      const result = await testBumpTask({
        workdir: project.outdir,
        commits: [
          { message: "chore(release): v0.1.0", tag: "v0.1.0" },
          { message: "new change" },
        ],
      });

      expect(result.version).toEqual("1.0.0");
    });
  });

  test.each([
    ["1.2.3", "fix: new change", "1.2.4", "all", "patch"],
    ["1.2.3", "feat: new change", "1.3.0", "all", "minor"],
    ["1.2.3", "feat!: new change", "2.0.0", "all", "major"],
    // For chore
    ["1.2.3", "chore: some build thing", "1.2.4", "all", "patch"],
    ["1.2.3", "chore: some build thing", "1.2.3", "featsFixes", "none"],
  ] as const)(
    "starting with version %p, message %p leads to version %p if we are releasing %s (bump type %p)",
    async (
      mostRecentRelease,
      commitMessage,
      expectedVersion,
      releasable: "all" | "featsFixes",
      expectedBump,
    ) => {
      await withProjectDir(async (projectdir) => {
        const project = new TestProject({
          outdir: projectdir,
        });
        new Version(project, {
          versionInputFile: "package.json",
          artifactsDirectory: "dist",
          // Assert that the SUGGESTED_BUMP field has the right value, or we fail the command (and the test will fail)
          nextVersionCommand: `bash -c '[ $SUGGESTED_BUMP = ${expectedBump} ] || exit 1'`,
          releasableCommits:
            releasable === "all"
              ? ReleasableCommits.everyCommit()
              : ReleasableCommits.featuresAndFixes(),
        });

        project.synth();

        const result = await testBumpTask({
          workdir: project.outdir,
          commits: [
            {
              message: `chore(release): v${mostRecentRelease}`,
              tag: `v${mostRecentRelease}`,
            },
            { message: commitMessage },
          ],
        });

        expect(result.version).toEqual(expectedVersion);
      });
    },
  );

  test("if there are 0 commits but the version script outputs a version, bump anyway", async () => {
    await withProjectDir(async (projectdir) => {
      const project = new TestProject({
        outdir: projectdir,
      });
      new Version(project, {
        versionInputFile: "package.json",
        artifactsDirectory: "dist",
        nextVersionCommand: "echo 9.9.9",
      });

      project.synth();

      // Run with no new commits since last release
      const result = await testBumpTask({
        workdir: project.outdir,
        commits: [
          // projen will fully skip the 'bump' task if the most recent commit contains the text "chore(release):",
          // so name this commit something else.
          { message: "release: v0.1.0", tag: "v0.1.0" },
        ],
      });

      expect(result.version).toEqual("9.9.9");
    });
  });

  test("throws an error if the bump command output is not valid", async () => {
    await withProjectDir(async (projectdir) => {
      const project = new TestProject({
        outdir: projectdir,
      });
      new Version(project, {
        versionInputFile: "package.json",
        artifactsDirectory: "dist",
        nextVersionCommand: "echo banana",
      });

      project.synth();

      // The exception tested here does not contain the error message, that
      // gets printed to stderr. We can't assert on it, but users will see it.
      await expect(
        testBumpTask({
          workdir: project.outdir,
          commits: [
            { message: "chore(release): v0.1.0", tag: "v0.1.0" },
            { message: "new change" },
          ],
        }),
      ).rejects.toThrow(/Command failed/);
    });
  });
});

async function testBumpTask(
  opts: {
    workdir?: string;
    commits?: { message: string; tag?: string; path?: string }[];
  } = {},
) {
  const workdir = opts.workdir ?? mkdtempSync(join(tmpdir(), "bump-test-"));

  const run = (args: string[]) => git.run(args, { cwd: workdir });

  // Initialize a git repository
  run(["init", "-b", "main"]);
  run(["config", "user.email", "you@example.com"]);
  run(["config", "user.name", "Your Name"]);
  run(["config", "commit.gpgsign", "false"]);
  run(["config", "tag.gpgsign", "false"]);

  const commit = (message: string, path: string = "dummy.txt") => {
    const filePath = join(workdir, path);
    mkdirSync(dirname(filePath), { recursive: true });
    writeFileSync(filePath, message);
    run(["add", "."]);
    run(["commit", "-F", filePath]);
  };

  commit("initial commit");

  for (const c of opts.commits ?? []) {
    commit(c.message, c.path);
    if (c.tag) {
      run(["tag", c.tag]);
    }
  }

  // Bump the version
  await execProjenCLI(workdir, ["bump"]);

  return {
    version: JSON.parse(readFileSync(join(workdir, "package.json"), "utf-8"))
      .version,
    changelog: readFileSync(join(workdir, "dist/changelog.md"), "utf8"),
    bumpfile: readFileSync(join(workdir, "dist/version.txt"), "utf8"),
    tag: readFileSync(join(workdir, "dist/releasetag.txt"), "utf8"),
    workdir,
  };
}
