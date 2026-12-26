import { Project, Testing } from "../../src";
import type { JobStep } from "../../src/github/workflows-model";
import { JobPermission } from "../../src/github/workflows-model";
import { NodeProject } from "../../src/javascript";
import {
  Publisher,
  Release,
  ReleaseTrigger,
  CodeArtifactAuthProvider,
} from "../../src/release";
import { CHANGES_SINCE_LAST_RELEASE } from "../../src/version";
import { TestProject } from "../util";

describe("Single Project", () => {
  test("skips release preparation when the latest commit is a release commit", () => {
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    expect(
      Testing.snapshot(project).files[".projen/tasks.json"].tasks.release
        .condition,
    ).toBe(CHANGES_SINCE_LAST_RELEASE);
  });

  test("minimal", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("with tasks array", () => {
    // GIVEN
    const project = new TestProject();
    const task1 = project.addTask("task1");
    const task2 = project.addTask("task2");

    // WHEN
    new Release(project, {
      tasks: [task1, task2],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    const outdir = Testing.snapshot(project).files;
    const tasks = outdir[".projen/tasks.json"];
    expect(tasks.tasks.release.steps).toContainEqual({ spawn: "task1" });
    expect(tasks.tasks.release.steps).toContainEqual({ spawn: "task2" });
  });

  test("throws error when neither task nor tasks provided", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN/THEN
    expect(() => {
      new Release(project, {
        versionFile: "version.json",
        branch: "main",
        artifactsDirectory: "dist",
      } as any);
    }).toThrow("'tasks' must be provided");
  });

  test.each(["../dist", "/tmp/dist", "."])(
    "throws when artifactsDirectory (%s) is not inside the project directory",
    (artifactsDirectory) => {
      // GIVEN
      const project = new TestProject();

      // WHEN/THEN - the release task runs `rm -fr` on this directory
      expect(() => {
        new Release(project, {
          tasks: [project.buildTask],
          versionFile: "version.json",
          branch: "main",
          artifactsDirectory,
        });
      }).toThrow(/artifactsDirectory must be/);
    },
  );

  test("with major version filter", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "10.x",
      majorVersion: 10,
      releaseWorkflowName: "release",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toBeDefined();
    expect(outdir).toMatchSnapshot();
  });

  test("with release tag prefix", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "10.x",
      majorVersion: 10,
      releaseTagPrefix: "prefix/",
      releaseWorkflowName: "release",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toBeDefined();
    expect(outdir).toMatchSnapshot();
  });

  test("with bumpPackage", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "10.x",
      artifactsDirectory: "dist",
      bumpPackage: "MY-BUMP",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    expect(outdir[".projen/tasks.json"].tasks.bump.env.BUMP_PACKAGE).toEqual(
      "MY-BUMP",
    );
  });

  test("with nextVersionCommand", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "10.x",
      artifactsDirectory: "dist",
      nextVersionCommand: "NEXT-VERSION-COMMAND",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    expect(
      outdir[".projen/tasks.json"].tasks["bump:next-version"].steps[0].exec,
    ).toEqual("NEXT-VERSION-COMMAND");
    expect(
      outdir[".projen/tasks.json"].tasks.bump.steps.some(
        (s: any) =>
          s.spawn === "bump:next-version" && s.outputEnv === "BUMP_TYPE",
      ),
    ).toBe(true);
  });

  test("nextVersionCommand and minMajorVersion do not go together", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    expect(() => {
      new Release(project, {
        tasks: [project.buildTask],
        versionFile: "version.json",
        branch: "10.x",
        artifactsDirectory: "dist",
        nextVersionCommand: "NEXT-VERSION-COMMAND",
        minMajorVersion: 10,
      });
    }).toThrow(
      /minMajorVersion and nextVersionCommand cannot be used together/,
    );
  });

  test("addBranch() can be used for additional release branches", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.addBranch("2.x", { majorVersion: 2 });
    release.addBranch("10.x", { majorVersion: 10 });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toBeDefined();
    expect(outdir[".github/workflows/release-2.x.yml"]).toBeDefined();
    expect(outdir[".github/workflows/release-10.x.yml"]).toBeDefined();
    expect(outdir).toMatchSnapshot();
  });

  test('if multiple branches are defined, the default branch requires a "majorVersion"', () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    const addBranch = () => release.addBranch("2.x", { majorVersion: 2 });

    // THEN
    expect(addBranch).toThrow(
      /you must specify \"majorVersion\" for the default branch when adding multiple release branches/,
    );
  });

  test("publisher (defaults)", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true,
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToGo();
    release.publisher.publishToMaven();
    release.publisher.publishToNpm();
    release.publisher.publishToNuget();
    release.publisher.publishToPyPi();

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toMatchSnapshot();
    expect(outdir[".projen/tasks.json"]).toMatchSnapshot();
  });

  test("publishers are added as jobs to all release workflows", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.addBranch("2.x", { majorVersion: 2 });
    release.publisher.publishToNpm();

    // THEN
    const outdir = Testing.snapshot(project).files;
    const wf1 = outdir[".github/workflows/release.yml"];
    expect(wf1).toMatchObject({
      on: { push: { branches: ["main"] } },
      jobs: {
        release: {
          steps: expect.any(Array),
        },
        release_npm: {},
      },
    });
    expect(wf1.jobs.release.steps.length).toBe(7);
    const wf2 = outdir[".github/workflows/release-2.x.yml"];
    expect(wf2).toMatchObject({
      on: { push: { branches: ["2.x"] } },
      jobs: {
        release: {
          steps: expect.any(Array),
        },
        release_npm: {},
      },
    });
    expect(wf2.jobs.release.steps.length).toBe(7);
  });

  test("manual releases do not generate a release workflow", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual(),
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toBeUndefined();
  });

  test("releaseSchedule schedules releases", () => {
    // GIVEN
    const schedule = "0 17 * * *";
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.scheduled({ schedule }),
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const wf1 = outdir[".github/workflows/release.yml"];
    expect(wf1).toMatchObject({
      on: {
        schedule: expect.arrayContaining([{ cron: schedule }]),
      },
    });
    expect(wf1.on).not.toHaveProperty("push");
    expect(wf1.on).toHaveProperty("workflow_dispatch.inputs.dry_run");
  });

  test("continuous release on every push", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.continuous(),
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow.on.push).toEqual({
      branches: ["main"],
    });
  });

  test("continuous release on pushes to certain paths", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.continuous({ paths: ["sub/**"] }),
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow.on.push).toEqual({
      branches: ["main"],
      paths: ["sub/**"],
    });
  });

  test.each([
    { tags: ["v*.*.*"] },
    { tags: ["v*", "!v*-alpha*", "release/**", "v1.0.0-alpha1"] },
  ])("release on push of matching tags $tags only", ({ tags }) => {
    const project = new TestProject();

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.tagged({ tags: [...tags] }),
      publishTasks: true,
      artifactsDirectory: "dist",
    });

    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow.on).toEqual({
      push: { tags },
      workflow_dispatch: {
        inputs: {
          dry_run: {
            description: "Dry run (skip actual publishing)",
            required: false,
            type: "boolean",
          },
        },
      },
    });
  });

  test("tagged releases omit branch filters in every release workflow", () => {
    const project = new TestProject();
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      releaseTrigger: ReleaseTrigger.tagged({ tags: ["v*"] }),
      artifactsDirectory: "dist",
    });
    release.addBranch("2.x", { majorVersion: 2 });

    const outdir = Testing.snapshot(project).files;
    for (const file of ["release.yml", "release-2.x.yml"]) {
      const workflow = outdir[`.github/workflows/${file}`];
      expect(workflow.on.push).toEqual({ tags: ["v*"] });
    }
  });

  test("workflowDispatch only leads to workflow dispatch trigger", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.workflowDispatch(),
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow).toMatchObject({
      on: {
        workflow_dispatch: {},
      },
    });
    expect(Object.keys(workflow.on)).toEqual(["workflow_dispatch"]);
    expect(workflow.on).toHaveProperty("workflow_dispatch.inputs.dry_run");
  });

  test("manual release publish happens after anti-tamper check", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual(),
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const steps: Object[] = outdir[".projen/tasks.json"].tasks.release.steps;
    const antiTamperStepIndex = steps.findIndex(
      (obj: any) => obj.exec === Release.ANTI_TAMPER_CMD,
    );
    const publishGitStepIndex = steps.findIndex(
      (obj: any) => obj.spawn === Publisher.PUBLISH_GIT_TASK_NAME,
    );
    expect(publishGitStepIndex).toBeGreaterThan(antiTamperStepIndex);
  });

  test("manual release with an empty git-push disables pushing", () => {
    // GIVEN
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual({ gitPushCommand: "" }),
      publishTasks: true,
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const steps =
      outdir[".projen/tasks.json"].tasks[Publisher.PUBLISH_GIT_TASK_NAME].steps;
    expect(JSON.stringify(steps)).not.toContain("push");
  });

  test("manual release without a git-push override pushes by default", () => {
    // GIVEN
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual(),
      publishTasks: true,
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const steps =
      outdir[".projen/tasks.json"].tasks[Publisher.PUBLISH_GIT_TASK_NAME].steps;
    expect(steps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          execArgs: ["git", "push", "--follow-tags", "origin", "main"],
        }),
      ]),
    );
  });

  test("manual release with custom git-push", () => {
    // GIVEN
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual({
        gitPushCommand: "git push --follow-tags -o ci.skip origin main",
      }),
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const steps =
      outdir[".projen/tasks.json"].tasks[Publisher.PUBLISH_GIT_TASK_NAME].steps;
    expect(steps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          exec: "git push --follow-tags -o ci.skip origin main",
        }),
      ]),
    );
  });

  test("manual release passes releaseCommitMessageFormat from versionrcOptions", () => {
    // GIVEN
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual(),
      artifactsDirectory: "dist",
      versionrcOptions: {
        releaseCommitMessageFormat: "chore(release): {{currentTag}} [skip ci]",
      },
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const task =
      outdir[".projen/tasks.json"].tasks[Publisher.PUBLISH_GIT_TASK_NAME];
    expect(task.env.RELEASE_COMMIT_MESSAGE_FORMAT).toEqual(
      "chore(release): {{currentTag}} [skip ci]",
    );
  });

  test("manual release does not set a release commit message format by default", () => {
    // GIVEN
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseTrigger: ReleaseTrigger.manual(),
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const task =
      outdir[".projen/tasks.json"].tasks[Publisher.PUBLISH_GIT_TASK_NAME];
    expect(task.env).not.toHaveProperty("RELEASE_COMMIT_MESSAGE_FORMAT");
  });

  test("addJobs() can be used to add arbitrary jobs to the release workflows", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 0,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    release.addBranch("foo", { majorVersion: 4, workflowName: "foo-workflow" });
    release.publisher.publishToPyPi();

    // WHEN
    release.addJobs({
      random_job: {
        runsOn: ["foo"],
        permissions: {
          actions: JobPermission.NONE,
        },
        steps: [],
      },
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("majorVersion can be 0", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "main",
      majorVersion: 0,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toMatchSnapshot();
    expect(outdir[".projen/tasks.json"]).toMatchSnapshot();
  });

  test("minMajorVersion can be 1", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "main",
      minMajorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".projen/tasks.json"]).toMatchSnapshot();
  });

  test("prerelease can be specified per branch", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "main",
      majorVersion: 0,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    release.addBranch("10.x", { majorVersion: 10, prerelease: "pre" });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toMatchSnapshot();
    expect(outdir[".github/workflows/release-10.x.yml"]).toMatchSnapshot();
    expect(outdir[".projen/tasks.json"]).toMatchSnapshot();
  });

  test("github release tolerates an existing release and marks prereleases", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 0,
      artifactsDirectory: "dist",
    });
    release.addBranch("10.x", { majorVersion: 10, prerelease: "pre" });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const mainRun = githubReleaseStepRun(
      outdir[".github/workflows/release.yml"],
    );
    expect(mainRun).toContain("gh release view");
    expect(mainRun).toContain("gh release create");
    expect(mainRun).not.toContain("--prerelease");
    expect(mainRun).not.toContain("--latest");

    const branchRun = githubReleaseStepRun(
      outdir[".github/workflows/release-10.x.yml"],
    );
    expect(branchRun).toContain("--prerelease");
  });

  test.each<[string, boolean | undefined, string | undefined]>([
    ["default", undefined, undefined],
    ["latest", true, "--latest=true"],
    ["not latest", false, "--latest=false"],
  ])(
    "githubReleaseLatest: %s for the default and additional release branches",
    (_name, latest, expectedFlag) => {
      // GIVEN
      const project = new TestProject();

      // WHEN
      new Release(project, {
        tasks: [project.buildTask],
        versionFile: "goo.json",
        branch: "main",
        majorVersion: 1,
        githubReleaseLatest: latest,
        releaseBranches: {
          "2.x": { majorVersion: 2, githubReleaseLatest: latest },
        },
        publishTasks: true,
        artifactsDirectory: "dist",
      });

      // THEN
      const outdir = Testing.snapshot(project).files;
      const releaseSteps = [
        outdir[".github/workflows/release.yml"],
        outdir[".github/workflows/release-2.x.yml"],
      ].map((workflow) =>
        workflow.jobs.release_github.steps.find(
          (step: JobStep) => step.name === "Release",
        ),
      );

      for (const step of releaseSteps) {
        if (expectedFlag) {
          expect(step.run).toContain(expectedFlag);
        } else {
          expect(step.run).not.toContain("--latest");
        }
      }
      const tasks = outdir[".projen/tasks.json"].tasks;
      for (const task of [
        tasks["publish:github"],
        tasks["publish:github:2.x"],
      ]) {
        const releaseCommand = task.steps.find((step: any) =>
          step.exec?.includes("gh release create"),
        );
        if (expectedFlag) {
          expect(releaseCommand.exec).toContain(expectedFlag);
        } else {
          expect(releaseCommand.exec).not.toContain("--latest");
        }
      }
      expect(releaseSteps).toMatchSnapshot();
    },
  );

  test.each<[boolean | undefined, string | undefined]>([
    [undefined, undefined],
    [true, "--latest=true"],
    [false, "--latest=false"],
  ])("Publisher latest: %s", (latest, expectedFlag) => {
    // GIVEN
    const project = new TestProject();
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "main",
      githubRelease: false,
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToGitHubReleases({
      latest,
      changelogFile: "dist/changelog.md",
      releaseTagFile: "dist/releasetag.txt",
      versionFile: "dist/version.txt",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    const releaseStep = workflow.jobs.release_github.steps.find(
      (step: JobStep) => step.name === "Release",
    );
    if (expectedFlag) {
      expect(releaseStep.run).toContain(expectedFlag);
    } else {
      expect(releaseStep.run).not.toContain("--latest");
    }
  });

  test("githubReleaseLatest can differ between branches of the same project", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 2,
      githubReleaseLatest: true,
      artifactsDirectory: "dist",
    });
    release.addBranch("1.x", { majorVersion: 1, githubReleaseLatest: false });

    // THEN
    const outdir = Testing.snapshot(project).files;
    expect(
      githubReleaseStepRun(outdir[".github/workflows/release.yml"]),
    ).toContain("--latest=true");
    expect(
      githubReleaseStepRun(outdir[".github/workflows/release-1.x.yml"]),
    ).toContain("--latest=false");
  });

  test("releaseBranches can be use to define additional branches", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "main",
      majorVersion: 1,
      releaseBranches: {
        "3.x": { majorVersion: 3 },
        next: { majorVersion: 4, prerelease: "pre" },
      },
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("releaseBranches can release fixes to an earlier minor version", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "main",
      majorVersion: 2,
      releaseBranches: {
        "2.0": { majorVersion: 2, minorVersion: 0 },
      },
      artifactsDirectory: "dist",
    });

    // THEN
    const { tasks } = Testing.snapshot(project).files[".projen/tasks.json"];
    expect(tasks["release:2.0"].env).toEqual({
      RELEASE: "true",
      MAJOR: "2",
      MINOR: "0",
    });
  });

  test("releaseBranches can be defined with different tag prefixes to the same major version", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "goo.json",
      branch: "firefox",
      majorVersion: 1,
      releaseWorkflowName: "release-firefox",
      releaseTagPrefix: "firefox/",
      releaseBranches: {
        safari: { majorVersion: 1, tagPrefix: "safari/" },
      },
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("releaseBranches as an array throws an error since type was changed", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    expect(
      () =>
        new Release(project, {
          tasks: [project.buildTask],
          versionFile: "goo.json",
          branch: "main",
          majorVersion: 1,
          releaseBranches: ["10.x", "2.x"] as any,
          artifactsDirectory: "dist",
        }),
    ).toThrow(
      /\"releaseBranches\" is no longer an array. See type annotations/,
    );
  });

  test("github packages are supported by npm, maven, and nuget", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm({
      registry: "npm.pkg.github.com",
    });
    release.publisher.publishToMaven({
      mavenRepositoryUrl: "maven.pkg.github.com",
    });
    release.publisher.publishToNuget({
      nugetServer: "nuget.pkg.github.com",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("can enable issue creation on failed releases with a custom label", () => {
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      releaseFailureIssue: true,
      releaseFailureIssueLabel: "custom-label",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm({
      registry: "npm.pkg.github.com",
    });

    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/release.yml"]).toMatchSnapshot();
  });

  test("AWS CodeArtifact is supported by npm and pypi", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm({
      registry:
        "my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/npm/my_repo/",
    });
    release.publisher.publishToPyPi({
      twineRegistryUrl:
        "my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/pypi/my_repo/",
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("AWS CodeArtifact is supported by npm and pypi with AWS access keys", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm({
      registry:
        "my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/npm/my_repo/",
      codeArtifactOptions: {
        accessKeyIdSecret: "OTHER_AWS_ACCESS_KEY_ID",
        secretAccessKeySecret: "OTHER_AWS_SECRET_ACCESS_KEY",
      },
    });
    release.publisher.publishToPyPi({
      twineRegistryUrl:
        "https://my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/pypi/my_repo/",
      codeArtifactOptions: {
        accessKeyIdSecret: "OTHER_AWS_ACCESS_KEY_ID",
        secretAccessKeySecret: "OTHER_AWS_SECRET_ACCESS_KEY",
      },
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("AWS CodeArtifact is supported with role to assume", () => {
    // GIVEN
    const project = new TestProject();
    const roleArn = "role-arn";

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm({
      registry:
        "my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/npm/my_repo/",
      codeArtifactOptions: {
        roleToAssume: roleArn,
      },
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("AWS CodeArtifact is supported with Github OIDC auth", () => {
    // GIVEN
    const project = new TestProject();
    const roleArn = "role-arn";

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm({
      registry:
        "my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/npm/my_repo/",
      codeArtifactOptions: {
        roleToAssume: roleArn,
        authProvider: CodeArtifactAuthProvider.GITHUB_OIDC,
      },
    });
    release.publisher.publishToPyPi({
      twineRegistryUrl:
        "my-domain-111122223333.d.codeartifact.us-west-2.amazonaws.com/pypi/my_repo/",
      codeArtifactOptions: {
        roleToAssume: roleArn,
        authProvider: CodeArtifactAuthProvider.GITHUB_OIDC,
      },
    });

    // THEN
    const outdir = Testing.snapshot(project).text;
    expect(outdir).toMatchSnapshot();
  });

  test("can be modified with escape hatches", () => {
    // GIVEN
    const project = new TestProject();
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    project
      .github!.tryFindWorkflow("release")!
      .file!.addOverride("jobs.release.env.FOO", "VALUE1");
    project
      .github!.tryFindWorkflow("release")!
      .file!.addOverride("jobs.release_github.env.BAR", "VALUE2");

    // THEN
    const snapshot = Testing.snapshot(project);
    const workflow = snapshot.files[".github/workflows/release.yml"];
    expect(workflow.jobs.release.env.FOO).toEqual("VALUE1");
    expect(workflow.jobs.release_github.env.BAR).toEqual("VALUE2");
    expect(snapshot.text).toMatchSnapshot();
  });

  test("publisher can use custom github runner", () => {
    // GIVEN
    const project = new TestProject({
      githubOptions: {
        workflowRunsOn: ["self-hosted"],
      },
    });

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToGo();
    release.publisher.publishToMaven();
    release.publisher.publishToNpm();
    release.publisher.publishToNuget();
    release.publisher.publishToPyPi();

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    for (let job of Object.keys(workflow.jobs)) {
      expect(workflow.jobs[job]["runs-on"]).toEqual("self-hosted");
    }
  });

  test("release runsOn overrides global workflowRunsOn", () => {
    // GIVEN
    const project = new TestProject({
      githubOptions: {
        workflowRunsOn: ["self-hosted"],
      },
    });

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      runsOn: ["custom-runner"],
      publishTasks: true,
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm();

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    for (let job of Object.keys(workflow.jobs)) {
      expect(workflow.jobs[job]["runs-on"]).toEqual("custom-runner");
    }
  });

  test("release runsOnGroup overrides global workflowRunsOnGroup", () => {
    // GIVEN
    const project = new TestProject({
      githubOptions: {
        workflowRunsOnGroup: {
          group: "Default",
          labels: ["self-hosted", "linux"],
        },
      },
    });

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      runsOnGroup: {
        group: "Custom",
        labels: ["custom-runner"],
      },
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm();

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    for (let job of Object.keys(workflow.jobs)) {
      expect(workflow.jobs[job]["runs-on"]).toEqual({
        group: "Custom",
        labels: ["custom-runner"],
      });
    }
  });

  test("release falls back to global workflowRunsOn when runsOn not set", () => {
    // GIVEN
    const project = new TestProject({
      githubOptions: {
        workflowRunsOn: ["self-hosted"],
      },
    });

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow.jobs.release["runs-on"]).toEqual("self-hosted");
  });

  test("deprecated workflowRunsOn on ReleaseOptions still works", () => {
    // GIVEN
    const project = new TestProject();

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      workflowRunsOn: ["self-hosted"],
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow.jobs.release["runs-on"]).toEqual("self-hosted");
  });

  test("explicit runsOn overrides deprecated workflowRunsOn", () => {
    // GIVEN
    const project = new TestProject();

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      workflowRunsOn: ["self-hosted"],
      runsOn: ["custom-runner"],
      artifactsDirectory: "dist",
    });

    // THEN
    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];
    expect(workflow.jobs.release["runs-on"]).toEqual("custom-runner");
  });

  test("ability to add post release steps in release workflow with publishToGitHubReleases", () => {
    // GIVEN
    const project = new TestProject({});

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    release.publisher.publishToGitHubReleases({
      postPublishSteps: [
        {
          name: "Add additional content",
          run: `gh release upload $(cat dist/releasetag.txt) 'dist/js/example-*.tgz'`,
        },
      ],
      changelogFile: "changelog.md",
      releaseTagFile: "releasetag.txt",
      versionFile: "version.txt",
    });

    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];

    // Expect the last element to be the post step added
    const githubReleaseJobSteps = workflow.jobs.release_github
      .steps as Array<JobStep>;
    expect(githubReleaseJobSteps[githubReleaseJobSteps.length - 1]).toEqual({
      id: "add_additional_content",
      name: "Add additional content",
      run: `gh release upload $(cat dist/releasetag.txt) 'dist/js/example-*.tgz'`,
    });
  });

  test("ability to add post release steps in release workflow with addGitHubPostPublishingSteps", () => {
    // GIVEN
    const project = new TestProject({});

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    release.publisher.addGitHubPostPublishingSteps({
      name: "Add additional content",
      run: `gh release upload $(cat dist/releasetag.txt) 'dist/js/example-*.tgz'`,
    });

    const outdir = Testing.snapshot(project).files;
    const workflow = outdir[".github/workflows/release.yml"];

    // Expect the last element to be the post step added
    const githubReleaseJobSteps = workflow.jobs.release_github
      .steps as Array<JobStep>;
    expect(githubReleaseJobSteps[githubReleaseJobSteps.length - 1]).toEqual({
      id: "add_additional_content",
      name: "Add additional content",
      run: `gh release upload $(cat dist/releasetag.txt) 'dist/js/example-*.tgz'`,
    });
  });

  describe("npmDistTag", () => {
    test("determines npm dist-tag used in the workflow", () => {
      // GIVEN
      const project = new TestProject();

      // WHEN
      const release = new Release(project, {
        releaseBranches: {
          "main-3": { majorVersion: 3, npmDistTag: "latest-3" },
        },
        branch: "main",
        majorVersion: 1,
        tasks: [project.buildTask],
        versionFile: "version.json",
        publishTasks: true, // to increase coverage
        artifactsDirectory: "dist",
      });

      release.publisher.publishToNpm();

      // THEN
      const files = Testing.snapshot(project).files;
      const main = files[".github/workflows/release.yml"];
      const main3 = files[".github/workflows/release-main-3.yml"];
      expect(main.jobs.release_npm.steps[3].env).toStrictEqual({
        NPM_DIST_TAG: "latest",
        NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
        PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
      });
      expect(main3.jobs.release_npm.steps[3].env).toStrictEqual({
        NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
        NPM_DIST_TAG: "latest-3",
        PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
      });
    });

    test("the dist-tag for the default branch is set at the root", () => {
      // GIVEN
      const project = new TestProject();

      // WHEN
      const release = new Release(project, {
        releaseBranches: {
          "main-3": { majorVersion: 3, npmDistTag: "latest-3" },
        },
        branch: "main",
        majorVersion: 1,
        npmDistTag: "main-tag",
        tasks: [project.buildTask],
        versionFile: "version.json",
        publishTasks: true, // to increase coverage
        artifactsDirectory: "dist",
      });

      release.publisher.publishToNpm();

      // THEN
      const files = Testing.snapshot(project).files;
      const main = files[".github/workflows/release.yml"];
      const main3 = files[".github/workflows/release-main-3.yml"];
      expect(main.jobs.release_npm.steps[3].env).toStrictEqual({
        NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
        NPM_DIST_TAG: "main-tag",
        PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
      });
      expect(main3.jobs.release_npm.steps[3].env).toStrictEqual({
        NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
        NPM_DIST_TAG: "latest-3",
        PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
      });
    });
  });

  test("if npmProvenance is enabled, environment variable is set and id-token write permission is granted", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    release.publisher.publishToNpm({
      npmProvenance: true,
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];

    expect(releaseWorkflow.jobs.release_npm.steps[3].env).toStrictEqual({
      NPM_CONFIG_PROVENANCE: "true",
      NPM_DIST_TAG: "latest",
      NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
      PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
    });

    expect(releaseWorkflow.jobs.release_npm.permissions).toStrictEqual({
      contents: "read",
      "id-token": "write",
    });
  });

  test("if verifyPublished is enabled, environment variables are set", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      artifactsDirectory: "dist",
    });

    release.publisher.publishToNpm({
      verifyPublished: true,
      verifyPublishedTimeoutSeconds: 600,
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];

    expect(releaseWorkflow.jobs.release_npm.steps[3].env).toStrictEqual({
      NPM_DIST_TAG: "latest",
      NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
      PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
      VERIFY_PUBLISHED: "true",
      VERIFY_PUBLISHED_TIMEOUT_SECONDS: "600",
    });
  });

  test("verifyPublishedTimeoutSeconds requires verifyPublished", () => {
    const project = new TestProject();
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      artifactsDirectory: "dist",
    });

    expect(() =>
      release.publisher.publishToNpm({ verifyPublishedTimeoutSeconds: 600 }),
    ).toThrow(
      "'verifyPublishedTimeoutSeconds' requires 'verifyPublished' to be enabled.",
    );
  });

  test.each([-1, 1.5])(
    "verifyPublishedTimeoutSeconds must be a non-negative integer (%p)",
    (timeout) => {
      const project = new TestProject();
      const release = new Release(project, {
        tasks: [project.buildTask],
        versionFile: "version.json",
        branch: "main",
        majorVersion: 1,
        artifactsDirectory: "dist",
      });

      expect(() =>
        release.publisher.publishToNpm({
          verifyPublished: true,
          verifyPublishedTimeoutSeconds: timeout,
        }),
      ).toThrow(`Invalid 'verifyPublishedTimeoutSeconds': ${timeout}.`);
    },
  );

  test("if npmTrustedPublishing is enabled, no token is set and id-token write permission is granted", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    release.publisher.publishToNpm({
      trustedPublishing: true,
      npmProvenance: false,
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];

    expect(releaseWorkflow.jobs.release_npm.steps[3].env).toStrictEqual({
      NPM_DIST_TAG: "latest",
      NPM_TRUSTED_PUBLISHER: "true",
      PUBLIB_DRYRUN: "${{ inputs.dry_run }}",
    });

    expect(releaseWorkflow.jobs.release_npm.permissions).toStrictEqual({
      contents: "read",
      "id-token": "write",
    });
  });

  test("if publishTasks is disabled, no publish tasks are created", () => {
    // GIVEN
    const project = new TestProject({
      githubOptions: {
        workflowRunsOn: ["self-hosted"],
      },
    });

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToGo();
    release.publisher.publishToMaven();
    release.publisher.publishToNpm();
    release.publisher.publishToNuget();
    release.publisher.publishToPyPi();

    // THEN
    const files = Testing.snapshot(project).files;
    const tasks = files[".projen/tasks.json"].tasks;
    expect(
      Object.keys(tasks).filter((t) => t.startsWith("publish:")).length,
    ).toBe(0);
  });

  test("dryRun", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
      publishDryRun: true,
    });

    // WHEN
    release.publisher.publishToGo();
    release.publisher.publishToMaven();
    release.publisher.publishToNpm();
    release.publisher.publishToNuget();
    release.publisher.publishToPyPi();

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];
    const releaseJobs = Object.keys(releaseWorkflow.jobs).filter((name) =>
      name.startsWith("release_"),
    );
    for (const name of releaseJobs) {
      const job = releaseWorkflow.jobs[name];
      // the command is echoed as a single escaped argument, so the message is
      // quoted rather than starting bare
      expect(job.steps.slice(-1)[0].run).toMatch(/^echo ['"]DRY RUN:/);
    }
  });

  test("workflow dispatch has dry_run input", () => {
    // GIVEN
    const project = new TestProject();

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];
    expect(releaseWorkflow.on.workflow_dispatch.inputs.dry_run).toEqual({
      description: "Dry run (skip actual publishing)",
      required: false,
      type: "boolean",
    });
  });

  test("publish jobs pass PUBLIB_DRYRUN from workflow input", () => {
    // GIVEN
    const project = new TestProject();

    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    // WHEN
    release.publisher.publishToNpm();

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];
    const npmJob = releaseWorkflow.jobs.release_npm;
    const releaseStep = npmJob.steps.find((s: any) => s.name === "Release");
    expect(releaseStep.env.PUBLIB_DRYRUN).toBe("${{ inputs.dry_run }}");
  });

  test("github release respects PUBLIB_DRYRUN", () => {
    // GIVEN
    const project = new TestProject();

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      artifactsDirectory: "dist",
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];
    const githubJob = releaseWorkflow.jobs.release_github;
    const releaseStep = githubJob.steps.find((s: any) => s.name === "Release");
    expect(releaseStep.if).toBe("${{ !inputs.dry_run }}");
    expect(releaseStep.env.PUBLIB_DRYRUN).toBeUndefined();
  });
});

describe("Subproject", () => {
  test("require rootProject to be a GitHub Project in order to create release workflow", () => {
    // GIVEN
    const rootProject = new Project({
      name: "parent",
    });
    const project = new TestProject({
      parent: rootProject,
      outdir: "packages/subproject",
    });

    // WHEN

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
      releaseTagPrefix: "my-project@", // to avoid conflicts with the root project
    });

    const outdir = Testing.snapshot(rootProject).files;

    expect(outdir[".github/workflows/release_my-project.yml"]).toBeUndefined();
  });

  test("require rootProject to have github enabled in order to create release workflow", () => {
    // GIVEN
    const rootProject = new NodeProject({
      name: "parent",
      defaultReleaseBranch: "main",
      github: false,
    });
    const project = new TestProject({
      parent: rootProject,
      outdir: "packages/subproject",
    });

    // WHEN

    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
      releaseTagPrefix: "my-project@", // to avoid conflicts with the root project
    });

    const outdir = Testing.snapshot(rootProject).files;

    expect(outdir[".github/workflows/release_my-project.yml"]).toBeUndefined();
  });

  test("rootProject should contain release_my-project.yml", () => {
    // GIVEN
    const rootProject = new NodeProject({
      defaultReleaseBranch: "main",
      name: "parent",
    });
    const subprojectOutdir = "packages/subproject";
    const project = new TestProject({
      parent: rootProject,
      github: true,
      outdir: subprojectOutdir,
    });

    // WHEN
    const artifactsDirectory = "dist";
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory,
      releaseTagPrefix: "my-project@", // to avoid conflicts with the root project
    });

    const snapshot = Testing.snapshot(rootProject);

    const subprojectReleaseWorkflow =
      snapshot.files[".github/workflows/release_my-project.yml"];

    expect(subprojectReleaseWorkflow).toBeDefined();
    expect(
      subprojectReleaseWorkflow.jobs.release.defaults.run["working-directory"],
    ).toEqual(`./${subprojectOutdir}`);
    expect(
      subprojectReleaseWorkflow.jobs.release.steps.find(
        (step: any) => step.name === "Upload artifact",
      ).with.path,
    ).toEqual(`${subprojectOutdir}/${artifactsDirectory}`);

    expect(
      snapshot.text[".github/workflows/release_my-project.yml"],
    ).toMatchSnapshot();
  });

  test("childProject should contain no github workflows", () => {
    // GIVEN
    const rootProject = new NodeProject({
      defaultReleaseBranch: "main",
      name: "parent",
    });
    const project = new TestProject({
      parent: rootProject,
      outdir: "packages/subproject",
    });

    // WHEN
    new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
      releaseTagPrefix: "my-project@", // to avoid conflicts with the root project
    });

    const outdir = Testing.snapshot(project).text;
    expect(outdir[".github/workflows/pull-request-lint.yml"]).toBeUndefined();
    expect(outdir[".github/workflows/release_my-project.yml"]).toBeUndefined();
  });
});

describe("python", () => {
  test("if trustedPublishing is enabled, api token is minted and id-token write permission is granted", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    release.publisher.publishToPyPi({
      trustedPublishing: true,
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];

    // Find the Release step (it should be the step with name "Release")
    const releaseStep = releaseWorkflow.jobs.release_pypi.steps.find(
      (step: any) => step.name === "Release",
    );
    expect(releaseStep).toMatchObject({
      name: "Release",
      run: expect.any(String),
      env: {
        PYPI_TRUSTED_PUBLISHER: "true",
      },
    });

    expect(releaseWorkflow.jobs.release_pypi.permissions).toStrictEqual({
      contents: "read",
      "id-token": "write",
    });
  });
});

describe("nuget", () => {
  test("if trustedPublishing is enabled, api token is minted and id-token write permission is granted", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const release = new Release(project, {
      tasks: [project.buildTask],
      versionFile: "version.json",
      branch: "main",
      majorVersion: 1,
      publishTasks: true, // to increase coverage
      artifactsDirectory: "dist",
    });

    release.publisher.publishToNuget({
      trustedPublishing: true,
    });

    // THEN
    const files = Testing.snapshot(project).files;
    const releaseWorkflow = files[".github/workflows/release.yml"];

    // Find the Release step (it should be the step with name "Release")
    const releaseStep = releaseWorkflow.jobs.release_nuget.steps.find(
      (step: any) => step.name === "Release",
    );
    expect(releaseStep).toMatchObject({
      name: "Release",
      run: expect.any(String),
      env: {
        NUGET_TRUSTED_PUBLISHER: "true",
        NUGET_USERNAME: "${{ secrets.NUGET_USERNAME }}",
      },
    });

    expect(releaseWorkflow.jobs.release_nuget.permissions).toStrictEqual({
      contents: "read",
      "id-token": "write",
    });
  });
});

/**
 * Returns the `run` command of the "Release" step in the `release_github` job
 * of the given release workflow.
 */
function githubReleaseStepRun(workflow: any): string {
  const step = workflow.jobs.release_github.steps.find(
    (s: any) => s.name === "Release",
  );
  return step.run;
}
