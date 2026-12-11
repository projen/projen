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
  expect(selfMutation.jobs["self-mutation"].steps[2]).toMatchObject({
    name: "Generate token",
    with: {
      "client-id": `\${{ secrets.PROJEN_APP_CLIENT_ID || secrets.PROJEN_APP_ID }}`,
      "private-key": `\${{ secrets.PROJEN_APP_PRIVATE_KEY }}`,
      owner: "projen",
      repositories: "projen/one,projen/two",
      "permission-pull-requests": "write",
      "permission-contents": "write",
    },
  });
});

test("by default, the token step prefers the Client ID and falls back to the App ID", () => {
  const project = new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    githubOptions: {
      projenCredentials: GithubCredentials.fromApp(),
    },
  });

  const output = synthSnapshot(project);
  const selfMutation = yaml.parse(
    output[".github/workflows/self-mutation.yml"],
  );
  const steps = selfMutation.jobs["self-mutation"].steps;
  expect(steps[1]).toMatchObject({
    name: "Check GitHub App credentials",
    env: {
      HAS_CLIENT_ID: "${{ secrets.PROJEN_APP_CLIENT_ID != '' }}",
    },
    shell: "bash",
    run: '[ "$HAS_CLIENT_ID" = "true" ] || echo "::warning title=GitHub App ID is deprecated::Add the App Client ID as the PROJEN_APP_CLIENT_ID secret."',
  });
  expect(steps[2]).toMatchObject({
    name: "Generate token",
    with: {
      "client-id":
        "${{ secrets.PROJEN_APP_CLIENT_ID || secrets.PROJEN_APP_ID }}",
      "private-key": "${{ secrets.PROJEN_APP_PRIVATE_KEY }}",
    },
  });
  expect(steps[2].with["app-id"]).toBeUndefined();
});

test("with both secret names set, the check and the fallback use them", () => {
  const credentials = GithubCredentials.fromApp({
    clientIdSecret: "MY_CLIENT_ID",
    appIdSecret: "MY_APP_ID",
    privateKeySecret: "MY_KEY",
  });

  const [check, token] = credentials.setupSteps;
  expect(check.env).toEqual({
    HAS_CLIENT_ID: "${{ secrets.MY_CLIENT_ID != '' }}",
  });
  expect(check.run).toContain(
    "Add the App Client ID as the MY_CLIENT_ID secret.",
  );
  expect(token.with).toEqual({
    "client-id": "${{ secrets.MY_CLIENT_ID || secrets.MY_APP_ID }}",
    "private-key": "${{ secrets.MY_KEY }}",
  });
  expect(credentials.tokenRef).toBe(
    "${{ steps.generate_token.outputs.token }}",
  );
});

test("with only appIdSecret set, the App ID is used without the default Client ID and always warns", () => {
  const credentials = GithubCredentials.fromApp({
    appIdSecret: "APPROVER_APP_ID",
    privateKeySecret: "APPROVER_APP_PRIVATE_KEY",
  });

  const [check, token] = credentials.setupSteps;
  expect(check.name).toBe("Check GitHub App credentials");
  expect(check.env).toBeUndefined();
  expect(check.run).toMatch(/^echo "::warning /);
  expect(check.run).toContain("Set clientIdSecret");
  expect(check.run).toContain("in place of APPROVER_APP_ID");
  expect(check.run).not.toContain("PROJEN_APP_CLIENT_ID");
  expect(token.with).toEqual({
    "client-id": "${{ secrets.APPROVER_APP_ID }}",
    "private-key": "${{ secrets.APPROVER_APP_PRIVATE_KEY }}",
  });
});

test("with only clientIdSecret set, there is no fallback and no check step", () => {
  const credentials = GithubCredentials.fromApp({
    clientIdSecret: "APPROVER_APP_CLIENT_ID",
    privateKeySecret: "APPROVER_APP_PRIVATE_KEY",
  });

  const steps = credentials.setupSteps;
  expect(steps).toHaveLength(1);
  expect(steps[0].name).toBe("Generate token");
  expect(steps[0].with).toEqual({
    "client-id": "${{ secrets.APPROVER_APP_CLIENT_ID }}",
    "private-key": "${{ secrets.APPROVER_APP_PRIVATE_KEY }}",
  });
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
