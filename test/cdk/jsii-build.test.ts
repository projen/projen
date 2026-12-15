import * as fs from "fs";
import * as path from "path";
import { javascript, Project, Testing } from "../../src";
import type { JsiiGoTarget } from "../../src/cdk";
import { JsiiBuild, JsiiProject, ValidateTsconfig } from "../../src/cdk";
import { TypeScriptProject } from "../../src/typescript";
import { git } from "../../src/util/exec";
import { directorySnapshot, mkdtemp } from "../util";

function allSteps(workflow: any): any[] {
  return Object.values(workflow.jobs).flatMap((job: any) => job.steps ?? []);
}

function createTypeScriptProject(
  options: Partial<javascript.NodeProjectOptions> = {},
) {
  return new TypeScriptProject({
    name: "test-project",
    defaultReleaseBranch: "main",
    disableTsconfig: true,
    ...options,
  });
}

describe("JsiiBuild", () => {
  describe("supports()", () => {
    it("returns true for TypeScriptProject", () => {
      const mixin = new JsiiBuild();
      const project = createTypeScriptProject();
      expect(mixin.supports(project)).toBe(true);
    });

    it("applyTo is a no-op for unsupported constructs", () => {
      const mixin = new JsiiBuild();
      const project = new Project({ name: "plain" });
      mixin.applyTo(project);
      expect(project.tasks.tryFind("package-all")).toBeUndefined();
    });
  });

  describe("applyTo()", () => {
    it("applies jsii configuration to a TypeScriptProject", () => {
      const project = createTypeScriptProject();
      project.with(new JsiiBuild());

      const output = Testing.snapshot(project).files;
      const pkgjson = output["package.json"];
      expect(pkgjson.jsii).toBeDefined();
      expect(pkgjson.jsii.tsc.outDir).toBe("lib");
      expect(pkgjson.jsii.tsc.rootDir).toBe("src");
    });

    it("sets stability to deprecated", () => {
      const project = createTypeScriptProject();
      project.with(new JsiiBuild({ stability: "deprecated" }));

      const output = Testing.snapshot(project).files;
      const pkgjson = output["package.json"];
      expect(pkgjson.stability).toBe("deprecated");
      expect(pkgjson.deprecated).toBe(true);
    });

    it("enables compat check", () => {
      const project = createTypeScriptProject();
      project.with(new JsiiBuild({ compat: true }));

      const output = Testing.snapshot(project).files;
      const tasks = output[".projen/tasks.json"].tasks;
      expect(tasks.compat).toBeDefined();
      // compat should be spawned by compile
      expect(tasks.compile.steps.some((s: any) => s.spawn === "compat")).toBe(
        true,
      );
    });

    it("skips npm release when releaseToNpm is false", () => {
      const project = createTypeScriptProject();
      project.with(new JsiiBuild({ releaseToNpm: false }));

      const output = Testing.snapshot(project).files;
      const buildWorkflow = output[".github/workflows/build.yml"];
      expect(buildWorkflow.jobs).not.toHaveProperty("package-js");
    });

    it("works without release component", () => {
      const project = createTypeScriptProject({ release: false });
      project.with(
        new JsiiBuild({
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      // Should not throw
      const output = Testing.snapshot(project).files;
      expect(output["package.json"].jsii.targets.java).toBeDefined();
    });

    it("works without build workflow", () => {
      const project = createTypeScriptProject({ buildWorkflow: false });
      project.with(
        new JsiiBuild({
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      // Should not throw
      const output = Testing.snapshot(project).files;
      expect(output["package.json"].jsii.targets.java).toBeDefined();
    });

    it("uses bun package manager bootstrap steps", () => {
      const project = createTypeScriptProject({
        packageManager: javascript.NodePackageManager.BUN,
      });
      project.with(
        new JsiiBuild({
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      const output = Testing.snapshot(project).files;
      const buildWorkflow = output[".github/workflows/build.yml"];
      expect(allSteps(buildWorkflow)).toContainEqual(
        expect.objectContaining({ uses: expect.stringContaining("setup-bun") }),
      );
    });

    it("uses workspaceDirectory in packaging steps", () => {
      const project = createTypeScriptProject({
        packageManager: javascript.NodePackageManager.NPM,
      });
      project.with(
        new JsiiBuild({
          workspaceDirectory: "packages/my-lib",
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      const output = Testing.snapshot(project).files;
      const releaseWorkflow = output[".github/workflows/release.yml"];
      const steps = releaseWorkflow.jobs.release_npm.steps;
      const commands = {
        "Install Dependencies": "cd .repo && npm ci",
        "Extract build artifact":
          "tar --strip-components=1 -xzvf dist/js/*.tgz -C .repo/packages/my-lib",
        "Move build artifact out of the way": "mv dist dist.old",
        "Create js artifact":
          "cd .repo/packages/my-lib && npx projen package:js",
        "Collect js artifact": "mv .repo/packages/my-lib/dist dist",
      };
      for (const [name, run] of Object.entries(commands)) {
        expect(steps.find((step: any) => step.name === name)).toMatchObject({
          run,
        });
      }
    });

    it("pins packaging job checkouts to the PR head SHA", () => {
      const project = createTypeScriptProject();
      project.with(
        new JsiiBuild({
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      const output = Testing.snapshot(project).files;
      const buildWorkflow = output[".github/workflows/build.yml"];
      for (const jobName of ["package-js", "package-java"]) {
        const checkoutStep = buildWorkflow.jobs[jobName].steps.find((s: any) =>
          s.uses?.startsWith("actions/checkout"),
        );
        expect(checkoutStep.with.ref).toBe(
          "${{ github.event.pull_request.head.sha }}",
        );
        expect(checkoutStep.with.repository).toBe(
          "${{ github.event.pull_request.head.repo.full_name }}",
        );
      }
    });
  });
});

describe("JsiiBuild tsconfig option", () => {
  it("uses the injected tsconfig for jsii compilation", () => {
    const project = createTypeScriptProject();
    const tsconfig = new javascript.TypescriptConfig(project, {
      fileName: "tsconfig.jsii.json",
      compilerOptions: {
        rootDir: "src",
        outDir: "lib",
      },
    });
    project.with(new JsiiBuild({ tsconfig }));

    const output = Testing.snapshot(project).files;
    const pkgjson = output["package.json"];

    expect(pkgjson.jsii.tsconfig).toBe("tsconfig.jsii.json");
    expect(pkgjson.jsii.validateTsconfig).toBe("strict");
    expect(pkgjson.jsii.tsc).toBeUndefined();
    expect(output["tsconfig.jsii.json"]).toBeDefined();
  });

  it("falls back to project.tsconfig when no tsconfig is injected", () => {
    const project = new TypeScriptProject({
      name: "test-project",
      defaultReleaseBranch: "main",
    });
    project.with(new JsiiBuild());

    const output = Testing.snapshot(project).files;
    const pkgjson = output["package.json"];

    expect(pkgjson.jsii.tsconfig).toBe("tsconfig.json");
    expect(pkgjson.jsii.tsc).toBeUndefined();
  });

  it("falls back to tsc settings when disableTsconfig is true and no tsconfig injected", () => {
    const project = createTypeScriptProject();
    project.with(new JsiiBuild());

    const output = Testing.snapshot(project).files;
    const pkgjson = output["package.json"];

    expect(pkgjson.jsii.tsc).toStrictEqual({ outDir: "lib", rootDir: "src" });
    expect(pkgjson.jsii.tsconfig).toBeUndefined();
  });

  it("adds excludeTypescript patterns to the injected tsconfig", () => {
    const project = createTypeScriptProject();
    const tsconfig = new javascript.TypescriptConfig(project, {
      fileName: "tsconfig.jsii.json",
      compilerOptions: {
        rootDir: "src",
        outDir: "lib",
      },
    });
    project.with(
      new JsiiBuild({ tsconfig, excludeTypescript: ["src/**/test/*.ts"] }),
    );

    const output = Testing.snapshot(project).files;

    expect(output["tsconfig.jsii.json"].exclude).toContain("src/**/test/*.ts");
    expect(output["package.json"].jsii.excludeTypescript).toBeUndefined();
  });

  it("respects custom validateTsconfig level", () => {
    const project = new TypeScriptProject({
      name: "test-project",
      defaultReleaseBranch: "main",
    });
    project.with(new JsiiBuild({ validateTsconfig: ValidateTsconfig.MINIMAL }));

    const output = Testing.snapshot(project).files;
    const pkgjson = output["package.json"];

    expect(pkgjson.jsii.validateTsconfig).toBe("minimal");
  });
});

describe("JsiiBuild fallback behaviors", () => {
  describe("stability", () => {
    it("falls back to project-level stability when not set on JsiiBuild", () => {
      const project = createTypeScriptProject({ stability: "experimental" });
      project.with(new JsiiBuild());

      const output = Testing.snapshot(project).files;
      expect(output["package.json"].stability).toBe("experimental");
    });

    it("JsiiBuild stability takes precedence over project-level stability", () => {
      const project = createTypeScriptProject({ stability: "experimental" });
      project.with(new JsiiBuild({ stability: "stable" }));

      const output = Testing.snapshot(project).files;
      expect(output["package.json"].stability).toBe("stable");
    });

    it("defaults to stable when neither JsiiBuild nor project-level stability is set", () => {
      const project = createTypeScriptProject();
      project.with(new JsiiBuild());

      const output = Testing.snapshot(project).files;
      expect(output["package.json"].stability).toBe("stable");
    });
  });

  describe("npmTrustedPublishing", () => {
    it("falls back to project-level npmTrustedPublishing when not set on JsiiBuild", () => {
      const project = createTypeScriptProject({
        npmTrustedPublishing: true,
      });
      project.with(new JsiiBuild());

      const output = Testing.snapshot(project).files;
      const releaseWorkflow = output[".github/workflows/release.yml"];
      expect(allSteps(releaseWorkflow)).toContainEqual(
        expect.objectContaining({
          env: expect.objectContaining({ NPM_TRUSTED_PUBLISHER: "true" }),
        }),
      );
      expect(allSteps(releaseWorkflow)).not.toContainEqual(
        expect.objectContaining({
          env: expect.objectContaining({ NPM_TOKEN: expect.anything() }),
        }),
      );
    });

    it("JsiiBuild npmTrustedPublishing takes precedence over project-level", () => {
      const project = createTypeScriptProject({
        npmTrustedPublishing: true,
      });
      project.with(new JsiiBuild({ npmTrustedPublishing: false }));

      const output = Testing.snapshot(project).files;
      const releaseWorkflow = output[".github/workflows/release.yml"];
      // not trusted publishing means NPM_TOKEN secret is required
      expect(allSteps(releaseWorkflow)).toContainEqual(
        expect.objectContaining({
          env: expect.objectContaining({
            NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
          }),
        }),
      );
    });

    it("defaults to false when neither JsiiBuild nor project-level is set", () => {
      const project = createTypeScriptProject();
      project.with(new JsiiBuild());

      const output = Testing.snapshot(project).files;
      const releaseWorkflow = output[".github/workflows/release.yml"];
      // not trusted publishing means NPM_TOKEN secret is required
      expect(allSteps(releaseWorkflow)).toContainEqual(
        expect.objectContaining({
          env: expect.objectContaining({
            NPM_TOKEN: "${{ secrets.NPM_TOKEN }}",
          }),
        }),
      );
    });
  });

  describe("workflowNodeVersion", () => {
    it("falls back to project-level workflowNodeVersion when not set on JsiiBuild", () => {
      const project = createTypeScriptProject({
        workflowNodeVersion: "18.x",
      });
      project.with(
        new JsiiBuild({
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      const output = Testing.snapshot(project).files;
      const buildWorkflow = output[".github/workflows/build.yml"];
      expect(allSteps(buildWorkflow)).toContainEqual(
        expect.objectContaining({
          with: expect.objectContaining({ "node-version": "18.x" }),
        }),
      );
    });

    it("JsiiBuild workflowNodeVersion takes precedence over project-level", () => {
      const project = createTypeScriptProject({
        workflowNodeVersion: "18.x",
      });
      project.with(
        new JsiiBuild({
          workflowNodeVersion: "20.x",
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      const output = Testing.snapshot(project).files;
      const buildWorkflow = output[".github/workflows/build.yml"];
      // The package-java job should use 20.x from JsiiBuild, not 18.x from project
      expect(allSteps(buildWorkflow)).toContainEqual(
        expect.objectContaining({
          with: expect.objectContaining({ "node-version": "20.x" }),
        }),
      );
    });

    it("defaults to lts/* when neither JsiiBuild nor project-level is set", () => {
      const project = createTypeScriptProject();
      project.with(
        new JsiiBuild({
          publishToMaven: {
            javaPackage: "com.example",
            mavenGroupId: "com.example",
            mavenArtifactId: "test",
          },
        }),
      );

      const output = Testing.snapshot(project).files;
      const buildWorkflow = output[".github/workflows/build.yml"];
      expect(allSteps(buildWorkflow)).toContainEqual(
        expect.objectContaining({
          with: expect.objectContaining({ "node-version": "lts/*" }),
        }),
      );
    });
  });
});

describe.each(["jsii", "mixin"])("Go tarball gitignore: %s", (entrypoint) => {
  const repository = "https://github.com/example/source.git";
  const goTarget = {
    moduleName: "github.com/example/source",
    packageName: "fixturego",
    versionSuffix: "-beta",
  };
  const exception = "!**/jsii/*.tgz";

  function createProject(
    publishToGo?: JsiiGoTarget,
    parent?: javascript.NodeProject,
  ) {
    const options = {
      name: "test-project",
      parent,
      outdir: parent ? "packages/library" : mkdtemp(),
      defaultReleaseBranch: "main",
    };
    if (entrypoint === "jsii") {
      return new JsiiProject({
        ...options,
        repositoryUrl: repository,
        author: "Test Author",
        authorAddress: "test@example.com",
        publishToGo,
        docgen: false,
      });
    }
    const project = new TypeScriptProject({
      ...options,
      repository,
      disableTsconfig: true,
    });
    project.with(new JsiiBuild({ publishToGo, docgen: false }));
    return project;
  }

  test("does not add an exception without Go publishing", () => {
    const output = Testing.snapshot(createProject()).files;
    expect(output[".gitignore"]).not.toMatch(/!.*\.tgz/);
    expect(output[".gitignore"]).toContain("*.tgz");
    expect(output[".gitignore"]).toContain("/dist/");
    expect(output["package.json"].jsii.targets.go).toBeUndefined();
  });

  test.each<[string, boolean | undefined]>([
    [goTarget.moduleName, undefined],
    [goTarget.moduleName, false],
    ["github.com/example/separate", undefined],
  ])(
    "does not opt in implicitly: module=%s option=%s",
    (moduleName, option) => {
      const output = Testing.snapshot(
        createProject({
          ...goTarget,
          moduleName,
          publishToSourceRepository: option,
        }),
      ).text;
      expect(output[".gitignore"]).not.toMatch(/!.*\.tgz/);
      expect(output[".gitignore"]).toContain("*.tgz");
      expect(output[".gitignore"]).toContain("/dist/");
    },
  );

  test.each([goTarget.moduleName, "github.com/example/separate"])(
    "explicit opt-in changes only gitignore: module=%s",
    (moduleName) => {
      const target = { ...goTarget, moduleName };
      const original = Testing.snapshot(createProject(target)).files;
      const enabled = Testing.snapshot(
        createProject({ ...target, publishToSourceRepository: true }),
      ).files;
      expect(enabled[".gitignore"].split("\n")).toContain(exception);
      expect(enabled["package.json"].jsii.targets.go).toEqual(target);
      expect(enabled[".github/workflows/release.yml"]).toBeDefined();
      expect({
        ...enabled,
        ".gitignore": original[".gitignore"],
      }).toEqual(original);
    },
  );

  test.each([false, true])(
    "Git selects matching tarballs and respects overrides: subproject=%s",
    (nested) => {
      const parent = nested
        ? new javascript.NodeProject({
            name: "source-root",
            outdir: mkdtemp(),
            defaultReleaseBranch: "main",
          })
        : undefined;
      const project = createProject(
        { ...goTarget, publishToSourceRepository: true },
        parent,
      );
      const root = parent ?? project;
      const outdir = root.outdir;
      const previous = process.env.PROJEN_DISABLE_POST;
      try {
        process.env.PROJEN_DISABLE_POST = "true";
        root.synth();
        const first = directorySnapshot(outdir);
        expect(
          first[".gitignore"]
            .split("\n")
            .filter((line: string) => line === exception),
        ).toHaveLength(1);
        root.synth();
        const second = directorySnapshot(outdir);
        for (const file of Object.keys(first).filter(
          (name) =>
            name.endsWith(".gitignore") ||
            name.endsWith("package.json") ||
            name.endsWith(".projen/tasks.json") ||
            name.includes(".github/workflows/"),
        )) {
          expect(second[file]).toEqual(first[file]);
        }
      } finally {
        if (previous === undefined) {
          delete process.env.PROJEN_DISABLE_POST;
        } else {
          process.env.PROJEN_DISABLE_POST = previous;
        }
      }
      const runGit = (...args: string[]) =>
        git.capture(["-c", "core.excludesFile=", ...args], { cwd: outdir });
      const isIgnored = (file: string) => {
        try {
          runGit("check-ignore", "-q", "--", file);
          return true;
        } catch (error) {
          expect(error).toMatchObject({ status: 1 });
          return false;
        }
      };
      runGit("init");
      expect(runGit("remote")).toBe("");
      const selectable = [
        "jsii/package.tgz",
        "fixturego/jsii/package.tgz",
        "unrelated/fixturego/jsii/package.tgz",
      ];
      const dist = nested ? "packages/library/dist" : "dist";
      const ignored = [
        "npm-package.tgz",
        "unrelated/temporary.tgz",
        "fixturego/temporary.tgz",
        `${dist}/go/fixturego/jsii/package.tgz`,
        `${dist}/js/npm-package.tgz`,
      ];
      for (const file of [...selectable, ...ignored]) {
        fs.mkdirSync(path.dirname(path.join(outdir, file)), {
          recursive: true,
        });
        fs.writeFileSync(path.join(outdir, file), "Git selection fixture");
      }
      expect(runGit("ls-files", "--stage")).toBe("");
      for (const file of selectable) {
        expect(isIgnored(file)).toBe(false);
        expect(runGit("check-ignore", "-v", "--", file)).toContain(exception);
        expect(runGit("add", "--dry-run", "--", file)).toContain(file);
      }
      for (const file of ignored) {
        expect([file, isIgnored(file)]).toEqual([file, true]);
      }
      if (parent) {
        expect(
          fs.readFileSync(path.join(project.outdir, ".gitignore"), "utf8"),
        ).not.toContain(exception);
      }
      root.gitignore.exclude("/fixturego/");
      root.gitignore.synthesize();
      expect(isIgnored(selectable[1])).toBe(true);
      expect(runGit("check-ignore", "-v", "--", selectable[1])).toContain(
        "/fixturego/",
      );
      root.gitignore.removePatterns("/fixturego/");
      root.gitignore.exclude("*.tgz");
      root.gitignore.synthesize();
      for (const file of selectable) {
        expect(isIgnored(file)).toBe(true);
        expect(runGit("check-ignore", "-v", "--", file)).toContain("*.tgz");
      }
      expect(runGit("ls-files", "--stage")).toBe("");
    },
  );
});

describe("JsiiBuild declaration entrypoints", () => {
  it("preserves an explicitly configured TypeScript declaration path", () => {
    // NodeProjectOptions cannot express entrypointTypes, so construct directly.
    const project = new TypeScriptProject({
      name: "test-project",
      defaultReleaseBranch: "main",
      disableTsconfig: true,
      entrypointTypes: "declarations/public.d.ts",
    });
    project.with(new JsiiBuild());

    const pkgjson = Testing.snapshot(project).files["package.json"];
    expect(pkgjson.main).toBe("lib/index.js");
    expect(pkgjson.types).toBe("declarations/public.d.ts");
  });

  it("preserves explicit types when the JavaScript entrypoint is empty", () => {
    const project = new TypeScriptProject({
      name: "test-project",
      defaultReleaseBranch: "main",
      disableTsconfig: true,
      entrypoint: "",
      entrypointTypes: "declarations/public.d.ts",
    });
    project.with(new JsiiBuild());

    const pkgjson = Testing.snapshot(project).files["package.json"];
    expect(pkgjson.main).toBeUndefined();
    expect(pkgjson.types).toBe("declarations/public.d.ts");
  });

  it("does not manufacture types when the project omits entrypoint and entrypointTypes", () => {
    const project = new TypeScriptProject({
      name: "test-project",
      defaultReleaseBranch: "main",
      disableTsconfig: true,
      entrypoint: "",
    });
    project.with(new JsiiBuild());

    const pkgjson = Testing.snapshot(project).files["package.json"];
    expect(pkgjson.main).toBeUndefined();
    expect(pkgjson).not.toHaveProperty("types");
  });

  it("does not let libdir override an entrypoint-derived declaration path", () => {
    const project = new TypeScriptProject({
      name: "test-project",
      defaultReleaseBranch: "main",
      disableTsconfig: true,
      libdir: "dist",
      entrypoint: "lib/index.js",
    });
    project.with(new JsiiBuild());

    const pkgjson = Testing.snapshot(project).files["package.json"];
    expect(pkgjson.main).toBe("lib/index.js");
    expect(pkgjson.types).toBe("lib/index.d.ts");
    expect(pkgjson.jsii.tsc.outDir).toBe("dist");
  });
});
