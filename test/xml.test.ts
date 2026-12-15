import { TestProject } from "./util";
import { Testing, XmlFile } from "../src";

test("simple use", () => {
  // WHEN
  const project = new TestProject();

  const file = new XmlFile(project, "pom.xml", {
    obj: {
      project: {
        modelVersion: "4.0.0",
        groupId: "com.myorg",
        artifactId: "play-202101050157",
        version: "0.1",
      },
    },
  });

  file.addOverride("project.properties", {
    "project.build.sourceEncoding": "UTF-8",
  });

  // THEN
  expect(Testing.snapshot(project).text["pom.xml"]).toMatchSnapshot();
});
