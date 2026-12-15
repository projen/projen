import * as path from "path";
import { Testing } from "../../src";
import { renderProjenInitOptions } from "../../src/javascript/render-options";
import { ProjenrcJson } from "../../src/projenrc-json";
import { TestProject, withProjectDir } from "../util";

test("projenrc.json default project", () => {
  // GIVEN
  const project = new TestProject();

  // WHEN
  new ProjenrcJson(project);

  // THEN
  expect(Testing.snapshot(project).text).toMatchSnapshot();
});

test("projenrc.json with typed options", () => {
  // GIVEN
  const project = new TestProject(
    renderProjenInitOptions("projen.typescript.TypeScriptProject", {
      staleOptions: {
        issues: {
          daysBeforeStale: 100, // number, nested option
        },
        pullRequest: {
          enabled: false, // boolean, nested option
        },
      },
      name: "@example/foo", // string
      npmAccess: "public", // enum provided as string
    }),
  );

  // WHEN
  new ProjenrcJson(project);

  // THEN
  expect(Testing.snapshot(project).text).toMatchSnapshot();
});

test("projenrc.json new project in outdir", async () => {
  await withProjectDir(async (projectdir) => {
    const newOutDir = path.join(projectdir, "foo");
    const project = new TestProject(
      renderProjenInitOptions("projen.typescript.TypeScriptProject", {
        outdir: newOutDir,
      }),
    );
    const projen = new ProjenrcJson(project);

    expect(projen.project.outdir).toEqual(newOutDir);
  });
});
