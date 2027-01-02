import * as path from "path";
import * as semver from "semver";
import { PROJEN_DIR } from "../common";
import { Component } from "../component";
import { Defer } from "../deferred";
import { DependencyType } from "../dependencies";
import type {
  EslintOptions,
  Jest,
  NodeProjectOptions,
  TypeScriptCompilerOptions,
  TypescriptConfigOptions,
} from "../javascript";
import {
  Eslint,
  NodeProject,
  Projenrc as NodeProjectProjenrc,
  Transform,
  TypescriptConfig,
} from "../javascript";
import { JavaScriptFile } from "../javascript/private/javascript-file";
import { hasDependencyVersion } from "../javascript/util";
import { SampleDir } from "../sample-file";
import type { Task } from "../task";
import type { ProjenrcOptions as ProjenrcTsOptions } from "../typescript";
import {
  Projenrc as ProjenrcTs,
  TypedocDocgen,
  TypeScriptRunner,
} from "../typescript";
import { deepMerge, multipleSelected, normalizePersistedPath } from "../util";

/**
 * @see https://kulshekhar.github.io/ts-jest/docs/getting-started/options/babelConfig/
 */
export class TsJestBabelConfig {
  /**
   * Disables the use of Babel
   */
  public static disabled() {
    return new TsJestBabelConfig(false);
  }

  /**
   * Enables Babel processing
   *
   * `ts-jest` will try to find an existing Babel configuration and pass it to the `babel-jest` processor.
   */
  public static autoDetectConfig() {
    return new TsJestBabelConfig(true);
  }

  /**
   * Path to a babelrc file
   *
   * The path should be relative to the current working directory where you start Jest from. You can also use `<rootDir>` in the path.
   */
  public static fromFile(filePath: string) {
    return new TsJestBabelConfig(filePath);
  }

  /**
   * Inline compiler options
   * @see https://babeljs.io/docs/options
   */
  public static custom(config: Record<string, any>) {
    return new TsJestBabelConfig(config);
  }

  private constructor(
    private readonly config: boolean | string | Record<string, any>,
  ) {}

  /**
   * @jsii ignore
   * @internal
   */
  public toJSON(): boolean | string | Record<string, any> {
    return this.config;
  }
}

/**
 * @see https://kulshekhar.github.io/ts-jest/docs/getting-started/options/diagnostics/
 */
export class TsJestDiagnostics {
  /**
   * Enable all diagnostics.
   */
  public static all() {
    return new TsJestDiagnostics(true);
  }

  /**
   * Disable all diagnostics.
   */
  public static none() {
    return new TsJestDiagnostics(false);
  }

  /**
   * Provide a custom diagnostics configuration.
   *
   * @see https://kulshekhar.github.io/ts-jest/docs/getting-started/options/diagnostics/
   */
  public static custom(config: Record<string, any>) {
    return new TsJestDiagnostics(config);
  }

  private constructor(private readonly config: boolean | Record<string, any>) {}

  /**
   * @jsii ignore
   * @internal
   */
  public toJSON(): boolean | Record<string, any> {
    return this.config;
  }
}

/**
 * @see https://kulshekhar.github.io/ts-jest/docs/getting-started/options/tsconfig/
 */
export class TsJestTsconfig {
  /**
   * Uses `tsconfig.json` if found, or the built-in default TypeScript compiler options.
   */
  public static auto() {
    return new TsJestTsconfig(true);
  }

  /**
   * Force` ts-jest` to use its built-in defaults even if there is a `tsconfig.json` in your project.
   */
  public static builtInDefaults() {
    return new TsJestTsconfig(false);
  }

  /**
   * Path to a `tsconfig` file
   *
   * The path should be relative to the current working directory where you start Jest from. You can also use `<rootDir>` in the path to start from the project root dir.
   */
  public static fromFile(filePath: string) {
    return new TsJestTsconfig(filePath);
  }

  /**
   * Inline compiler options
   *
   * @see TypeScriptCompilerOptions
   */
  public static custom(config: TypeScriptCompilerOptions) {
    return new TsJestTsconfig(config);
  }

  private constructor(
    private readonly config: boolean | string | TypeScriptCompilerOptions,
  ) {}

  /**
   * @jsii ignore
   * @internal
   */
  public toJSON(): boolean | string | TypeScriptCompilerOptions {
    return this.config;
  }
}

/**
 * @see https://kulshekhar.github.io/ts-jest/docs/getting-started/options
 */
export interface TsJestTransformOptions {
  /**
   * Custom TypeScript AST transformers
   *
   * @default auto
   */
  readonly astTransformers?: Record<string, any>;
  /**
   * Babel(Jest) related configuration.
   *
   * @default TsJestBabelConfig.disabled()
   */
  readonly babelConfig?: TsJestBabelConfig;
  /**
   * TypeScript module to use as compiler.
   *
   * @default "typescript"
   */
  readonly compiler?: string;
  /**
   * Diagnostics related configuration.
   *
   * @default TsJestDiagnostics.all()
   */
  readonly diagnostics?: TsJestDiagnostics;
  /**
   * Run ts-jest tests with this TSConfig isolatedModules setting.
   *
   * You'll lose type-checking ability and some features such as const enum, but in the case you plan on using Jest with the cache disabled (jest --no-cache), your tests will then run much faster.
   * @see https://kulshekhar.github.io/ts-jest/docs/getting-started/options/isolatedModules
   *
   * @default false
   */
  readonly isolatedModules?: boolean;
  /**
   * Files which will become modules returning self content.
   *
   * @default disabled
   */
  readonly stringifyContentPathRegex?: string;
  /**
   * TypeScript compiler related configuration.
   *
   * @default - Your project's `tsconfigDev` file.
   */
  readonly tsconfig?: TsJestTsconfig;
  /**
   * Enable ESM support
   *
   * @default auto
   */
  readonly useESM?: boolean;
}

export interface TsJestOptions {
  /**
   * Which files should ts-jest act upon.
   *
   * @see https://jestjs.io/docs/configuration#transform-objectstring-pathtotransformer--pathtotransformer-object
   *
   * @default "^.+\\.[t]sx?$"
   */
  readonly transformPattern?: string;
  /**
   * Override the default ts-jest transformer configuration.
   */
  readonly transformOptions?: TsJestTransformOptions;
}

export interface TypeScriptProjectOptions extends NodeProjectOptions {
  /**
   * Typescript  artifacts output directory
   *
   * When `libdir` is changed, set `entrypoint` to match it (for example
   * `libdir: "dist"` with `entrypoint: "dist/index.js"`). `types` follows the
   * entrypoint rather than `libdir`, and `main` still defaults to
   * `lib/index.js`.
   *
   * @default "lib"
   */
  readonly libdir?: string;

  /**
   * Typescript sources directory.
   *
   * @default "src"
   */
  readonly srcdir?: string;

  /**
   * Jest tests directory. Tests files should be named `xxx.test.ts`.
   *
   * If this directory is under `srcdir` (e.g. `src/test`, `src/__tests__`),
   * then tests are going to be compiled into `lib/` and executed as javascript.
   * If the test directory is outside of `src`, then we configure jest to
   * compile the code in-memory.
   *
   * @default "test"
   */
  readonly testdir?: string;

  /**
   * Setup eslint.
   *
   * @default - true, unless biome is enabled
   */
  readonly eslint?: boolean;

  /**
   * Eslint options
   * @default - opinionated default options
   */
  readonly eslintOptions?: EslintOptions;

  /**
   * TypeScript version to use.
   *
   * NOTE: Typescript is not semantically versioned and should remain on the
   * same minor, so we recommend using a `~` dependency (e.g. `~1.2.3`).
   *
   * @default "latest"
   */
  readonly typescriptVersion?: string;

  /**
   * Docgen by Typedoc
   *
   * @default false
   */
  readonly docgen?: boolean;

  /**
   * Docs directory
   *
   * @default "docs"
   */
  readonly docsDirectory?: string;

  /**
   * Custom TSConfig
   * @default - default options
   */
  readonly tsconfig?: TypescriptConfigOptions;

  /**
   * Custom tsconfig options for the development tsconfig.json file (used for testing).
   * @default - use the production tsconfig options
   */
  readonly tsconfigDev?: TypescriptConfigOptions;

  /**
   * The name (and path) of the development tsconfig file.
   *
   * By default this lives inside the test directory (e.g. `test/tsconfig.json`)
   * so that the TypeScript language service resolves it as the nearest config
   * for test files.
   *
   * @default - "{testdir}/tsconfig.json"
   */
  readonly tsconfigDevFile?: string;

  /**
   * Do not generate a `tsconfig.json` file (used by jsii projects since
   * tsconfig.json is generated by the jsii compiler).
   *
   * @default false
   */
  readonly disableTsconfig?: boolean;
  /**
   * Do not generate a development tsconfig file.
   *
   * @default false
   */
  readonly disableTsconfigDev?: boolean;

  /**
   * Generate one-time sample in `src/` and `test/` if there are no files there.
   * @default true
   */
  readonly sampleCode?: boolean;

  /**
   * The .d.ts file that includes the type declarations for this module.
   * @default - .d.ts file derived from the project's entrypoint (usually lib/index.d.ts)
   */
  readonly entrypointTypes?: string;

  /**
   * Use TypeScript for your projenrc file (`.projenrc.ts`).
   *
   * @default false
   * @pjnew true
   */
  readonly projenrcTs?: boolean;

  /**
   * Options for .projenrc.ts
   */
  readonly projenrcTsOptions?: ProjenrcTsOptions;

  /**
   * The TypeScript runner to use for executing TypeScript files.
   *
   * This is a project-level setting that components (e.g. projenrc) will
   * use as their default runner.
   *
   * @default TypeScriptRunner.tsNode()
   */
  readonly runner?: TypeScriptRunner;

  /**
   * Options for ts-jest
   */
  readonly tsJestOptions?: TsJestOptions;

  /**
   * Type-check the test suite as part of the `test` task.
   *
   * Adds a `tsc --noEmit` step against the development tsconfig.
   *
   * @default false
   */
  readonly typecheckTests?: boolean;
}

/**
 * TypeScript project
 * @pjid typescript
 */
export class TypeScriptProject extends NodeProject {
  public static readonly DEFAULT_TS_JEST_TRANFORM_PATTERN = "^.+\\.[t]sx?$";

  public readonly docgen?: boolean;
  public readonly docsDirectory: string;
  public readonly eslint?: Eslint;
  public readonly tsconfigEslint?: TypescriptConfig;
  public readonly tsconfig?: TypescriptConfig;

  /**
   * A typescript configuration file which covers all files (sources, tests, projen).
   */
  public readonly tsconfigDev: TypescriptConfig;

  /**
   * The directory in which the .ts sources reside.
   */
  public readonly srcdir: string;

  /**
   * The directory in which compiled .js files reside.
   */
  public readonly libdir: string;

  /**
   * The directory in which tests reside.
   */
  public readonly testdir: string;

  /**
   * The TypeScript runner used for executing TypeScript files.
   */
  public readonly runner: TypeScriptRunner;

  /**
   * The "watch" task.
   */
  public readonly watchTask: Task;

  constructor(options: TypeScriptProjectOptions) {
    super({
      ...options,

      // disable .projenrc.js if typescript is enabled
      projenrcJs: options.projenrcTs ? false : options.projenrcJs,

      jestOptions: {
        ...options.jestOptions,
        jestConfig: {
          ...options.jestOptions?.jestConfig,
          testMatch: options.jestOptions?.jestConfig?.testMatch ?? [],
        },
      },
    });

    this.srcdir = options.srcdir ?? "src";
    this.libdir = options.libdir ?? "lib";
    this.runner = options.runner ?? TypeScriptRunner.tsNode();
    this.runner.tryAttach(this);

    this.docgen = options.docgen;
    this.docsDirectory = options.docsDirectory ?? "docs/";

    const tsconfigFilename = options.tsconfig?.fileName;
    this.compileTask.execArgs(
      ["tsc", "--build", tsconfigFilename].filter(
        (a): a is string => a !== undefined,
      ),
    );

    this.watchTask = this.addTask("watch", {
      description: "Watch & compile in the background",
      execArgs: ["tsc", "--build", "-w", tsconfigFilename].filter(
        (a): a is string => a !== undefined,
      ),
    });

    this.testdir = options.testdir ?? "test";
    this.gitignore.include(`/${this.testdir}/`);
    this.npmignore?.exclude(`/${this.testdir}/`);

    // if the test directory is under `src/`, then we will run our tests against
    // the javascript files and not let jest compile it for us.
    const compiledTests = this.testdir.startsWith(this.srcdir + path.posix.sep);

    if (options.entrypointTypes || this.package.entrypoint !== "") {
      const entrypointPath = path.join(
        path.dirname(this.package.entrypoint),
        path.basename(this.package.entrypoint, ".js"),
      );
      const normalizedPath = normalizePersistedPath(entrypointPath);
      const entrypointTypes =
        options.entrypointTypes ?? `${normalizedPath}.d.ts`;
      this.package.addField("types", entrypointTypes);
    }

    if (options.disableTsconfigDev && options.disableTsconfig) {
      throw new Error(
        "Cannot specify both 'disableTsconfigDev' and 'disableTsconfig' fields.",
      );
    }

    const shouldHaveTsconfig = !options.disableTsconfig;
    const shouldHaveDevTsconfig = !options.disableTsconfigDev;

    if (shouldHaveTsconfig) {
      this.tsconfig = this.makeTsconfig(options);
    }

    if (shouldHaveDevTsconfig) {
      // When a root tsconfig exists, the dev/test config lives inside the test
      // directory and extends it; otherwise it is a self-contained config at
      // the repository root.
      this.tsconfigDev = this.tsconfig
        ? this.makeDevTsconfig(options, this.tsconfig)
        : this.makeStandaloneDevTsconfig(options);
    } else {
      // `disableTsconfigDev`: reuse the main tsconfig as the dev config.
      this.tsconfigDev = this.tsconfig!;
    }

    this.gitignore.include(`/${this.srcdir}/`);
    this.npmignore?.exclude(`/${this.srcdir}/`);

    if (this.srcdir !== this.libdir) {
      // separated, can ignore the entire libdir
      this.gitignore.exclude(`/${this.libdir}`);
    } else {
      // collocated, can only ignore the compiled output
      this.gitignore.exclude(`/${this.libdir}/**/*.js`);
      this.gitignore.exclude(`/${this.libdir}/**/*.d.ts`);
      this.gitignore.exclude(`/${this.libdir}/**/*.d.ts.map`);
    }

    this.npmignore?.include(`/${this.libdir}/`);

    this.npmignore?.include(`/${this.libdir}/**/*.js`);
    this.npmignore?.include(`/${this.libdir}/**/*.d.ts`);

    this.gitignore.exclude("/dist/");
    this.npmignore?.exclude("dist"); // jsii-pacmak expects this to be "dist" and not "/dist". otherwise it will tamper with it

    this.npmignore?.exclude("/tsconfig.json");
    this.npmignore?.exclude("/.github/");
    this.npmignore?.exclude("/.vscode/");
    this.npmignore?.exclude("/.idea/");
    this.npmignore?.exclude("/.projenrc.js");
    this.npmignore?.exclude("tsconfig.tsbuildinfo");

    if (this.jest) {
      if (compiledTests) {
        this.addJestCompiled(this.jest);
      } else {
        this.addJestNoCompile(this.jest, options?.tsJestOptions);
      }
    }

    if (options.typecheckTests ?? false) {
      this.testTask.prependSteps({
        name: "Type-check the test suite",
        execArgs: ["tsc", "--noEmit", "-p", this.tsconfigDev.fileName],
      });
    }

    // Linter tool selection
    // eslint is the default, but if biome has been enabled in the parent class and eslint unset, we default to biome
    const biomeEnabled = this.biome != null;
    const eslintEnabled = options.eslint ?? !biomeEnabled; // eslint defaults to the opposite of biome

    if (multipleSelected([biomeEnabled, eslintEnabled])) {
      throw new Error("Only one of biome and eslint can be enabled.");
    }

    if (eslintEnabled) {
      this.eslint = new Eslint(this, {
        tsconfigPath: `./${(this.tsconfig ?? this.tsconfigDev).fileName}`,
        projectService: true,
        dirs: [this.srcdir],
        devdirs: [this.testdir, "build-tools"],
        fileExtensions: [".ts", ".tsx"],
        ...options.eslintOptions,
      });

      this.tsconfigEslint = this.tsconfigDev;
    }

    // Add the src and test directories
    // no need to exclude build artifacts: biome ignores files in .gitignore
    this.biome?.addFilePattern(`${this.srcdir}/**`);
    this.biome?.addFilePattern(`${this.testdir}/**`);

    // when this is a root project
    if (!this.parent) {
      if (options.projenrcTs) {
        new ProjenrcTs(this, options.projenrcTsOptions);
      } else {
        // projenrc.js created in NodeProject needs to be added in tsconfigDev.
        // Only relevant when the dev config lives at the repository root
        // (i.e. it was not relocated into the test directory or aliased to the
        // root tsconfig); otherwise the include path would not resolve.
        const projenrcJs = NodeProjectProjenrc.of(this);
        if (projenrcJs && shouldHaveDevTsconfig && !shouldHaveTsconfig) {
          this.tsconfigDev.addInclude(projenrcJs.filePath);
        }
      }
    }

    const tsDep = options.typescriptVersion
      ? `typescript@${options.typescriptVersion}`
      : "typescript";
    this.addDevDeps(tsDep);

    this.addNodeTypesVersion(options.typescriptVersion, options.minNodeVersion);

    // generate sample code in `src` and `lib` if these directories are empty or non-existent.
    if (options.sampleCode ?? true) {
      new SampleCode(this);
    }

    if (this.docgen) {
      new TypedocDocgen(this);
    }
  }

  /**
   * The main `tsconfig.json` used to compile the project (src -> lib).
   */
  private makeTsconfig(options: TypeScriptProjectOptions): TypescriptConfig {
    return new TypescriptConfig(
      this,
      mergeTsconfigOptions(
        {
          include: [`${this.srcdir}/**/*.ts`],
          exclude: ["node_modules"],
          compilerOptions: {
            rootDir: this.srcdir,
            outDir: this.libdir,
            ...this.defaultTypeScriptCompilerOptions(),
          },
        },
        options.tsconfig,
      ),
    );
  }

  /**
   * The development/test tsconfig, placed inside the test directory so that the
   * TypeScript language service picks it up for test files. `tsserver` (and
   * editors like VS Code >= 1.114, which bundle TypeScript 6) resolve the
   * nearest `tsconfig.json` starting from the source file and no longer
   * discover a differently-named config (e.g. `tsconfig.dev.json`) at the root.
   *
   * It extends the root tsconfig and is type-check only (`noEmit`), so it never
   * participates in the build.
   */
  private makeDevTsconfig(
    options: TypeScriptProjectOptions,
    tsconfig: TypescriptConfig,
  ): TypescriptConfig {
    const tsconfigDevFile =
      options.tsconfigDevFile ?? `${this.testdir}/tsconfig.json`;
    // The root tsconfig sets `rootDir` to the source directory. Since this
    // config also type-checks files outside `src` (the tests, and `src` files
    // pulled in via imports), point `rootDir` at the project root relative to
    // the config's own location to avoid TS6059 ("not under rootDir"). This
    // only affects the (suppressed) emit layout.
    const rootDir =
      path.posix.relative(path.posix.dirname(tsconfigDevFile), ".") || ".";
    const devTsconfig = new TypescriptConfig(
      this,
      mergeTsconfigOptions(
        {
          fileName: tsconfigDevFile,
          // include is relative to the config's directory (the test dir)
          include: ["**/*.ts"],
          exclude: ["node_modules"],
          compilerOptions: {
            // type-check only; the root tsconfig owns compilation
            noEmit: true,
            rootDir,
          },
        },
        options.tsconfigDev,
      ),
    );
    // inherit all compiler options (including the dynamically resolved `types`)
    // from the root tsconfig.
    devTsconfig.addExtends(tsconfig);
    return devTsconfig;
  }

  /**
   * A self-contained development tsconfig at the repository root, used when
   * there is no root tsconfig to extend (e.g. `disableTsconfig`).
   */
  private makeStandaloneDevTsconfig(
    options: TypeScriptProjectOptions,
  ): TypescriptConfig {
    const tsconfigDevFile = options.tsconfigDevFile ?? "tsconfig.dev.json";
    return new TypescriptConfig(
      this,
      mergeTsconfigOptions(
        {
          fileName: tsconfigDevFile,
          include: [`${this.srcdir}/**/*.ts`, `${this.testdir}/**/*.ts`],
          exclude: ["node_modules"],
          compilerOptions: this.defaultTypeScriptCompilerOptions(),
        },
        options.tsconfig,
        options.tsconfigDev,
      ),
    );
  }

  /**
   * Projen default Typescript compiler options.
   */
  protected defaultTypeScriptCompilerOptions(): TypeScriptCompilerOptions {
    return {
      alwaysStrict: true,
      declaration: true,
      esModuleInterop: true,
      experimentalDecorators: true,
      inlineSourceMap: true,
      inlineSources: true,
      lib: ["es2020"],
      module: "CommonJS",
      noEmitOnError: false,
      noFallthroughCasesInSwitch: true,
      noImplicitAny: true,
      noImplicitReturns: true,
      noImplicitThis: true,
      noUnusedLocals: true,
      noUnusedParameters: true,
      resolveJsonModule: true,
      strict: true,
      strictNullChecks: true,
      strictPropertyInitialization: true,
      stripInternal: true,
      target: "ES2020",
      types: Defer.listFrom({
        produce: () => this.resolveInstalledTypes(),
      }) as any, // TS6.0 compat, @see https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/#up-front-adjustments
    };
  }

  /**
   * Add `@types/node` to this project.
   *
   * If the user has already added this dependency, do nothing.
   * Otherwise use the major version of `minNodeVersion`.
   * If that's not available, match the version to the used typescript version.
   * And if that is also not available, we use latest and let the user manage the version.
   */
  private addNodeTypesVersion(tsVersion?: string, minNodeVersion?: string) {
    const name = "@types/node";

    if (this.deps.tryGetDependency(name, DependencyType.BUILD)) {
      return;
    }

    if (minNodeVersion) {
      const minNodeParsed = semver.minVersion(minNodeVersion);
      if (minNodeParsed) {
        return this.addDevDeps(`${name}@^${minNodeParsed.major}`);
      }
    }

    // coerce version, since the ts version likely something like ~5.3.0
    const tsParsed = semver.coerce(tsVersion);
    if (tsParsed) {
      return this.addDevDeps(`${name}@ts${tsParsed.major}.${tsParsed.minor}`);
    }

    this.addDevDeps(name);
  }

  /**
   * Resolve the `types` compiler option from all installed `@types` dependencies.
   * Called lazily at synth time so all deps are available.
   */
  private resolveInstalledTypes(): string[] {
    return this.deps.all
      .filter(
        (d) =>
          d.name.startsWith("@types/") && d.type !== DependencyType.OVERRIDE,
      )
      .map((d) => d.name.replace("@types/", ""));
  }

  /**
   * Tests are compiled to `lib/TESTDIR`, so we don't need jest to compile them
   * for us. just run them directly from javascript.
   */
  private addJestCompiled(jest: Jest) {
    this.addDevDeps(`@types/jest${jest.jestVersion}`);

    const testout = path.posix.relative(this.srcdir, this.testdir);
    const libtest = path.posix.join(this.libdir, testout);
    const srctest = this.testdir;

    this.npmignore?.exclude(`/${libtest}/`);
    jest.discoverTestMatchPatternsForDirs([libtest], {
      fileExtensionPattern: this.tsconfig?.compilerOptions?.allowJs
        ? undefined
        : "js?(x)",
    });
    jest.addWatchIgnorePattern(`/${this.srcdir}/`);

    const resolveSnapshotPath = (test: string, ext: string) => {
      const fullpath = test.replace(libtest, srctest);
      return path.join(
        path.dirname(fullpath),
        "__snapshots__",
        path.basename(fullpath, ".js") + ".ts" + ext,
      );
    };

    const resolveTestPath = (snap: string, ext: string) => {
      const filename = path.basename(snap, ".ts" + ext) + ".js";
      const dir = path.dirname(path.dirname(snap)).replace(srctest, libtest);
      return path.join(dir, filename);
    };

    const resolver = new JavaScriptFile(
      this,
      path.posix.join(PROJEN_DIR, "jest-snapshot-resolver.js"),
    );
    resolver.addLine('const path = require("path");');
    resolver.addLine(`const libtest = "${libtest}";`);
    resolver.addLine(`const srctest= "${srctest}";`);
    resolver.addLine("module.exports = {");
    resolver.addLine(
      `  resolveSnapshotPath: ${resolveSnapshotPath.toString()},`,
    );
    resolver.addLine(`  resolveTestPath: ${resolveTestPath.toString()},`);
    resolver.addLine(
      "  testPathForConsistencyCheck: path.join('some', '__tests__', 'example.test.js')",
    );
    resolver.addLine("};");

    jest.addSnapshotResolver(`./${resolver.path}`);
  }

  private addJestNoCompile(
    jest: Jest,
    tsJestOptions: TsJestOptions | undefined,
  ) {
    // Ts-jest doesn't follow semver, but major should match to Jest's major.
    // For some reason this is not the case with Jest 30 anymore.
    const jestMajor = semver.coerce(jest.jestVersion)?.major ?? 0;
    const tsJestVersion = jestMajor > 29 ? "@^29" : jest.jestVersion;
    this.addDevDeps(
      `@types/jest${jest.jestVersion}`,
      `ts-jest${tsJestVersion}`,
    );

    jest.discoverTestMatchPatternsForDirs([this.srcdir, this.testdir], {
      fileExtensionPattern: this.tsconfig?.compilerOptions?.allowJs
        ? undefined
        : "ts?(x)",
    });

    // Test for the ts-jest version that was requested;
    //
    // - First, check the `jest` version that is requested via projen properties. This
    //   should be the same as the `ts-jest` version anyway.
    // - If none found, fall back to inspecting the actual `ts-jest` version
    //   that happens to be installed.
    let hasTsJest29: boolean | undefined;
    if (jest.jestVersion) {
      // We could maybe replace this will full "actual version" checking, but
      // the tests depend on this and the reading of 'package.json' is very
      // awkward to test.
      // Note that we use the requested version of `jest` as a proxy for the
      // version of `ts-jest`, which is what we're actually interested in.
      const major = semver.coerce(jest.jestVersion)?.major;
      hasTsJest29 = major ? major >= 29 : undefined;
    }
    if (hasTsJest29 === undefined) {
      hasTsJest29 = hasDependencyVersion(this, "ts-jest", ">= 29");
    }

    // add relevant deps (we treat "unknown" as having a modern ts-jest)
    if (hasTsJest29 !== false) {
      return this.addJestNoCompileModern(jest, tsJestOptions);
    }
    this.addJestNoCompileLegacy(jest, tsJestOptions);
  }

  private addJestNoCompileModern(
    jest: Jest,
    tsJestOptions: TsJestOptions | undefined,
  ) {
    jest.config.transform = deepMerge([
      {
        [tsJestOptions?.transformPattern ??
        TypeScriptProject.DEFAULT_TS_JEST_TRANFORM_PATTERN]: new Transform(
          "ts-jest",
          {
            tsconfig: TsJestTsconfig.fromFile(this.tsconfigDev.fileName),
            ...(tsJestOptions?.transformOptions ?? {}),
          },
        ),
      },
      jest.config.transform,
    ]);
  }

  private addJestNoCompileLegacy(
    jest: Jest,
    tsJestOptions: TsJestOptions | undefined,
  ) {
    if (tsJestOptions) {
      this.logger.warn(
        "You are using a legacy version (<29) of jest and ts-jest that does not support tsJestOptions, they will be ignored.",
      );
    }
    if (!jest.config.preset) {
      jest.config.preset = "ts-jest";
    }
    jest.config.globals = deepMerge([
      {
        "ts-jest": {
          tsconfig: this.tsconfigDev.fileName,
        },
      },
      jest.config.globals,
    ]);
  }
}

class SampleCode extends Component {
  constructor(project: TypeScriptProject) {
    super(project);
    const srcCode = [
      "export class Hello {",
      "  public sayHello() {",
      "    return 'hello, world!';",
      "  }",
      "}",
    ].join("\n");

    const testCode = [
      "import { Hello } from '../src';",
      "",
      "test('hello', () => {",
      "  expect(new Hello().sayHello()).toBe('hello, world!');",
      "});",
    ].join("\n");

    new SampleDir(project, project.srcdir, {
      files: {
        "index.ts": srcCode,
      },
    });

    if (project.jest) {
      new SampleDir(project, project.testdir, {
        files: {
          "hello.test.ts": testCode,
        },
      });
    }
  }
}

/**
 * TypeScript app.
 *
 * @pjid typescript-app
 */
export class TypeScriptAppProject extends TypeScriptProject {
  constructor(options: TypeScriptProjectOptions) {
    // Releasing and packaging are coupled. If one is disabled, disable the other by default.
    const shouldRelease = options.release ?? false;

    super({
      release: shouldRelease,
      package: shouldRelease,
      allowLibraryDependencies: false,
      entrypoint: "", // "main" is not needed in typescript apps
      ...options,
    });
  }
}

/**
 * @internal
 */
export function mergeTsconfigOptions(
  ...options: (TypescriptConfigOptions | undefined)[]
): TypescriptConfigOptions {
  const definedOptions = options.filter(Boolean) as TypescriptConfigOptions[];
  return definedOptions.reduce<TypescriptConfigOptions>(
    (previous, current) => ({
      ...previous,
      ...current,
      include: [...(previous.include ?? []), ...(current.include ?? [])],
      exclude: [...(previous.exclude ?? []), ...(current.exclude ?? [])],
      compilerOptions: {
        ...previous.compilerOptions,
        ...current.compilerOptions,
      },
    }),
    { compilerOptions: {} },
  );
}
