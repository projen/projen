import { Testing } from "../../src";
import { SonarqubeJavascriptProperties } from "../../src/sonarqube";
import { TestProject } from "../util";

test("javascript preset generates correct defaults", () => {
  const prj = new TestProject();

  new SonarqubeJavascriptProperties(prj, {
    projectKey: "my-js-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.projectKey": "my-js-project",
    "sonar.language": "js",
    "sonar.sources": "src",
    "sonar.tests": "test",
    "sonar.sourceEncoding": "UTF-8",
    "sonar.profile": "Sonar Way",
    "sonar.scm.provider": "git",
    "sonar.javascript.lcov.reportPaths": "coverage/lcov.info",
    "sonar.coverage.exclusions": "**/test/**,**/__tests__/**",
    "sonar.cpd.exclusions": "**/test/**/*.json,**/__tests__/**/*.json",
  });
  expect(out).toHaveProperty(["sonar.exclusions"]);
});

test("javascript preset allows overriding defaults", () => {
  const prj = new TestProject();

  new SonarqubeJavascriptProperties(prj, {
    projectKey: "my-js-project",
    sources: "lib",
    tests: "spec",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.sources": "lib",
    "sonar.tests": "spec",
    // Language default still applies
    "sonar.language": "js",
  });
});

test("javascript preset deep-merges partial nested overrides with defaults", () => {
  const prj = new TestProject();

  new SonarqubeJavascriptProperties(prj, {
    projectKey: "my-js-project",
    // Only overriding `coverage`; the `javascript.lcov` default should survive.
    coverage: { exclusions: ["**/fixtures/**"] },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.coverage.exclusions": "**/fixtures/**",
    "sonar.javascript.lcov.reportPaths": "coverage/lcov.info",
  });
});
