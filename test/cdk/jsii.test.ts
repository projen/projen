import { join } from "path";
import { awscdk, javascript, Testing } from "../../src";
import type { JsiiProjectOptions } from "../../src/cdk";
import { JsiiProject } from "../../src/cdk";

// Every publish task starts with a shell-free branch guard that compares the
// checked out branch (resolved through the task's dynamic env) with the release
// branch. The script itself is covered by test/release/publish-branch-guard.
const BRANCH_GUARD_ENV = (branch: string) => ({
  PUBLISH_BRANCH: branch,
  CURRENT_BRANCH: "$(git rev-parse --abbrev-ref HEAD)",
});
const BRANCH_GUARD_STEP = { execArgs: ["node", "-e", expect.any(String)] };

describe("JsiiProject with default settings", () => {
  it("synthesizes", () => {
    const project = new JsiiProject({
      authorAddress: "hello@hello.com",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "project",
      defaultReleaseBranch: "main",
    });

    const output = Testing.snapshot(project).text;
    expect(output).toMatchSnapshot();
  });
});

describe("author", () => {
  test("authorEmail and authorAddress can be the same value", () => {
    const project = new JsiiProject({
      authorAddress: "hello@hello.com",
      authorEmail: "hello@hello.com",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "project",
      defaultReleaseBranch: "master",
    });

    const pkgjson = Testing.snapshot(project).files["package.json"];
    expect(pkgjson.author).toStrictEqual({
      email: "hello@hello.com",
      name: "My Name",
      organization: false,
    });
  });

  test("authorUrl and authorAddress can be the same value", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "project",
      defaultReleaseBranch: "master",
    });

    const pkgjson = Testing.snapshot(project).files["package.json"];
    expect(pkgjson.author).toStrictEqual({
      name: "My Name",
      organization: false,
      url: "https://foo.bar",
    });
  });
});

describe("maven repository options", () => {
  test("use maven central as repository", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToMaven: {
        javaPackage: "io.github.cdklabs.watchful",
        mavenGroupId: "io.github.cdklabs",
        mavenArtifactId: "cdk-watchful",
      },
      defaultReleaseBranch: "master",
      publishTasks: true,
    });

    const outdir = Testing.snapshot(project).files;

    expect(outdir[".projen/tasks.json"].tasks["publish:maven"]).toStrictEqual({
      name: "publish:maven",
      description: "Publish this package to Maven Central",
      env: {
        MAVEN_SERVER_ID: "central-ossrh",
        ...BRANCH_GUARD_ENV("master"),
      },
      requiredEnv: [
        "MAVEN_GPG_PRIVATE_KEY",
        "MAVEN_GPG_PRIVATE_KEY_PASSPHRASE",
        "MAVEN_PASSWORD",
        "MAVEN_USERNAME",
        "MAVEN_STAGING_PROFILE_ID",
      ],
      steps: [
        BRANCH_GUARD_STEP,
        { execArgs: ["npx", "-p", "publib@latest", "publib-maven"] },
      ],
    });

    const workflow = outdir[".github/workflows/release.yml"];
    const publishStep = workflow.jobs.release_maven.steps.find(
      (step: any) => step.run === "npx '-p' 'publib@latest' 'publib-maven'",
    );
    expect(publishStep.env).toMatchObject({
      MAVEN_SERVER_ID: "central-ossrh",
      MAVEN_USERNAME: "${{ secrets.MAVEN_USERNAME }}",
    });
    expect(publishStep.env).not.toHaveProperty("MAVEN_REPOSITORY_URL");
    expect(Object.values(workflow.jobs)).not.toContainEqual(
      expect.objectContaining({
        permissions: expect.objectContaining({ packages: "write" }),
      }),
    );
  });

  test("can use custom nexus repo endpoint", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToMaven: {
        javaPackage: "io.github.cdklabs.watchful",
        mavenGroupId: "io.github.cdklabs",
        mavenArtifactId: "cdk-watchful",
        mavenServerId: "ossrh",
        mavenEndpoint: "https://s01.oss.sonatype.org",
      },
      defaultReleaseBranch: "master",
      publishTasks: true,
    });

    const outdir = Testing.snapshot(project).files;

    expect(outdir[".projen/tasks.json"].tasks["publish:maven"]).toStrictEqual({
      name: "publish:maven",
      description: "Publish this package to Maven Central",
      env: {
        MAVEN_SERVER_ID: "ossrh",
        MAVEN_ENDPOINT: "https://s01.oss.sonatype.org",
        ...BRANCH_GUARD_ENV("master"),
      },
      requiredEnv: [
        "MAVEN_GPG_PRIVATE_KEY",
        "MAVEN_GPG_PRIVATE_KEY_PASSPHRASE",
        "MAVEN_PASSWORD",
        "MAVEN_USERNAME",
        "MAVEN_STAGING_PROFILE_ID",
      ],
      steps: [
        BRANCH_GUARD_STEP,
        { execArgs: ["npx", "-p", "publib@latest", "publib-maven"] },
      ],
    });

    const workflow = outdir[".github/workflows/release.yml"];
    const publishStep = workflow.jobs.release_maven.steps.find(
      (step: any) => step.run === "npx '-p' 'publib@latest' 'publib-maven'",
    );
    expect(publishStep.env).toMatchObject({
      MAVEN_ENDPOINT: "https://s01.oss.sonatype.org",
      MAVEN_SERVER_ID: "ossrh",
      MAVEN_USERNAME: "${{ secrets.MAVEN_USERNAME }}",
    });
    expect(publishStep.env).not.toHaveProperty("MAVEN_REPOSITORY_URL");
    expect(Object.values(workflow.jobs)).not.toContainEqual(
      expect.objectContaining({
        permissions: expect.objectContaining({ packages: "write" }),
      }),
    );
  });

  test("use github as repository", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToMaven: {
        javaPackage: "io.github.cdklabs.watchful",
        mavenGroupId: "io.github.cdklabs",
        mavenArtifactId: "cdk-watchful",
        mavenRepositoryUrl: "https://maven.pkg.github.com/eladb",
      },
      defaultReleaseBranch: "master",
      publishTasks: true,
    });

    const outdir = Testing.snapshot(project).files;

    expect(outdir[".projen/tasks.json"].tasks["publish:maven"]).toStrictEqual({
      name: "publish:maven",
      description: "Publish this package to Maven Central",
      env: {
        MAVEN_SERVER_ID: "github",
        MAVEN_REPOSITORY_URL: "https://maven.pkg.github.com/eladb",
        ...BRANCH_GUARD_ENV("master"),
      },
      requiredEnv: ["MAVEN_PASSWORD", "MAVEN_USERNAME"],
      steps: [
        BRANCH_GUARD_STEP,
        { execArgs: ["npx", "-p", "publib@latest", "publib-maven"] },
      ],
    });

    const workflow = outdir[".github/workflows/release.yml"];
    const publishStep = workflow.jobs.release_maven.steps.find(
      (step: any) => step.run === "npx '-p' 'publib@latest' 'publib-maven'",
    );
    expect(publishStep.env).toMatchObject({
      MAVEN_SERVER_ID: "github",
      MAVEN_REPOSITORY_URL: "https://maven.pkg.github.com/eladb",
      MAVEN_USERNAME: "${{ github.actor }}",
      MAVEN_PASSWORD: "${{ secrets.GITHUB_TOKEN }}",
    });
    expect(workflow.jobs.release_maven.permissions.packages).toBe("write");
  });

  test("using github as repository with incorrect server id should throw", () => {
    expect(
      () =>
        new JsiiProject({
          authorAddress: "https://foo.bar",
          authorUrl: "https://foo.bar",
          repositoryUrl: "https://github.com/foo/bar.git",
          author: "My Name",
          name: "testproject",
          publishToMaven: {
            javaPackage: "io.github.cdklabs.watchful",
            mavenGroupId: "io.github.cdklabs",
            mavenArtifactId: "cdk-watchful",
            mavenServerId: "something-else",
            mavenRepositoryUrl: "https://maven.pkg.github.com/eladb",
          },
          defaultReleaseBranch: "master",
          publishTasks: true,
        }),
    ).toThrow(
      'publishing to GitHub Packages requires the "mavenServerId" to be "github"',
    );
  });
});

describe("publish to go", () => {
  test("defaults", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToGo: {
        moduleName: "github.com/foo/bar",
      },
      defaultReleaseBranch: "master",
      publishTasks: true,
    });

    const { text, files: output } = Testing.snapshot(project);
    const targets = output["package.json"].jsii.targets;
    expect(targets).toStrictEqual({
      go: {
        moduleName: "github.com/foo/bar",
      },
    });

    expect(text[".github/workflows/release.yml"]).toMatchSnapshot();
  });

  test("release to npm undefined", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      publishTasks: true,
    });

    const output = Testing.snapshot(project).files;
    expect(output[".github/workflows/release.yml"].jobs).toHaveProperty(
      "release_npm",
    );
  });

  test("release to npm true", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      releaseToNpm: true,
      publishTasks: true,
    });

    const output = Testing.snapshot(project).files;
    expect(output[".github/workflows/release.yml"].jobs).toHaveProperty(
      "release_npm",
    );
  });

  test("release to npm with npmVerifyPublished", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      releaseToNpm: true,
      npmVerifyPublished: true,
      npmVerifyPublishedTimeoutSeconds: 600,
    });

    const output = Testing.snapshot(project).files;
    const workflow = output[".github/workflows/release.yml"];
    const publishStep = workflow.jobs.release_npm.steps.find(
      (step: any) => step.env?.NPM_DIST_TAG,
    );
    expect(publishStep.env).toMatchObject({
      VERIFY_PUBLISHED: "true",
      VERIFY_PUBLISHED_TIMEOUT_SECONDS: "600",
    });
  });

  test("release to npm false", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      releaseToNpm: false,
      publishTasks: true,
    });

    const output = Testing.snapshot(project).files;
    expect(output[".github/workflows/release.yml"].jobs).not.toHaveProperty(
      "release_npm",
    );
  });

  test("workflowBootstrap steps", () => {
    const workflowBootstrapStep = {
      id: "test_setup",
      env: {
        TEST: "TEST_VALUE",
      },
      name: "Workflow setup step",
    };
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      releaseToNpm: true,
      publishTasks: true,
      workflowBootstrapSteps: [workflowBootstrapStep],
    });

    const output = Testing.snapshot(project).files;
    const build = output[".github/workflows/build.yml"];
    const release = output[".github/workflows/release.yml"];
    expect(build.jobs.build.steps).toContainEqual(workflowBootstrapStep);
    expect(release.jobs.release.steps).toContainEqual(workflowBootstrapStep);
    expect(release.jobs.release_npm.steps).toContainEqual(
      workflowBootstrapStep,
    );
  });

  test("customizations", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToGo: {
        moduleName: "github.com/foo/bar",
        packageName: "baz",
        versionSuffix: "-dev",
        gitBranch: "custom-branch",
        gitCommitMessage: "custom commit message",
        gitUserEmail: "custom@email.com",
        gitUserName: "custom user",
        githubTokenSecret: "CUSTOM_SECRET",
      },
      defaultReleaseBranch: "master",
      excludeTypescript: ["src/**/test/*.ts", "src/**/__tests__/*.ts"],
    });

    const { text, files: output } = Testing.snapshot(project);
    expect(output["package.json"].jsii.targets.go).toStrictEqual({
      moduleName: "github.com/foo/bar",
      packageName: "baz",
      versionSuffix: "-dev",
    });
    expect(text[".github/workflows/release.yml"]).toMatchSnapshot();
    expect(output["tsconfig.json"].exclude).toContain("src/**/test/*.ts");
    expect(output["tsconfig.json"].exclude).toContain("src/**/__tests__/*.ts");
  });

  test("excludeTypescript patterns are ignored by eslint", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "master",
      excludeTypescript: ["src/lambda"],
    });

    const output = Testing.snapshot(project).files;
    expect(output["tsconfig.json"].exclude).toContain("src/lambda");
    expect(output[".eslintrc.json"].ignorePatterns).toContain("src/lambda");
  });

  test("excludeTypescript is set in jsii config when tsconfig is disabled", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "master",
      disableTsconfig: true,
      excludeTypescript: ["src/**/test/*.ts"],
    });

    const output = Testing.snapshot(project).files;
    expect(output["package.json"].jsii.excludeTypescript).toStrictEqual([
      "src/**/test/*.ts",
    ]);
  });
});

describe("publish to nuget", () => {
  test("minimal options", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToNuget: {
        dotNetNamespace: "DotNet.Namespace",
        packageId: "PackageId",
      },
      defaultReleaseBranch: "master",
      publishTasks: true,
    });

    const { text, files: output } = Testing.snapshot(project);
    const targets = output["package.json"].jsii.targets;
    expect(targets).toStrictEqual({
      dotnet: {
        namespace: "DotNet.Namespace",
        packageId: "PackageId",
      },
    });

    expect(text[".github/workflows/release.yml"]).toMatchSnapshot();
  });
  test("all options", () => {
    const project = new JsiiProject({
      authorAddress: "https://foo.bar",
      authorUrl: "https://foo.bar",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      publishToNuget: {
        dotNetNamespace: "DotNet.Namespace",
        packageId: "PackageId",
        iconUrl: "https://example.com/logo.png",
      },
      defaultReleaseBranch: "master",
      publishTasks: true,
    });

    const { text, files: output } = Testing.snapshot(project);
    const targets = output["package.json"].jsii.targets;
    expect(targets).toStrictEqual({
      dotnet: {
        namespace: "DotNet.Namespace",
        packageId: "PackageId",
        iconUrl: "https://example.com/logo.png",
      },
    });

    expect(text[".github/workflows/release.yml"]).toMatchSnapshot();
  });
});

describe("docgen", () => {
  test("true should just work", () => {
    const project = new JsiiProject({
      author: "My name",
      name: "testproject",
      authorAddress: "https://foo.bar",
      defaultReleaseBranch: "main",
      repositoryUrl: "https://github.com/foo/bar.git",
      docgen: true,
      publishTasks: true,
    });

    const output = Testing.snapshot(project).files;
    expect(
      output[".projen/tasks.json"].tasks.docgen.steps[0].execArgs,
    ).toStrictEqual(["jsii-docgen", "-o", "API.md"]);
  });

  test("can customize output", () => {
    const project = new JsiiProject({
      author: "My name",
      name: "testproject",
      authorAddress: "https://foo.bar",
      defaultReleaseBranch: "main",
      repositoryUrl: "https://github.com/foo/bar.git",
      docgen: true,
      docgenFilePath: "docs.md",
      publishTasks: true,
    });

    const output = Testing.snapshot(project).files;
    expect(
      output[".projen/tasks.json"].tasks.docgen.steps[0].execArgs,
    ).toStrictEqual(["jsii-docgen", "-o", "docs.md"]);
  });
});

describe("compile options", () => {
  test("be default, assembly is not compressed", () => {
    const project = new JsiiProject({
      author: "My name",
      name: "testproject",
      authorAddress: "https://foo.bar",
      defaultReleaseBranch: "main",
      repositoryUrl: "https://github.com/foo/bar.git",
    });

    const output = Testing.snapshot(project).files;
    expect(
      output[".projen/tasks.json"].tasks.compile.steps[0].exec,
    ).toStrictEqual("jsii --silence-warnings=reserved-word");
  });

  test("assembly can be compressed", () => {
    const project = new JsiiProject({
      author: "My name",
      name: "testproject",
      authorAddress: "https://foo.bar",
      defaultReleaseBranch: "main",
      repositoryUrl: "https://github.com/foo/bar.git",
      compressAssembly: true,
    });

    const output = Testing.snapshot(project).files;
    expect(
      output[".projen/tasks.json"].tasks.compile.steps[0].exec,
    ).toStrictEqual(
      "jsii --silence-warnings=reserved-word --compress-assembly",
    );
  });
});

describe("language bindings", () => {
  const project = new JsiiProject({
    author: "My name",
    name: "testproject",
    authorAddress: "https://foo.bar",
    defaultReleaseBranch: "main",
    repositoryUrl: "https://github.com/foo/bar.git",
    publishToGo: { moduleName: "github.com/foo/bar" },
    publishToMaven: {
      javaPackage: "io.github.cdklabs.watchful",
      mavenGroupId: "io.github.cdklabs",
      mavenArtifactId: "cdk-watchful",
    },
    publishToNuget: {
      dotNetNamespace: "DotNet.Namespace",
      packageId: "PackageId",
    },
    publishToPypi: { distName: "dist-name", module: "module-name" },
  });

  const output = Testing.snapshot(project).files;
  const build = output[".github/workflows/build.yml"];
  const release = output[".github/workflows/release.yml"];
  const tasks = output[".projen/tasks.json"].tasks;

  test("build workflow includes packaging jobs", () => {
    expect(Object.keys(build.jobs)).toStrictEqual([
      "build",
      "package-js",
      "package-java",
      "package-python",
      "package-dotnet",
      "package-go",
    ]);
  });

  test.each(["js", "java", "python", "dotnet", "go"])(
    "snapshot %s",
    (language) => {
      expect(build.jobs[`package-${language}`]).toMatchSnapshot();
    },
  );

  test.each(["js", "java", "python", "dotnet", "go"])(
    "package:%s task",
    (language) => {
      expect(tasks[`package:${language}`]).toMatchSnapshot();
    },
  );

  test("package creates all bindings", () => {
    expect(tasks.package).toBeDefined();
    expect(tasks.package).toMatchSnapshot();
  });

  test.each(["pypi", "nuget", "npm", "maven", "golang"])(
    "release workflow includes release_%s job",
    (language) => {
      const job = release.jobs[`release_${language}`];
      expect(job).toBeDefined();
      expect(job).toMatchSnapshot();
    },
  );
});

describe("packaging workflow directories", () => {
  const baseOptions = {
    authorAddress: "hello@hello.com",
    repositoryUrl: "https://github.com/foo/bar.git",
    author: "My Name",
    name: "example",
    defaultReleaseBranch: "main",
    packageManager: javascript.NodePackageManager.NPM,
    release: true,
    buildWorkflow: false,
  };

  function createParent(parent?: javascript.NodeProject, outdir?: string) {
    return new javascript.NodeProject({
      name: "parent",
      defaultReleaseBranch: "main",
      release: false,
      buildWorkflow: false,
      parent,
      outdir,
    });
  }

  function expectPackagingJob(workflow: any, jobId: string, workdir: string) {
    const job = workflow.jobs[jobId];
    expect(job).toBeDefined();
    expect(workflow.defaults?.run?.["working-directory"]).toBeUndefined();
    expect(job.defaults?.run?.["working-directory"]).toBeUndefined();
    expect(
      job.steps.find((step: any) => step.name === "Download build artifacts"),
    ).toMatchObject({ with: { path: "dist" } });
    expect(
      job.steps.find((step: any) => step.name === "Checkout"),
    ).toMatchObject({ with: { path: ".repo" } });

    const commands = {
      "Install Dependencies": "cd .repo && npm ci",
      "Extract build artifact": `tar --strip-components=1 -xzvf dist/js/*.tgz -C ${workdir}`,
      "Move build artifact out of the way": "mv dist dist.old",
      "Create js artifact": `cd ${workdir} && npx projen package:js`,
      "Collect js artifact": `mv ${workdir}/dist dist`,
    };
    for (const [name, run] of Object.entries(commands)) {
      const step = job.steps.find((candidate: any) => candidate.name === name);
      expect(step).toMatchObject({ run });
      expect(step["working-directory"]).toBeUndefined();
    }
  }

  test.each([
    { name: "root jsii project", outdirs: [], workdir: ".repo", cdk: false },
    {
      name: "jsii subproject",
      outdirs: [join("packages", "example")],
      workdir: ".repo/packages/example",
      cdk: false,
    },
    {
      name: "nested jsii subproject",
      outdirs: [join("groups", "team"), join("packages", "example")],
      workdir: ".repo/groups/team/packages/example",
      cdk: false,
    },
    {
      name: "aws cdk construct library subproject",
      outdirs: [join("packages", "example")],
      workdir: ".repo/packages/example",
      cdk: true,
    },
  ])("release packaging for $name", ({ outdirs, workdir, cdk }) => {
    let parent = outdirs.length > 0 ? createParent() : undefined;
    for (const outdir of outdirs.slice(0, -1)) {
      parent = createParent(parent, outdir);
    }
    const options = { ...baseOptions, parent, outdir: outdirs.at(-1) };
    const project = cdk
      ? new awscdk.AwsCdkConstructLibrary({ ...options, cdkVersion: "2.1.0" })
      : new JsiiProject(options);
    const output = Testing.snapshot(project.root).files;
    const workflowName = parent ? "release_example" : "release";
    const workflow = output[`.github/workflows/${workflowName}.yml`];

    expectPackagingJob(workflow, "release_npm", workdir);
  });

  test("build packaging for a jsii subproject", () => {
    const parent = createParent();
    new JsiiProject({
      ...baseOptions,
      parent,
      outdir: join("packages", "example"),
      buildWorkflow: true,
    });
    const output = Testing.snapshot(parent).files;
    const workflow = output[".github/workflows/build_example.yml"];

    expectPackagingJob(workflow, "package-js", ".repo/packages/example");
  });
});

describe("workflows use global workflowRunsOn option", () => {
  const project = new JsiiProject({
    author: "My name",
    name: "testproject",
    authorAddress: "https://foo.bar",
    defaultReleaseBranch: "main",
    repositoryUrl: "https://github.com/foo/bar.git",
    publishToGo: { moduleName: "github.com/foo/bar" },
    publishToMaven: {
      javaPackage: "io.github.cdklabs.watchful",
      mavenGroupId: "io.github.cdklabs",
      mavenArtifactId: "cdk-watchful",
    },
    publishToNuget: {
      dotNetNamespace: "DotNet.Namespace",
      packageId: "PackageId",
    },
    publishToPypi: { distName: "dist-name", module: "module-name" },
    githubOptions: {
      workflowRunsOn: ["self-hosted", "linux", "x64"],
    },
  });

  const output = Testing.snapshot(project).files;
  const build = output[".github/workflows/build.yml"];
  const selfMutation = output[".github/workflows/self-mutation.yml"];
  const release = output[".github/workflows/release.yml"];

  const EXPECTED_RUNS_ON = ["self-hosted", "linux", "x64"];

  expect(build).toHaveProperty("jobs.build.runs-on", EXPECTED_RUNS_ON);
  expect(selfMutation).toHaveProperty(
    "jobs.self-mutation.runs-on",
    EXPECTED_RUNS_ON,
  );

  test.each(["js", "java", "python", "dotnet", "go"])(
    "snapshot %s",
    (language) => {
      expect(build).toHaveProperty(
        `jobs.package-${language}.runs-on`,
        EXPECTED_RUNS_ON,
      );
    },
  );

  test.each(["pypi", "nuget", "npm", "maven", "golang"])(
    "release workflow includes release_%s job",
    (language) => {
      expect(release).toHaveProperty(
        `jobs.release_${language}.runs-on`,
        EXPECTED_RUNS_ON,
      );
    },
  );
});

describe("workflows use global workflowRunsOn option - runner group extended", () => {
  const project = new JsiiProject({
    author: "My name",
    name: "testproject",
    authorAddress: "https://foo.bar",
    defaultReleaseBranch: "main",
    repositoryUrl: "https://github.com/foo/bar.git",
    publishToGo: { moduleName: "github.com/foo/bar" },
    publishToMaven: {
      javaPackage: "io.github.cdklabs.watchful",
      mavenGroupId: "io.github.cdklabs",
      mavenArtifactId: "cdk-watchful",
    },
    publishToNuget: {
      dotNetNamespace: "DotNet.Namespace",
      packageId: "PackageId",
    },
    publishToPypi: { distName: "dist-name", module: "module-name" },
    depsUpgradeOptions: {
      workflowOptions: {
        runsOnGroup: {
          group: "Default",
          labels: ["self-hosted", "linux", "x64"],
        },
      },
    },
    githubOptions: {
      workflowRunsOnGroup: {
        group: "Default",
        labels: ["self-hosted", "linux", "x64"],
      },
      pullRequestLintOptions: {
        runsOnGroup: {
          group: "Default",
          labels: ["self-hosted", "linux", "x64"],
        },
      },
    },
  });

  const output = Testing.snapshot(project).files;
  const build = output[".github/workflows/build.yml"];
  const selfMutation = output[".github/workflows/self-mutation.yml"];
  const release = output[".github/workflows/release.yml"];
  const upgrade = output[".github/workflows/upgrade-main.yml"];
  const prLint = output[".github/workflows/pull-request-lint.yml"];

  const EXPECTED_RUNS_ON = JSON.parse(
    '{"group":"Default","labels":["self-hosted", "linux", "x64"]}',
  );

  expect(build).toHaveProperty("jobs.build.runs-on.group", "Default");
  expect(build).toHaveProperty("jobs.build.runs-on.labels", [
    "self-hosted",
    "linux",
    "x64",
  ]);
  expect(selfMutation).toHaveProperty(
    "jobs.self-mutation.runs-on.group",
    "Default",
  );
  expect(selfMutation).toHaveProperty("jobs.self-mutation.runs-on.labels", [
    "self-hosted",
    "linux",
    "x64",
  ]);

  expect(upgrade).toHaveProperty("jobs.upgrade.runs-on.group", "Default");
  expect(upgrade).toHaveProperty("jobs.upgrade.runs-on.labels", [
    "self-hosted",
    "linux",
    "x64",
  ]);
  expect(upgrade).toHaveProperty("jobs.pr.runs-on.group", "Default");
  expect(upgrade).toHaveProperty("jobs.pr.runs-on.labels", [
    "self-hosted",
    "linux",
    "x64",
  ]);

  expect(prLint).toHaveProperty("jobs.validate.runs-on.group", "Default");
  expect(prLint).toHaveProperty("jobs.validate.runs-on.labels", [
    "self-hosted",
    "linux",
    "x64",
  ]);

  test.each(["js", "java", "python", "dotnet", "go"])(
    "snapshot %s",
    (language) => {
      expect(build).toHaveProperty(
        `jobs.package-${language}.runs-on`,
        EXPECTED_RUNS_ON,
      );
    },
  );

  test.each(["pypi", "nuget", "npm", "maven", "golang"])(
    "release workflow includes release_%s job",
    (language) => {
      expect(release).toHaveProperty(
        `jobs.release_${language}.runs-on`,
        EXPECTED_RUNS_ON,
      );
    },
  );
});

describe("workflows use global workflowContainerImage option", () => {
  const project = new JsiiProject({
    author: "My name",
    name: "testproject",
    authorAddress: "https://foo.bar",
    defaultReleaseBranch: "main",
    repositoryUrl: "https://github.com/foo/bar.git",
    publishToGo: { moduleName: "github.com/foo/bar" },
    publishToMaven: {
      javaPackage: "io.github.cdklabs.watchful",
      mavenGroupId: "io.github.cdklabs",
      mavenArtifactId: "cdk-watchful",
    },
    publishToNuget: {
      dotNetNamespace: "DotNet.Namespace",
      packageId: "PackageId",
    },
    publishToPypi: { distName: "dist-name", module: "module-name" },
    workflowContainerImage: "node:16",
  });

  const output = Testing.snapshot(project).files;
  const build = output[".github/workflows/build.yml"];
  const release = output[".github/workflows/release.yml"];

  const EXPECTED_CONTAINER = { image: "node:16" };

  expect(build).toHaveProperty("jobs.build.container", EXPECTED_CONTAINER);

  test.each(["js", "java", "python", "dotnet", "go"])(
    "snapshot %s",
    (language) => {
      expect(build).toHaveProperty(
        `jobs.package-${language}.container`,
        EXPECTED_CONTAINER,
      );
    },
  );

  test.each(["pypi", "nuget", "npm", "maven", "golang"])(
    "release workflow includes release_%s job",
    (language) => {
      expect(release).toHaveProperty(
        `jobs.release_${language}.container`,
        EXPECTED_CONTAINER,
      );
    },
  );
});

describe("release workflow use packageManager option", () => {
  const project = new JsiiProject({
    author: "My name",
    name: "testproject",
    authorAddress: "https://foo.bar",
    defaultReleaseBranch: "main",
    repositoryUrl: "https://github.com/foo/bar.git",
    publishToGo: { moduleName: "github.com/foo/bar" },
    publishToMaven: {
      javaPackage: "io.github.cdklabs.watchful",
      mavenGroupId: "io.github.cdklabs",
      mavenArtifactId: "cdk-watchful",
    },
    publishToNuget: {
      dotNetNamespace: "DotNet.Namespace",
      packageId: "PackageId",
    },
    publishToPypi: { distName: "dist-name", module: "module-name" },
    packageManager: javascript.NodePackageManager.PNPM,
  });

  const output = Testing.snapshot(project).files;
  const release = output[".github/workflows/release.yml"];

  const EXPECTED_STEP = "pnpm/action-setup";

  test.each(["pypi", "nuget", "npm", "maven", "golang"])(
    "release workflow includes release_%s job have pnpm action setup step",
    (language) => {
      expect(release).toHaveProperty(
        `jobs.release_${language}.steps`,
        expect.arrayContaining([
          expect.objectContaining({
            uses: expect.stringContaining(EXPECTED_STEP),
          }),
        ]),
      );
    },
  );
});

describe("release workflow use Yarn Berry packageManager option", () => {
  const project = new JsiiProject({
    author: "My name",
    name: "testproject",
    authorAddress: "https://foo.bar",
    defaultReleaseBranch: "main",
    repositoryUrl: "https://github.com/foo/bar.git",
    publishToGo: { moduleName: "github.com/foo/bar" },
    publishToMaven: {
      javaPackage: "io.github.cdklabs.watchful",
      mavenGroupId: "io.github.cdklabs",
      mavenArtifactId: "cdk-watchful",
    },
    publishToNuget: {
      dotNetNamespace: "DotNet.Namespace",
      packageId: "PackageId",
    },
    publishToPypi: { distName: "dist-name", module: "module-name" },
    packageManager: javascript.NodePackageManager.YARN_BERRY,
  });

  const output = Testing.snapshot(project).files;
  const release = output[".github/workflows/release.yml"];

  test.each(["pypi", "nuget", "npm", "maven", "golang"])(
    "release workflow includes release_%s job with corepack enable step",
    (language) => {
      expect(release).toHaveProperty(
        `jobs.release_${language}.steps`,
        expect.arrayContaining([
          expect.objectContaining({
            name: "Enable corepack",
            run: "corepack enable",
          }),
        ]),
      );
    },
  );
});

describe("tsconfig", () => {
  test("partial user overrides merge with jsii defaults", () => {
    const project = new JsiiProject({
      authorAddress: "hello@hello.com",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      tsconfig: {
        compilerOptions: {
          stripInternal: true,
        },
      },
    });

    const output = Testing.snapshot(project).files;
    const tsconfig = output["tsconfig.json"];

    // User override applied
    expect(tsconfig.compilerOptions.stripInternal).toBe(true);
    // jsii defaults still present
    expect(tsconfig.compilerOptions.target).toBe("ES2022");
    expect(tsconfig.compilerOptions.lib).toStrictEqual(["es2022"]);
    expect(tsconfig.compilerOptions.skipLibCheck).toBe(true);
    expect(tsconfig.compilerOptions.noEmitOnError).toBe(true);
    expect(tsconfig.compilerOptions.esModuleInterop).toBe(true);
  });

  test("defaults produce jsii-compatible tsconfig", () => {
    const project = new JsiiProject({
      authorAddress: "hello@hello.com",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
    });

    const output = Testing.snapshot(project).files;
    const pkg = output["package.json"];

    expect(pkg.jsii.tsconfig).toBe("tsconfig.json");
    expect(pkg.jsii.validateTsconfig).toBe("strict");
    expect(pkg.jsii.tsc).toBeUndefined();
  });

  test("disableTsconfig falls back to legacy jsii-generated tsconfig", () => {
    const project = new JsiiProject({
      authorAddress: "hello@hello.com",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      disableTsconfig: true,
    });

    const output = Testing.snapshot(project).files;
    const pkg = output["package.json"];

    expect(pkg.jsii.tsc).toStrictEqual({ outDir: "lib", rootDir: "src" });
    expect(pkg.jsii.tsconfig).toBeUndefined();
    expect(output["tsconfig.json"]).toBeUndefined();
  });

  test("works with jsii 6.x", () => {
    const project = new JsiiProject({
      authorAddress: "hello@hello.com",
      repositoryUrl: "https://github.com/foo/bar.git",
      author: "My Name",
      name: "testproject",
      defaultReleaseBranch: "main",
      jsiiVersion: "~6.0.0",
    });

    const output = Testing.snapshot(project).files;
    const tsconfig = output["tsconfig.json"];
    const pkg = output["package.json"];

    // tsconfig settings are compatible with both jsii 5.9 and 6.0 strict validation
    expect(pkg.jsii.tsconfig).toBe("tsconfig.json");
    expect(pkg.jsii.validateTsconfig).toBe("strict");
    expect(tsconfig.compilerOptions.target).toBe("ES2022");
    expect(tsconfig.compilerOptions.module).toBe("node16");
    // moduleResolution not set (implied by module "node16")
    expect(tsconfig.compilerOptions.moduleResolution).toBeUndefined();
  });
});

describe("entrypoint declaration paths", () => {
  const baseOptions = {
    authorAddress: "hello@hello.com",
    repositoryUrl: "https://github.com/foo/bar.git",
    author: "My Name",
    name: "testproject",
    defaultReleaseBranch: "main",
  };

  function packageJson(options: Partial<JsiiProjectOptions> = {}) {
    const project = new JsiiProject({
      ...baseOptions,
      ...options,
    });
    return Testing.snapshot(project).files["package.json"];
  }

  test("default project emits main and types for lib/index", () => {
    const pkg = packageJson();

    expect(pkg.main).toBe("lib/index.js");
    expect(pkg.types).toBe("lib/index.d.ts");
  });

  test("explicit entrypointTypes survives the default entrypoint", () => {
    const pkg = packageJson({
      entrypointTypes: "declarations/public.d.ts",
    });

    expect(pkg.main).toBe("lib/index.js");
    expect(pkg.types).toBe("declarations/public.d.ts");
  });

  test("explicit entrypointTypes survives a custom entrypoint", () => {
    const pkg = packageJson({
      entrypoint: "lib/custom.js",
      entrypointTypes: "declarations/public.d.ts",
    });

    expect(pkg.main).toBe("lib/custom.js");
    expect(pkg.types).toBe("declarations/public.d.ts");
  });

  test("custom entrypoint derives the declaration path", () => {
    const pkg = packageJson({
      entrypoint: "lib/public.js",
    });

    expect(pkg.main).toBe("lib/public.js");
    expect(pkg.types).toBe("lib/public.d.ts");
  });

  test("custom libdir with an aligned entrypoint derives types from that entrypoint", () => {
    const pkg = packageJson({
      libdir: "dist",
      entrypoint: "dist/public.js",
    });

    expect(pkg.main).toBe("dist/public.js");
    expect(pkg.types).toBe("dist/public.d.ts");
  });

  test("custom libdir alone leaves types derived from the default entrypoint", () => {
    const pkg = packageJson({
      libdir: "dist",
    });

    expect(pkg.main).toBe("lib/index.js");
    expect(pkg.types).toBe("lib/index.d.ts");
  });

  test("empty entrypoint with explicit entrypointTypes preserves that types path", () => {
    const pkg = packageJson({
      entrypoint: "",
      entrypointTypes: "declarations/public.d.ts",
    });

    expect(pkg.main).toBeUndefined();
    expect(pkg.types).toBe("declarations/public.d.ts");
  });

  test("omits types when entrypoint is empty and entrypointTypes is unset", () => {
    const pkg = packageJson({
      entrypoint: "",
    });

    expect(pkg.main).toBeUndefined();
    expect(pkg.types).toBeUndefined();
  });
});
