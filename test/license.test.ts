import { TestProject } from "./util";
import { Testing } from "../src";
import { License } from "../src/license";

test("apache with defaults", () => {
  const project = new TestProject();

  new License(project, {
    spdx: "Apache-2.0",
  });

  expect(Testing.snapshot(project).text.LICENSE).toMatchSnapshot();
});

test("fails for MIT with no owner because substitution is required", () => {
  const project = new TestProject();

  expect(
    () =>
      new License(project, {
        spdx: "MIT",
      }),
  ).toThrow(/The MIT license requires \"copyrightOwner\" to be specified/);
});

test("MIT with owner", () => {
  const project = new TestProject();

  new License(project, {
    spdx: "MIT",
    copyrightOwner: "John Doe",
  });

  expect(Testing.snapshot(project).text.LICENSE).toMatchSnapshot();
});

test("MIT with owner and period", () => {
  const project = new TestProject();

  new License(project, {
    spdx: "MIT",
    copyrightOwner: "John Doe",
    copyrightPeriod: "1900-1920",
  });

  expect(Testing.snapshot(project).text.LICENSE).toMatchSnapshot();
});

test("fails for MIT-0 with no owner because substitution is required", () => {
  const project = new TestProject();

  expect(
    () =>
      new License(project, {
        spdx: "MIT-0",
      }),
  ).toThrow(/The MIT-0 license requires \"copyrightOwner\" to be specified/);
});

test("MIT-0 with owner", () => {
  const project = new TestProject();

  new License(project, {
    spdx: "MIT-0",
    copyrightOwner: "John Doe",
  });

  expect(Testing.snapshot(project).text.LICENSE).toMatchSnapshot();
});

test("MIT-0 with owner and period", () => {
  const project = new TestProject();

  new License(project, {
    spdx: "MIT-0",
    copyrightOwner: "John Doe",
    copyrightPeriod: "1900-1920",
  });

  expect(Testing.snapshot(project).text.LICENSE).toMatchSnapshot();
});
