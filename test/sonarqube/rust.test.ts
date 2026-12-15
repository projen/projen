import { Testing } from "../../src";
import { SonarqubeRustProperties } from "../../src/sonarqube";
import { TestProject } from "../util";

test("rust preset generates correct defaults", () => {
  const prj = new TestProject();

  new SonarqubeRustProperties(prj, {
    projectKey: "my-rust-project",
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.projectKey": "my-rust-project",
    "sonar.language": "rust",
    "sonar.sources": "src",
    "sonar.tests": "tests",
    "sonar.sourceEncoding": "UTF-8",
    "sonar.profile": "Sonar Way",
    "sonar.scm.provider": "git",
    "sonar.rust.lcov.reportPaths": "target/lcov.info",
    "sonar.rust.clippy.enabled": "false",
    "sonar.rust.clippyReport.reportPaths": "target/clippy.json",
    "sonar.coverage.exclusions": "**/tests/**,**/target/**",
    "sonar.cpd.exclusions": "**/tests/**/*.json",
  });
});

test("rust preset allows overriding defaults", () => {
  const prj = new TestProject();

  new SonarqubeRustProperties(prj, {
    projectKey: "my-rust-project",
    sources: "packages/",
    rust: {
      lcov: { reportPaths: ["custom/lcov.info"] },
      clippy: { enabled: true },
      clippyReport: { reportPaths: ["custom/clippy.json"] },
    },
    fileOptions: { marker: false },
  });

  const out = Testing.snapshot(prj).files["sonar-project.properties"];
  expect(out).toMatchObject({
    "sonar.sources": "packages/",
    "sonar.rust.lcov.reportPaths": "custom/lcov.info",
    "sonar.rust.clippy.enabled": "true",
    "sonar.rust.clippyReport.reportPaths": "custom/clippy.json",
  });
});
