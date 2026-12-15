import { Testing } from "../../src";
import {
  PullRequestLint,
  PullRequestLintTrigger,
} from "../../src/github/pull-request-lint";
import type { NodeProjectOptions } from "../../src/javascript";
import { NodeProject } from "../../src/javascript";

test("default", () => {
  // GIVEN
  const project = createProject();

  // WHEN
  new PullRequestLint(project.github!);

  // THEN
  const snapshot = Testing.snapshot(project);
  expect(
    snapshot.files[".github/workflows/pull-request-lint.yml"],
  ).toBeDefined();

  const workflow = snapshot.files[".github/workflows/pull-request-lint.yml"];
  expect(
    snapshot.text[".github/workflows/pull-request-lint.yml"],
  ).toMatchSnapshot();
  expect(workflow.jobs.validate.name).toEqual("Validate PR title");
  expect(workflow.jobs.contributorStatement).toBeUndefined();
});

describe("semantic titles", () => {
  test("configure types", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      semanticTitle: true,
      semanticTitleOptions: {
        types: ["feat", "fix"],
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(
      snapshot[".github/workflows/pull-request-lint.yml"],
    ).toMatchSnapshot();
  });

  test("require scope", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      semanticTitle: true,
      semanticTitleOptions: {
        requireScope: true,
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(
      snapshot[".github/workflows/pull-request-lint.yml"],
    ).toMatchSnapshot();
  });

  test("configure scopes", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      semanticTitle: true,
      semanticTitleOptions: {
        scopes: ["cli", "api"],
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(
      snapshot[".github/workflows/pull-request-lint.yml"],
    ).toMatchSnapshot();
  });
});

describe("contributor statement", () => {
  test("validates pull requests", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      contributorStatement: "Lorem ipsum dolor sit amet",
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(
      snapshot[".github/workflows/pull-request-lint.yml"],
    ).toMatchSnapshot();
  });

  test("creates pull request template", () => {
    // GIVEN
    const project = createProject({
      pullRequestTemplate: false,
    });
    const contributorStatement = "Lorem ipsum dolor sit amet";

    // WHEN
    new PullRequestLint(project.github!, {
      contributorStatement,
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(snapshot[".github/pull_request_template.md"]).toMatchSnapshot();
    expect(snapshot[".github/pull_request_template.md"]).toContain(
      contributorStatement,
    );
  });

  test("appends to an existing request template", () => {
    // GIVEN
    const project = createProject({
      pullRequestTemplate: true,
      pullRequestTemplateContents: ["Foobar #"],
    });
    const contributorStatement = "Lorem ipsum dolor sit amet";

    // WHEN
    new PullRequestLint(project.github!, {
      contributorStatement,
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(snapshot[".github/pull_request_template.md"]).toMatchSnapshot();
    expect(snapshot[".github/pull_request_template.md"]).toContain("Foobar #");
    expect(snapshot[".github/pull_request_template.md"]).toContain(
      contributorStatement,
    );
  });

  test("can exempt users and labels", () => {
    // GIVEN
    const project = createProject();
    const contributorStatement = "Lorem ipsum dolor sit amet";

    // WHEN
    new PullRequestLint(project.github!, {
      contributorStatement,
      contributorStatementOptions: {
        exemptLabels: ["automation"],
        exemptUsers: ["github-bot[bot]"],
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project);
    expect(
      snapshot.text[".github/workflows/pull-request-lint.yml"],
    ).toMatchSnapshot();
    const contributorStatementIf =
      snapshot.files[".github/workflows/pull-request-lint.yml"].jobs
        .contributorStatement.if;
    expect(contributorStatementIf).toContain(
      "github.event.pull_request.user.login == 'github-bot[bot]'",
    );
    expect(contributorStatementIf).toContain(
      "contains(github.event.pull_request.labels.*.name, 'automation')",
    );
  });
});

describe("consolidated status check", () => {
  test("combines all checks by default", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      contributorStatement: "Lorem ipsum dolor sit amet",
    });

    // THEN
    const snapshot = Testing.snapshot(project).files;
    const workflow = snapshot[".github/workflows/pull-request-lint.yml"];
    expect(workflow.jobs["pull-request-lint"]).toMatchSnapshot();
    expect(workflow.jobs["pull-request-lint"].needs).toEqual([
      "validate",
      "contributorStatement",
    ]);
  });

  test("can be disabled", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      consolidatedStatusCheck: false,
    });

    // THEN
    const snapshot = Testing.snapshot(project).files;
    const workflow = snapshot[".github/workflows/pull-request-lint.yml"];
    expect(Object.keys(workflow.jobs)).toEqual(["validate"]);
  });
});

describe("addCheck", () => {
  test("includes the check in the consolidated status check", () => {
    // GIVEN
    const project = createProject();
    const lint = new PullRequestLint(project.github!);

    // WHEN
    lint.addCheck("custom", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ run: "echo ok" }],
    });

    // THEN
    const snapshot = Testing.snapshot(project).files;
    const workflow = snapshot[".github/workflows/pull-request-lint.yml"];
    expect(workflow.jobs).toHaveProperty("custom.steps.0.run", "echo ok");
    expect(workflow.jobs["pull-request-lint"].needs).toEqual([
      "validate",
      "custom",
    ]);
  });

  test("creates the workflow when no built-in checks are enabled", () => {
    // GIVEN
    const project = createProject();
    const lint = new PullRequestLint(project.github!, { semanticTitle: false });

    // WHEN
    lint.addCheck("custom", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ run: "echo ok" }],
    });

    // THEN
    const snapshot = Testing.snapshot(project).files;
    const workflow = snapshot[".github/workflows/pull-request-lint.yml"];
    expect(Object.keys(workflow.jobs)).toEqual(["custom", "pull-request-lint"]);
    expect(workflow.on).toHaveProperty("pull_request_target");
  });

  test("does not create a workflow without checks", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, { semanticTitle: false });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(snapshot[".github/workflows/pull-request-lint.yml"]).toBeUndefined();
  });

  test("rejects the consolidated job ID", () => {
    // GIVEN
    const project = createProject();
    const lint = new PullRequestLint(project.github!);

    // THEN
    expect(() =>
      lint.addCheck("pull-request-lint", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [],
      }),
    ).toThrow(/reserved for the consolidated status check/);
  });
});

describe("trigger", () => {
  test("defaults to pull_request_target", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!);

    // THEN
    const snapshot = Testing.snapshot(project).files;
    const workflow = snapshot[".github/workflows/pull-request-lint.yml"];
    expect(workflow.on).toHaveProperty("pull_request_target");
    expect(workflow.on).not.toHaveProperty("pull_request");
  });

  test("can use pull_request", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    new PullRequestLint(project.github!, {
      trigger: PullRequestLintTrigger.PULL_REQUEST,
    });

    // THEN
    const snapshot = Testing.snapshot(project).files;
    const workflow = snapshot[".github/workflows/pull-request-lint.yml"];
    expect(workflow.on).toHaveProperty("pull_request.types");
    expect(workflow.on).not.toHaveProperty("pull_request_target");
    expect(workflow.on).toHaveProperty("merge_group");
  });
});

test("with custom runner", () => {
  // GIVEN
  const project = createProject();

  // WHEN
  new PullRequestLint(project.github!, {
    runsOn: ["self-hosted"],
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;
  expect(snapshot[".github/workflows/pull-request-lint.yml"]).toHaveProperty(
    "jobs.validate.runs-on",
    "self-hosted",
  );
});

test("with custom runner group", () => {
  // GIVEN
  const project = createProject();

  // WHEN
  new PullRequestLint(project.github!, {
    runsOnGroup: {
      group: "Default",
      labels: ["self-hosted", "x64", "linux"],
    },
  });

  // THEN
  const snapshot = Testing.snapshot(project).files;
  const build = snapshot[".github/workflows/pull-request-lint.yml"];

  expect(build).toHaveProperty("jobs.validate.runs-on.group", "Default");
  expect(build).toHaveProperty("jobs.validate.runs-on.labels", [
    "self-hosted",
    "x64",
    "linux",
  ]);
});

type ProjectOptions = Omit<
  NodeProjectOptions,
  "outdir" | "defaultReleaseBranch" | "name"
>;
function createProject(options: ProjectOptions = {}): NodeProject {
  return new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    githubOptions: {
      pullRequestLintOptions: {
        semanticTitle: false,
      },
    },
    ...options,
  });
}
