import * as path from "path";
import { Testing } from "../../src";
import { renderProjenInitOptions } from "../../src/javascript/render-options";
import { Projenrc, resolvePythonImportName } from "../../src/python/projenrc";
import { TestProject, withProjectDir } from "../util";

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
