import { TestProject } from "./util";
import { Testing } from "../src";
import { GitHub } from "../src/github";

const PULL_REQUEST_TEMPLATE_FILE = ".github/pull_request_template.md";

test("default", () => {
  // GIVEN
  const project = new TestProject({ github: false });
  const github = new GitHub(project);

  // WHEN
  github.addPullRequestTemplate();

  // THEN
  expect(
    Testing.snapshot(project).text[PULL_REQUEST_TEMPLATE_FILE],
  ).toStrictEqual("Fixes #");
});

test("custom content", () => {
  // GIVEN
  const project = new TestProject({ github: false });
  const github = new GitHub(project);

  // WHEN
  github.addPullRequestTemplate("hello", "world", "", "foobar");

  // THEN
  expect(
    Testing.snapshot(project).text[PULL_REQUEST_TEMPLATE_FILE],
  ).toStrictEqual(["hello", "world", "", "foobar"].join("\n"));
});
