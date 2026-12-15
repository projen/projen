import { Testing } from "../../src";
import { DependencyType } from "../../src/dependencies";
import { GithubCredentials, workflows } from "../../src/github";
import type { NodeProjectOptions } from "../../src/javascript";
import {
  NodePackageManager,
  NodeProject,
  UpgradeDependencies,
  UpgradeDependenciesSchedule,
} from "../../src/javascript";
import { ProjenTaskRunner } from "../../src/task-runner";

test("allows including deprecated versions", () => {
  const project = createProject({
    deps: ["some-dep"],
    depsUpgradeOptions: {
      includeDeprecatedVersions: true,
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0]).toMatchInlineSnapshot(`
   {
     "execArgs": [
       "npx",
       "npm-check-updates@22",
       "--upgrade",
       "--target=minor",
       "--peer",
       "--deprecated",
       "--dep=dev,prod,peer,optional",
       "--filter=jest,projen,some-dep",
     ],
   }
  `);
});

test("allows configuring semantic commit type", () => {
  const project = createProject({
    deps: ["some-dep"],
    depsUpgradeOptions: {
      semanticCommit: "feat",
    },
  });

  project.deps.addDependency("x", DependencyType.DEVENV);

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test("allows configuring specific dependency types", () => {
  const project = createProject({
    deps: ["some-dep"],
    depsUpgradeOptions: {
      types: [DependencyType.RUNTIME, DependencyType.BUILD],
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=prod,dev",
         "--filter=some-dep,jest,projen",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "some-dep",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("bundled dependency type maps to prod for ncu", () => {
  const project = createProject({
    bundledDeps: ["some-bundled-dep"],
    depsUpgradeOptions: {
      types: [DependencyType.BUNDLED],
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toContain("--dep=prod");
  expect(tasks.upgrade.steps[0].execArgs).toContain(
    "--filter=some-bundled-dep",
  );
});

test("upgrade command includes only dependencies of configured types", () => {
  const project = createProject({
    deps: ["some-dep"],
    devDeps: ["some-dev-dep"],
    depsUpgradeOptions: {
      // 'devDeps' are added as BUILD
      types: [DependencyType.BUILD],
    },
  });
  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[2].execArgs).toStrictEqual([
    "yarn",
    "upgrade",
    "commit-and-tag-version",
    "constructs",
    "jest",
    "jest-junit",
    "projen",
    "some-dev-dep",
  ]);
});

test("upgrades command includes all dependencies", () => {
  const project = createProject({
    deps: ["some-dep"],
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen,some-dep",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
         "some-dep",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("ncu upgrade command does not include dependencies with any version constraint, but package manager upgrade does", () => {
  const project = createProject({
    deps: ["some-dep@^10", "other-dep@10.0.0"],
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;

  expect(tasks.upgrade.steps[0].execArgs).not.toContain("some-dep");
  expect(tasks.upgrade.steps[2].execArgs).toContain("some-dep");
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
         "other-dep",
         "some-dep",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("ncu upgrade command should include dependencies with * versions, along with package manager upgrade", () => {
  const project = createProject({
    deps: ["some-dep@*"],
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;

  expect(tasks.upgrade.steps[0].execArgs).toContain(
    "--filter=jest,projen,some-dep",
  );
  expect(tasks.upgrade.steps[2].execArgs).toContain("some-dep");
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen,some-dep",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
         "some-dep",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("ncu upgrade command is not added if no ncu upgrades are needed", () => {
  const project = createProject({
    deps: ["some-dep@^10", "other-dep@10.0.0"],
    depsUpgradeOptions: {
      exclude: [
        "constructs",
        "jest",
        "jest-junit",
        "projen",
        "commit-and-tag-version",
      ],
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;

  expect(tasks.upgrade.steps[0].exec).not.toContain("npm-check-updates");
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "other-dep",
         "some-dep",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("upgrades command includes dependencies added post instantiation", () => {
  const project = createProject({});

  project.addDeps("some-dep");

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen,some-dep",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
         "some-dep",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("upgrades command doesn't include ignored packages", () => {
  const project = createProject({
    deps: ["dep1", "dep2"],
    depsUpgradeOptions: {
      exclude: ["dep2"],
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen,dep1",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
         "dep1",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("upgrades command includes only included packages", () => {
  const project = createProject({
    deps: ["dep1", "dep2"],
    depsUpgradeOptions: {
      include: ["dep1"],
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toMatchInlineSnapshot(`
   [
     "npx",
     "npm-check-updates@22",
     "--upgrade",
     "--target=minor",
     "--peer",
     "--no-deprecated",
     "--dep=dev,prod,peer,optional",
     "--filter=dep1",
   ]
  `);
  expect(tasks.upgrade.steps[2].execArgs).toStrictEqual([
    "yarn",
    "upgrade",
    "dep1",
  ]);
});

test("upgrade task can be overwritten", () => {
  const project = createProject({
    depsUpgrade: true,
  });

  project.removeTask("upgrade");
  const newTask = project.addTask("upgrade");
  newTask.exec("echo 'hello world'");

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;

  expect(tasks.upgrade.steps[0].exec).toStrictEqual(`echo 'hello world'`);
});

test("upgrade workflow can be overwritten", () => {
  const project = createProject({
    depsUpgrade: true,
    github: true,
  });

  project
    .tryFindObjectFile(".github/workflows/upgrade-main.yml")
    ?.addOverride("hello", "world");

  const snapshot = Testing.snapshot(project).files;
  const upgrade = snapshot[".github/workflows/upgrade-main.yml"];
  expect(upgrade.hello).toStrictEqual("world");
});

test("default options", () => {
  const project = createProject();

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test.each([
  {
    name: "default",
    description: undefined,
    expected: "Upgrades project dependencies.",
  },
  {
    name: "single line",
    description: "Review the dependency changes",
    expected: "Review the dependency changes.",
  },
  {
    name: "multiline Markdown, quotes, and Chinese",
    description: '# 升级说明\n\n- 检查 "兼容性"\n- Run `npm test`',
    expected: '# 升级说明\n\n- 检查 "兼容性"\n- Run `npm test`.',
  },
  {
    name: "trailing period and whitespace",
    description: "Review the dependency changes. \n\t",
    expected: "Review the dependency changes.",
  },
  {
    name: "other trailing punctuation",
    description: "Review the dependency changes!",
    expected: "Review the dependency changes!.",
  },
  { name: "empty", description: "", expected: "." },
  { name: "whitespace only", description: " \t\n", expected: "." },
])("pull request description: $name", ({ description, expected }) => {
  const depsUpgradeOptions = {
    pullRequestTitle: "review dependencies",
    pullRequestDescription: description,
  };
  const snapshot = Testing.snapshot(
    createProject({ depsUpgradeOptions }),
  ).files;
  const upgrade: { jobs: { pr: workflows.Job } } =
    snapshot[".github/workflows/upgrade-main.yml"];
  const createPr = upgrade.jobs.pr.steps.find(
    (step) => step.id === "create-pr",
  );
  const body = [
    `${expected} See details in [workflow run].`,
    "",
    "[Workflow Run]: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}",
    "",
    "------",
    "",
    '*Automatically created by projen via the "upgrade-main" workflow*',
  ].join("\n");

  expect(createPr?.with?.title).toBe("chore(deps): review dependencies");
  expect(createPr?.with?.body).toBe(body);
  expect(createPr?.with?.["commit-message"]).toBe(
    `chore(deps): review dependencies\n\n${body}`,
  );
});

test("custom description changes only PR bodies and commit messages for all target branches", () => {
  const branches = ["main", "maintenance"];
  const depsUpgradeOptions = {
    pullRequestTitle: "review dependencies",
    semanticCommit: "fix",
    signoff: false,
    workflowOptions: {
      branches,
      schedule: UpgradeDependenciesSchedule.MONTHLY,
      labels: ["dependencies"],
      assignees: ["repo-maintainer"],
      projenCredentials: GithubCredentials.fromApp(),
    },
  };
  const baseline = Testing.snapshot(
    createProject({ depsUpgradeOptions }),
  ).files;
  const customOptions = {
    ...depsUpgradeOptions,
    pullRequestDescription: "Check the migration guide before merging.",
  };
  const customized = Testing.snapshot(
    createProject({ depsUpgradeOptions: customOptions }),
  ).files;

  for (const branch of branches) {
    const file = `.github/workflows/upgrade-${branch}.yml`;
    const original: { jobs: { pr: workflows.Job } } = baseline[file];
    const body = [
      "Check the migration guide before merging. See details in [workflow run].",
      "",
      "[Workflow Run]: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}",
      "",
      "------",
      "",
      `*Automatically created by projen via the "upgrade-${branch}" workflow*`,
    ].join("\n");

    expect(original.jobs.pr.steps.some((step) => step.id === "create-pr")).toBe(
      true,
    );
    expect(customized[file]).toEqual({
      ...original,
      jobs: {
        ...original.jobs,
        pr: {
          ...original.jobs.pr,
          steps: original.jobs.pr.steps.map((step) =>
            step.id === "create-pr"
              ? {
                  ...step,
                  with: {
                    ...step.with,
                    body,
                    "commit-message": `fix(deps): review dependencies\n\n${body}`,
                  },
                }
              : step,
          ),
        },
      },
    });
  }

  const workflowFiles = branches.map(
    (branch) => `.github/workflows/upgrade-${branch}.yml`,
  );
  expect(Object.keys(customized)).toEqual(Object.keys(baseline));
  for (const file of Object.keys(baseline)) {
    if (!workflowFiles.includes(file)) {
      expect(customized[file]).toEqual(baseline[file]);
    }
  }
});

test("custom options", () => {
  const project = createProject({
    depsUpgradeOptions: {
      workflowOptions: {
        schedule: UpgradeDependenciesSchedule.MONTHLY,
      },
    },
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test("disables automatic upgrades", () => {
  const project = createProject({
    depsUpgradeOptions: {
      workflowOptions: {
        schedule: UpgradeDependenciesSchedule.NEVER,
      },
    },
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test("with a GitHub app for authentication", () => {
  const project = createProject({
    githubOptions: {
      projenCredentials: GithubCredentials.fromApp(),
    },
    depsUpgradeOptions: {
      workflowOptions: {
        schedule: UpgradeDependenciesSchedule.MONTHLY,
      },
    },
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test("with a GitHub app for authentication with limited permissions", () => {
  const project = createProject({
    githubOptions: {
      projenCredentials: GithubCredentials.fromApp({
        permissions: {
          pullRequests: workflows.AppPermission.WRITE,
          contents: workflows.AppPermission.WRITE,
        },
      }),
    },
    depsUpgradeOptions: {
      workflowOptions: {
        schedule: UpgradeDependenciesSchedule.MONTHLY,
      },
    },
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test("branches default to release branches", () => {
  const project = createProject({
    majorVersion: 1,
    releaseBranches: {
      branch1: { majorVersion: 2 },
      branch2: { majorVersion: 3 },
    },
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
  expect(snapshot[".github/workflows/upgrade-branch1.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-branch1.yml"]).toMatchSnapshot();
  expect(snapshot[".github/workflows/upgrade-branch2.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-branch2.yml"]).toMatchSnapshot();
});

test("considers branches added post project instantiation", () => {
  const project = createProject({
    majorVersion: 1,
    releaseBranches: {
      branch1: { majorVersion: 2 },
    },
  });

  project.release?.addBranch("branch2", { majorVersion: 3 });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
  expect(snapshot[".github/workflows/upgrade-branch1.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-branch1.yml"]).toMatchSnapshot();
  expect(snapshot[".github/workflows/upgrade-branch2.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-branch2.yml"]).toMatchSnapshot();
});

test("can upgrade multiple branches", () => {
  const project = createProject({
    depsUpgradeOptions: {
      workflowOptions: {
        branches: ["branch1", "branch2"],
      },
    },
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-branch1.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-branch1.yml"]).toMatchSnapshot();
  expect(snapshot[".github/workflows/upgrade-branch2.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-branch2.yml"]).toMatchSnapshot();
});

test("git identity can be customized", () => {
  const project = createProject({
    depsUpgradeOptions: {
      workflowOptions: {
        gitIdentity: {
          name: "Foo Bar",
          email: "foo@bar.com",
        },
      },
    },
  });

  const snapshot = Testing.snapshot(project).files;
  const upgrade = snapshot[".github/workflows/upgrade-main.yml"];
  expect(upgrade.jobs.pr.steps[3]).toEqual({
    name: "Set git identity",
    id: "set_git_identity",
    run: [
      'git config user.name "Foo Bar"',
      'git config user.email "foo@bar.com"',
    ].join("\n"),
  });
});

test("github runner can be customized", () => {
  const project = createProject({
    depsUpgradeOptions: {
      workflowOptions: {
        runsOn: ["self-hosted"],
      },
    },
  });

  const snapshot = Testing.snapshot(project).files;
  const upgrade = snapshot[".github/workflows/upgrade-main.yml"];
  expect(upgrade.jobs.upgrade["runs-on"]).toEqual("self-hosted");
  expect(upgrade.jobs.pr["runs-on"]).toEqual("self-hosted");
});

test("labels and assignees can be customized", () => {
  const project = createProject({
    depsUpgradeOptions: {
      workflowOptions: {
        labels: ["deps-upgrade-label"],
        assignees: ["repo-maintainer"],
      },
    },
  });

  const snapshot = Testing.snapshot(project).files;
  const upgrade = snapshot[".github/workflows/upgrade-main.yml"];
  expect(upgrade.jobs.pr.steps[4].with.labels).toEqual("deps-upgrade-label");
  expect(upgrade.jobs.pr.steps[4].with.assignees).toEqual("repo-maintainer");
});

test("upgrade task created without projen defined versions at NodeProject", () => {
  const prj = new NodeProject({
    defaultReleaseBranch: "main",
    name: "test project",
    deps: ["npm@^8", "axios@~0.20.0", "markdownlint@0.24.0"],
  });
  const tasks =
    Testing.snapshot(prj).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
         "axios",
         "markdownlint",
         "npm",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("empty upgrade list", () => {
  const project = createProject({
    depsUpgradeOptions: {
      exclude: [
        "constructs",
        "jest",
        "jest-junit",
        "npm-check-updates",
        "projen",
        "commit-and-tag-version",
      ],
    },
  });
  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toStrictEqual([
    "echo",
    "No dependencies to upgrade.",
  ]);
});

test("uses the proper yarn berry upgrade command", () => {
  const project = createProject({
    packageManager: NodePackageManager.YARN_BERRY,
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.env).toStrictEqual({
    CI: "0",
    YARN_ENABLE_IMMUTABLE_INSTALLS: "false",
  });
  // yarn berry must use -R flag, otherwise packages will be updated to latest regardless of what's in the package manifest
  expect(tasks.upgrade.steps[2].execArgs).toStrictEqual([
    "yarn",
    "up",
    "-R",
    "commit-and-tag-version",
    "constructs",
    "jest",
    "jest-junit",
    "projen",
  ]);
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "yarn",
         "dlx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=jest,projen",
       ],
     },
     {
       "exec": "yarn install --no-immutable",
     },
     {
       "execArgs": [
         "yarn",
         "up",
         "-R",
         "commit-and-tag-version",
         "constructs",
         "jest",
         "jest-junit",
         "projen",
       ],
     },
     {
       "exec": "yarn projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});

test("given pull request workflow correct permissions when using GitHub token", () => {
  const project = createProject({
    projenCredentials: GithubCredentials.fromPersonalAccessToken({
      secret: "GITHUB_TOKEN",
    }),
  });

  const snapshot = Testing.snapshot(project).text;
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toBeDefined();
  expect(snapshot[".github/workflows/upgrade-main.yml"]).toMatchSnapshot();
});

test("subprojects get upgrade workflows and are run in the correct working directory", () => {
  // GIVEN
  const parent = createProject({
    release: false,
  });
  createProject({
    parent,
    name: "child",
    outdir: "asdf/xyz",
    depsUpgrade: true,
  });

  // THEN
  const snapshot = Testing.snapshot(parent).files;
  const rootWf = snapshot[".github/workflows/upgrade.yml"];
  const childWf = snapshot[".github/workflows/upgrade_child.yml"];

  expect(rootWf.jobs.upgrade.steps[2]["working-directory"]).toBeUndefined();
  expect(childWf.jobs.upgrade.steps[2]["working-directory"]).toBe("./asdf/xyz");
});

test("subprojects can have custom upgrade workflows", () => {
  // GIVEN
  const parent = createProject({
    release: false,
  });
  const child = createProject({
    parent,
    name: "child",
    outdir: "asdf/xyz",
    depsUpgrade: false,
  });

  new UpgradeDependencies(child, {
    taskName: "upgrade-something",
  });

  // THEN
  const snapshot = Testing.snapshot(parent).files;
  const wf = snapshot[".github/workflows/upgrade-something_child.yml"];

  expect(wf.jobs.upgrade.steps[2]["working-directory"]).toBe("./asdf/xyz");
});

test("cooldown adds flags to npm-check-updates and npm", () => {
  const project = createProject({
    packageManager: NodePackageManager.NPM,
    deps: ["some-dep"],
    depsUpgradeOptions: {
      cooldown: 3,
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toContain("--cooldown=3");
  expect(tasks.upgrade.env?.NPM_CONFIG_BEFORE).toContain(
    'node -p "new Date(Date.now()-259200000).toISOString()"',
  );
});

test("cooldown adds flags to npm-check-updates and pnpm", () => {
  const project = createProject({
    packageManager: NodePackageManager.PNPM,
    deps: ["some-dep"],
    depsUpgradeOptions: {
      cooldown: 3,
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toContain("--cooldown=3");
  expect(tasks.upgrade.steps[2].execArgs).toContain(
    "--config.minimum-release-age=4320",
  );
});

test("cooldown adds flags to npm-check-updates and bun", () => {
  const project = createProject({
    packageManager: NodePackageManager.BUN,
    deps: ["some-dep"],
    depsUpgradeOptions: {
      cooldown: 3,
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toContain("--cooldown=3");
  expect(tasks.upgrade.steps[2].execArgs).toContain(
    "--minimum-release-age=259200",
  );
});

test("cooldown adds flags to npm-check-updates and yarn berry", () => {
  const project = createProject({
    packageManager: NodePackageManager.YARN_BERRY,
    deps: ["some-dep"],
    depsUpgradeOptions: {
      cooldown: 3,
    },
  });

  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  expect(tasks.upgrade.steps[0].execArgs).toContain("--cooldown=3");
  expect(tasks.upgrade.env?.YARN_NPM_MINIMAL_AGE_GATE).toBe("4320");
});

test("throws error when using cooldown with yarn", () => {
  expect(() =>
    createProject({
      packageManager: NodePackageManager.YARN,
      deps: ["some-dep"],
      depsUpgradeOptions: {
        cooldown: 3,
      },
    }),
  ).toThrow("The 'cooldown' option is not supported with yarn classic");
});

test("throws error when using cooldown with yarn classic", () => {
  expect(() =>
    createProject({
      packageManager: NodePackageManager.YARN_CLASSIC,
      deps: ["some-dep"],
      depsUpgradeOptions: {
        cooldown: 3,
      },
    }),
  ).toThrow("The 'cooldown' option is not supported with yarn classic");
});

test("throws error when cooldown is negative", () => {
  expect(() =>
    createProject({
      packageManager: NodePackageManager.NPM,
      deps: ["some-dep"],
      depsUpgradeOptions: {
        cooldown: -1,
      },
    }),
  ).toThrow("The 'cooldown' option must be a non-negative integer");
});

test("throws error when cooldown is not an integer", () => {
  expect(() =>
    createProject({
      packageManager: NodePackageManager.NPM,
      deps: ["some-dep"],
      depsUpgradeOptions: {
        cooldown: 3.5,
      },
    }),
  ).toThrow("The 'cooldown' option must be a non-negative integer");
});

function createProject(
  options: Omit<
    Partial<NodeProjectOptions>,
    "defaultReleaseBranch" | "dependenciesUpgrade"
  > = {},
): NodeProject {
  return new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    ...options,
  });
}
