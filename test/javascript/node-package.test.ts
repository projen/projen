import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import * as semver from "semver";
import * as YAML from "yaml";
import { Project, DependencyType, Component, Testing } from "../../src";
import {
  NodeProject,
  YarnNodeLinker,
  YarnNpmPublishAccess,
} from "../../src/javascript";
import {
  NodePackage,
  NodePackageManager,
  NpmAccess,
} from "../../src/javascript/node-package";
import { minVersion } from "../../src/javascript/util";
import { Tasks } from "../../src/tasks";
import { mkdtemp, TestProject } from "../util";

/**
 * Mocks a yarn install, writing to yarn.lock
 * and creating package.json files in node_modules for all dependencies
 * Will "install" the max version that complies with all dependency ranges
 * NOT A PERFECT MODEL OF YARN. JUST CLOSE ENOUGH.
 * @param outdir Test project's outdir, where package.json and node_modules live
 * @param latestPackages Package name and version to "install" for "*" deps
 * @param hooks Optional record by package name of hooks to execute on mock "install". Should return manifest.
 */
function mockYarnInstall(
  outdir: string,
  latestPackages: Record<string, string>,
  hooks?: Record<
    string,
    (manifest: Record<string, any>, manifestPath: string) => Record<string, any>
  >,
) {
  const pkgJson = JSON.parse(
    readFileSync(join(outdir, "package.json"), "utf-8"),
  );
  const yarnLock: Record<string, string> = {};
  const depRanges: Record<string, string[]> = {};
  const depVersions: Record<string, string[]> = {};
  const depTypes = [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "bundledDependencies",
    "optionalDependencies",
  ];
  for (const depType of depTypes) {
    // Look up the ranges for each dependency
    for (const [depName, depVer] of Object.entries(pkgJson[depType] ?? {})) {
      // init arrays if undefined
      depRanges[depName] = depRanges[depName] ?? [];
      depVersions[depName] = depVersions[depName] ?? [];
      if (depVer === "*") {
        if (!latestPackages[depName]) {
          throw new Error(
            `No latest package defined for dependency ${depName}`,
          );
        }
        depRanges[depName].push("*");
        depVersions[depName].push(latestPackages[depName]);
      } else {
        const ver = minVersion(`${depVer}`);
        if (!ver) {
          throw new Error(
            `unable to determine min version for ${depName}@${depVer}`,
          );
        }
        // If we're given a latest package, no dependency can require higher
        if (
          latestPackages[depName] &&
          semver.validRange(`${ver}`) &&
          semver.gt(`${ver}`, latestPackages[depName])
        ) {
          throw new Error(
            `${depType} requirement ${depName}@${depVer} exceeds provided "latest" version ${latestPackages[depName]}`,
          );
        }
        depRanges[depName].push(`${depVer}`);
        // Also take the min version as a valid install version
        depVersions[depName].push(ver);
      }
    }
  }
  // Resolve version to install that satisfies all ranges for dep
  for (const dep of Object.keys(depRanges)) {
    let installVersion: string | null;
    if (!semver.validRange(depVersions[dep][0])) {
      // if a dependency is "file:..." or something else, just install that
      installVersion = depVersions[dep][0];
    } else {
      installVersion = semver.maxSatisfying(
        depVersions[dep],
        depRanges[dep].join(" || "),
      );
    }
    if (!installVersion) {
      throw new Error(`No version given satisfies all constraints on ${dep}`);
    }
    mkdirSync(join(outdir, `node_modules/${dep}`), { recursive: true });
    const manifestHook = hooks?.[dep] ?? ((manifest) => manifest);
    const manifestPath = join(outdir, `node_modules/${dep}/package.json`);
    writeFileSync(
      manifestPath,
      JSON.stringify(
        manifestHook(
          {
            name: `${dep}`,
            version: `${installVersion}`,
          },
          manifestPath,
        ),
      ),
    );
    // Not accurate to yaml.lock v1 format, but close enough.
    yarnLock[`${depRanges[dep].map((range) => `${dep}@${range}`).join(", ")}`] =
      `version "${installVersion}"`;
  }
  // Use double quoted keys just to make output more predictable
  writeFileSync(
    join(outdir, "yarn.lock"),
    YAML.stringify(yarnLock, { defaultKeyType: "QUOTE_DOUBLE" }),
  );
}

afterEach(() => {
  jest.resetAllMocks();
  jest.restoreAllMocks();
});

test("all bugs field present", () => {
  const project = new TestProject();

  new NodePackage(project, {
    bugsEmail: "bugs@foobar.local",
    bugsUrl: "bugs.foobar.local",
  });

  expect(
    Testing.snapshot(project).files["package.json"].bugs,
  ).toMatchSnapshot();
});

test("no bugs field present", () => {
  const project = new TestProject();

  new NodePackage(project, {});

  const snps = Testing.snapshot(project).files;

  expect(snps["package.json"].bugs).toMatchSnapshot();

  expect(snps["package.json"].bugs).toStrictEqual(undefined);
});

test("single bugs field present", () => {
  const project = new TestProject();

  const _email = "bugs@foobar.local";

  new NodePackage(project, {
    bugsEmail: _email,
  });

  const snps = Testing.snapshot(project).files;

  expect(snps["package.json"].bugs).toMatchSnapshot();

  expect(snps["package.json"].bugs.url).toStrictEqual(undefined);
  expect(snps["package.json"].bugs.email).toStrictEqual(_email);
});

test("package.json config preserves JSON-compatible values", () => {
  const project = new TestProject();
  const config = {
    port: 3000,
    feature: {
      enabled: true,
    },
    message: "hello world",
    values: ["one", 2, false],
    optional: null,
  };

  new NodePackage(project, { config });

  expect(Testing.snapshot(project).files["package.json"].config).toStrictEqual(
    config,
  );
});

test("package.json config is omitted by default and preserves an empty object", () => {
  const defaultProject = new TestProject();
  new NodePackage(defaultProject, {});
  const defaultManifest =
    Testing.snapshot(defaultProject).files["package.json"];
  expect(defaultManifest).not.toHaveProperty("config");

  const emptyConfigProject = new TestProject();
  new NodePackage(emptyConfigProject, { config: {} });
  const { config, ...unchangedManifest } =
    Testing.snapshot(emptyConfigProject).files["package.json"];
  expect(config).toStrictEqual({});
  expect(unchangedManifest).toStrictEqual(defaultManifest);
});

test("NodeProject inherits the package.json config option", () => {
  const project = new NodeProject({
    name: "test",
    clobber: false,
    config: { port: 3000 },
  });

  expect(Testing.snapshot(project).files["package.json"].config).toStrictEqual({
    port: 3000,
  });
});

test('lockfile updated (install twice) after "*"s are resolved', () => {
  const taskMock = jest
    .spyOn(Tasks.prototype, "runTask")
    .mockImplementation(function (this: Tasks, command) {
      expect(command).toMatch("install");
      mockYarnInstall(this.project.outdir, { ms: "2.1.3" });
    });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project);

  pkg.addDeps("ms");

  project.synth();

  const yarnLockPath = join(project.outdir, "yarn.lock");
  const yarnLock: string | undefined = readFileSync(yarnLockPath, "utf8");

  expect(yarnLock).toStrictEqual('"ms@^2.1.3": version "2.1.3"\n');
  expect(taskMock).toHaveBeenCalledTimes(2);
});

test("install only once if all versions are resolved", () => {
  const taskMock = jest.spyOn(Tasks.prototype, "runTask").mockReturnValueOnce();
  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project);

  pkg.addDeps("ms@^2");

  project.synth();

  expect(taskMock).toHaveBeenCalledTimes(1);
});

test("no install if package.json did not change at all", () => {
  const taskMock = jest.spyOn(Tasks.prototype, "runTask").mockReturnValueOnce();
  const outdir = mkdtemp({ cleanup: false });

  const orig = {
    name: "@projen/test",
    scripts: {
      build: "projen build",
      compile: "projen compile",
      default: "projen default",
      eject: "projen eject",
      package: "projen package",
      "post-compile": "projen post-compile",
      "pre-compile": "projen pre-compile",
      test: "projen test",
    },
    dependencies: {
      ms: "^2",
    },
    main: "lib/index.js",
    license: "Apache-2.0",
    version: "0.0.0",
    "//": '~~ Generated by projen. To modify, edit .projenrc.js and run "npx projen".',
  };

  writeFileSync(
    join(outdir, "package.json"),
    JSON.stringify(orig, undefined, 2) + `\n`,
  );
  mkdirSync(join(outdir, "node_modules")); // <-- also causes an "install"

  const project = new Project({ name: "@projen/test", outdir });
  project.addExcludeFromCleanup("package.json");
  const pkg = new NodePackage(project);

  pkg.addDeps("ms@^2");

  project.synth();
  expect(taskMock).not.toHaveBeenCalled();
});

test("logs install reason when package.json has changed", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockReturnValue();
  const outdir = mkdtemp({ cleanup: false });

  // Write a package.json that will differ from what projen generates
  writeFileSync(
    join(outdir, "package.json"),
    JSON.stringify({ name: "@projen/test", version: "0.0.0" }, undefined, 2) +
      "\n",
  );
  mkdirSync(join(outdir, "node_modules"));

  const project = new Project({ name: "@projen/test", outdir });
  project.addExcludeFromCleanup("package.json");
  const pkg = new NodePackage(project);
  const logSpy = jest.spyOn(project.logger, "log");

  pkg.addDeps("ms@^2");

  project.synth();

  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringContaining("use --debug for details"),
  );
  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringContaining("Install reason: package.json has changed"),
  );
});

test("logs package.json diff at debug level", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockReturnValue();
  const outdir = mkdtemp({ cleanup: false });

  writeFileSync(
    join(outdir, "package.json"),
    JSON.stringify({ name: "@projen/test", version: "0.0.0" }, undefined, 2) +
      "\n",
  );
  mkdirSync(join(outdir, "node_modules"));

  const project = new Project({ name: "@projen/test", outdir });
  project.addExcludeFromCleanup("package.json");
  const pkg = new NodePackage(project);
  const logSpy = jest.spyOn(project.logger, "log");

  pkg.addDeps("ms@^2");

  project.synth();

  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringMatching(/package\.json diff:/),
  );
});

test("logs install reason when node_modules is missing", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockReturnValue();
  const outdir = mkdtemp({ cleanup: false });

  // Write a matching package.json so file.changed is false
  const orig = {
    name: "@projen/test",
    scripts: {
      build: "projen build",
      compile: "projen compile",
      default: "projen default",
      eject: "projen eject",
      package: "projen package",
      "post-compile": "projen post-compile",
      "pre-compile": "projen pre-compile",
      test: "projen test",
    },
    dependencies: {
      ms: "^2",
    },
    main: "lib/index.js",
    license: "Apache-2.0",
    version: "0.0.0",
    "//": '~~ Generated by projen. To modify, edit .projenrc.js and run "npx projen".',
  };

  writeFileSync(
    join(outdir, "package.json"),
    JSON.stringify(orig, undefined, 2) + "\n",
  );
  // Deliberately NOT creating node_modules

  const project = new Project({ name: "@projen/test", outdir });
  project.addExcludeFromCleanup("package.json");
  const pkg = new NodePackage(project);
  const logSpy = jest.spyOn(project.logger, "log");

  pkg.addDeps("ms@^2");

  project.synth();

  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringContaining("node_modules is missing"),
  );
});

test("prioritizes package.json changed over missing node_modules", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockReturnValue();
  const outdir = mkdtemp({ cleanup: false });

  // Write a package.json that will differ from what projen generates
  writeFileSync(
    join(outdir, "package.json"),
    JSON.stringify({ name: "@projen/test", version: "0.0.0" }, undefined, 2) +
      "\n",
  );
  // Deliberately NOT creating node_modules

  const project = new Project({ name: "@projen/test", outdir });
  project.addExcludeFromCleanup("package.json");
  new NodePackage(project);
  const logSpy = jest.spyOn(project.logger, "log");

  project.synth();

  // Should report package.json changed, not node_modules missing
  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringContaining("Install reason: package.json has changed"),
  );
  expect(logSpy).not.toHaveBeenCalledWith(
    expect.anything(),
    expect.stringContaining("node_modules is missing"),
  );
});

test("logs resolved dependency versions at info level", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "2.1.3" });
  });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project);
  const logSpy = jest.spyOn(project.logger, "log");

  pkg.addDeps("ms");

  project.synth();

  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringMatching(
      /Resolved dependency versions:[\s\S]*ms: \* => \^2\.1\.3/,
    ),
  );
});

test("handles missing package.json during dependency resolution gracefully", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockReturnValue();

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project);
  jest
    .spyOn(pkg as any, "resolveDepsAndWritePackageJson")
    .mockReturnValue(undefined);

  expect(() => project.synth()).not.toThrow();
});

test("logs removed dependencies during resolution", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
  ) {
    // Simulate install adding an extra dep that projen doesn't know about
    const pkgPath = join(this.project.outdir, "package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
    pkg.dependencies = { ...pkg.dependencies, leftover: "^1.0.0" };
    writeFileSync(pkgPath, JSON.stringify(pkg, undefined, 2) + "\n");
  });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project);
  const logSpy = jest.spyOn(project.logger, "log");

  pkg.addDeps("ms@^2");

  project.synth();

  expect(logSpy).toHaveBeenCalledWith(
    expect.anything(),
    expect.stringContaining("leftover: removed"),
  );
});

test('"*" peer dependencies are pinned in devDependencies', () => {
  // Post-synth dependency version resolution uses installed package from node_modules folder
  // Mock install command to add this folder with a fixed dependency version,
  // mimicking yarn installing the latest package for "*"
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "1.2.3" });
  });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project, {
    peerDependencyOptions: {
      pinnedDevDependency: true,
    },
  });

  pkg.addPeerDeps("ms");

  project.synth();

  const pkgFile = JSON.parse(
    readFileSync(join(project.outdir, "package.json"), "utf-8"),
  );

  expect(pkgFile.peerDependencies).toStrictEqual({ ms: "^1.2.3" });
  expect(pkgFile.devDependencies).toStrictEqual({ ms: "1.2.3" });
});

test("manually set devDependencies are not changed when a peerDependency is added", () => {
  // Post-synth dependency version resolution uses installed package from node_modules folder
  // Mock install command to add this folder with a fixed dependency version,
  // mimicking yarn installing the latest package for "*"
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "1.3.4" });
  });

  const project = new Project({ name: "test" });
  const orig = {
    name: "test",
    devDependencies: {
      ms: "^1.3.0",
    },
    main: "lib/index.js",
    license: "Apache-2.0",
    version: "0.0.0",
    "//": '~~ Generated by projen. To modify, edit .projenrc.js and run "npx projen".',
  };

  writeFileSync(
    join(project.outdir, "package.json"),
    JSON.stringify(orig, undefined, 2),
  );

  const pkg = new NodePackage(project, {
    peerDependencyOptions: {
      pinnedDevDependency: true,
    },
  });

  pkg.addPeerDeps("ms");

  project.synth();

  const pkgFile = JSON.parse(
    readFileSync(join(project.outdir, "package.json"), "utf-8"),
  );

  expect(pkgFile.peerDependencies).toStrictEqual({ ms: "^1.3.4" });
  expect(pkgFile.devDependencies).toStrictEqual({ ms: "^1.3.0" });
});

test("devDependencies are not pinned by peerDependencies if a regular (runtime) dependency also exists", () => {
  // Post-synth dependency version resolution uses installed package from node_modules folder
  // Mock install command to add this folder with a fixed dependency version,
  // mimicking yarn installing the latest package for "*"
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "1.3.8" });
  });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project, {
    peerDependencyOptions: {
      pinnedDevDependency: true,
    },
  });

  pkg.addDeps("ms");
  pkg.addPeerDeps("ms");

  project.synth();

  const pkgFile = JSON.parse(
    readFileSync(join(project.outdir, "package.json"), "utf-8"),
  );

  expect(pkgFile.peerDependencies).toStrictEqual({ ms: "^1.3.8" });
  expect(pkgFile.dependencies).toStrictEqual({ ms: "^1.3.8" });
  expect(pkgFile.devDependencies).toBeUndefined();
});

test("devDependencies are not pinned by peerDependencies if pinnedDevDependency is false", () => {
  // Post-synth dependency version resolution uses installed package from node_modules folder
  // Mock install command to add this folder with a fixed dependency version,
  // mimicking yarn installing the latest package for "*"
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "1.4.0" });
  });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project, {
    peerDependencyOptions: {
      pinnedDevDependency: false,
    },
  });

  pkg.addPeerDeps("ms");

  project.synth();

  const pkgFile = JSON.parse(
    readFileSync(join(project.outdir, "package.json"), "utf-8"),
  );

  expect(pkgFile.peerDependencies).toStrictEqual({ ms: "^1.4.0" });
  expect(pkgFile.devDependencies).toBeUndefined();
});

describe("peerDependenciesMeta", () => {
  test("is not rendered by default", () => {
    const project = new Project({ name: "test" });
    new NodePackage(project, { peerDeps: ["ms@^1"] });

    const pkgFile = Testing.snapshot(project).files["package.json"];
    expect(pkgFile.peerDependenciesMeta).toBeUndefined();
  });

  test("is rendered from options and addPeerDependencyMeta()", () => {
    const project = new Project({ name: "test" });
    const pkg = new NodePackage(project, {
      peerDeps: ["ms@^1", "constructs@^10", "semver@^7"],
      peerDependenciesMeta: { semver: { optional: true } },
    });
    pkg.addPeerDependencyMeta("ms", { optional: true });

    const pkgFile = Testing.snapshot(project).files["package.json"];
    expect(pkgFile.peerDependenciesMeta).toStrictEqual({
      ms: { optional: true },
      semver: { optional: true },
    });
    expect(Object.keys(pkgFile.peerDependenciesMeta)).toEqual(["ms", "semver"]);
  });

  test("fails if a package is not a peer dependency", () => {
    const project = new Project({ name: "test" });
    new NodePackage(project, {
      deps: ["ms@^1"],
      peerDependenciesMeta: { ms: { optional: true } },
    });

    expect(() => Testing.snapshot(project).files).toThrow(
      /"peerDependenciesMeta" contains packages that are not peer dependencies: ms/,
    );
  });
});

test("bundled dependencies may not occur as peerDependencies", () => {
  const project = new Project({ name: "test" });
  new NodePackage(project, {
    peerDeps: ["my-package"],
    bundledDeps: ["my-package"],
  });

  expect(() => project.synth()).toThrow(
    /unable to bundle "my-package": it cannot appear as a peer dependency/,
  );
});

test("bundled dependencies may not occur as devDependencies", () => {
  const project = new Project({ name: "test" });
  new NodePackage(project, {
    devDeps: ["my-package"],
    bundledDeps: ["my-package"],
  });

  expect(() => project.synth()).toThrow(
    /unable to bundle "my-package": it cannot appear as a devDependency/,
  );
});

test("file path dependencies are respected", () => {
  // Post-synth dependency version resolution uses installed package from node_modules folder
  // Mock install command to add this folder with a fixed dependency version,
  // mimicking yarn installing the latest package for "*"
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "file:../ms" });
  });

  const project = new Project({ name: "test" });
  const pkg = new NodePackage(project, {
    peerDependencyOptions: {
      pinnedDevDependency: false,
    },
  });

  pkg.addPeerDeps("ms@file:../ms");

  project.synth();

  const pkgFile = JSON.parse(
    readFileSync(join(project.outdir, "package.json"), "utf-8"),
  );

  expect(pkgFile.peerDependencies).toStrictEqual({ ms: "file:../ms" });
  expect(pkgFile.devDependencies).toBeUndefined();
});

test("local dependencies can be specified using 'file:' prefix", () => {
  const localDepPath = mkdtemp({ cleanup: false });
  const localPackage = {
    name: "local-dep",
    version: "0.0.0",
  };

  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: `file:${localDepPath}` });
  });

  writeFileSync(
    join(localDepPath, "package.json"),
    JSON.stringify(localPackage, undefined, 2),
  );

  const project = new TestProject();
  const pkg = new NodePackage(project);
  pkg.addPeerDeps(`file:${localDepPath}`);

  project.synth();

  const pkgFile = JSON.parse(
    readFileSync(join(project.outdir, "package.json"), "utf-8"),
  );

  expect(pkgFile.peerDependencies).toStrictEqual({ "local-dep": localDepPath });
});

[
  NodePackageManager.YARN,
  NodePackageManager.YARN2,
  NodePackageManager.YARN_CLASSIC,
  NodePackageManager.YARN_BERRY,
].forEach((packageManager) => {
  test(`${packageManager} resolutions`, () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager,
    });

    pkg.addPackageResolutions("some-dep@1.0.0", "other-dep");

    expect(
      project.deps.all.filter((dep) => dep.type === DependencyType.OVERRIDE),
    ).toEqual([
      { name: "other-dep", type: "override" },
      { name: "some-dep", type: "override", version: "1.0.0" },
    ]);
    const { text, files: snps } = Testing.snapshot(project);

    expect(snps["package.json"].resolutions).toBeDefined();
    expect(text["package.json"]).toMatchSnapshot();
  });
});

test("npm overrides", () => {
  const project = new TestProject();

  const pkg = new NodePackage(project, {
    packageManager: NodePackageManager.NPM,
  });

  pkg.addPackageResolutions("some-dep@1.0.0", "other-dep");

  expect(
    project.deps.all.filter((dep) => dep.type === DependencyType.OVERRIDE),
  ).toEqual([
    { name: "other-dep", type: "override" },
    { name: "some-dep", type: "override", version: "1.0.0" },
  ]);
  const { text, files: snps } = Testing.snapshot(project);

  expect(snps["package.json"].overrides).toBeDefined();
  expect(text["package.json"]).toMatchSnapshot();
});

test("bun overrides", () => {
  const project = new TestProject();

  const pkg = new NodePackage(project, {
    packageManager: NodePackageManager.BUN,
  });

  pkg.addPackageResolutions("some-dep@1.0.0", "other-dep");

  expect(
    project.deps.all.filter((dep) => dep.type === DependencyType.OVERRIDE),
  ).toEqual([
    { name: "other-dep", type: "override" },
    { name: "some-dep", type: "override", version: "1.0.0" },
  ]);
  const { text, files: snps } = Testing.snapshot(project);

  expect(snps["package.json"].overrides).toBeDefined();
  expect(snps["package.json"].resolutions).toBeUndefined();
  expect(text["package.json"]).toMatchSnapshot();
});

test("removed override dependency will not be rendered in overrides", () => {
  const project = new TestProject();

  const pkg = new NodePackage(project, {
    packageManager: NodePackageManager.NPM,
  });

  pkg.addDeps("some-dep@1.0.0");
  pkg.addPackageResolutions("some-dep@1.0.0", "other-dep@another-dep@1.2.3");
  project.deps.removeDependency("some-dep", DependencyType.OVERRIDE);

  const snps = Testing.snapshot(project).files;
  const pkgJson = snps["package.json"];

  expect(pkgJson).toHaveProperty("dependencies.some-dep", "1.0.0");
  expect(pkgJson).not.toHaveProperty("overrides.some-dep");
});

test("pnpm overrides", () => {
  const project = new TestProject();

  const pkg = new NodePackage(project, {
    packageManager: NodePackageManager.PNPM,
  });

  pkg.addPackageResolutions("some-dep@1.0.0", "other-dep");

  expect(
    project.deps.all.filter((dep) => dep.type === DependencyType.OVERRIDE),
  ).toEqual([
    { name: "other-dep", type: "override" },
    { name: "some-dep", type: "override", version: "1.0.0" },
  ]);
  const { text, files: snps } = Testing.snapshot(project);

  expect(snps["package.json"].pnpm.overrides).toBeDefined();
  expect(text["package.json"]).toMatchSnapshot();
});

test("pnpm overrides in root project only, not subprojects", () => {
  const project = new TestProject();
  new NodePackage(project, {
    packageManager: NodePackageManager.PNPM,
  });

  const subProject = new Project({
    name: "sub-project",
    parent: project,
    outdir: "packages/sub-project",
  });
  new NodePackage(subProject, {
    packageManager: NodePackageManager.PNPM,
  });

  const { text, files: snps } = Testing.snapshot(project);

  expect(snps["package.json"].pnpm).toBeDefined();
  expect(text["package.json"]).toMatchSnapshot();

  expect(snps["packages/sub-project/package.json"].pnpm).not.toBeDefined();
  expect(text["packages/sub-project/package.json"]).toMatchSnapshot();
});

describe("yarnVersion", () => {
  test("returns yarn berry version for yarn berry", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
      yarnBerryOptions: { version: "3.6.4" },
    });
    expect(pkg.yarnVersion).toBe("3.6.4");
  });

  test("returns default yarn classic version for yarn classic", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_CLASSIC,
    });
    expect(pkg.yarnVersion).toBe("1.22.22");
  });

  test("returns undefined for non-yarn package manager", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
    });
    expect(pkg.yarnVersion).toBeUndefined();
  });
});

test("pnpm adds packageManager field to package.json with default version", () => {
  const project = new TestProject();
  new NodePackage(project, {
    packageManager: NodePackageManager.PNPM,
  });

  const snps = Testing.snapshot(project).files;

  expect(snps["package.json"]).toHaveProperty("packageManager", "pnpm@10.33.0");
});

test("pnpm adds packageManager field to package.json with custom version", () => {
  const project = new TestProject();
  new NodePackage(project, {
    packageManager: NodePackageManager.PNPM,
    pnpmVersion: "9.15.4",
  });

  const snps = Testing.snapshot(project).files;

  expect(snps["package.json"]).toHaveProperty("packageManager", "pnpm@9.15.4");
});

test("typesVersions is not managed by projen, but can be manipulated", () => {
  // ARRANGE
  // this test triggers a real install during synth; suppress it since this
  // test only asserts on package.json contents, not on installation.
  jest.spyOn(Tasks.prototype, "runTask").mockReturnValue();

  const outdir = mkdtemp();
  const orig = {
    name: "test",
    main: "lib/index.js",
    license: "Apache-2.0",
    version: "0.0.0",
    typesVersions: { "<=3.9": { "*": ["ts3.9/*"] } },
    "//": '~~ Generated by projen. To modify, edit .projenrc.js and run "npx projen".',
  };

  writeFileSync(
    join(outdir, "package.json"),
    JSON.stringify(orig, undefined, 2),
  );

  // ACT
  const project = new Project({ name: "test", outdir });
  const pkg = new NodePackage(project);
  pkg.file.addOverride("typesVersions.>=4\\.0", { "*": ["ts4.0/*"] });

  // ASSERT
  const pkgFile = Testing.snapshot(project).files["package.json"];
  expect(pkgFile.typesVersions).toStrictEqual({
    "<=3.9": { "*": ["ts3.9/*"] },
    ">=4.0": { "*": ["ts4.0/*"] },
  });
});

test("tryResolveDependencyVersion", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(this.project.outdir, { ms: "2.1.3" });
  });
  const outdir = mkdtemp();
  const project = new TestProject({ outdir });

  const pkg = new NodePackage(project);
  pkg.addDeps("typescript@5.0.0", "ms@*");
  project.synth();

  expect(pkg.tryResolveDependencyVersion("typescript")).toEqual("5.0.0");
  expect(project.deps.tryGetDependency("ms")?.version).toEqual("*");
  expect(pkg.tryResolveDependencyVersion("ms")).toEqual("2.1.3");
  expect(pkg.tryResolveDependencyVersion("foo")).toEqual(undefined);
});

test("tryResolveDependencyVersion resolves with custom package exports.", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(
      this.project.outdir,
      { rollup: "3.21.1" },
      {
        rollup: (manifest, manifestPath) => {
          // create default entrypoint so node is able to resolve it.
          const entrypoint = join(dirname(manifestPath), "dist", "rollup.js");
          mkdirSync(dirname(entrypoint), { recursive: true });
          writeFileSync(entrypoint, "");
          return {
            ...manifest,
            exports: {
              ".": {
                require: "./dist/rollup.js",
              },
            },
          };
        },
      },
    );
  });
  const outdir = mkdtemp();
  const project = new TestProject({ outdir });

  const pkg = new NodePackage(project);
  pkg.addDeps("rollup@*");
  project.synth();

  expect(project.deps.tryGetDependency("rollup")?.version).toEqual("*");
  expect(pkg.tryResolveDependencyVersion("rollup")).toEqual("3.21.1");
});

test("tryResolveDependencyVersion resolves with no package.json or default export with default conditions.", () => {
  jest.spyOn(Tasks.prototype, "runTask").mockImplementation(function (
    this: Tasks,
    command,
  ) {
    expect(command).toMatch("install");
    mockYarnInstall(
      this.project.outdir,
      { "@types/js-yaml": "4.0.5" },
      {
        "@types/js-yaml": (manifest) => {
          return {
            ...manifest,
            exports: {
              ".": {
                types: {
                  import: "./index.d.mts",
                  default: "./index.d.ts",
                },
              },
            },
          };
        },
      },
    );
  });
  const outdir = mkdtemp();
  const project = new TestProject({ outdir });

  const pkg = new NodePackage(project);
  pkg.addDeps("@types/js-yaml@*");
  project.synth();

  expect(project.deps.tryGetDependency("@types/js-yaml")?.version).toEqual("*");
  expect(pkg.tryResolveDependencyVersion("@types/js-yaml")).toEqual("4.0.5");
});

test("project components should be able to change dependencies during preSynthesize", () => {
  const project = new TestProject();
  const pkg = new NodePackage(project);
  pkg.addDevDeps("test-dev-dep-1@1.0.0");

  new (class extends Component {
    public preSynthesize(): void {
      project.deps.removeDependency("test-dev-dep-1", DependencyType.BUILD);
      project.deps.addDependency(
        "test-dev-dep-2@2.0.0",
        DependencyType.RUNTIME,
      );
    }
  })(project);

  const snps = Testing.snapshot(project).files;

  expect(snps["package.json"].devDependencies).toBeUndefined();
  expect(snps["package.json"].dependencies).toHaveProperty(
    "test-dev-dep-2",
    "2.0.0",
  );
});

describe("yarn berry", () => {
  test("adds the packageManager directive to package.json", () => {
    const project = new TestProject();
    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
      yarnBerryOptions: {
        version: "3.6.4",
      },
    });

    const snps = Testing.snapshot(project).files;

    expect(snps["package.json"]).toHaveProperty("packageManager", "yarn@3.6.4");
  });

  test("renders .yarnrc.yml file with specified properties", () => {
    const project = new TestProject();
    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
      yarnBerryOptions: {
        yarnRcOptions: {
          nodeLinker: YarnNodeLinker.NODE_MODULES,
        },
      },
    });

    const snps = Testing.snapshot(project).files;
    expect(snps[".yarnrc.yml"].nodeLinker).toBe("node-modules");
  });

  test(".yarnrc.yml is not readonly", () => {
    const project = new TestProject();
    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
    });

    expect(project.tryFindFile(".yarnrc.yml")?.readonly).toBe(false);
  });

  test("renders bin as string when single bin matches package name", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
    });
    pkg.addBin({ "my-project": "bin/my-project" });

    const snps = Testing.snapshot(project).files;

    expect(snps["package.json"].bin).toBe("bin/my-project");
  });

  test("renders bin as string when single bin matches scoped package second part", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageName: "@aws-cdk/integ-runner",
      packageManager: NodePackageManager.YARN_BERRY,
    });
    pkg.addBin({ "integ-runner": "bin/integ-runner" });

    const snps = Testing.snapshot(project).files;

    expect(snps["package.json"].bin).toBe("bin/integ-runner");
  });

  test("renders bin as object when single bin does not match package name", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
    });
    pkg.addBin({ "other-cmd": "bin/other-cmd" });

    const snps = Testing.snapshot(project).files;

    expect(snps["package.json"].bin).toEqual({ "other-cmd": "bin/other-cmd" });
  });

  test("renders bin as object when multiple bins exist", () => {
    const project = new TestProject();
    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
    });
    pkg.addBin({
      "my-project": "bin/my-project",
      "other-cmd": "bin/other-cmd",
    });

    const snps = Testing.snapshot(project).files;

    expect(snps["package.json"].bin).toEqual({
      "my-project": "bin/my-project",
      "other-cmd": "bin/other-cmd",
    });
  });

  describe("gitignore", () => {
    test("produces the expected gitignore for zero-installs", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.YARN_BERRY,
        yarnBerryOptions: {
          zeroInstalls: true,
        },
      });

      const snps = Testing.snapshot(project).files;
      const gitignoreLines = snps[".gitignore"].split("\n");
      expect(gitignoreLines).toEqual(
        expect.arrayContaining([
          ".yarn/*",
          "!.yarn/cache",
          "!.yarn/patches",
          "!.yarn/plugins",
          "!.yarn/releases",
          "!.yarn/sdks",
          "!.yarn/versions",
        ]),
      );
    });

    test("produces the expected gitignore when not using zero-installs", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.YARN_BERRY,
        yarnBerryOptions: {
          zeroInstalls: false,
        },
      });

      const snps = Testing.snapshot(project).files;
      const gitignoreLines = snps[".gitignore"].split("\n");
      expect(gitignoreLines).toEqual(
        expect.arrayContaining([
          ".pnp.*",
          ".yarn/*",
          "!.yarn/patches",
          "!.yarn/plugins",
          "!.yarn/releases",
          "!.yarn/sdks",
          "!.yarn/versions",
        ]),
      );
    });
  });

  describe("conflicting options", () => {
    test("throws an error if npmRegistryUrl and npmRegistryServer are set to different values", () => {
      const project = new TestProject();
      expect(
        () =>
          new NodePackage(project, {
            packageManager: NodePackageManager.YARN_BERRY,
            npmRegistryUrl: "https://registry.npmjs.org/",
            yarnBerryOptions: {
              yarnRcOptions: {
                npmRegistryServer: "https://npm.pkg.github.com",
              },
            },
          }),
      ).toThrow(
        "Cannot set npmRegistryUrl (https://registry.npmjs.org/) and yarnRcOptions.npmRegistryServer (https://npm.pkg.github.com) to different values.",
      );
    });

    test("throws an error if npmAccess and npmPublishAccess are set to different values", () => {
      const project = new TestProject();
      expect(
        () =>
          new NodePackage(project, {
            packageManager: NodePackageManager.YARN_BERRY,
            npmAccess: NpmAccess.PUBLIC,
            yarnBerryOptions: {
              yarnRcOptions: {
                npmPublishAccess: YarnNpmPublishAccess.RESTRICTED,
              },
            },
          }),
      ).toThrow(
        "Cannot set npmAccess (public) and yarnRcOptions.npmPublishAccess (restricted) to different values.",
      );
    });
  });

  describe("Package deduplication", () => {
    test("no dedupe task by default", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.NPM,
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe).toBeUndefined();
    });

    test("adds a npm dedupe task", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.NPM,
        dedupeDeps: true,
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe.steps).toEqual([
        { execArgs: ["npm", "dedupe"] },
      ]);
      expect(snps[".projen/tasks.json"].tasks.install.steps).toContainEqual({
        spawn: "dedupe",
      });
    });

    test("adds a pnpm dedupe task", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.PNPM,
        dedupeDeps: true,
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe.steps).toEqual([
        { execArgs: ["pnpm", "dedupe"] },
      ]);
      expect(snps[".projen/tasks.json"].tasks.install.steps).toContainEqual({
        spawn: "dedupe",
      });
    });

    test("adds a yarn berry dedupe task for all packages", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.YARN_BERRY,
        dedupeDeps: true,
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe.steps).toEqual([
        { execArgs: ["yarn", "dedupe"] },
      ]);
      expect(snps[".projen/tasks.json"].tasks.install.steps).toContainEqual({
        spawn: "dedupe",
      });
    });

    test("yarn berry dedupe task honors yarnBerryOptions.dedupePackages", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.YARN_BERRY,
        yarnBerryOptions: {
          dedupePackages: ["@aws-sdk/*", "some-package"],
        },
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe.steps).toEqual([
        { execArgs: ["yarn", "dedupe", "@aws-sdk/*", "some-package"] },
      ]);
      expect(snps[".projen/tasks.json"].tasks.install.steps).toContainEqual({
        spawn: "dedupe",
      });
    });

    test("explicitly disabled dedupeDeps wins over yarnBerryOptions.dedupePackages", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.YARN_BERRY,
        dedupeDeps: false,
        yarnBerryOptions: {
          dedupePackages: ["@aws-sdk/*", "some-package"],
        },
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe).toBeUndefined();
    });

    test("yarn classic dedupe task only prints a message", () => {
      const project = new TestProject();
      new NodePackage(project, {
        packageManager: NodePackageManager.YARN_CLASSIC,
        dedupeDeps: true,
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"].tasks.dedupe.steps).toEqual([
        {
          say: "The dedupe command isn't necessary. `yarn install` will already dedupe.",
        },
      ]);
      expect(snps[".projen/tasks.json"].tasks.install.steps).not.toContainEqual(
        {
          spawn: "dedupe",
        },
      );
    });

    test("throws for bun", () => {
      const project = new TestProject();
      expect(
        () =>
          new NodePackage(project, {
            packageManager: NodePackageManager.BUN,
            dedupeDeps: true,
          }),
      ).toThrow(
        "The 'dedupeDeps' option is not supported for Bun: bun does not provide a dedupe command.",
      );
    });

    test("with dependency upgrades", () => {
      const project = new NodeProject({
        name: "test",
        clobber: false,
        packageManager: NodePackageManager.YARN_BERRY,
        yarnBerryOptions: {
          dedupePackages: ["@aws-sdk/*", "some-package"],
        },
        depsUpgrade: true,
      });

      const snps = Testing.snapshot(project).files;

      expect(snps[".projen/tasks.json"]).toEqual(
        expect.objectContaining({
          tasks: expect.objectContaining({
            upgrade: expect.objectContaining({
              steps: expect.arrayContaining([
                expect.objectContaining({
                  spawn: "dedupe",
                }),
              ]),
            }),
          }),
        }),
      );
    });
  });
});

describe("npm provenance", () => {
  test("can be enabled for public packages", () => {
    const project = new TestProject();

    const nodePackage = new NodePackage(project, {
      packageName: "@test-scope/test-package",
      npmAccess: NpmAccess.PUBLIC,
      npmProvenance: true,
    });

    expect(nodePackage.npmProvenance).toStrictEqual(true);
  });

  test("must always render npmAccess", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageName: "@test-scope/test-package",
      npmAccess: NpmAccess.PUBLIC,
      npmProvenance: true,
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].publishConfig).toHaveProperty(
      "access",
      "public",
    );
  });

  test("should throw an error if it's enabled for non-public packages", () => {
    const project = new TestProject();

    expect(
      () =>
        new NodePackage(project, {
          packageName: "@test-scope/test-package",
          npmAccess: NpmAccess.RESTRICTED,
          npmProvenance: true,
        }),
    ).toThrow(`"npmProvenance" can only be enabled for public packages`);
  });
});

describe("allowScripts", () => {
  test("npm: writes native allowScripts field to package.json", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
      allowScripts: ["esbuild", "@biomejs/biome"],
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toStrictEqual({
      "@biomejs/biome": true,
      esbuild: true,
    });
  });

  test("npm: allowScripts is omitted when not set", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toBeUndefined();
  });

  test("npm: allowScripts is omitted for an empty array", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
      allowScripts: [],
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toBeUndefined();
  });

  test("bun: writes native trustedDependencies field to package.json", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.BUN,
      allowScripts: ["esbuild", "@biomejs/biome"],
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].trustedDependencies).toStrictEqual([
      "@biomejs/biome",
      "esbuild",
    ]);
  });

  test("bun: trustedDependencies is omitted when not set", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.BUN,
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].trustedDependencies).toBeUndefined();
  });

  test("pnpm: writes onlyBuiltDependencies to pnpm-workspace.yaml", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
      allowScripts: ["esbuild", "@biomejs/biome"],
    });

    const files = Testing.snapshot(project).files;
    expect(files["pnpm-workspace.yaml"]).toBeDefined();
    const workspaceYaml = files["pnpm-workspace.yaml"];
    expect(workspaceYaml.onlyBuiltDependencies).toStrictEqual([
      "@biomejs/biome",
      "esbuild",
    ]);
  });

  test("pnpm: does not create pnpm-workspace.yaml when allowScripts is not set", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
    });

    const files = Testing.snapshot(project).files;
    expect(files["pnpm-workspace.yaml"]).toBeUndefined();
  });

  test("pnpm: pnpmOptions.workspaceYamlOptions passes through arbitrary pnpm-workspace.yaml settings", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
      allowScripts: ["esbuild"],
      pnpmOptions: {
        workspaceYamlOptions: {
          packages: ["packages/*"],
          neverBuiltDependencies: ["fsevents"],
        },
      },
    });

    const files = Testing.snapshot(project).files;
    const workspaceYaml = files["pnpm-workspace.yaml"];
    expect(workspaceYaml).toStrictEqual({
      packages: ["packages/*"],
      onlyBuiltDependencies: ["esbuild"],
      neverBuiltDependencies: ["fsevents"],
    });
  });

  test("pnpm: merges allowScripts with an explicit onlyBuiltDependencies list", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
      allowScripts: ["esbuild"],
      pnpmOptions: {
        workspaceYamlOptions: {
          onlyBuiltDependencies: ["@biomejs/biome"],
        },
      },
    });

    const files = Testing.snapshot(project).files;
    const workspaceYaml = files["pnpm-workspace.yaml"];
    expect(workspaceYaml.onlyBuiltDependencies).toStrictEqual([
      "@biomejs/biome",
      "esbuild",
    ]);
  });

  test("pnpm: creates pnpm-workspace.yaml from pnpmOptions even without allowScripts", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
      pnpmOptions: {
        workspaceYamlOptions: {
          packages: ["packages/*"],
        },
      },
    });

    const files = Testing.snapshot(project).files;
    const workspaceYaml = files["pnpm-workspace.yaml"];
    expect(workspaceYaml).toStrictEqual({ packages: ["packages/*"] });
  });

  test.each([NodePackageManager.YARN2, NodePackageManager.YARN_BERRY])(
    "%s: writes native dependenciesMeta.<pkg>.built allowlist and disables scripts globally",
    (packageManager) => {
      const project = new TestProject();

      new NodePackage(project, {
        packageManager,
        allowScripts: ["esbuild", "@biomejs/biome"],
      });

      const files = Testing.snapshot(project).files;
      expect(files["package.json"].dependenciesMeta).toStrictEqual({
        "@biomejs/biome": { built: true },
        esbuild: { built: true },
      });
      expect(files[".yarnrc.yml"].enableScripts).toBe(false);
    },
  );

  test("yarn berry: dependenciesMeta is omitted when allowScripts is not set", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].dependenciesMeta).toBeUndefined();
    expect(files[".yarnrc.yml"].enableScripts).toBeUndefined();
  });

  test("yarn berry: respects an explicit enableScripts setting", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
      allowScripts: ["esbuild"],
      yarnBerryOptions: {
        yarnRcOptions: {
          enableScripts: true,
        },
      },
    });

    const files = Testing.snapshot(project).files;
    expect(files[".yarnrc.yml"].enableScripts).toBe(true);
    expect(files["package.json"].dependenciesMeta).toStrictEqual({
      esbuild: { built: true },
    });
  });

  test("yarn berry: supports version-pinned entries (e.g. esbuild@0.25.1)", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
      allowScripts: ["esbuild@0.25.1"],
    });

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].dependenciesMeta).toStrictEqual({
      "esbuild@0.25.1": { built: true },
    });
  });

  test.each([NodePackageManager.YARN, NodePackageManager.YARN_CLASSIC])(
    "%s: throws a descriptive error since yarn classic has no native allowlist",
    (packageManager) => {
      const project = new TestProject();

      new NodePackage(project, {
        packageManager,
        allowScripts: ["esbuild"],
      });

      expect(() => project.synth()).toThrow(
        /"allowScripts" is not supported for packageManager/,
      );
    },
  );

  test("yarn classic: throws a descriptive error", () => {
    const project = new TestProject();

    new NodePackage(project, {
      packageManager: NodePackageManager.YARN_CLASSIC,
      allowScripts: ["esbuild"],
    });

    expect(() => project.synth()).toThrow(
      /"allowScripts" is not supported for packageManager "yarn_classic"/,
    );
  });

  test("addAllowedScripts adds to the allowlist set via the allowScripts option", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
      allowScripts: ["esbuild"],
    });
    pkg.addAllowedScripts("@biomejs/biome");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toStrictEqual({
      "@biomejs/biome": true,
      esbuild: true,
    });
  });

  test("addAllowedScripts works without the allowScripts option (e.g. a project type default)", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
    });
    pkg.addAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toStrictEqual({
      esbuild: true,
    });
  });

  test("removeAllowedScripts removes a package that was set via the allowScripts option", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
      allowScripts: ["esbuild", "@biomejs/biome"],
    });
    pkg.removeAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toStrictEqual({
      "@biomejs/biome": true,
    });
  });

  test("removeAllowedScripts removes a package added via addAllowedScripts (e.g. a project type default)", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
    });
    pkg.addAllowedScripts("esbuild", "@biomejs/biome");
    pkg.removeAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toStrictEqual({
      "@biomejs/biome": true,
    });
  });

  test("removeAllowedScripts clearing every entry omits the field entirely", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
      allowScripts: ["esbuild"],
    });
    pkg.removeAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toBeUndefined();
  });

  test("removeAllowedScripts is a no-op for a package that was never allowed", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.NPM,
      allowScripts: ["esbuild"],
    });
    pkg.removeAllowedScripts("not-in-the-list");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].allowScripts).toStrictEqual({
      esbuild: true,
    });
  });

  test("pnpm: addAllowedScripts called after construction (no initial allowScripts) still creates pnpm-workspace.yaml", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
    });
    pkg.addAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    const workspaceYaml = files["pnpm-workspace.yaml"];
    expect(workspaceYaml.onlyBuiltDependencies).toStrictEqual(["esbuild"]);
  });

  test("pnpm: removeAllowedScripts called after construction is reflected in pnpm-workspace.yaml", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.PNPM,
      allowScripts: ["esbuild", "@biomejs/biome"],
    });
    pkg.removeAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    const workspaceYaml = files["pnpm-workspace.yaml"];
    expect(workspaceYaml.onlyBuiltDependencies).toStrictEqual([
      "@biomejs/biome",
    ]);
  });

  test("yarn berry: addAllowedScripts called after construction (no initial allowScripts) still disables scripts globally", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
    });
    pkg.addAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].dependenciesMeta).toStrictEqual({
      esbuild: { built: true },
    });
    expect(files[".yarnrc.yml"].enableScripts).toBe(false);
  });

  test("yarn berry: removeAllowedScripts clearing every entry omits enableScripts", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_BERRY,
      allowScripts: ["esbuild"],
    });
    pkg.removeAllowedScripts("esbuild");

    const files = Testing.snapshot(project).files;
    expect(files["package.json"].dependenciesMeta).toBeUndefined();
    expect(files[".yarnrc.yml"].enableScripts).toBeUndefined();
  });

  test("yarn classic: addAllowedScripts called after construction (no allowScripts option) still throws at synth time", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_CLASSIC,
    });
    pkg.addAllowedScripts("esbuild");

    expect(() => project.synth()).toThrow(
      /"allowScripts" is not supported for packageManager "yarn_classic"/,
    );
  });

  test("yarn classic: removeAllowedScripts clearing every entry avoids the synth-time error", () => {
    const project = new TestProject();

    const pkg = new NodePackage(project, {
      packageManager: NodePackageManager.YARN_CLASSIC,
      allowScripts: ["esbuild"],
    });
    pkg.removeAllowedScripts("esbuild");

    expect(() => project.synth()).not.toThrow();
  });
});
