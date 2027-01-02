import * as path from "path";
import { Testing } from "../../src";
import { Projenrc } from "../../src/javascript";
import { renderProjenInitOptions } from "../../src/javascript/render-options";
import { TestProject, withProjectDir } from "../util";

test("assert generateProjenrc returns the correct projenrc with correct outdir", async () => {
  await withProjectDir(async (projectdir) => {
    const newOutDir = path.join(projectdir, "foo");
    const project = new TestProject(
      renderProjenInitOptions("projen.javascript.NodeProject", {
        outdir: newOutDir,
      }),
    );
    const projen = new Projenrc(project);

    expect(projen.project.outdir).toEqual(newOutDir);
  });
});

test("struct initial values render as object literals in projenrc.js", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.javascript.NodeProject", {
      jestOptions: {
        passWithNoTests: false,
        jestConfig: { bail: 1, verbose: true },
      },
    }),
  );

  // WHEN
  new Projenrc(project);

  // THEN
  const projenrc = Testing.snapshot(project).text[".projenrc.js"];
  expect(projenrc).toContain(
    'jestOptions: {"passWithNoTests":false,"jestConfig":{"bail":1,"verbose":true}},',
  );
  expect(projenrc).toMatchSnapshot();
});
