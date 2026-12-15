import { Testing } from "../../src";
import { NodeProject } from "../../src/javascript";
import { TailwindConfig } from "../../src/web";

test("defaults", () => {
  const project = new NodeProject({
    name: "test",
    defaultReleaseBranch: "main",
  });
  new TailwindConfig(project);

  const out = Testing.snapshot(project).files;
  expect(out["tailwind.config.json"]).toMatchObject({
    content: [],
    media: false,
    theme: {
      extend: {},
    },
    variants: {
      extend: {},
    },
    plugins: [],
  });
});

test("custom file name", () => {
  const project = new NodeProject({
    name: "test",
    defaultReleaseBranch: "main",
  });
  new TailwindConfig(project, { fileName: "custom-tailwind.config.json" });

  const out = Testing.snapshot(project).files;
  expect(out["custom-tailwind.config.json"]).toBeDefined();
  expect(out["tailwind.config.json"]).toBeUndefined();
});
