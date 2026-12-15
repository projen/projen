import { Testing } from "../../src";
import {
  Dependabot,
  DependabotGroupAppliesTo,
  DependabotGroupDependencyType,
  DependabotGroupUpdateType,
  DependabotRegistryType,
} from "../../src/github";
import type { NodeProjectOptions } from "../../src/javascript";
import { NodeProject } from "../../src/javascript";

describe("dependabot", () => {
  test("default", () => {
    const project = createProject();

    new Dependabot(project.github!);

    const snapshot = Testing.snapshot(project);
    expect(snapshot[".github/dependabot.yml"]).toBeDefined();
    expect(snapshot[".github/dependabot.yml"]).toMatchSnapshot();
  });

  test("private registries", () => {
    const project = createProject();

    const registryName = "npm-registry-npm-pkg-github-com";

    new Dependabot(project.github!, {
      registries: {
        [registryName]: {
          type: DependabotRegistryType.NPM_REGISTRY,
          url: "https://npm.pkg.github.com",
          token: "${{ secrets.TOKEN }}",
          replacesBase: true,
          username: "test",
          password: "${{ secrets.TOKEN }}",
          key: "abc123",
        },
      },
    });

    const snapshot = Testing.files(project);
    const dependabot = snapshot[".github/dependabot.yml"];
    expect(dependabot).toBeDefined();
    expect(
      Testing.snapshot(project)[".github/dependabot.yml"],
    ).toMatchSnapshot();
    expect(dependabot.registries).toHaveProperty(registryName);
    expect(dependabot.updates[0].registries).toEqual([registryName]);
  });

  describe("groups", () => {
    test("no groups", () => {
      const project = createProject();
      new Dependabot(project.github!, {});
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].groups).toBeUndefined();
    });

    test("two groups", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        groups: {
          groupOne: {
            patterns: ["testlib-*"],
          },
          groupTwo: {
            patterns: ["*"],
            excludePatterns: ["otherlib-*"],
          },
        },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      const groups = dependabot.updates[0].groups;
      expect(groups["group-one"].patterns).toEqual(["testlib-*"]);
      expect(groups["group-two"].patterns).toEqual(["*"]);
      expect(groups["group-two"]["exclude-patterns"]).toEqual(["otherlib-*"]);
    });

    test("applies-to", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        groups: {
          groupOne: {
            appliesTo: DependabotGroupAppliesTo.SECURITY_UPDATES,
            patterns: ["*"],
          },
        },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].groups["group-one"]["applies-to"]).toEqual(
        "security-updates",
      );
    });

    test("dependency-type", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        groups: {
          groupOne: {
            dependencyType: DependabotGroupDependencyType.DEVELOPMENT,
            patterns: ["*"],
          },
        },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(
        dependabot.updates[0].groups["group-one"]["dependency-type"],
      ).toEqual("development");
    });

    test("update-types", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        groups: {
          groupOne: {
            updateTypes: [
              DependabotGroupUpdateType.MINOR,
              DependabotGroupUpdateType.PATCH,
            ],
            patterns: ["*"],
          },
        },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].groups["group-one"]["update-types"]).toEqual(
        ["minor", "patch"],
      );
    });

    test("explicitly empty update-types", () => {
      const project = createProject();
      expect(() => {
        new Dependabot(project.github!, {
          groups: {
            groupOne: {
              updateTypes: [],
              patterns: ["*"],
            },
          },
        });
      }).toThrow("empty");
    });

    test("duplicate update-types", () => {
      const project = createProject();
      expect(() => {
        new Dependabot(project.github!, {
          groups: {
            groupOne: {
              updateTypes: [
                DependabotGroupUpdateType.MAJOR,
                DependabotGroupUpdateType.MAJOR,
              ],
              patterns: ["*"],
            },
          },
        });
      }).toThrow("duplicate");
    });
  });

  describe("allowing", () => {
    test("allows testlib only", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        allow: [{ dependencyName: "testlib" }],
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].allow).toEqual([
        { "dependency-name": "testlib" },
      ]);
    });
  });

  describe("ignoring", () => {
    test("ignores projen by default", () => {
      const project = createProject();
      new Dependabot(project.github!, {});
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("ignore with ignoreProjen set to false", () => {
      const project = createProject();
      new Dependabot(project.github!, { ignoreProjen: false });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].ignore).toBeUndefined();
    });

    test("ignore with no version", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        ignore: [{ dependencyName: "testlib" }],
      });

      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "testlib",
      });
    });

    test("ignore with a single version", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        ignore: [{ dependencyName: "testlib", versions: [">10.x"] }],
      });

      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "testlib",
        versions: [">10.x"],
      });
    });

    test("ignore with multiple versions", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        ignore: [{ dependencyName: "testlib", versions: ["10.x", "20.x"] }],
      });

      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "testlib",
        versions: ["10.x", "20.x"],
      });
    });
  });

  describe("open-pull-requests-limit", () => {
    test("open pull requests limit set to positive integer", () => {
      const project = createProject();
      new Dependabot(project.github!, { openPullRequestsLimit: 5 });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]["open-pull-requests-limit"]).toEqual(5);
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("open pull requests limit set to 0", () => {
      const project = createProject();
      new Dependabot(project.github!, { openPullRequestsLimit: 0 });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]["open-pull-requests-limit"]).toEqual(0);
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("open pull requests limit not set", () => {
      const project = createProject();
      new Dependabot(project.github!);
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]).not.toHaveProperty(
        "open-pull-requests-limit",
      );
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });
  });

  describe("assignees", () => {
    test("one assignee", () => {
      const project = createProject();
      new Dependabot(project.github!, { assignees: ["testUserOne"] });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].assignees).toEqual(["testUserOne"]);
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("multiple assignees", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        assignees: ["testUserOne", "testUserTwo"],
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].assignees).toEqual([
        "testUserOne",
        "testUserTwo",
      ]);
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("empty assignees", () => {
      const project = createProject();
      new Dependabot(project.github!, { assignees: [] });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]).not.toHaveProperty("assignees");
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("no assignees", () => {
      const project = createProject();
      new Dependabot(project.github!);
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]).not.toHaveProperty("assignees");
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });
  });

  describe("reviewers", () => {
    test("one reviewer", () => {
      const project = createProject();
      new Dependabot(project.github!, { reviewers: ["testUserOne"] });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].reviewers).toEqual(["testUserOne"]);
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("multiple reviewers", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        reviewers: ["testUserOne", "testUserTwo"],
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0].reviewers).toEqual([
        "testUserOne",
        "testUserTwo",
      ]);
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("empty reviewers", () => {
      const project = createProject();
      new Dependabot(project.github!, { reviewers: [] });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]).not.toHaveProperty("reviewers");
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });

    test("no reviewers", () => {
      const project = createProject();
      new Dependabot(project.github!);
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]).not.toHaveProperty("reviewers");
      expect(dependabot.updates[0].ignore).toContainEqual({
        "dependency-name": "projen",
      });
    });
  });

  describe("cooldown", () => {
    test("no cooldown by default", () => {
      const project = createProject();
      new Dependabot(project.github!);
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(dependabot.updates[0]).not.toHaveProperty("cooldown");
    });

    test("cooldown with default-days only", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        cooldown: { defaultDays: 3 },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(dependabot.updates[0].cooldown).toEqual({ "default-days": 3 });
    });

    test("cooldown with all semver options", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        cooldown: {
          defaultDays: 1,
          semverMajorDays: 7,
          semverMinorDays: 3,
          semverPatchDays: 1,
        },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(dependabot.updates[0].cooldown).toEqual({
        "default-days": 1,
        "semver-major-days": 7,
        "semver-minor-days": 3,
        "semver-patch-days": 1,
      });
    });

    test("cooldown with include and exclude", () => {
      const project = createProject();
      new Dependabot(project.github!, {
        cooldown: {
          defaultDays: 5,
          include: ["@types/*"],
          exclude: ["@types/node"],
        },
      });
      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(dependabot.updates[0].cooldown).toEqual({
        "default-days": 5,
        include: ["@types/*"],
        exclude: ["@types/node"],
      });
    });
  });

  describe("target branch", () => {
    test("empty target branch", () => {
      const project = createProject();

      new Dependabot(project.github!, {});

      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(dependabot).toBeDefined();
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]).not.toHaveProperty("target-branch");
    });

    test("develop as the target branch", () => {
      const project = createProject();

      const targetBranch = "develop";

      new Dependabot(project.github!, {
        targetBranch: targetBranch,
      });

      const snapshot = Testing.files(project);
      const dependabot = snapshot[".github/dependabot.yml"];
      expect(dependabot).toBeDefined();
      expect(
        Testing.snapshot(project)[".github/dependabot.yml"],
      ).toMatchSnapshot();
      expect(dependabot.updates[0]["target-branch"]).toEqual(targetBranch);
    });
  });
});

type ProjectOptions = Omit<
  NodeProjectOptions,
  "outdir" | "defaultReleaseBranch" | "name"
>;
function createProject(options: ProjectOptions = {}): NodeProject {
  return new NodeProject({
    defaultReleaseBranch: "main",
    name: "node-project",
    ...options,
  });
}
