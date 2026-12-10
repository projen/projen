import * as yaml from "yaml";
import { GithubCredentials, workflows } from "../../src/github";
import { NodeProject } from "../../src/javascript/node-project";
import { synthSnapshot } from "../../src/util/synth";

test("with a GitHub app for authentication with limited permissions", () => {
  const project = new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    githubOptions: {
      projenCredentials: GithubCredentials.fromApp({
        owner: "projen",
        repositories: ["projen/one", "projen/two"],
        permissions: {
          pullRequests: workflows.AppPermission.WRITE,
          contents: workflows.AppPermission.WRITE,
        },
      }),
    },
  });

  const output = synthSnapshot(project);
  const selfMutation = yaml.parse(
    output[".github/workflows/self-mutation.yml"],
  );
  expect(selfMutation.jobs["self-mutation"].steps[1]).toMatchObject({
    name: "Generate token",
    with: {
      "app-id": `\${{ secrets.PROJEN_APP_ID }}`,
      "private-key": `\${{ secrets.PROJEN_APP_PRIVATE_KEY }}`,
      owner: "projen",
      repositories: "projen/one,projen/two",
      "permission-pull-requests": "write",
      "permission-contents": "write",
    },
  });
});

test("with a GitHub app's client ID, the token step passes client-id instead of app-id", () => {
  const project = new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    githubOptions: {
      projenCredentials: GithubCredentials.fromApp({
        clientIdSecret: "PROJEN_APP_CLIENT_ID",
      }),
    },
  });

  const output = synthSnapshot(project);
  const selfMutation = yaml.parse(
    output[".github/workflows/self-mutation.yml"],
  );
  const step = selfMutation.jobs["self-mutation"].steps[1];
  expect(step).toMatchObject({
    name: "Generate token",
    with: {
      "client-id": `\${{ secrets.PROJEN_APP_CLIENT_ID }}`,
      "private-key": `\${{ secrets.PROJEN_APP_PRIVATE_KEY }}`,
    },
  });
  expect(step.with["app-id"]).toBeUndefined();
});

test("with environment for PAT credentials", () => {
  const project = new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    githubOptions: {
      projenCredentials: GithubCredentials.fromPersonalAccessToken({
        secret: "MY_TOKEN",
        environment: "protected-env",
      }),
    },
  });

  const output = synthSnapshot(project);
  const selfMutation = yaml.parse(
    output[".github/workflows/self-mutation.yml"],
  );
  expect(selfMutation.jobs["self-mutation"].environment).toBe("protected-env");
});

test("with environment for GitHub App credentials", () => {
  const project = new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    githubOptions: {
      projenCredentials: GithubCredentials.fromApp({
        environment: "app-env",
      }),
    },
  });

  const output = synthSnapshot(project);
  const selfMutation = yaml.parse(
    output[".github/workflows/self-mutation.yml"],
  );
  expect(selfMutation.jobs["self-mutation"].environment).toBe("app-env");
});

test("no environment by default", () => {
  const project = new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
  });

  const output = synthSnapshot(project);
  const selfMutation = yaml.parse(
    output[".github/workflows/self-mutation.yml"],
  );
  expect(selfMutation.jobs["self-mutation"].environment).toBeUndefined();
});

test("fromApp throws when both appIdSecret and clientIdSecret are set", () => {
  expect(() =>
    GithubCredentials.fromApp({
      appIdSecret: "MY_APP_ID",
      clientIdSecret: "MY_CLIENT_ID",
    }),
  ).toThrow(
    "Only one of 'appIdSecret' or 'clientIdSecret' may be specified, not both.",
  );
});
