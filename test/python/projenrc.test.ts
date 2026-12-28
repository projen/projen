import * as fs from "fs";
import * as path from "path";
import { Testing } from "../../src";
import * as inventory from "../../src/inventory";
import { renderProjenInitOptions } from "../../src/javascript/render-options";
import { Projenrc, resolvePythonImportName } from "../../src/python/projenrc";
import { mkdtemp, TestProject, withProjectDir } from "../util";

afterEach(() => {
  jest.restoreAllMocks();
});

test("projenrc.py support", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  new Projenrc(project, {
    projenVersion: "1.2.3",
  });

  // THEN
  expect(Testing.snapshot(project).text).toMatchSnapshot();
});

test("generate projenrc in python", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.python.PythonProject", {}),
  );

  // WHEN
  new Projenrc(project);

  // THEN
  expect(Testing.snapshot(project).text[".projenrc.py"]).toMatchSnapshot();
});

test("javascript values are translated to python", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.python.PythonProject", {
      stringArg: "hello",
      intArg: 123,
      floatArg: 123.45,
      booleanArg: false,
      undefinedArg: undefined,
      nullArg: null,
      objectArg: { foo: "bar" },
    }),
  );

  // WHEN
  new Projenrc(project);

  // THEN
  expect(Testing.snapshot(project).text[".projenrc.py"]).toMatchSnapshot();
});

test("struct values are rendered as python dicts", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.python.PythonProject", {
      pytestOptions: { version: "7.4.3", maxFailures: 1 },
      readme: { filename: "README.md", contents: "# hello" },
      projenrcPythonOptions: { pythonExec: null },
      githubOptions: {
        pullRequestLintOptions: {
          semanticTitleOptions: { requireScope: true },
        },
      },
      uvOptions: {
        uv: {
          configSettings: { buildFlag: true },
          dependencyMetadata: [{ name: "demo", requiresPython: ">=3.10" }],
        },
      },
      deps: [{ name: "a", pinned: true }],
    }),
  );

  // WHEN
  new Projenrc(project);

  // THEN
  const projenrc = Testing.synth(project)[".projenrc.py"];
  expect(projenrc).toContain(
    'pytest_options={"version":"7.4.3","max_failures":1},',
  );
  expect(projenrc).toContain(
    'readme={"filename":"README.md","contents":"# hello"},',
  );
  expect(projenrc).toContain('projenrc_python_options={"python_exec":None},');
  expect(projenrc).toContain(
    'github_options={"pull_request_lint_options":{"semantic_title_options":{"require_scope":True}}},',
  );
  expect(projenrc).toContain(
    'uv_options={"uv":{"config_settings":{"buildFlag":True},"dependency_metadata":[{"name":"demo","requires_python":">=3.10"}]}},',
  );
  expect(projenrc).toContain('deps=[{"name":"a","pinned":True}],');
});

test("struct keys of inherited members are converted", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.javascript.NodeProject", {
      buildWorkflowOptions: { workflowTriggers: { workflowDispatch: {} } },
    }),
  );

  // WHEN
  new Projenrc(project);

  // THEN
  expect(Testing.synth(project)[".projenrc.py"]).toContain(
    'build_workflow_options={"workflow_triggers":{"workflow_dispatch":{}}},',
  );
});

test("struct keys are converted when the struct comes from another module", async () => {
  await withProjectDir(
    (dir) => {
      // GIVEN a project type in "my-lib" that uses a struct declared by projen
      const manifest = {
        name: "my-lib",
        schema: "jsii/0.10.0",
        fingerprint: "my-lib",
        dependencies: { projen: "*" },
        types: {
          "my-lib.MyProject": {
            assembly: "my-lib",
            name: "MyProject",
            fqn: "my-lib.MyProject",
            kind: "class",
            base: "projen.Project",
            initializer: {
              parameters: [
                { name: "options", type: { fqn: "my-lib.MyProjectOptions" } },
              ],
            },
          },
          "my-lib.MyProjectOptions": {
            assembly: "my-lib",
            name: "MyProjectOptions",
            fqn: "my-lib.MyProjectOptions",
            kind: "interface",
            datatype: true,
            properties: [
              {
                name: "githubOptions",
                docs: {},
                optional: true,
                type: { fqn: "projen.github.GitHubOptions" },
              },
            ],
          },
        },
      };
      const lib = path.join(dir, "node_modules", "my-lib");
      fs.mkdirSync(lib, { recursive: true });
      fs.writeFileSync(path.join(lib, ".jsii"), JSON.stringify(manifest));
      fs.symlinkSync(
        path.join(__dirname, "..", ".."),
        path.join(dir, "node_modules", "projen"),
      );
      jest.spyOn(inventory, "readJsiiManifest").mockReturnValue(manifest);

      const project = new TestProject({
        // synth removes the outdir, which Windows refuses for the cwd
        outdir: mkdtemp(),
        ...renderProjenInitOptions("my-lib.MyProject", {
          githubOptions: {
            pullRequestLintOptions: {
              semanticTitleOptions: { requireScope: true },
            },
          },
        }),
      });

      // WHEN
      new Projenrc(project);

      // THEN
      expect(Testing.synth(project)[".projenrc.py"]).toContain(
        'github_options={"pull_request_lint_options":{"semantic_title_options":{"require_scope":True}}},',
      );
    },
    { chdir: true },
  );
});

test("ensure python import is correctly resolved when python module exists", () => {
  // GIVEN
  const jsiiManifest: any = {
    targets: {
      python: {
        module: "my_module",
      },
    },
  };

  const fqnInputToExpectedImportMap = {
    "my-module.component": "my_module.component",
    "my_module.component": "my_module.component",
    "my_module.nested.component": "my_module.nested.component",
  };

  Object.entries(fqnInputToExpectedImportMap).forEach(
    ([jsiiFqn, expectedImportName]) => {
      // WHEN
      const resolvedImportName = resolvePythonImportName(jsiiFqn, jsiiManifest);

      // THEN
      expect(resolvedImportName).toEqual(expectedImportName);
    },
  );
});

test("ensure python import is correctly resolved to jsiiFqn when python module is undefined", () => {
  // GIVEN
  const jsiiManifest: any = {};
  const jsiiFqn = "my-module.component";

  // WHEN
  const resolvedImportName = resolvePythonImportName(jsiiFqn, jsiiManifest);

  // THEN
  expect(resolvedImportName).toEqual(jsiiFqn);
});

test("generate projenrc in python with a given outdir", async () => {
  await withProjectDir(async (projectdir) => {
    const newOutDir = path.join(projectdir, "foo");
    const project = new TestProject(
      renderProjenInitOptions("projen.python.PythonProject", {
        outdir: newOutDir,
      }),
    );
    new Projenrc(project);
    const projen = new Projenrc(project);

    expect(projen.project.outdir).toEqual(newOutDir);
  });
});
