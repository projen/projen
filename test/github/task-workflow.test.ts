import { Testing } from "../../src";
import { TaskWorkflow } from "../../src/github/task-workflow";
import { CheckoutSubmodules } from "../../src/github/workflow-steps";
import { Task } from "../../src/task";
import { TestProject } from "../util";

describe("task-workflow", () => {
  test("default", () => {
    const project = new TestProject();

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
    });

    const snapshot = Testing.snapshot(project).text;

    expect(snapshot[".github/workflows/task-workflow.yml"]).toBeDefined();
    expect(snapshot[".github/workflows/task-workflow.yml"]).toMatchSnapshot();
  });

  test("upload artifacts", () => {
    const project = new TestProject();

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      artifactsDirectory: "./artifacts/",
      permissions: {},
    });

    const snapshot = Testing.snapshot(project).text;

    expect(snapshot[".github/workflows/task-workflow.yml"]).toMatchSnapshot();
  });

  test("issue comment error", () => {
    const project = new TestProject();

    expect(
      () =>
        new TaskWorkflow(project.github!, {
          name: "task-workflow",
          task,
          triggers: {
            issueComment: {},
          },
          permissions: {},
        }),
    ).toThrow(
      /Trigger \"issueComment\" should not be used due to a security concern/,
    );
  });

  test("with custom runner", () => {
    const project = new TestProject();

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
      runsOn: ["self-hosted"],
    });

    const snapshot = Testing.snapshot(project).files;

    expect(snapshot[".github/workflows/task-workflow.yml"]).toHaveProperty(
      "jobs.build.runs-on",
      "self-hosted",
    );
  });

  test("with custom runner group", () => {
    const project = new TestProject();

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
      runsOnGroup: {
        group: "Default",
        labels: ["self-hosted", "x64", "linux"],
      },
    });

    const snapshot = Testing.snapshot(project).files;
    const build = snapshot[".github/workflows/task-workflow.yml"];

    expect(build).toHaveProperty("jobs.build.runs-on.group", "Default");
    expect(build).toHaveProperty("jobs.build.runs-on.labels", [
      "self-hosted",
      "x64",
      "linux",
    ]);
  });

  test("enabling LFS on a GitHub repo adds the lfs property to workflows", () => {
    const project = new TestProject({
      gitOptions: {
        lfsPatterns: ["*.bin"],
      },
    });

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
    });

    const snapshot = Testing.snapshot(project).files;

    // LFS is enabled in the workflows
    expect(
      checkoutStep(snapshot[".github/workflows/task-workflow.yml"]).with.lfs,
    ).toBe(true);
    expect(snapshot[".gitattributes"]).toContain("*.bin filter=lfs");
  });

  test("enabling submodule download adds the submodules property to workflows", () => {
    const project = new TestProject({
      githubOptions: {
        checkoutSubmodules: CheckoutSubmodules.ENABLED,
      },
    });

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
    });

    const snapshot = Testing.snapshot(project).files;

    expect(
      checkoutStep(snapshot[".github/workflows/task-workflow.yml"]).with
        .submodules,
    ).toBe(true);
  });

  test("checkoutSubmodules: 'recursive' is preserved in the workflow", () => {
    const project = new TestProject({
      githubOptions: {
        checkoutSubmodules: CheckoutSubmodules.RECURSIVE,
      },
    });

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
    });

    const snapshot = Testing.snapshot(project).files;

    expect(
      checkoutStep(snapshot[".github/workflows/task-workflow.yml"]).with
        .submodules,
    ).toBe("recursive");
  });

  test("with custom runner, multiple labels", () => {
    const project = new TestProject();

    new TaskWorkflow(project.github!, {
      name: "task-workflow",
      task,
      permissions: {},
      runsOn: ["self-hosted", "ubuntu-18.04"],
    });

    const snapshot = Testing.snapshot(project).files;

    expect(snapshot[".github/workflows/task-workflow.yml"]).toHaveProperty(
      "jobs.build.runs-on",
      ["self-hosted", "ubuntu-18.04"],
    );
  });
});

function checkoutStep(workflow: any): any {
  return workflow.jobs.build.steps.find((s: any) => s.id === "checkout");
}

const task = new Task("gh-workflow-test", {
  description: "Task GitHub workflow test",
});
