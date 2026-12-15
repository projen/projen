import { Testing } from "../../src";
import { SonarqubeTypescriptProperties } from "../../src/sonarqube";
import { TestProject } from "../util";

test("typescript preset generates correct defaults", () => {
  const prj = new TestProject();

  new SonarqubeTypescriptProperties(prj, {
    projectKey: "my-ts-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.projectKey": "my-ts-project",
    "sonar.language": "ts",
    "sonar.sources": "src",
    "sonar.tests": "test",
    "sonar.sourceEncoding": "UTF-8",
    "sonar.profile": "Sonar Way",
    "sonar.scm.provider": "git",
    "sonar.typescript.tsconfigPath": "tsconfig.json",
    "sonar.javascript.lcov.reportPaths": "coverage/lcov.info",
    "sonar.coverage.exclusions": "**/test/**,**/__tests__/**",
    "sonar.cpd.exclusions": "**/test/**/*.json,**/__tests__/**/*.json",
  });
});

test("typescript preset allows overriding defaults", () => {
  const prj = new TestProject();

  new SonarqubeTypescriptProperties(prj, {
    projectKey: "my-ts-project",
    typescript: { tsconfigPath: "tsconfig.build.json" },
    tests: "spec",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.typescript.tsconfigPath": "tsconfig.build.json",
    "sonar.tests": "spec",
    "sonar.language": "ts",
  });
});
