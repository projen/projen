import { Testing } from "../../src";
import { BuildWorkflow } from "../../src/build";
import { NodePackageManager, NodeProject } from "../../src/javascript";
import type { Project } from "../../src/project";
import { TestProject } from "../util";

describe("name", () => {
  test("defaults to build", () => {
    // GIVEN
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "./foo",
    });

    // THEN
    const snapshot = Testing.snapshot(p);
    const workflows = filterWorkflows(snapshot.files);
    expect(workflows[".github/workflows/build.yml"]).toBeDefined();
    expect(snapshot.text[".github/workflows/build.yml"]).toMatchSnapshot();
  });

  test("uses custom", () => {
    // GIVEN
    const p = new TestProject();
    new BuildWorkflow(p, {
      name: "custom-name",
      buildTask: p.buildTask,
      artifactsDirectory: "./foo",
    });

    // THEN
    const snapshot = Testing.snapshot(p);
    const workflows = filterWorkflows(snapshot.files);
    expect(workflows[".github/workflows/custom-name.yml"]).toBeDefined();
    expect(
      snapshot.text[".github/workflows/custom-name.yml"],
    ).toMatchSnapshot();
  });

  describe("with parent project", () => {
    test("defaults to build with project name suffix", () => {
      // GIVEN
      const parent = new TestProject();
      const p = new TestProject({ parent, outdir: "child" });
      new BuildWorkflow(p, {
        buildTask: p.buildTask,
        artifactsDirectory: "./foo",
      });

      // THEN
      const snapshot = Testing.snapshot(parent);
      const workflows = filterWorkflows(snapshot.files);
      console.log(workflows);
      expect(workflows[".github/workflows/build_my-project.yml"]).toBeDefined();
      expect(
        snapshot.text[".github/workflows/build_my-project.yml"],
      ).toMatchSnapshot();
    });
  });
});

describe("buildRunsOn", () => {
  test("defaults to runsOn value", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "./foo",
      runsOn: ["self-hosted"],
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    expect(build.jobs.build["runs-on"]).toEqual("self-hosted");
  });

  test("overrides runsOn for the build job", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "./foo",
      runsOn: ["ubuntu-latest"],
      buildRunsOn: ["self-hosted", "linux"],
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    expect(build.jobs.build["runs-on"]).toEqual(["self-hosted", "linux"]);
  });
});

describe("addPostBuildJob", () => {
  test("downloads artifact by id", () => {
    const p = new TestProject();
    const bw = new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
    });

    bw.addPostBuildJob("post-job", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ run: "echo hello" }],
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    const postJob = build.jobs["post-job"];
    const downloadStep = postJob.steps[0];
    expect(downloadStep.name).toBe("Download build artifacts");
    expect(downloadStep.with["artifact-ids"]).toBe(
      "${{ needs.build.outputs.artifact_id }}",
    );
    expect(downloadStep.with.name).toBeUndefined();
  });

  test("artifact_id output is not present without post-build jobs", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    expect(build.jobs.build.outputs.artifact_id).toBeUndefined();
  });

  test("artifact_id output is present with post-build jobs", () => {
    const p = new TestProject();
    const bw = new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
    });

    bw.addPostBuildJob("post-job", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ run: "echo hello" }],
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    expect(build.jobs.build.outputs.artifact_id).toBe(
      "${{ steps.upload_artifact.outputs.artifact-id }}",
    );
  });
});

describe("checkout ref", () => {
  test("post-build job commands checkout is pinned to the PR head SHA", () => {
    const p = new TestProject();
    const bw = new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
    });

    bw.addPostBuildJobCommands("post-job", ["echo hello"], {
      checkoutRepo: true,
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    const checkoutStep = build.jobs["post-job"].steps.find((s: any) =>
      s.uses?.startsWith("actions/checkout"),
    );
    expect(checkoutStep.with.ref).toBe(
      "${{ github.event.pull_request.head.sha }}",
    );
    expect(checkoutStep.with.repository).toBe(
      "${{ github.event.pull_request.head.repo.full_name }}",
    );
  });
});

describe("post-build job with dependencies", () => {
  test.each([
    [NodePackageManager.PNPM, "Setup pnpm"],
    [NodePackageManager.BUN, "Setup bun"],
    [NodePackageManager.YARN_BERRY, "Enable corepack"],
  ])("sets up %s before the install", (packageManager, setupStep) => {
    const p = new NodeProject({
      name: "test",
      defaultReleaseBranch: "main",
      packageManager,
    });
    p.buildWorkflow!.addPostBuildJobTask(p.addTask("verify"));

    const build = synthWorkflows(p)[".github/workflows/build.yml"];
    const steps = build.jobs["post-build-verify"].steps.map((s: any) => s.name);
    expect(steps).toContain(setupStep);
    expect(steps.indexOf(setupStep)).toBeLessThan(
      steps.indexOf("Install dependencies"),
    );
  });

  test("uses the Node.js version of the project", () => {
    const p = new NodeProject({
      name: "test",
      defaultReleaseBranch: "main",
      workflowNodeVersion: "22.x",
    });
    p.buildWorkflow!.addPostBuildJobTask(p.addTask("verify"));

    expect(nodeVersions(p, "post-build-verify")).toEqual(["22.x"]);
  });

  test("tools can set a different Node.js version", () => {
    const p = new NodeProject({
      name: "test",
      defaultReleaseBranch: "main",
      workflowNodeVersion: "22.x",
    });
    p.buildWorkflow!.addPostBuildJobTask(p.addTask("verify"), {
      tools: { node: { version: "24.x" } },
    });

    expect(nodeVersions(p, "post-build-verify")).toEqual(["24.x"]);
  });

  function nodeVersions(p: Project, jobId: string): string[] {
    const build = synthWorkflows(p)[".github/workflows/build.yml"];
    return build.jobs[jobId].steps
      .filter((s: any) => s.uses?.startsWith("actions/setup-node"))
      .map((s: any) => s.with["node-version"]);
  }
});

describe("self-mutation", () => {
  test("runs in a separate workflow when the build fails", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const workflows = synthWorkflows(p);
    const build = workflows[".github/workflows/build.yml"];
    const selfMutation = workflows[".github/workflows/self-mutation.yml"];
    expect(build.jobs["self-mutation"]).toBeUndefined();
    expect(selfMutation.on.workflow_run.workflows).toEqual([build.name]);
    expect(selfMutation.jobs.check.if).toContain(
      "github.event.workflow_run.conclusion == 'failure'",
    );
  });

  test("only pushes when the build uploaded a patch", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const workflows = synthWorkflows(p);
    const selfMutation = workflows[".github/workflows/self-mutation.yml"];
    const job = selfMutation.jobs["self-mutation"];
    expect(job.needs).toEqual("check");
    expect(job.if).toBe("needs.check.outputs.has_patch == 'true'");
    expect(job.steps.some((s: any) => s["continue-on-error"])).toBe(false);
  });

  test("only updates the branch if it still points at the built commit", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const workflows = synthWorkflows(p);
    const push = workflows[".github/workflows/self-mutation.yml"].jobs[
      "self-mutation"
    ].steps.find((s: any) => s.name === "Push changes");
    expect(push.env.HEAD_SHA).toBe("${{ github.event.workflow_run.head_sha }}");
    expect(push.run).toContain(
      '--force-with-lease="refs/heads/$HEAD_BRANCH:$HEAD_SHA"',
    );
  });

  test("is not added without mutableBuild", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: false,
    });

    const workflows = synthWorkflows(p);
    expect(workflows[".github/workflows/self-mutation.yml"]).toBeUndefined();
  });

  test("skips pull requests from forks by default", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const workflows = synthWorkflows(p);
    const selfMutation = workflows[".github/workflows/self-mutation.yml"];
    expect(selfMutation.jobs.check.if).toContain(
      "github.event.workflow_run.head_repository.full_name == github.repository",
    );
  });

  test("never pushes to the default branch", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const workflows = synthWorkflows(p);
    const selfMutation = workflows[".github/workflows/self-mutation.yml"];
    expect(selfMutation.jobs.check.if).toContain(
      "github.event.workflow_run.head_branch != github.event.repository.default_branch",
    );
  });

  test("does not push again after a self-mutation commit", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const workflows = synthWorkflows(p);
    const selfMutation = workflows[".github/workflows/self-mutation.yml"];
    expect(selfMutation.jobs.check.if).toContain(
      "!startsWith(github.event.workflow_run.head_commit.message, 'chore: self mutation')",
    );
  });

  test("allowFromForks pushes to pull requests from forks", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
      mutableBuildOptions: { allowFromForks: true },
    });

    const workflows = synthWorkflows(p);
    const { jobs } = workflows[".github/workflows/self-mutation.yml"];
    const checkoutStep = jobs["self-mutation"].steps.find((s: any) =>
      s.uses?.startsWith("actions/checkout"),
    );
    expect(jobs.check.if).toContain(
      "!(github.event.workflow_run.head_repository.full_name == github.repository) ||",
    );
    expect(checkoutStep.with.repository).toBe(
      "${{ github.event.workflow_run.head_repository.full_name }}",
    );
    expect(checkoutStep.with["allow-unsafe-pr-checkout"]).toBe(true);
  });

  test("fork checkout is not allowed unless allowFromForks is set", () => {
    const p = new TestProject();
    new BuildWorkflow(p, {
      buildTask: p.buildTask,
      artifactsDirectory: "dist",
      mutableBuild: true,
    });

    const { jobs } = synthWorkflows(p)[".github/workflows/self-mutation.yml"];
    const checkoutStep = jobs["self-mutation"].steps.find((s: any) =>
      s.uses?.startsWith("actions/checkout"),
    );
    expect(checkoutStep.with).not.toHaveProperty("allow-unsafe-pr-checkout");
  });
});

function synthWorkflows(p: Project): any {
  return filterWorkflows(Testing.snapshot(p).files);
}

function filterWorkflows(snapshot: Record<string, any>): any {
  const filtered = Object.keys(snapshot)
    .filter((path) => path.startsWith(".github/workflows/"))
    .reduce((obj, key) => {
      return {
        ...obj,
        [key]: snapshot[key],
      };
    }, {});
  return filtered;
}
