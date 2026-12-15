import { Testing } from "../../src";
import { Cdk8sTypeScriptApp } from "../../src/cdk8s";
import { ProjenTaskRunner } from "../../src/task-runner";

test("test if cdk8s synth is possible", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.18",
    name: "project",
    defaultReleaseBranch: "main",
    release: true,
    constructsVersion: "3.3.75",
  });

  const output = Testing.snapshot(project).files;

  // expect a synth script
  expect(output["package.json"].scripts.synth).toContain("projen synth");

  // expect a synth task
  expect(output[".projen/tasks.json"].tasks.synth.steps).toStrictEqual([
    {
      execArgs: ["cdk8s", "synth"],
    },
  ]);

  // expect an import task
  expect(output[".projen/tasks.json"].tasks.import.steps).toStrictEqual([
    {
      execArgs: ["cdk8s", "import", "-o", "src/imports"],
    },
  ]);

  // expect cdk8s.yaml to contain the k8s import
  expect(output["cdk8s.yaml"]).toStrictEqual({
    app: "node lib/main.js",
    imports: ["k8s"],
    language: "typescript",
  });

  // expect postcompile step to contain synth
  expect(
    output[".projen/tasks.json"].tasks["post-compile"].steps,
  ).toStrictEqual([{ spawn: "synth" }]);

  expect(output["package.json"].dependencies).toStrictEqual({
    cdk8s: "^1.0.0-beta.18",
    constructs: "^3.3.75",
    "cdk8s-plus-22": "^1.0.0-beta.222",
  });
});

test("adding cdk8sImports", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.18",
    name: "project",
    defaultReleaseBranch: "main",
    release: true,
    constructsVersion: "3.3.75",
    k8sSpecVersion: "1.20.0",
    cdk8sImports: ["github:crossplane/crossplane@0.14.0"],
  });

  // WHEN
  const output = Testing.snapshot(project).files;

  // THEN
  expect(output[".projen/tasks.json"].tasks.import.steps).toStrictEqual([
    {
      execArgs: ["cdk8s", "import", "-o", "src/imports"],
    },
  ]);
  expect(output["cdk8s.yaml"]).toStrictEqual({
    app: "node lib/main.js",
    imports: ["k8s@1.20.0", "github:crossplane/crossplane@0.14.0"],
    language: "typescript",
  });
});

test("constructs version undefined", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.11",
    name: "project",
    defaultReleaseBranch: "main",
    release: true,
  });

  const output = Testing.snapshot(project).files;

  expect(output["package.json"].dependencies).toStrictEqual({
    cdk8s: "^1.0.0-beta.11",
    constructs: "^3.4.39",
    "cdk8s-plus-22": "^1.0.0-beta.222",
  });
});

test("constructs version pinning", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.18",
    name: "project",
    defaultReleaseBranch: "main",
    release: true,
    constructsVersion: "3.3.75",
    constructsVersionPinning: true,
  });

  const output = Testing.snapshot(project).files;

  expect(output["package.json"].dependencies).toStrictEqual({
    cdk8s: "^1.0.0-beta.18",
    constructs: "3.3.75",
    "cdk8s-plus-22": "^1.0.0-beta.222",
  });
});

test("cdk8sPlusVersion undefined", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.11",
    name: "project",
    defaultReleaseBranch: "main",
    release: true,
    constructsVersion: "3.3.75",
  });

  const output = Testing.snapshot(project).files;

  expect(output["package.json"].dependencies).toStrictEqual({
    cdk8s: "^1.0.0-beta.11",
    constructs: "^3.3.75",
    "cdk8s-plus-22": "^1.0.0-beta.222",
  });
});

test("cdk8sPlusVersion defined", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.11",
    name: "project",
    defaultReleaseBranch: "main",
    release: true,
    constructsVersion: "3.3.75",
    cdk8sPlusVersion: "1.0.0-beta.200",
  });

  const output = Testing.snapshot(project).files;

  expect(output["package.json"].dependencies).toStrictEqual({
    cdk8s: "^1.0.0-beta.11",
    constructs: "^3.3.75",
    "cdk8s-plus-22": "^1.0.0-beta.200",
  });
});

test("cdk8sPlusVersion pinning", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.11",
    name: "project",
    defaultReleaseBranch: "main",
    cdk8sPlusVersionPinning: true,
    release: true,
    constructsVersion: "3.3.75",
  });

  const output = Testing.snapshot(project).files;

  expect(output["package.json"].dependencies).toStrictEqual({
    cdk8s: "^1.0.0-beta.11",
    constructs: "^3.3.75",
    "cdk8s-plus-22": "1.0.0-beta.222",
  });
});

test("upgrade task ignores pinned versions", () => {
  const project = new Cdk8sTypeScriptApp({
    cdk8sVersion: "1.0.0-beta.11",
    name: "project",
    defaultReleaseBranch: "main",
    constructsVersionPinning: true,
    cdk8sVersionPinning: true,
    cdk8sCliVersionPinning: true,
    cdk8sPlusVersionPinning: true,
    release: true,
    constructsVersion: "3.3.75",
  });
  const tasks =
    Testing.snapshot(project).files[ProjenTaskRunner.MANIFEST_FILE].tasks;
  // notice cdk8s and constructs isn't here
  expect(tasks.upgrade.steps).toMatchInlineSnapshot(`
   [
     {
       "execArgs": [
         "npx",
         "npm-check-updates@22",
         "--upgrade",
         "--target=minor",
         "--peer",
         "--no-deprecated",
         "--dep=dev,prod,peer,optional",
         "--filter=@types/jest,@types/node,eslint-import-resolver-typescript,eslint-plugin-import,jest,projen,ts-jest,typescript",
       ],
     },
     {
       "exec": "yarn install --check-files",
     },
     {
       "execArgs": [
         "yarn",
         "upgrade",
         "@stylistic/eslint-plugin",
         "@types/jest",
         "@types/node",
         "@typescript-eslint/eslint-plugin",
         "@typescript-eslint/parser",
         "cdk8s-cli",
         "commit-and-tag-version",
         "constructs",
         "eslint-import-resolver-typescript",
         "eslint-plugin-import",
         "eslint",
         "jest",
         "jest-junit",
         "projen",
         "ts-jest",
         "typescript",
         "cdk8s-plus-22",
         "cdk8s",
       ],
     },
     {
       "exec": "npx projen",
     },
     {
       "spawn": "post-upgrade",
     },
   ]
  `);
});
