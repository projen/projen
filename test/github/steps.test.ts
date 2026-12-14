import { Testing } from "../../src";
import { TestProject } from "../util";

describe("workflow steps", () => {
  test("can synth all options", () => {
    // GIVEN
    const project = new TestProject();
    const wf = project.github?.addWorkflow("my-workflow");

    // WHEN
    wf?.addJob("foobar", {
      permissions: {},
      steps: [
        {
          if: "${{ true }}",
          id: "foobar",
          continueOnError: true,
          env: {
            ONE: "two",
          },
          name: "test name",
          run: 'echo "test"',
          shell: "bash",
          timeoutMinutes: 10,
          workingDirectory: "/",
        },
      ],
    });

    // THEN
    const snap = Testing.snapshot(project)[".github/workflows/my-workflow.yml"];
    expect(snap).toMatchInlineSnapshot(`
     {
       "jobs": {
         "foobar": {
           "permissions": {},
           "steps": [
             {
               "continue-on-error": true,
               "env": {
                 "ONE": "two",
               },
               "id": "foobar",
               "if": "\${{ true }}",
               "name": "test name",
               "run": "echo "test"",
               "shell": "bash",
               "timeout-minutes": 10,
               "working-directory": "/",
             },
           ],
         },
       },
       "name": "my-workflow",
       "on": {},
     }
    `);
  });

  test("can synth background, wait, wait-all, cancel and parallel", () => {
    // GIVEN
    const project = new TestProject();
    const wf = project.github?.addWorkflow("my-workflow");

    // WHEN
    wf?.addJob("foobar", {
      permissions: {},
      steps: [
        {
          id: "server",
          name: "Start server",
          run: "npm start",
          background: true,
        },
        {
          id: "build-frontend",
          name: "Build frontend",
          run: "npm run build:frontend",
          background: true,
        },
        {
          id: "build-backend",
          name: "Build backend",
          run: "npm run build:backend",
          background: true,
        },
        {
          name: "Wait for both builds",
          wait: ["build-frontend", "build-backend"],
        },
        {
          name: "Wait for the server",
          wait: ["server"],
        },
        {
          name: "Wait for everything else",
          waitAll: true,
        },
        {
          name: "Stop the server",
          cancel: "server",
        },
        {
          parallel: [
            { name: "Build docs", run: "npm run build:docs" },
            { name: "Build assets", run: "npm run build:assets" },
          ],
        },
      ],
    });

    // THEN
    const snap = Testing.snapshot(project)[".github/workflows/my-workflow.yml"];
    expect(snap).toMatchInlineSnapshot(`
     {
       "jobs": {
         "foobar": {
           "permissions": {},
           "steps": [
             {
               "background": true,
               "id": "server",
               "name": "Start server",
               "run": "npm start",
             },
             {
               "background": true,
               "id": "build-frontend",
               "name": "Build frontend",
               "run": "npm run build:frontend",
             },
             {
               "background": true,
               "id": "build-backend",
               "name": "Build backend",
               "run": "npm run build:backend",
             },
             {
               "id": "wait_for_both_builds",
               "name": "Wait for both builds",
               "wait": [
                 "build-frontend",
                 "build-backend",
               ],
             },
             {
               "id": "wait_for_the_server",
               "name": "Wait for the server",
               "wait": [
                 "server",
               ],
             },
             {
               "id": "wait_for_everything_else",
               "name": "Wait for everything else",
               "wait-all": true,
             },
             {
               "cancel": "server",
               "id": "stop_the_server",
               "name": "Stop the server",
             },
             {
               "id": "auto_e3b0c442",
               "parallel": [
                 {
                   "name": "Build docs",
                   "run": "npm run build:docs",
                 },
                 {
                   "name": "Build assets",
                   "run": "npm run build:assets",
                 },
               ],
             },
           ],
         },
       },
       "name": "my-workflow",
       "on": {},
     }
    `);
  });
});
