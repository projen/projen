import { TestPythonProject } from "./util";
import { Testing } from "../../src";
import { AnnotationStyle } from "../../src/python/uv-config";
import * as util from "../../src/util/exec";

test("uv enabled", () => {
  const p = new TestPythonProject({
    uv: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });
  const snapshot = Testing.snapshot(p).files;
  const project = snapshot["pyproject.toml"].project;
  expect(project.authors).toEqual([
    { name: "First Last", email: "email@example.com" },
  ]);
  expect(project.urls.homepage).toEqual("http://www.example.com");
  expect(project.description).toEqual("a short project description");
  expect(project.license).toEqual("Apache-2.0");
  expect(project.classifiers).toEqual(["Development Status :: 4 - Beta"]);
  expect(project["requires-python"]).toEqual(">=3.12,<4.0"); // default python version
});

test.each([
  ["poetry", true, false, false, false],
  ["pip", false, true, false, false],
  ["venv", false, false, true, false],
  ["setuptools", false, false, false, true],
  ["pip, venv", false, true, true, false],
])(
  "uv and %s fail",
  (
    tools: string,
    poetry: boolean,
    pip: boolean,
    venv: boolean,
    setuptools: boolean,
  ) => {
    expect(
      () =>
        new TestPythonProject({
          poetry: poetry,
          pip: pip,
          venv: venv,
          setuptools: setuptools,
          uv: true,
          homepage: "http://www.example.com",
          description: "a short project description",
          license: "Apache-2.0",
          classifiers: ["Development Status :: 4 - Beta"],
        }),
    ).toThrow(
      `uv cannot be used together with other tools, found the following incompatible tools enabled: ${tools}`,
    );
  },
);

test("uv add dependency", () => {
  const p = new TestPythonProject({
    uv: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });
  p.addDependency("ruff");

  const snapshot = Testing.snapshot(p).files;
  expect(snapshot["pyproject.toml"].project.dependencies).toContainEqual(
    expect.stringMatching(/^ruff/),
  );
});

test("uv add dev dependency", () => {
  const p = new TestPythonProject({
    uv: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });
  p.addDevDependency("ruff");

  const snapshot = Testing.snapshot(p).files;
  expect(snapshot["pyproject.toml"]["dependency-groups"].dev).toContainEqual(
    expect.stringMatching(/^ruff/),
  );
});

test.each([
  // exact versions
  ["requests@2.31.0", "requests==2.31.0"],
  ["torch@2.1.0+cu121", "torch==2.1.0+cu121"],
  // semver ranges
  ["requests@>=2.31.0", "requests>=2.31.0"],
  ["requests@>=2.31.0 <3.0.0", "requests>=2.31.0,<3.0.0"],
  ["requests@<3.0.0", "requests<3.0.0"],
  ["requests@2.x", "requests>=2.0.0,<3.0.0"],
  ["requests@^2.31.0", "requests>=2.31.0,<3.0.0"],
  ["ruff@^0.14.4", "ruff>=0.14.4,<0.15.0"],
  ["requests@~2.31.0", "requests>=2.31.0,<2.32.0"],
  ["requests@~2", "requests>=2.0.0,<3.0.0"],
  // valid in Python, but not in semver
  ["types-requests@2.31.0.6", "types-requests==2.31.0.6"],
  ["types-requests@^2.31.0.6", "types-requests>=2.31.0.6,<3.0.0"],
  ["certifi@~2024.07.04", "certifi>=2024.07.04,<2024.8.0"],
  ["requests@>=2.31,<3", "requests>=2.31,<3"],
  ["requests@!=2.32.0", "requests!=2.32.0"],
])("uv writes %p as %p", (spec, requirement) => {
  const p = new TestPythonProject({ uv: true, deps: [spec] });

  const snapshot = Testing.snapshot(p).files;
  expect(snapshot["pyproject.toml"].project.dependencies).toEqual([
    requirement,
  ]);
});

test("uv options not using uv", () => {
  expect(
    () =>
      new TestPythonProject({
        uvOptions: { uv: { reinstall: true } },
      }),
  ).toThrow("uvOptions only applies when using uv.");
});

test("uv enabled with uv-specific options", () => {
  const p = new TestPythonProject({
    uv: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
    version: "0.0.1",
    deps: ["package1@0.0.1", "package2@0.0.2", "package3"],
    devDeps: ["pytest", "ruff"],
    authorName: "First Last",
    authorEmail: "first.last@example.com",
    uvOptions: {
      project: {
        name: "test-python-project",
        requiresPython: ">=3.13,<4.0",
        keywords: ["Keyword1"],
        urls: {
          repository: "https://github.com/test-python-project",
          documentation: "https://example.github.io/test-python-project",
        },
      },
      uv: {
        sources: {
          httpx: [{ git: "https://github.com/encode/httpx", tag: "0.27.0" }],
          pytest: [
            {
              url: "https://files.pythonhosted.org/packages/6b/77/7440a06a8ead44c7757a64362dd22df5760f9b12dc5f11b6188cd2fc27a0/pytest-8.3.3-py3-none-any.whl",
            },
          ],
          pydantic: [{ path: "/path/to/pydantic", editable: true }],
        },
        workspace: {
          exclude: ["member1", "path/to/member2", "libs/*"],
          members: ["member2", "packages/*"],
        },
        pip: {
          allExtras: true,
          annotationStyle: AnnotationStyle.LINE,
          dependencyMetadata: [
            {
              name: "flask",
              version: "1.0.0",
              requiresDist: ["werkzeug"],
              requiresPython: ">=3.6",
            },
          ],
        },
      },
    },
  });
  const snapshot = Testing.snapshot(p).text;
  expect(snapshot).toMatchSnapshot();
});

test("generates correct pyproject.toml content", () => {
  const project = new TestPythonProject({
    uv: true,
    homepage: "http://www.example.com",
    description: "A short project description",
    license: "Apache-2.0",
    deps: ["aws-cdk-lib@^2.128.0"],
    devDeps: ["ruff@~0.14.4", "pytest@*"],
    uvOptions: {
      uv: {
        managed: true,
        buildBackend: {
          data: {
            headers: "include/headers",
            scripts: "bin",
          },
        },
        dependencyMetadata: [
          {
            name: "flask",
            version: "1.0.0",
            requiresDist: ["werkzeug"],
            requiresPython: ">=3.6",
          },
        ],
        extraIndexUrl: ["https://download.pytorch.org/whl/cpu"],
        index: [
          {
            name: "pytorch",
            url: "https://download.pytorch.org/whl/cu121",
            explicit: true,
          },
        ],
        sources: { torch: [{ index: "pytorch" }] },
      },
    },
  });

  const snapshot = Testing.snapshot(project).files;
  const actualContentObject = snapshot["pyproject.toml"];

  const expectedContentObject = {
    "dependency-groups": {
      dev: ["projen==99.99.99", "pytest", "ruff>=0.14.4,<0.15.0"],
    },
    project: {
      name: "test-python-project",
      version: "0.1.0",
      description: "A short project description",
      license: "Apache-2.0",
      readme: "README.md",
      authors: [{ name: "First Last", email: "email@example.com" }],
      dependencies: ["aws-cdk-lib>=2.128.0,<3.0.0"],
      "requires-python": ">=3.12,<4.0",
      urls: {
        homepage: "http://www.example.com",
      },
    },
    tool: {
      uv: {
        managed: true,
        "build-backend": {
          data: {
            headers: "include/headers",
            scripts: "bin",
          },
        },
        "dependency-metadata": [
          {
            name: "flask",
            version: "1.0.0",
            "requires-dist": ["werkzeug"],
            "requires-python": ">=3.6",
          },
        ],
        "extra-index-url": ["https://download.pytorch.org/whl/cpu"],
        index: [
          {
            name: "pytorch",
            url: "https://download.pytorch.org/whl/cu121",
            explicit: true,
          },
        ],
        sources: { torch: [{ index: "pytorch" }] },
      },
    },
  };

  expect(actualContentObject).toEqual(expectedContentObject);
});

test("uv setupEnvironment creates venv when missing", () => {
  const whichUv = jest.spyOn(util.uv, "tryCapture").mockReturnValue("uv 0.1.0");
  const execSpy = jest.spyOn(util.uv, "run").mockImplementation(() => {});

  const project = new TestPythonProject({
    uv: true,
    homepage: "http://www.example.com",
    description: "a short project description",
    license: "Apache-2.0",
    classifiers: ["Development Status :: 4 - Beta"],
  });

  project.envManager.setupEnvironment();

  expect(whichUv).toHaveBeenCalledWith(["--version"], { cwd: project.outdir });
  expect(execSpy).toHaveBeenCalledWith(
    ["venv", "--python", ">=3.12,<4.0", ".venv"],
    { cwd: project.outdir },
  );
});
