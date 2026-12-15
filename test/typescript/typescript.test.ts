import * as fs from "fs";
import * as path from "path";
import { javascript, Logger, Testing } from "../../src";
import { PROJEN_MARKER } from "../../src/common";
import { Transform } from "../../src/javascript";
import { ProjenTaskRunner } from "../../src/task-runner";
import {
  mergeTsconfigOptions,
  TsJestTsconfig,
  TypeScriptAppProject,
  TypeScriptProject,
} from "../../src/typescript";
import { execProjenCLI, withProjectDir } from "../util";

describe("TypeScriptProject with default settings", () => {
  it("synthesizes", () => {
    const project = new TypeScriptProject({
      defaultReleaseBranch: "main",
      packageManager: javascript.NodePackageManager.NPM,
      name: "test",
    });

    const output = Testing.snapshot(project).text;
    expect(output).toMatchSnapshot();
  });

  it("compiles", async () => {
    const project = new TypeScriptProject({
      defaultReleaseBranch: "main",
      packageManager: javascript.NodePackageManager.NPM,
      name: "test",
    });

    project.synth();

    await execProjenCLI(project.outdir, ["compile"]);
  });
});

describe("mergeTsconfigOptions", () => {
  test("merging includes", () => {
    const mergedTsconfigOptions = mergeTsconfigOptions(
      {
        include: ["typescript.test.ts"],
        compilerOptions: {},
      },
      {
        include: ["abc"],
        compilerOptions: {},
      },
    );

    expect(mergedTsconfigOptions).toEqual(
      expect.objectContaining({
        include: ["typescript.test.ts", "abc"],
      }),
    );
  });

  test("merging excludes", () => {
    const mergedTsconfigOptions = mergeTsconfigOptions(
      {
        exclude: ["typescript.test.ts"],
        compilerOptions: {},
      },
      {
        exclude: ["abc"],
        compilerOptions: {},
      },
    );

    expect(mergedTsconfigOptions).toEqual(
      expect.objectContaining({
        exclude: ["typescript.test.ts", "abc"],
      }),
    );
  });

  test("merging compilerOptions", () => {
    const mergedTsconfigOptions = mergeTsconfigOptions(
      {
        compilerOptions: {
          esModuleInterop: false,
        },
      },
      {
        compilerOptions: {
          esModuleInterop: true,
        },
      },
    );

    expect(mergedTsconfigOptions).toEqual(
      expect.objectContaining({
        compilerOptions: {
          esModuleInterop: true,
        },
      }),
    );
  });
});

test("tsconfig prop is propagated to eslint and jest tsconfigs", () => {
  const prj = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "test",
    tsconfig: {
      include: ["typescript.test.ts"],
      compilerOptions: {
        esModuleInterop: true,
      },
    },
  });

  const out = Testing.snapshot(prj).files;

  expect(out["tsconfig.json"]).toEqual(
    expect.objectContaining({
      include: expect.arrayContaining([
        `${prj.srcdir}/**/*.ts`,
        "typescript.test.ts",
      ]),
      compilerOptions: expect.objectContaining({
        esModuleInterop: true,
      }),
    }),
  );

  // The dev/test tsconfig lives in the test directory, extends the root
  // tsconfig (inheriting compiler options such as esModuleInterop), and is
  // type-check only. ts-jest consumes this config.
  expect(out[`${prj.testdir}/tsconfig.json`]).toEqual(
    expect.objectContaining({
      extends: "../tsconfig.json",
      include: ["**/*.ts"],
      compilerOptions: expect.objectContaining({
        noEmit: true,
      }),
    }),
  );
});

test.each<[javascript.TypescriptConfigOptions["references"]]>([
  [undefined],
  [[]],
  [[{ path: "../../dev-lib/tsconfig.build.json" }]],
])(
  "main and dev configurations keep explicit references separate: %p",
  (references) => {
    const project = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
      tsconfig: { references: [{ path: "../lib" }] },
      tsconfigDev: { references },
    });
    const output = Testing.snapshot(project).files;

    expect(output["tsconfig.json"].references).toEqual([{ path: "../lib" }]);
    expect(output["test/tsconfig.json"].extends).toBe("../tsconfig.json");
    if (references === undefined) {
      expect(output["test/tsconfig.json"]).not.toHaveProperty("references");
    } else {
      expect(output["test/tsconfig.json"].references).toEqual(references);
    }
    expect(output["tsconfig.json"].compilerOptions).not.toHaveProperty(
      "composite",
    );
  },
);

test("standalone dev configuration can explicitly clear project references", () => {
  const project = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "main",
    disableTsconfig: true,
    tsconfig: { references: [{ path: "../lib" }] },
    tsconfigDev: { references: [] },
  });

  expect(
    Testing.snapshot(project).files["tsconfig.dev.json"].references,
  ).toEqual([]);
});

test("sources and compiled output can be collocated", () => {
  const prj = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "test",
    libdir: "lib",
    srcdir: "lib",
  });

  expect(prj.tsconfig?.exclude).not.toContain("/lib");

  const snapshot = Testing.snapshot(prj).text;
  expect(snapshot[".gitignore"]).toMatchSnapshot();
  expect(snapshot[".npmignore"]).toMatchSnapshot();
});

test("tsconfigDevFile can be used to control the name of the tsconfig dev file", () => {
  const prj = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "test",
    tsconfigDevFile: "tsconfig.foo.json",
    libdir: "lib",
    srcdir: "lib",
  });

  expect(prj.tsconfigDev.fileName).toBe("tsconfig.foo.json");

  const snapshot = Testing.snapshot(prj).files;
  expect(snapshot["tsconfig.foo.json"]).not.toBeUndefined();
});

describe("typecheckTests", () => {
  const typecheckStep = (tsconfig: string) => ({
    name: "Type-check the test suite",
    execArgs: ["tsc", "--noEmit", "-p", tsconfig],
  });

  test("is disabled by default", () => {
    const prj = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
    });

    const tasks = Testing.snapshot(prj).files[".projen/tasks.json"].tasks;
    expect(tasks["typecheck:tests"]).toBeUndefined();
    expect(tasks.test.steps).not.toContainEqual(
      typecheckStep("test/tsconfig.json"),
    );
  });

  test("prepends a type-check step to the test task", () => {
    const prj = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
      typecheckTests: true,
    });

    const tasks = Testing.snapshot(prj).files[".projen/tasks.json"].tasks;
    expect(tasks["typecheck:tests"]).toBeUndefined();
    expect(tasks.test.steps[0]).toStrictEqual(
      typecheckStep("test/tsconfig.json"),
    );
  });

  test("uses the dev tsconfig file name", () => {
    const prj = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
      typecheckTests: true,
      tsconfigDevFile: "tsconfig.foo.json",
    });

    const tasks = Testing.snapshot(prj).files[".projen/tasks.json"].tasks;
    expect(tasks.test.steps[0]).toStrictEqual(
      typecheckStep("tsconfig.foo.json"),
    );
  });
});

test("projenrc.ts", () => {
  const prj = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "main",
    projenrcTs: true,
  });

  const snapshot = Testing.snapshot(prj).files;
  // projenrc files are no longer added to a build/dev tsconfig include; they
  // are covered by the eslint project service's default project instead.
  expect(snapshot[`${prj.testdir}/tsconfig.json`].include).not.toContain(
    ".projenrc.ts",
  );
  expect(
    snapshot[".eslintrc.json"].parserOptions.projectService.allowDefaultProject,
  ).toContain(".projenrc.ts");
  expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual({
    description: "Synthesize project files",
    name: "default",
    steps: [
      {
        execArgs: [
          "ts-node",
          "--project",
          "projenrc/tsconfig.json",
          ".projenrc.ts",
        ],
      },
    ],
  });
});

test("mentions .projenrc.ts in the file marker", () => {
  // GIVEN
  const p = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "main",
    projenrcTs: true,
  });

  // THEN
  const snapshot = Testing.snapshot(p).text;
  expect(snapshot[".gitignore"]).toContain("To modify, edit .projenrc.ts");
});

test("eslint configured to support .projenrc.ts and projenrc src dir", () => {
  const prj = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "main",
    projenrcTs: true,
  });

  const snapshot = Testing.snapshot(prj).files;
  expect(snapshot[".projen/tasks.json"].tasks.eslint).toStrictEqual({
    description: "Runs eslint against the codebase",
    env: {
      ESLINT_USE_FLAT_CONFIG: "false",
      NODE_NO_WARNINGS: "1",
    },
    name: "eslint",
    steps: [
      {
        execArgs: [
          "eslint",
          "--ext",
          ".ts,.tsx",
          "--fix",
          "--no-error-on-unmatched-pattern",
          "$@",
          "src",
          "test",
          "build-tools",
          "projenrc",
          ".projenrc.ts",
        ],
        receiveArgs: true,
      },
    ],
  });
  expect(snapshot[".eslintrc.json"]).toMatchObject({
    ignorePatterns: expect.arrayContaining([
      "!.projenrc.ts",
      "!projenrc/**/*.ts",
    ]),
    rules: expect.objectContaining({
      "import/no-extraneous-dependencies": [
        "error",
        expect.objectContaining({
          devDependencies: expect.arrayContaining([
            ".projenrc.ts",
            "projenrc/**/*.ts",
          ]),
        }),
      ],
    }),
  });
});

test("upgrade task ignores pinned versions", () => {
  const prj = new TypeScriptProject({
    defaultReleaseBranch: "main",
    name: "test",
    deps: ["npm@^8"],
    typescriptVersion: "4.4.4",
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
         "--filter=@types/jest,eslint-import-resolver-typescript,eslint-plugin-import,jest,projen,ts-jest",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "@stylistic/eslint-plugin",
         "@types/jest",
         "@types/node",
         "@typescript-eslint/eslint-plugin",
         "@typescript-eslint/parser",
         "commit-and-tag-version",
         "constructs",
         "eslint-import-resolver-typescript",
         "eslint-plugin-import",
         "eslint",
         "jest",
         "jest-junit",
         "projen",
         "ts-jest",
         "typescript",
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

describe("jestConfig", () => {
  const LEGACY_WARNING =
    "You are using a legacy version (<29) of jest and ts-jest that does not support tsJestOptions, they will be ignored.";

  describe("Modern", () => {
    test("uses default values", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          // jestVersion default is latest
          jestConfig: {},
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;
      const transformConfig =
        jestConfig.transform[
          TypeScriptProject.DEFAULT_TS_JEST_TRANFORM_PATTERN
        ];

      expect(transformConfig).toBeDefined();
      expect(transformConfig[0]).toStrictEqual("ts-jest");
      expect(transformConfig[1]).toStrictEqual({
        tsconfig: "test/tsconfig.json",
      });
    });

    test("properly merges jest transforms", () => {
      const JS_PATTERN = "^.+\\.[j]sx?$";
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          // jestVersion default is latest
          jestConfig: {
            transform: {
              [JS_PATTERN]: new Transform("babel-jest"),
            },
          },
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;

      expect(Object.keys(jestConfig.transform)).toHaveLength(2);
      expect(jestConfig.transform[JS_PATTERN]).toStrictEqual("babel-jest");

      expect(Object.keys(jestConfig.transform)).toHaveLength(2);
      expect(jestConfig.transform[JS_PATTERN]).toStrictEqual("babel-jest");
    });

    test("allows overriding of ts-jest transform pattern", async () => {
      const loggerWarnSpy = jest.spyOn(Logger.prototype, "warn");
      const TS_WITH_JS_PATTERN = "^.+\\.[tj]sx?$";

      // BEFORE we create the project, drop a package.json in the project
      // root to ensure that external projects don't trigger the legacy warning.
      // In order to do that, we need to make the folder ourselves instead of
      // relying on the Project calss making one for us.
      await withProjectDir(
        async (projectdir) => {
          fs.writeFileSync(
            path.join(projectdir, "package.json"),
            `{"dependencies": {}}`,
          );

          const prj = new TypeScriptProject({
            outdir: projectdir,
            defaultReleaseBranch: "main",
            name: "test",
            jestOptions: {
              // jestVersion default is latest
              jestConfig: {},
            },
            tsJestOptions: {
              transformPattern: TS_WITH_JS_PATTERN,
            },
          });

          // This is a new project, without any reference to 'jest' or 'ts-jest'
          // so we shouldn't see any legacy warnings.
          expect(loggerWarnSpy).not.toHaveBeenCalledWith(LEGACY_WARNING);

          const snapshot = Testing.snapshot(prj).files;
          const jestConfig = snapshot["package.json"].jest;
          const transformConfig = jestConfig.transform[TS_WITH_JS_PATTERN];

          expect(transformConfig).toBeDefined();
          expect(transformConfig[0]).toStrictEqual("ts-jest");
          expect(transformConfig[1]).toStrictEqual({
            tsconfig: "test/tsconfig.json",
          });
        },
        { git: false },
      );
    });

    test("allows overriding of ts-jest transform options", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          // jestVersion default is latest
          jestConfig: {},
        },
        tsJestOptions: {
          transformOptions: {
            isolatedModules: true,
            tsconfig: TsJestTsconfig.fromFile("bar"),
          },
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;
      const transformConfig =
        jestConfig.transform[
          TypeScriptProject.DEFAULT_TS_JEST_TRANFORM_PATTERN
        ];

      expect(transformConfig).toBeDefined();
      expect(transformConfig[0]).toStrictEqual("ts-jest");
      expect(transformConfig[1]).toStrictEqual({
        isolatedModules: true,
        tsconfig: "bar",
      });
    });

    test("allows overriding of ts-jest compiler options inline", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          // jestVersion default is latest
          jestConfig: {},
        },
        tsJestOptions: {
          transformOptions: {
            tsconfig: TsJestTsconfig.custom({
              isolatedModules: true,
            }),
          },
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;
      const transformConfig =
        jestConfig.transform[
          TypeScriptProject.DEFAULT_TS_JEST_TRANFORM_PATTERN
        ];

      expect(transformConfig).toBeDefined();
      expect(transformConfig[0]).toStrictEqual("ts-jest");
      expect(transformConfig[1]).toStrictEqual({
        tsconfig: {
          // inline compiler options without extra compilerOptions property
          isolatedModules: true,
        },
      });
    });

    test("sets testMatch to include src and test dirs by default", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          // jestVersion default is latest
          jestConfig: {},
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;
      expect(jestConfig.testMatch).toStrictEqual([
        "<rootDir>/@(src|test)/**/*(*.)@(spec|test).ts?(x)",
        "<rootDir>/@(src|test)/**/__tests__/**/*.ts?(x)",
      ]);
    });

    test("allows using Jest 30", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          jestVersion: "30",
          jestConfig: {},
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const devDeps = snapshot["package.json"].devDependencies;
      expect(devDeps.jest).toMatch("30");
      expect(devDeps["ts-jest"]).toMatch("29");
    });
  });

  describe("Legacy", () => {
    test("uses default values", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          jestVersion: "26",
          jestConfig: {
            globals: {
              "ts-jest": {
                shouldBePreserved: true,
              },
            },
          },
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;
      expect(jestConfig.preset).toStrictEqual("ts-jest");
      expect(jestConfig.globals["ts-jest"].tsconfig).toStrictEqual(
        "test/tsconfig.json",
      );
      expect(jestConfig.globals["ts-jest"].shouldBePreserved).toStrictEqual(
        true,
      );
    });

    test("overrides default values", () => {
      const prj = new TypeScriptProject({
        defaultReleaseBranch: "main",
        name: "test",
        jestOptions: {
          jestVersion: "26",
          jestConfig: {
            preset: "foo",
            globals: {
              "ts-jest": {
                shouldBePreserved: true,
                tsconfig: "bar",
              },
            },
          },
        },
      });
      const snapshot = Testing.snapshot(prj).files;
      const jestConfig = snapshot["package.json"].jest;
      expect(jestConfig.preset).toStrictEqual("foo");
      expect(jestConfig.globals["ts-jest"].tsconfig).toStrictEqual("bar");
      expect(jestConfig.globals["ts-jest"].shouldBePreserved).toStrictEqual(
        true,
      );
    });
  });

  test("Should warn when an attempt to set ts-jest options is made when using a legacy Jest version", () => {
    const loggerWarnSpy = jest.spyOn(Logger.prototype, "warn");

    new TypeScriptProject({
      defaultReleaseBranch: "main",
      name: "test",
      jestOptions: {
        jestVersion: "26",
      },
      tsJestOptions: {
        transformOptions: {
          isolatedModules: true,
        },
      },
    });

    expect(loggerWarnSpy).toHaveBeenCalledWith(
      "You are using a legacy version (<29) of jest and ts-jest that does not support tsJestOptions, they will be ignored.",
    );

    loggerWarnSpy.mockRestore();
  });
});

describe("tsconfig", () => {
  test("uses tsconfig.json by default", () => {
    const prj = new TypeScriptProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
    });

    const snapshot = Testing.snapshot(prj).files;
    expect(prj.tsconfig?.fileName).toBe("tsconfig.json");
    expect(snapshot["tsconfig.json"]).not.toBeUndefined();
    expect(prj.compileTask.steps[0].execArgs).toEqual(["tsc", "--build"]);
    expect(prj.watchTask.steps[0].execArgs).toEqual(["tsc", "--build", "-w"]);
  });

  test("Should allow renaming of tsconfig.json", () => {
    const prj = new TypeScriptProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
      tsconfig: {
        fileName: "foo.json",
        compilerOptions: {},
      },
      tsconfigDev: {
        fileName: "dev.json", // You must also give tsconfigDev a name, or it uses foo.json
        compilerOptions: {},
      },
    });

    const snapshot = Testing.snapshot(prj).files;
    expect(prj.tsconfig?.fileName).toBe("foo.json");
    expect(snapshot["foo.json"]).not.toBeUndefined();
    expect(prj.compileTask.steps[0].execArgs).toEqual([
      "tsc",
      "--build",
      "foo.json",
    ]);
    expect(prj.watchTask.steps[0].execArgs).toEqual([
      "tsc",
      "--build",
      "-w",
      "foo.json",
    ]);
  });
});

describe("tsconfigDev", () => {
  test("places the dev tsconfig in the test directory by default", () => {
    const prj = new TypeScriptProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
    });

    const snapshot = Testing.snapshot(prj).files;
    expect(prj.tsconfigDev.fileName).toBe("test/tsconfig.json");
    expect(snapshot["tsconfig.json"]).not.toBeUndefined();
    expect(snapshot["test/tsconfig.json"]).not.toBeUndefined();
    expect(snapshot["tsconfig.dev.json"]).toBeUndefined();
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual(
      expect.objectContaining({
        steps: [
          {
            execArgs: [
              "ts-node",
              "--project",
              "projenrc/tsconfig.json",
              ".projenrc.ts",
            ],
          },
        ],
      }),
    );
  });

  test("uses tsconfig.json when disableTsconfigDev is passed", () => {
    const prj = new TypeScriptProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
      disableTsconfigDev: true,
    });

    const snapshot = Testing.snapshot(prj).files;
    expect(prj.tsconfigDev.fileName).toBe("tsconfig.json");
    expect(snapshot["tsconfig.json"]).not.toBeUndefined();
    expect(snapshot["tsconfig.dev.json"]).toBeUndefined();
    expect(snapshot[".projen/tasks.json"].tasks.default).toStrictEqual(
      expect.objectContaining({
        steps: [
          {
            execArgs: [
              "ts-node",
              "--project",
              "projenrc/tsconfig.json",
              ".projenrc.ts",
            ],
          },
        ],
      }),
    );
  });

  test("throw error when both disableTsconfig and disableTsconfigDev is passed", () => {
    expect(
      () =>
        new TypeScriptProject({
          name: "test",
          projenrcTs: true,
          defaultReleaseBranch: "main",
          disableTsconfig: true,
          disableTsconfigDev: true,
        }),
    ).toThrow(
      "Cannot specify both 'disableTsconfigDev' and 'disableTsconfig' fields.",
    );
  });

  test("TypeScriptAppProject enables packaging when release is enabled", () => {
    const project = new TypeScriptAppProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
      packageManager: javascript.NodePackageManager.NPM,
      release: true,
    });
    Testing.snapshot(project);

    expect(project.packageTask.steps.length).not.toBe(0);
  });

  test("TypeScriptProject force enables packaging when release is enabled", () => {
    const loggerWarnSpy = jest.spyOn(Logger.prototype, "warn");
    const project = new TypeScriptAppProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
      release: true,
      package: false,
    });
    Testing.snapshot(project);

    expect(project.packageTask.steps.length).not.toBe(0);
    expect(loggerWarnSpy).toHaveBeenCalledWith(
      expect.stringMatching("Force enabling `package`"),
    );
  });

  test.each([
    ["20", "^20"],
    ["18.3", "^18"],
    ["20.13.1", "^20"],
    ["22.0.0", "^22"],
    ["16.0.0", "^16"],
  ])(
    "minNodeVersion: %s sets @types/node version to %s",
    (minNodeVersion: string, typesVersion: string) => {
      const project = new TypeScriptAppProject({
        name: "test",
        projenrcTs: true,
        defaultReleaseBranch: "main",
        typescriptVersion: "~5.4.0",
        minNodeVersion,
      });

      const packageJson = Testing.snapshot(project).files["package.json"];
      expect(packageJson.devDependencies["@types/node"]).toBe(typesVersion);
    },
  );

  test("@types/node version will match the typescriptVersion", () => {
    const project = new TypeScriptAppProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
      typescriptVersion: "~5.4.0",
    });

    const packageJson = Testing.snapshot(project).files["package.json"];
    expect(packageJson.devDependencies["@types/node"]).toBe("ts5.4");
  });

  test("can define a custom version of @types/node", () => {
    const project = new TypeScriptAppProject({
      name: "test",
      projenrcTs: true,
      defaultReleaseBranch: "main",
      typescriptVersion: "5.6",
      devDeps: ["@types/node@ts4.8"],
    });

    const packageJson = Testing.snapshot(project).files["package.json"];
    expect(packageJson.devDependencies["@types/node"]).toBe("ts4.8");
  });
});

describe("tsconfig types resolution", () => {
  test("excludes override dependencies from tsconfig types", () => {
    const project = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
    });

    project.package.addPackageResolutions("@types/responselike@1.0.0");

    const snapshot = Testing.snapshot(project).files;
    const tsconfig = snapshot["tsconfig.json"];
    expect(tsconfig.compilerOptions.types).not.toContain("responselike");
  });
});

describe("only one of components can be enabled", () => {
  test("eslint and biome", () => {
    expect(
      () =>
        new TypeScriptProject({
          biome: true,
          eslint: true,
          defaultReleaseBranch: "main",
          name: "test",
        }),
    ).toThrow("Only one of biome and eslint can be enabled.");
  });
});

describe("TsJestTsconfig", () => {
  test("factory methods produce the expected ts-jest tsconfig value", () => {
    expect(TsJestTsconfig.auto().toJSON()).toBe(true);
    expect(TsJestTsconfig.builtInDefaults().toJSON()).toBe(false);
    expect(TsJestTsconfig.fromFile("tsconfig.dev.json").toJSON()).toEqual(
      "tsconfig.dev.json",
    );
    expect(TsJestTsconfig.custom({ strict: true }).toJSON()).toEqual({
      strict: true,
    });
  });
});

test("compiled tests (testdir under srcdir) generate a jest snapshot resolver", () => {
  const project = new TypeScriptProject({
    name: "test",
    defaultReleaseBranch: "main",
    projenrcTs: true,
    srcdir: "src",
    testdir: "src/__tests__",
    jest: true,
  });

  const snapshot = Testing.snapshot(project).text;
  const resolver = snapshot[".projen/jest-snapshot-resolver.js"];
  expect(resolver.split("\n")[0]).toBe(
    `// ${PROJEN_MARKER}. To modify, edit .projenrc.ts and run "npx projen".`,
  );
  expect(resolver).toContain("resolveSnapshotPath");
  expect(resolver).toContain("resolveTestPath");
});

test("jest snapshot resolver omits the marker when ejecting", () => {
  const previous = process.env.PROJEN_EJECTING;
  try {
    process.env.PROJEN_EJECTING = "true";
    const project = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
      srcdir: "src",
      testdir: "src/__tests__",
      jest: true,
    });
    const resolver =
      Testing.snapshot(project).text[".projen/jest-snapshot-resolver.js"];
    expect(resolver.startsWith('const path = require("path");')).toBe(true);
    expect(resolver).not.toContain(PROJEN_MARKER);
    expect(resolver).not.toContain("// undefined");
  } finally {
    if (previous === undefined) {
      delete process.env.PROJEN_EJECTING;
    } else {
      process.env.PROJEN_EJECTING = previous;
    }
  }
});

describe("docgen", () => {
  test("adds a typedoc docgen task defined with execArgs", () => {
    const prj = new TypeScriptProject({
      name: "test",
      defaultReleaseBranch: "main",
      docgen: true,
    });

    const docgen = prj.tasks.tryFind("docgen");
    expect(docgen?.steps?.[0]?.execArgs).toStrictEqual([
      "typedoc",
      prj.srcdir,
      "--disableSources",
      "--out",
      prj.docsDirectory,
    ]);
  });
});
