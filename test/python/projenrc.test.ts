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

test("struct initial values are rejected with a clear error", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.python.PythonProject", {
      pytestOptions: { version: "7.4.3", maxFailures: 1 },
    }),
  );

  // WHEN
  new Projenrc(project);

  // THEN
  expect(() => Testing.synth(project)).toThrow(
    /Cannot render option "pytestOptions" in \.projenrc\.py: struct initial values are only supported for JavaScript, TypeScript and JSON projenrc files/,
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
