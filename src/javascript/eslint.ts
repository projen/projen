import { Prettier } from "./prettier";
import type { ICompareString } from "../compare";
import { Component } from "../component";
import { Defer } from "../deferred";
import type { NodeProject } from "../javascript";
import { JsonFile } from "../json";
import type { ObjectFile } from "../object-file";
import type { InitProject, Project } from "../project";
import type { Task } from "../task";
import type { TaskStepOptions } from "../task-model";
import { YamlFile } from "../yaml";

export interface EslintOptions {
  /**
   * Path to `tsconfig.json` which should be used by eslint.
   * @default "./tsconfig.json"
   */
  readonly tsconfigPath?: string;

  /**
   * Use the typescript-eslint "project service" for typed linting instead of a
   * single `parserOptions.project`.
   *
   * When enabled, typescript-eslint resolves the nearest `tsconfig.json` for
   * each linted file (the same resolution model used by the TypeScript language
   * service / `tsserver`). This allows files in different directories (e.g.
   * `src` and `test`) to be linted against the `tsconfig.json` that actually
   * includes them, without maintaining a single config that lists every file.
   *
   * Requires `@typescript-eslint/*` v8 or newer.
   *
   * @see https://typescript-eslint.io/blog/project-service/
   * @default false
   */
  readonly projectService?: boolean;

  /**
   * Files or glob patterns or directories with source files to lint (e.g. [ "src" ])
   */
  readonly dirs: string[];

  /**
   * Files or glob patterns or directories with source files that include tests and build tools
   *
   * These sources are linted but may also import packages from `devDependencies`.
   * @default []
   */
  readonly devdirs?: string[];
  /**
   * File types that should be linted (e.g. [ ".js", ".ts" ])
   * @default [".ts"]
   */
  readonly fileExtensions?: string[];

  /**
   * Options for eslint command executed by eslint task
   */
  readonly commandOptions?: EslintCommandOptions;

  /**
   * List of file patterns that should not be linted, using the same syntax
   * as .gitignore patterns.
   *
   * @default [ '*.js', '*.d.ts', 'node_modules/', '*.generated.ts', 'coverage' ]
   */
  readonly ignorePatterns?: string[];

  /**
   * Enable prettier for code formatting
   * @default false
   */
  readonly prettier?: boolean;

  /**
   * The extends array in eslint is order dependent.
   * This option allows to sort the extends array in any way seen fit.
   *
   * @default - Use known ESLint best practices to place "prettier" plugins at the end of the array
   */
  readonly sortExtends?: ICompareString;

  /**
   * Enable import alias for module paths
   * @default undefined
   */
  readonly aliasMap?: { [key: string]: string };

  /**
   * Enable import alias for module paths
   * @default undefined
   */
  readonly aliasExtensions?: string[];

  /**
   * Always try to resolve types under `<root>@types` directory even it doesn't contain any source code.
   * This prevents `import/no-unresolved` eslint errors when importing a `@types/*` module that would otherwise remain unresolved.
   * @default true
   */
  readonly tsAlwaysTryTypes?: boolean;

  /**
   * Write eslint configuration as YAML instead of JSON
   * @default false
   */
  readonly yaml?: boolean;
}

export interface EslintCommandOptions {
  /**
   * Whether to fix eslint issues when running the eslint task
   * @default true
   */
  readonly fix?: boolean;

  /**
   * Extra flag arguments to pass to eslint command
   *
   * Each element is passed to eslint as a single argument, exactly as given: no
   * shell parses these, so a flag and its value need separate elements
   * (`["--rulesdir", "my rules"]`, not `["--rulesdir 'my rules'"]`) and values
   * must not be quoted.
   *
   * @example ["--cache", "--max-warnings=0"]
   */
  readonly extraArgs?: string[];
}

/**
 * eslint rules override
 */
export interface EslintOverride {
  /**
   * Files or file patterns on which to apply the override
   */
  readonly files: string[];

  /**
   * Pattern(s) to exclude from this override.
   * If a file matches any of the excluded patterns, the configuration won’t apply.
   */
  readonly excludedFiles?: string[];

  /**
   * The overridden rules
   */
  readonly rules?: { [rule: string]: any };

  /**
   * The overridden parser
   */
  readonly parser?: string;

  /**
   * Config(s) to extend in this override
   */
  readonly extends?: string[];

  /**
   * `plugins` override
   */
  readonly plugins?: string[];
}

/**
 * Represents eslint configuration.
 */
export class Eslint extends Component {
  /**
   * Returns the singleton Eslint component of a project or undefined if there is none.
   */
  public static of(project: Project): Eslint | undefined {
    const isEslint = (c: Component): c is Eslint => c instanceof Eslint;
    return project.components.find(isEslint);
  }

  /**
   * The underlying config file
   */
  public readonly file: ObjectFile;

  /**
   * eslint rules.
   */
  public readonly rules: { [rule: string]: any };

  /**
   * eslint overrides.
   */
  public readonly overrides: EslintOverride[] = [];

  /**
   * eslint task.
   */
  public readonly eslintTask: Task;

  /**
   * Direct access to the eslint configuration (escape hatch)
   */
  public readonly config: any;

  /**
   * File patterns that should not be linted
   */
  public readonly ignorePatterns: string[];

  private _formattingRules: Record<string, any>;
  private readonly _allowDevDeps: Set<string>;
  private readonly _allowDefaultProject = new Set<string>();
  private readonly _plugins = new Set<string>();
  private readonly _extends = new Set<string>();
  private readonly _fileExtensions: Set<string>;
  private readonly _flagArgs: Set<string>;
  private readonly _lintPatterns: Set<string>;
  private readonly nodeProject: NodeProject;
  private readonly sortExtends: ICompareString;

  constructor(project: NodeProject, options: EslintOptions) {
    super(project);

    this.nodeProject = project;

    project.addDevDeps(
      "eslint@^9",
      "@typescript-eslint/eslint-plugin@^8",
      "@typescript-eslint/parser@^8",
      "eslint-import-resolver-typescript",
      "eslint-plugin-import",
    );

    if (options.aliasMap) {
      project.addDevDeps("eslint-import-resolver-alias");
    }

    const devdirs = options.devdirs ?? [];

    this._lintPatterns = new Set([...options.dirs, ...devdirs]);
    this._fileExtensions = new Set(options.fileExtensions ?? [".ts"]);

    this._allowDevDeps = new Set((devdirs ?? []).map((dir) => `**/${dir}/**`));

    const commandOptions = options.commandOptions ?? {};
    const { fix = true, extraArgs: extraFlagArgs = [] } = commandOptions;
    this._flagArgs = new Set(extraFlagArgs);
    if (fix) {
      this._flagArgs.add("--fix");
    }
    this._flagArgs.add("--no-error-on-unmatched-pattern");

    this.sortExtends = options.sortExtends ?? new ExtendsDefaultOrder();

    this.eslintTask = project.addTask("eslint", {
      description: "Runs eslint against the codebase",
      env: {
        ESLINT_USE_FLAT_CONFIG: "false",
        NODE_NO_WARNINGS: "1", // Suppress eslint warning about legacy config format, as it just confuses users. This will suppress all node warnings, but in practice users cannot action warnings from eslint anyway.
      },
    });
    this.updateTask();

    project.testTask.spawn(this.eslintTask);

    // exclude some files
    project.npmignore?.exclude("/.eslintrc.json");

    this._formattingRules = {
      // Style
      "@stylistic/indent": ["error", 2],
      "@stylistic/quotes": ["error", "single", { avoidEscape: true }],
      "@stylistic/comma-dangle": ["error", "always-multiline"], // ensures clean diffs, see https://medium.com/@nikgraf/why-you-should-enforce-dangling-commas-for-multiline-statements-d034c98e36f8
      "@stylistic/comma-spacing": ["error", { before: false, after: true }], // space after, no space before
      "@stylistic/no-multi-spaces": ["error", { ignoreEOLComments: false }], // no multi spaces
      "@stylistic/array-bracket-spacing": ["error", "never"], // [1, 2, 3]
      "@stylistic/array-bracket-newline": ["error", "consistent"], // enforce consistent line breaks between brackets
      "@stylistic/object-curly-spacing": ["error", "always"], // { key: 'value' }
      "@stylistic/object-curly-newline": [
        "error",
        { multiline: true, consistent: true },
      ], // enforce consistent line breaks between braces
      "@stylistic/object-property-newline": [
        "error",
        { allowAllPropertiesOnSameLine: true },
      ], // enforce "same line" or "multiple line" on object properties
      "@stylistic/keyword-spacing": ["error"], // require a space before & after keywords
      "@stylistic/brace-style": ["error", "1tbs", { allowSingleLine: true }], // enforce one true brace style
      "@stylistic/space-before-blocks": ["error"], // require space before blocks
      // @see https://github.com/typescript-eslint/typescript-eslint/issues/8072
      "@stylistic/member-delimiter-style": ["error"],

      // Require semicolons
      "@stylistic/semi": ["error", "always"],

      // Max line lengths
      "@stylistic/max-len": [
        "error",
        {
          code: 150,
          ignoreUrls: true, // Most common reason to disable it
          ignoreStrings: true, // These are not fantastic but necessary for error messages
          ignoreTemplateLiterals: true,
          ignoreComments: true,
          ignoreRegExpLiterals: true,
        },
      ],

      // Don't unnecessarily quote properties
      "@stylistic/quote-props": ["error", "consistent-as-needed"],

      // Required spacing in property declarations (copied from TSLint, defaults are good)
      "@stylistic/key-spacing": ["error"],

      // No multiple empty lines
      "@stylistic/no-multiple-empty-lines": ["error"],

      // Useless diff results
      "@stylistic/no-trailing-spaces": ["error"],
    };

    this.rules = {
      // require curly braces for multiline control statements
      curly: ["error", "multi-line", "consistent"],

      // Require use of the `import { foo } from 'bar';` form instead of `import foo = require('bar');`
      "@typescript-eslint/no-require-imports": "error",

      // Require all imported dependencies are actually declared in package.json
      "import/no-extraneous-dependencies": [
        "error",
        {
          // Only allow importing devDependencies from "devdirs".
          devDependencies: Defer.listFrom({
            produce: () => this.renderDevDepsAllowList(),
          }),
          optionalDependencies: false, // Disallow importing optional dependencies (those shouldn't be in use in the project)
          peerDependencies: true, // Allow importing peer dependencies (that aren't also direct dependencies)
        },
      ],

      // Require all imported libraries actually resolve (!!required for import/no-extraneous-dependencies to work!!)
      "import/no-unresolved": ["error"],

      // Require an ordering on all imports
      "import/order": [
        "warn",
        {
          groups: ["builtin", "external"],
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],

      // Cannot import from the same module twice
      "import/no-duplicates": ["error"],

      // Cannot shadow names
      "no-shadow": ["off"],
      "@typescript-eslint/no-shadow": "error",
      // One of the easiest mistakes to make
      "@typescript-eslint/no-floating-promises": "error",

      // Make sure that inside try/catch blocks, promises are 'return await'ed
      // (must disable the base rule as it can report incorrect errors)
      "no-return-await": ["off"],
      "@typescript-eslint/return-await": "error",

      // Must use foo.bar instead of foo['bar'] if possible
      "dot-notation": ["error"],

      // Are you sure | is not a typo for || ?
      "no-bitwise": ["error"],

      // Member ordering
      "@typescript-eslint/member-ordering": [
        "error",
        {
          default: [
            "public-static-field",
            "public-static-method",
            "protected-static-field",
            "protected-static-method",
            "private-static-field",
            "private-static-method",

            "field",

            // Constructors
            "constructor", // = ["public-constructor", "protected-constructor", "private-constructor"]

            // Methods
            "method",
          ],
        },
      ],
    };

    this.ignorePatterns = [
      ...(options.ignorePatterns ?? [
        "*.js",
        "*.d.ts",
        "node_modules/",
        "*.generated.ts",
        "coverage",
      ]),
    ];

    const tsconfig = options.tsconfigPath ?? "./tsconfig.json";
    const projectService = options.projectService ?? false;

    this.addPlugins("@typescript-eslint");
    this.addPlugins("import");
    this.addExtends("plugin:import/typescript");

    this.config = {
      env: {
        jest: true,
        node: true,
      },
      root: true,
      plugins: this._plugins,
      parser: "@typescript-eslint/parser",
      parserOptions: {
        ecmaVersion: 2018,
        sourceType: "module",
        // Either let typescript-eslint resolve the nearest tsconfig per file
        // (project service), or pin all files to a single project.
        ...(projectService
          ? { projectService: () => this.renderProjectService(tsconfig) }
          : { project: tsconfig }),
      },
      extends: Defer.listFrom({
        produce: () =>
          Array.from(this._extends).sort((a, b) =>
            this.sortExtends.compare(a, b),
          ),
      }),
      settings: {
        "import/parsers": {
          "@typescript-eslint/parser": [".ts", ".tsx"],
        },
        "import/resolver": {
          ...(options.aliasMap && {
            alias: {
              map: Object.entries(options.aliasMap).map(([k, v]) => [k, v]),
              extensions: options.aliasExtensions,
            },
          }),
          node: {},
          typescript: {
            project: tsconfig,
            ...(options.tsAlwaysTryTypes !== false && { alwaysTryTypes: true }),
          },
        },
      },
      ignorePatterns: this.ignorePatterns,
      rules: Defer.objectFrom({
        produce: () => ({ ...this._formattingRules, ...this.rules }),
      }),
      overrides: this.overrides,
    };

    if (options.yaml) {
      this.file = new YamlFile(project, ".eslintrc.yml", {
        obj: this.config,
        marker: true,
      });
    } else {
      this.file = new JsonFile(project, ".eslintrc.json", {
        obj: this.config,
        // https://eslint.org/docs/latest/user-guide/configuring/configuration-files#comments-in-configuration-files
        marker: true,
        allowComments: true,
      });
    }

    // if the user enabled prettier explicitly _or_ if the project has a
    // `Prettier` component, we shall tweak our configuration accordingly.
    if (options.prettier || Prettier.of(project)) {
      this.enablePrettier();
    } else {
      this.nodeProject.addDevDeps("@stylistic/eslint-plugin@^2");
      this.addPlugins("@stylistic");
    }
  }

  /**
   * Returns an immutable copy of the lintPatterns being used by this eslint configuration.
   */
  public get lintPatterns(): string[] {
    if (this._lintPatterns && this._lintPatterns.size > 0) {
      return [...this._lintPatterns];
    }

    return [];
  }

  /**
   * Add a file, glob pattern or directory with source files to lint (e.g. [ "src" ])
   */
  public addLintPattern(pattern: string) {
    this._lintPatterns.add(pattern);
    this.updateTask();
  }

  /**
   * Add an eslint rule.
   */
  public addRules(rules: { [rule: string]: any }) {
    for (const [k, v] of Object.entries(rules)) {
      this.rules[k] = v;
    }
  }

  /**
   * Adds an eslint plugin
   * @param plugins The names of plugins to add
   */
  public addPlugins(...plugins: string[]) {
    for (const plugin of plugins) {
      this._plugins.add(plugin);
    }
  }

  /**
   * Add an eslint override.
   */
  public addOverride(override: EslintOverride) {
    this.overrides.push(override);
  }

  /**
   * Do not lint these files.
   */
  public addIgnorePattern(pattern: string) {
    this.ignorePatterns.push(pattern);
  }

  /**
   * Adds an `extends` item to the eslint configuration.
   * @param extendList The list of "extends" to add.
   */
  public addExtends(...extendList: string[]) {
    for (const extend of extendList) {
      this._extends.add(extend);
    }
  }

  /**
   * Add a glob file pattern which allows importing dev dependencies.
   * @param pattern glob pattern.
   */
  public allowDevDeps(pattern: string) {
    this._allowDevDeps.add(pattern);
  }

  /**
   * Allow files matching these patterns to be linted with the typescript-eslint
   * "default project" when they are not included by any `tsconfig.json`.
   *
   * Only has an effect when the project service is enabled (see
   * `EslintOptions.projectService`). This is typically used for loose files
   * that live outside `src`/`test` (e.g. `.projenrc.ts`).
   *
   * @see https://typescript-eslint.io/packages/parser/#allowdefaultproject
   * @param patterns glob patterns, relative to the project root.
   */
  public allowDefaultProjectFiles(...patterns: string[]) {
    for (const pattern of patterns) {
      this._allowDefaultProject.add(pattern);
    }
  }

  /**
   * Render the value of `parserOptions.projectService`. When loose files have
   * been registered via `allowDefaultProjectFiles`, an options object is
   * emitted; otherwise the plain `true` shorthand is used.
   * @internal
   */
  private renderProjectService(defaultProject: string): boolean | object {
    if (this._allowDefaultProject.size === 0) {
      return true;
    }
    return {
      allowDefaultProject: Array.from(this._allowDefaultProject),
      defaultProject,
    };
  }

  /**
   * Enables prettier for code formatting.
   */
  private enablePrettier() {
    this.nodeProject.addDevDeps(
      "prettier",
      "eslint-plugin-prettier",
      "eslint-config-prettier",
    );

    this._formattingRules = {};

    this.addExtends("plugin:prettier/recommended");
  }

  private renderDevDepsAllowList() {
    return Array.from(this._allowDevDeps);
  }

  /**
   * Runs eslint once, right after the project is first created, so the generated code is linted (and auto-fixed) immediately.
   */
  public postProjectCreation(_initProject: InitProject) {
    this.nodeProject.tasks.runTask(this.eslintTask.name);
  }

  /**
   * Update the task with the current list of lint patterns and file extensions
   */
  private updateTask() {
    const taskExecCommand = "eslint";
    const argv = [taskExecCommand];

    if (this._fileExtensions.size > 0) {
      argv.push("--ext", [...this._fileExtensions].join(","));
    }
    argv.push(...this._flagArgs);
    argv.push("$@"); // External args go here
    argv.push(...this._lintPatterns);

    // read before resetting: it inspects the current step to preserve any
    // external edits
    const stepOptions = this.buildTaskStepOptions(taskExecCommand);
    this.eslintTask.reset();
    this.eslintTask.execArgs(argv, stepOptions);
  }

  /**
   * In case of external editing of the eslint task step, we preserve those changes.
   * Otherwise, we return the default task step options.
   *
   * @param taskExecCommand The command that the ESLint tasks executes
   * @returns Either the externally edited, or the default task step options
   */
  private buildTaskStepOptions(taskExecCommand: string): TaskStepOptions {
    const currentEslintTaskStep = this.eslintTask?.steps?.find(
      (step) =>
        step?.execArgs?.[0] === taskExecCommand ||
        step?.exec?.startsWith?.(taskExecCommand),
    );

    if (currentEslintTaskStep) {
      const { args, condition, cwd, env, name, receiveArgs } =
        currentEslintTaskStep;
      return {
        args,
        condition,
        cwd,
        env,
        name,
        receiveArgs,
      };
    }

    return {
      receiveArgs: true,
    };
  }
}

/**
 * A compare protocol tp sort the extends array in eslint config using known ESLint best practices.
 *
 * Places "prettier" plugins at the end of the array
 */
class ExtendsDefaultOrder implements ICompareString {
  // This is the order that ESLint best practices suggest
  private static ORDER = ["plugin:prettier/recommended", "prettier"];

  public compare(a: string, b: string): number {
    return (
      ExtendsDefaultOrder.ORDER.indexOf(a) -
      ExtendsDefaultOrder.ORDER.indexOf(b)
    );
  }
}
