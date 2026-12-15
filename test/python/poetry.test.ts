import { TestPythonProject } from "./util";
import { Testing } from "../../src";
import * as logging from "../../src/logging";

test("poetry enabled", () => {
  const p = new TestPythonProject({
    poetry: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });

  const snapshot = Testing.snapshot(p).files;
  const poetry = snapshot["pyproject.toml"].tool.poetry;
  expect(poetry.authors).toEqual(["First Last <email@example.com>"]);
  expect(poetry.homepage).toEqual("http://www.example.com");
  expect(poetry.description).toEqual("a short project description");
  expect(poetry.license).toEqual("Apache-2.0");
  expect(poetry.classifiers).toEqual(["Development Status :: 4 - Beta"]);
  expect(poetry.dependencies.python).toEqual("^3.8"); // default python version
});

test("poetry and venv fails", () => {
  expect(
    () =>
      new TestPythonProject({
        poetry: true,
        venv: true,
        homepage: "http://www.example.com",
        description: "a short project description",
        license: "Apache-2.0",
        classifiers: ["Development Status :: 4 - Beta"],
      }),
  ).toThrow();
});

test("poetry and pip fails", () => {
  expect(
    () =>
      new TestPythonProject({
        poetry: true,
        pip: true,
        homepage: "http://www.example.com",
        description: "a short project description",
        license: "Apache-2.0",
        classifiers: ["Development Status :: 4 - Beta"],
      }),
  ).toThrow();
});

test("poetry and setuptools fails", () => {
  expect(
    () =>
      new TestPythonProject({
        poetry: true,
        setuptools: true,
        homepage: "http://www.example.com",
        description: "a short project description",
        license: "Apache-2.0",
        classifiers: ["Development Status :: 4 - Beta"],
      }),
  ).toThrow();
});

test("poetry enabled", () => {
  const p = new TestPythonProject({
    poetry: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });

  const snapshot = Testing.snapshot(p).files;
  const poetry = snapshot["pyproject.toml"].tool.poetry;
  expect(poetry.authors).toEqual(["First Last <email@example.com>"]);
  expect(poetry.homepage).toEqual("http://www.example.com");
  expect(poetry.description).toEqual("a short project description");
  expect(poetry.license).toEqual("Apache-2.0");
  expect(poetry.classifiers).toEqual(["Development Status :: 4 - Beta"]);
  expect(poetry.dependencies.python).toEqual("^3.8"); // default python version
});

test("poetry enabled with specified python version", () => {
  const p = new TestPythonProject({
    poetry: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });
  p.addDependency("python@^3.8,<=3.11");

  const snapshot = Testing.snapshot(p).files;
  expect(snapshot["pyproject.toml"].tool.poetry.dependencies.python).toEqual(
    "^3.8,<=3.11",
  );
});

describe("poetry enabled with poetry-specific options", () => {
  const p = new TestPythonProject({
    poetry: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
    deps: ["package1@0.0.1", "package2@0.0.2", "package3"],
    poetryOptions: {
      maintainers: ["First-2 Last-2"],
      repository: "https://github.com/test-python-project",
      keywords: ["Keyword1"],
      packages: [
        {
          include: "my_package",
          format: "sdist",
        },
      ],
      include: ["CHANGELOG.md"],
      exclude: ["my_package/excluded.py"],
      source: [
        {
          name: "pypi_",
          url: "https://pypi.org/simple/",
          default: true,
        },
      ],
      scripts: {
        "test-python-cli": "test-python-project.cli:cli",
      },
      extras: {
        cli: ["package1", "package2"],
      },
      plugins: {
        "blogtool.parsers": {
          ".rst": "some_module:SomeClass",
        },
      },
      urls: {
        "bug tracker": "https://github.com/test-python-project/issues",
      },
      packageMode: false,
    },
  });
  const snapshot = Testing.snapshot(p);
  const actualObjectContent = snapshot.files["pyproject.toml"];
  it("should match the snapshot", () => {
    expect(snapshot.text).toMatchSnapshot();
  });
  it("should set package-mode correctly", () => {
    expect(actualObjectContent.tool.poetry["package-mode"]).toBe(false);
  });
});

describe("poetry correctly handles dependencies with toml inline tables", () => {
  const p = new TestPythonProject({
    poetry: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
    deps: [
      `package1@{ git = "https://github.com/numpy/numpy.git", tag = "v0.13.2" }`, // `git` dependencies
      `package2@{ path = "../my-package/", develop = false }`, // `path` dependencies
      `package3@{ version = "^20.1", extras = ["extra1", "extra2"] }`, // Dependency `extras`
      `package4@{ version = "^2.2", markers = "python_version <= '3.4' or sys_platform == 'win32'" }`, // Using environment markers
      `package5@[{ version = "<=1.9", python = ">=3.6,<3.8" }, { version = "^2.0", python = ">=3.8" }]`, // Multiple constraints dependencies
    ],
  });

  const snapshot = Testing.snapshot(p);
  const actualObjectContent = snapshot.files["pyproject.toml"];
  it("should not have a value for package-mode", () => {
    expect(actualObjectContent.tool.poetry["package-mode"]).toBeUndefined();
  });
  it("should set git dependencies correctly", () => {
    // Handles TOML table with strings
    expect(actualObjectContent.tool.poetry.dependencies.package1).toEqual({
      git: "https://github.com/numpy/numpy.git",
      tag: "v0.13.2",
    });
  });

  it("should set path dependencies correctly", () => {
    // Handles TOML table with boolean
    expect(actualObjectContent.tool.poetry.dependencies.package2).toEqual({
      path: "../my-package/",
      develop: false,
    });
  });
  it("should set extras dependencies correctly", () => {
    // Handles TOML table with array
    expect(actualObjectContent.tool.poetry.dependencies.package3).toEqual({
      version: "^20.1",
      extras: ["extra1", "extra2"],
    });
  });
  it("should set dependency markers correctly that have both single and double quotes", () => {
    // Handles TOML table with both single and double quotes
    expect(actualObjectContent.tool.poetry.dependencies.package4).toEqual({
      version: "^2.2",
      markers: "python_version <= '3.4' or sys_platform == 'win32'",
    });
  });

  it("should set multiple constraints dependencies correctly", () => {
    // Handles TOML array of tables
    expect(actualObjectContent.tool.poetry.dependencies.package5).toEqual([
      { version: "<=1.9", python: ">=3.6,<3.8" },
      { version: "^2.0", python: ">=3.8" },
    ]);
  });
  it("should match the snapshot for the pyproject.toml file", () => {
    expect(snapshot.text["pyproject.toml"]).toMatchSnapshot();
  });
});

test("poetry environment is setup with pythonExec", () => {
  // GIVEN
  const debug = jest.spyOn(logging, "debug");
  const p = new TestPythonProject({
    poetry: true,
    pythonExec: "python-exec-test-path",
  });

  // WHEN
  Testing.snapshot(p);
  try {
    p.envManager.setupEnvironment();
  } catch {
    // we expect this to fail because of the nonsensical python executable
  }

  // THEN
  expect(debug).toHaveBeenCalledWith(
    expect.stringContaining("poetry env use python-exec-test-path"),
  );

  // AFTER
  debug.mockRestore();
});

test("generates correct pyproject.toml content", () => {
  const project = new TestPythonProject({
    poetry: true,
    homepage: "http://www.example.com",
    description: "A short project description",
    license: "Apache-2.0",
    deps: ["aws-cdk-lib@^2.128.0"],
    devDeps: ["black@^24.2.0", "flake8@^7.0.0"],
  });

  const snapshot = Testing.snapshot(project).files;
  const actualContentObject = snapshot["pyproject.toml"];

  const expectedContentObject = {
    tool: {
      poetry: {
        name: "test-python-project",
        version: "0.1.0",
        description: "A short project description",
        license: "Apache-2.0",
        authors: ["First Last <email@example.com>"],
        homepage: "http://www.example.com",
        readme: "README.md",
        dependencies: {
          "aws-cdk-lib": "^2.128.0",
          python: "^3.8",
        },
        group: {
          dev: {
            dependencies: {
              black: "^24.2.0",
              flake8: "^7.0.0",
              projen: "99.99.99",
              pytest: "8.3.5",
            },
          },
        },
      },
    },
    "build-system": {
      requires: ["poetry-core"],
      "build-backend": "poetry.core.masonry.api",
    },
  };

  expect(actualContentObject).toEqual(expectedContentObject);
});
