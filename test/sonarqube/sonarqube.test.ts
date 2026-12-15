import { Testing } from "../../src";
import {
  SonarqubeLogLevel,
  SonarqubeProperties,
  SonarqubeRegion,
} from "../../src/sonarqube";
import { TestProject } from "../util";

// ---------------------------------------------------------------------------
// SonarqubeProperties (base)
// ---------------------------------------------------------------------------

test("generates sonar-project.properties with mandatory projectKey", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-org_my-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.projectKey"]).toEqual("my-org_my-project");
});

test("includes organization when specified", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    organization: "my-org",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.organization"]).toEqual("my-org");
});

test("generates full configuration with nested options", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "example-project",
    projectVersion: "0.0.1",
    sources: "src",
    tests: "test",
    exclusions: [
      "**/node_modules/**",
      "**/coverage/**",
      "**/test/**",
      "**/*.test.ts",
      "test.setup.js",
    ],
    scm: { provider: "git" },
    javascript: { lcov: { reportPaths: ["coverage/lcov.info"] } },
    typescript: { tsconfigPath: "tsconfig.json" },
    coverage: { exclusions: ["**/test/**", "**/bin/**"] },
    cpd: { exclusions: ["**/test/**/*.json"] },
    sourceEncoding: "UTF-8",
    language: "ts",
    profile: "Sonar Way",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];

  expect(out).toMatchObject({
    "sonar.projectKey": "example-project",
    "sonar.projectVersion": "0.0.1",
    "sonar.scm.provider": "git",
    "sonar.sources": "src",
    "sonar.tests": "test",
    "sonar.exclusions":
      "**/node_modules/**,**/coverage/**,**/test/**,**/*.test.ts,test.setup.js",
    "sonar.javascript.lcov.reportPaths": "coverage/lcov.info",
    "sonar.typescript.tsconfigPath": "tsconfig.json",
    "sonar.coverage.exclusions": "**/test/**,**/bin/**",
    "sonar.cpd.exclusions": "**/test/**/*.json",
    "sonar.sourceEncoding": "UTF-8",
    "sonar.language": "ts",
    "sonar.profile": "Sonar Way",
  });
});

test("does not include region when not set", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(Object.keys(out)).not.toContainEqual(
    expect.stringMatching(/^sonar\.region/),
  );
});

test("includes region when explicitly set, even to the EU default value", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    region: SonarqubeRegion.EU,
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.region"]).toEqual("eu");
});

test("includes region for US", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    region: SonarqubeRegion.US,
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.region"]).toEqual("us");
});

test("does not include log level when not set", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(Object.keys(out)).not.toContainEqual(
    expect.stringMatching(/^sonar\.log\.level/),
  );
});

test("includes log level when explicitly set, even to the INFO default value", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    log: { level: SonarqubeLogLevel.INFO },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.log.level"]).toEqual("INFO");
});

test("includes quality gate wait when enabled", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    qualitygate: { wait: true },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.qualitygate.wait"]).toEqual("true");
});

test("does not include quality gate when not configured", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(Object.keys(out)).not.toContainEqual(
    expect.stringMatching(/^sonar\.qualitygate/),
  );
});

test("includes quality gate timeout when explicitly set, even to the 300 default value", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    qualitygate: { wait: false, timeout: 300 },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.qualitygate.wait"]).toEqual("false");
  expect(out["sonar.qualitygate.timeout"]).toEqual("300");
});

test("supports extra arbitrary properties, sonar- and non-sonar-prefixed alike", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    extraProperties: {
      "sonar.java.binaries": "target/classes",
      "custom.non.sonar.key": "custom-value",
    },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.java.binaries"]).toEqual("target/classes");
  expect(out["custom.non.sonar.key"]).toEqual("custom-value");
});

test("extraProperties replaces the whole subtree of a typed option prefix", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    coverage: { exclusions: ["**/test/**"] },
    extraProperties: {
      "sonar.coverage.exclusions": "**/generated/**",
    },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.coverage.exclusions"]).toEqual("**/generated/**");
  expect(Object.values(out)).not.toContainEqual(
    expect.stringContaining("**/test/**"),
  );
});

test("file.addOverride can add properties after construction", () => {
  const prj = new TestProject();

  const sonar = new SonarqubeProperties(prj, {
    projectKey: "my-project",
    fileOptions: { marker: false },
  });

  sonar.file.addOverride("sonar.custom.property", "custom-value");

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.custom.property"]).toEqual("custom-value");
});

test("includes scm.exclusions.disabled when set", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    scm: { exclusions: { disabled: true } },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.scm.exclusions.disabled"]).toEqual("true");
});

test("includes scm.exclusions.disabled when explicitly set to false", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    scm: { exclusions: { disabled: false } },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.scm.exclusions.disabled"]).toEqual("false");
});

test("includes projectName when specified", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    projectName: "My Project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.projectName"]).toEqual("My Project");
});

test("includes projectBaseDir when specified", () => {
  const prj = new TestProject();

  new SonarqubeProperties(prj, {
    projectKey: "my-project",
    projectBaseDir: "../other-dir",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out["sonar.projectBaseDir"]).toEqual("../other-dir");
});

test("exposes the underlying PropertiesFile", () => {
  const prj = new TestProject();

  const sonar = new SonarqubeProperties(prj, {
    projectKey: "my-project",
  });

  expect(sonar.file).toBeDefined();
  expect(sonar.file.path).toBe("sonar-project.properties");
});
