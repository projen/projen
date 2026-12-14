import { Testing } from "../../src";
import { WorkflowSteps } from "../../src/github";
import { GithubWorkflow } from "../../src/github/workflows";
import { TestProject } from "../util";

describe("github-workflow", () => {
  const workflowName = "test-workflow";

  test("env is not set by default", () => {
    const project = new TestProject();

    new GithubWorkflow(project.github!, workflowName);

    const snapshot = Testing.snapshot(project);

    const workflow = snapshot[`.github/workflows/${workflowName}.yml`];

    expect(workflow.env).toBeUndefined();
  });

  test("env can be set at workflow level", () => {
    const project = new TestProject();

    new GithubWorkflow(project.github!, workflowName, { env: { FOO: "bar" } });

    const snapshot = Testing.snapshot(project);

    const workflow = snapshot[`.github/workflows/${workflowName}.yml`];

    console.log(JSON.stringify(workflow, null, 2));

    expect(workflow.env).toEqual({ FOO: "bar" });
  });

  test("concurrency is not set by default", () => {
    const project = new TestProject();

    new GithubWorkflow(project.github!, workflowName);

    const snapshot = Testing.snapshot(project);

    const workflow = snapshot[`.github/workflows/${workflowName}.yml`];

    expect(workflow.concurrency).toBeUndefined();
  });

  test("concurrency defaults", () => {
    const project = new TestProject();

    new GithubWorkflow(project.github!, workflowName, {
      limitConcurrency: true,
    });

    const snapshot = Testing.snapshot(project);

    const workflow = snapshot[`.github/workflows/${workflowName}.yml`];

    expect(workflow.concurrency).toEqual({
      "cancel-in-progress": false,
      group: "${{ github.workflow }}",
    });
  });

  test("can override concurrency defaults", () => {
    const project = new TestProject();

    new GithubWorkflow(project.github!, workflowName, {
      limitConcurrency: true,
      concurrencyOptions: {
        group: "custom-group",
        cancelInProgress: true,
      },
    });

    const snapshot = Testing.snapshot(project);

    const workflow = snapshot[`.github/workflows/${workflowName}.yml`];

    expect(workflow.concurrency).toEqual({
      "cancel-in-progress": true,
      group: "custom-group",
    });
  });

  test("can set custom file name", () => {
    const project = new TestProject();

    const fileName = "FoObAr%.yaml";
    new GithubWorkflow(project.github!, workflowName, {
      fileName,
    });

    const snapshot = Testing.snapshot(project);
    expect(snapshot[`.github/workflows/${fileName}`]).not.toBeUndefined();
  });

  test("custom file name must use a YAML extension", () => {
    expect(() => {
      const project = new TestProject();

      const fileName = "foobar.txt";
      new GithubWorkflow(project.github!, workflowName, {
        fileName,
      });
    }).toThrow(
      "GitHub Workflow files must have either a .yml or .yaml file extension, got: foobar.txt",
    );
  });

  test("workflow job calling a reusable workflow", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const workflow = new GithubWorkflow(project.github!, workflowName);

    workflow.addJob("call-another-workflow", {
      name: "Some reusable workflow",
      uses: "some-user/example-action.yaml@v1",
      permissions: {},
      with: {
        foo: true,
        bar: "example",
      },
      secrets: {
        credentials: "super-secret",
      },
    });

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();
  });

  test("workflow job calling a reusable workflow & inherited secrets", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const workflow = new GithubWorkflow(project.github!, workflowName);

    workflow.addJob("call-another-workflow", {
      name: "Some reusable workflow",
      uses: "some-user/example-action.yaml@v1",
      permissions: {},
      secrets: "inherit",
    });

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();
  });

  test("working-directory can be set on a Step", () => {
    const project = new TestProject();

    const ghw = new GithubWorkflow(project.github!, workflowName);
    ghw.addJob("working-dir", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ run: "ls", workingDirectory: ".github/workflows" }],
    });

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();
  });

  test("workflow job calling a reusable workflow with a strategy matrix, using domain string value", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const workflow = new GithubWorkflow(project.github!, workflowName);

    workflow.addJob("get-matrix", {
      name: "Get a matrix",
      runsOn: ["ubuntu-latest"],
      permissions: {},
      outputs: {
        calculatedFruits: { stepId: "set-fruits", outputName: "fruits" },
      },
      steps: [
        {
          id: "set-fruits",
          name: "Set fruit array output",
          run: `echo "fruits=$(echo '["apple", "orange", "banana"]' | jq -c .)" >> $GITHUB_OUTPUT`,
        },
      ],
    });

    workflow.addJob("use-a-matrix", {
      name: "Some reusable workflow",
      needs: ["get-matrix"],
      uses: "some-user/example-action.yaml@v1",
      permissions: {},
      secrets: "inherit",
      strategy: {
        matrix: {
          domain: {
            fruit: "${{ needs.get-matrix.outputs.calculatedFruits }}",
          },
        },
      },
      with: {
        fruit: "${{ matrix.fruit }}",
      },
    });

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();
  });

  test("workflow job calling a reusable workflow with a strategy matrix", () => {
    // GIVEN
    const project = new TestProject();

    // WHEN
    const workflow = new GithubWorkflow(project.github!, workflowName);

    workflow.addJob("use-a-matrix", {
      name: "Some reusable workflow",
      uses: "some-user/example-action.yaml@v1",
      permissions: {},
      secrets: "inherit",
      strategy: {
        matrix: {
          domain: {
            fruit: ["apple", "orange", "banana"],
          },
        },
      },
      with: {
        fruit: "${{ matrix.fruit }}",
      },
    });

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();
  });

  test("workflow job can be removed after creation", () => {
    const project = new TestProject();

    const workflow = new GithubWorkflow(project.github!, workflowName);
    workflow.addJob("working-dir", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ uses: "actions/checkout@v4" }],
    });
    workflow.removeJob("working-dir");

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();

    const workflowYAML = snapshot[`.github/workflows/${workflowName}.yml`];
    expect(workflowYAML.jobs["working-dir"]).toBeUndefined();
  });

  test("workflow job can be updated after creation", () => {
    const project = new TestProject();

    const workflow = new GithubWorkflow(project.github!, workflowName);
    workflow.addJob("working-dir", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ uses: "actions/checkout@v4" }],
    });
    workflow.updateJob("working-dir", {
      runsOn: ["ubuntu-latest"],
      permissions: {},
      steps: [{ uses: "actions/checkout@v2" }],
    });

    const snapshot = Testing.snapshot(project);

    expect(snapshot[`.github/workflows/${workflowName}.yml`]).toMatchSnapshot();
    const workflowYAML = snapshot[`.github/workflows/${workflowName}.yml`];
    expect(workflowYAML.jobs["working-dir"].steps[0].uses).toEqual(
      "actions/checkout@v2",
    );
  });

  describe("reusable actions", () => {
    test("can use an action on a step", () => {
      const project = new TestProject();

      const ghw = new GithubWorkflow(project.github!, workflowName);
      ghw.addJob("working-dir", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [{ uses: "actions/checkout@v4" }],
      });

      const snapshot = Testing.snapshot(project);

      expect(
        snapshot[`.github/workflows/${workflowName}.yml`],
      ).toMatchSnapshot();
    });

    test("can override the action used in a step", () => {
      const project = new TestProject();

      const ghw = new GithubWorkflow(project.github!, workflowName);
      ghw.addJob("working-dir", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [{ uses: "actions/checkout@v4" }],
      });

      project.github?.actions.set(
        "actions/checkout@v4",
        "replacement/checkout",
      );

      const snapshot = Testing.snapshot(project);
      const wf = snapshot[`.github/workflows/${workflowName}.yml`];

      expect(wf.jobs["working-dir"].steps.map((s: any) => s.uses)).toEqual([
        "replacement/checkout",
      ]);
    });

    test("can override action without explicitly defining version", () => {
      const project = new TestProject();

      const ghw = new GithubWorkflow(project.github!, workflowName);
      ghw.addJob("working-dir", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [{ uses: "actions/checkout@v4" }],
      });

      project.github?.actions.set("actions/checkout", "replacement/checkout");

      const snapshot = Testing.snapshot(project);
      const wf = snapshot[`.github/workflows/${workflowName}.yml`];

      expect(wf.jobs["working-dir"].steps.map((s: any) => s.uses)).toEqual([
        "replacement/checkout",
      ]);
    });

    test("can override multiple versions and the default", () => {
      const project = new TestProject();

      const ghw = new GithubWorkflow(project.github!, workflowName);
      ghw.addJob("working-dir", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [
          { uses: "actions/checkout@v2" },
          { uses: "actions/checkout@v3" },
          { uses: "actions/checkout@v4" },
        ],
      });

      project.github?.actions.set(
        "actions/checkout@v4",
        "actions/checkout@explicit-v4",
      );
      project.github?.actions.set(
        "actions/checkout",
        "actions/checkout@generic-override",
      );

      const snapshot = Testing.snapshot(project);
      const wf = snapshot[`.github/workflows/${workflowName}.yml`];

      expect(wf).toMatchSnapshot();
      expect(wf.jobs["working-dir"].steps.map((s: any) => s.uses)).toEqual([
        "actions/checkout@generic-override",
        "actions/checkout@generic-override",
        "actions/checkout@explicit-v4",
      ]);
    });
  });

  describe("Download Artifact", () => {
    const downloadWorkflow = "DownloadArtifact";

    test("sets defaults correctly", () => {
      const project = new TestProject();

      const workflow = new GithubWorkflow(project.github!, downloadWorkflow);

      workflow.addJob("downloading-artifact", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [WorkflowSteps.downloadArtifact()],
      });

      const snapshot = Testing.snapshot(project)[workflow.file?.path!];

      expect(snapshot).toMatchInlineSnapshot(`
       {
         "jobs": {
           "downloading-artifact": {
             "permissions": {},
             "runs-on": "ubuntu-latest",
             "steps": [
               {
                 "id": "download_artifact",
                 "name": "Download artifact",
                 "uses": "actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333",
               },
             ],
           },
         },
         "name": "DownloadArtifact",
         "on": {},
       }
      `);
    });

    test("can set values ", () => {
      const project = new TestProject();

      const workflow = new GithubWorkflow(project.github!, downloadWorkflow);

      workflow.addJob("downloading-artifact", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [
          WorkflowSteps.downloadArtifact({
            with: {
              name: "foobar",
            },
          }),
        ],
      });

      const snapshot = Testing.snapshot(project)[workflow.file?.path!];
      expect(snapshot).toMatchInlineSnapshot(`
       {
         "jobs": {
           "downloading-artifact": {
             "permissions": {},
             "runs-on": "ubuntu-latest",
             "steps": [
               {
                 "id": "download_artifact",
                 "name": "Download artifact",
                 "uses": "actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333",
                 "with": {
                   "name": "foobar",
                 },
               },
             ],
           },
         },
         "name": "DownloadArtifact",
         "on": {},
       }
      `);
    });

    test("can set artifact-ids", () => {
      const project = new TestProject();

      const workflow = new GithubWorkflow(project.github!, downloadWorkflow);

      workflow.addJob("downloading-artifact", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [
          WorkflowSteps.downloadArtifact({
            with: {
              artifactIds: ["123", "456"],
            },
          }),
        ],
      });

      const snapshot = Testing.snapshot(project)[workflow.file?.path!];
      expect(snapshot).toMatchInlineSnapshot(`
       {
         "jobs": {
           "downloading-artifact": {
             "permissions": {},
             "runs-on": "ubuntu-latest",
             "steps": [
               {
                 "id": "download_artifact",
                 "name": "Download artifact",
                 "uses": "actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333",
                 "with": {
                   "artifact-ids": "123,456",
                 },
               },
             ],
           },
         },
         "name": "DownloadArtifact",
         "on": {},
       }
      `);
    });

    test("empty artifact-ids is omitted", () => {
      const project = new TestProject();

      const workflow = new GithubWorkflow(project.github!, downloadWorkflow);

      workflow.addJob("downloading-artifact", {
        runsOn: ["ubuntu-latest"],
        permissions: {},
        steps: [
          WorkflowSteps.downloadArtifact({
            with: {
              artifactIds: [],
            },
          }),
        ],
      });

      const snapshot = Testing.snapshot(project)[workflow.file?.path!];
      expect(snapshot).toMatchInlineSnapshot(`
       {
         "jobs": {
           "downloading-artifact": {
             "permissions": {},
             "runs-on": "ubuntu-latest",
             "steps": [
               {
                 "id": "download_artifact",
                 "name": "Download artifact",
                 "uses": "actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333",
                 "with": {},
               },
             ],
           },
         },
         "name": "DownloadArtifact",
         "on": {},
       }
      `);
    });
  });
});
