import type { WorkflowJob } from "../../lib/circleci";
import { Testing } from "../../src";
import type { CircleCiProps } from "../../src/circleci";
import {
  Circleci,
  isObjectContainingFieldExactly,
  PipelineParameterType,
} from "../../src/circleci";
// @ts-ignore
import { TestProject } from "../util";

test("full spec of api should be provided", () => {
  // GIVEN
  const p = new TestProject();
  const options: CircleCiProps = {
    orbs: {
      hello: "world:2.0",
    },
    jobs: [
      {
        identifier: "custom-job-1",
        docker: [
          {
            image: "golang:alpine",
            environment: {
              GO111MODULE: true,
            },
          },
        ],
        workingDirectory: ".",
        machine: {
          image: "node:alpine",
        },
        steps: [
          "checkout",
          {
            run: {
              command: ["echo $HELLOW_WORLD", "echo this is multiline"].join(
                "\n",
              ),
            },
          },
        ],
        parameters: {
          job1Param: {
            description: "job1Param description",
            type: PipelineParameterType.STRING,
            default: "job1Param default",
          },
        },
        circleciIpRanges: true,
      },
    ],
    workflows: [
      {
        identifier: "workflow1",
        when: {
          or: [
            { equal: ["main", "<< pipeline.git.branch >>"] },
            { equal: ["staging", "<< pipeline.git.branch >>"] },
          ],
        },
        triggers: [
          {
            schedule: {
              cron: "0 0 * * *",
              filters: {
                branches: {
                  only: ["main", "beta"],
                },
              },
            },
          },
        ],
        jobs: [
          {
            identifier: "job1",
            name: "renamedJob2",
            orbParameters: {
              "install-yarn": true,
              node_version: 16.13,
            },
            matrix: {
              parameters: {
                version: [0.1, 0.2, 0.3],
                platform: ["macos", "windows", "linux"],
              },
            },
          },
          {
            identifier: "checkout",
          },
        ],
      },
    ],
  };
  new Circleci(p, options);
  const snapshot = Testing.snapshot(p);
  const yaml = snapshot.files[".circleci/config.yml"];

  expect(snapshot.text[".circleci/config.yml"]).toMatchSnapshot();
  const wJob = yaml.workflows.workflow1.jobs[0].job1;
  expect(wJob.name).toEqual("renamedJob2");
  expect(wJob.matrix.parameters.platform).toContain("windows");
  // testing orb parameters and snake case should be ignored here
  expect(wJob).toEqual(
    expect.objectContaining({
      "install-yarn": true,
      node_version: 16.13,
    }),
  );
  expect(wJob).not.toHaveProperty("filters");
  expect(yaml.workflows.workflow1.jobs[1]).toBe("checkout");
  expect(yaml.workflows.workflow1.triggers).toEqual([
    {
      schedule: {
        cron: "0 0 * * *",
        filters: { branches: { only: ["main", "beta"] } },
      },
    },
  ]);

  const customJob = yaml.jobs["custom-job-1"];
  expect(customJob.docker[0].image).toEqual("golang:alpine");
  expect(customJob.machine.image).toEqual("node:alpine");
  expect(customJob.circleci_ip_ranges).toEqual(true);
  expect(customJob.steps).toHaveLength(2);
  expect(customJob.steps).toContain("checkout");
  expect(customJob).toEqual(
    // test snake case
    expect.objectContaining({ working_directory: "." }),
  );
  expect(customJob).toEqual(
    // test parameters
    expect.objectContaining({
      parameters: {
        job1Param: {
          description: "job1Param description",
          type: "string",
          default: "job1Param default",
        },
      },
    }),
  );
});

test.each([
  {
    name: "simple",
    filters: 'pipeline.git.branch == "main"',
  },
  {
    name: "compound",
    filters:
      'pipeline.git.branch == "main" and not (pipeline.trigger_source starts-with "api") or pipeline.git.tag starts-with "release"',
  },
  {
    name: "multiline",
    filters:
      'pipeline.parameters.run_integration_tests\nor pipeline.git.branch == "main"\nor pipeline.git.branch starts-with "deploy"',
  },
])("workflow job preserves $name expression filter", ({ filters }) => {
  const p = new TestProject();
  const job: WorkflowJob = { identifier: "build", filters };
  new Circleci(p, {
    workflows: [{ identifier: "workflow", jobs: [job] }],
  });

  const yaml = Testing.snapshot(p).files[".circleci/config.yml"];
  expect(yaml.workflows.workflow.jobs).toEqual([{ build: { filters } }]);
});

test("workflow job branch and tag filters are preserved", () => {
  const p = new TestProject();
  const filters = {
    branches: { only: ["main", "/release-.*/"], ignore: ["/feature-.*/"] },
    tags: { only: ["/v.*/"], ignore: ["/test-.*/"] },
  };
  new Circleci(p, {
    workflows: [
      {
        identifier: "workflow",
        jobs: [{ identifier: "build", filters }],
      },
    ],
  });

  const yaml = Testing.snapshot(p).files[".circleci/config.yml"];
  expect(yaml.workflows.workflow.jobs).toEqual([{ build: { filters } }]);
});

test("test type conversion for workflow jobs with identifier only", () => {
  const job1: WorkflowJob = {
    identifier: "checkout",
  };
  const job2: WorkflowJob = {
    identifier: "checkout",
    name: "hello-world",
  };
  expect(isObjectContainingFieldExactly(job1, "identifier")).toEqual(true);
  expect(isObjectContainingFieldExactly(job2, "identifier")).toEqual(false);
});

test("additional workflow can be added", () => {
  // GIVEN
  const p = new TestProject();
  const options: CircleCiProps = {
    orbs: {
      hello: "world:2.0",
    },
    workflows: [
      {
        identifier: "workflow1",
        jobs: [
          {
            identifier: "job1",
            context: ["context1"],
          },
          {
            identifier: "job2",
            name: "customName2",
          },
        ],
      },
    ],
  };
  const circle = new Circleci(p, options);
  circle.addWorkflow({
    identifier: "workflow3",
    jobs: [{ identifier: "job3", context: ["context3"] }],
  });
  const snapshot = Testing.snapshot(p);
  const circleci = snapshot.files[".circleci/config.yml"];
  expect(snapshot.text[".circleci/config.yml"]).toMatchSnapshot();
  expect(circleci.workflows.workflow1.jobs[1].job2.name).toEqual("customName2");
  expect(circleci.workflows.workflow3.jobs[0].job3.context).toEqual([
    "context3",
  ]);
});

test("orb with the same id can not be added", () => {
  // GIVEN
  const p = new TestProject();
  const options: CircleCiProps = {
    orbs: {
      hello: "world:2.0",
    },
    workflows: [
      {
        identifier: "workflow1",
        jobs: [
          {
            identifier: "job1",
            name: "renamedJob2",
          },
        ],
      },
    ],
  };
  const circle = new Circleci(p, options);
  expect(() => circle.addOrb("hello", "world:3.0")).toThrow(
    "Circleci Config already contains an orb named hello.",
  );

  const snapshot = Testing.snapshot(p);
  const circleci = snapshot.files[".circleci/config.yml"];
  expect(snapshot.text[".circleci/config.yml"]).toMatchSnapshot();
  expect(circleci.workflows.workflow1).toBeDefined();
  expect(circleci.orbs).toEqual({ hello: "world:2.0" });
});
