import { Testing } from "../../src";
import type { NodeProjectOptions } from "../../src/javascript";
import { NodeProject } from "../../src/javascript";

describe("mergify", () => {
  test("default", () => {
    // GIVEN
    const project = createProject();

    // WHEN
    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(snapshot[".mergify.yml"]).toBeDefined();
    expect(snapshot[".mergify.yml"]).toMatchSnapshot();
  });

  test("with automerge options", () => {
    // GIVEN
    const project = createProject({
      autoMerge: true,
      autoMergeOptions: {
        approvedReviews: 3,
        blockingLabels: ["do-not-merge", "missing-tests"],
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project);
    expect(snapshot.files[".mergify.yml"]).toBeDefined();
    const conditions =
      snapshot.files[".mergify.yml"].queue_rules[0].queue_conditions;
    expect(conditions).toContain("-label~=(do-not-merge|missing-tests)");
    expect(conditions).toContain("#approved-reviews-by>=3");
    expect(snapshot.text[".mergify.yml"]).toMatchSnapshot();
  });

  test("without automerge", () => {
    // GIVEN
    const project = createProject({
      autoMerge: false,
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(snapshot[".mergify.yml"]).toBeUndefined();
  });

  test("without automerge, with custom rules", () => {
    // GIVEN
    const project = createProject({
      autoMerge: false,
      githubOptions: {
        mergifyOptions: {
          rules: [
            {
              actions: ["action"],
              conditions: ["condition"],
              name: "rule-name",
            },
          ],
        },
      },
    });

    // THEN
    const snapshot = Testing.snapshot(project).text;
    expect(snapshot[".mergify.yml"]).toBeDefined();
    expect(snapshot[".mergify.yml"]).toMatchSnapshot();
  });

  test("queue accepts neither commit message config option (uses GitHub defaults)", () => {
    const project = createProject({
      autoMerge: false,
      githubOptions: {
        mergifyOptions: {
          queues: [{ name: "default" }],
        },
      },
    });

    const snapshot = Testing.snapshot(project).files;
    expect(snapshot[".mergify.yml"]).toBeDefined();
    const queue = snapshot[".mergify.yml"].queue_rules[0];
    expect(queue).not.toHaveProperty("commit_message_format");
    expect(queue).not.toHaveProperty("commit_message_template");
  });

  test("queue fails when both commit message config options are set", () => {
    expect(() =>
      createProject({
        autoMerge: false,
        githubOptions: {
          mergifyOptions: {
            queues: [
              {
                name: "default",
                commitMessageFormat: {
                  title: "pr-title",
                  body: "pr-body",
                },
                commitMessageTemplate: "{{ title }}",
              },
            ],
          },
        },
      }),
    ).toThrow(
      "Only one of 'commitMessageFormat' or 'commitMessageTemplate' may be specified, not both. Remove the deprecated 'commitMessageTemplate'.",
    );
  });

  test("queue accepts commit message template only", () => {
    const project = createProject({
      autoMerge: false,
      githubOptions: {
        mergifyOptions: {
          queues: [
            {
              name: "default",
              commitMessageTemplate: "{{ title }}\\n\\n{{ body }}",
            },
          ],
        },
      },
    });

    const snapshot = Testing.snapshot(project).files;
    expect(snapshot[".mergify.yml"]).toBeDefined();
    expect(snapshot[".mergify.yml"].queue_rules[0]).toHaveProperty(
      "commit_message_template",
    );
  });
});

type ProjectOptions = Omit<
  NodeProjectOptions,
  "outdir" | "defaultReleaseBranch" | "name"
>;
function createProject(options: ProjectOptions = {}): NodeProject {
  return new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    ...options,
  });
}
