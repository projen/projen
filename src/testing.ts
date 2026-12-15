import * as path from "path";
import * as toml from "@iarna/toml";
import * as JSONC from "comment-json";
import * as ini from "ini";
import { getProperties } from "properties-file";
import { convert as convertXml } from "xmlbuilder2";
import * as yaml from "yaml";
import type { FileBase } from "./file";
import { IniFile } from "./ini";
import { JsonFile } from "./json";
import type { Project } from "./project";
import { PropertiesFile } from "./properties-file";
import { TomlFile } from "./toml";
import type { SnapshotOptions } from "./util/synth";
import { cleanCommentArrays, markSynthesized, synthOutput } from "./util/synth";
import { XmlFile } from "./xmlfile";
import { YamlFile } from "./yaml";

/**
 * A parser used by `Testing.files()` to turn the content of a file into a JS value.
 */
export enum TestingFileParser {
  /** Parse as JSON. Comments are allowed and removed. */
  JSON = "json",
  /** Parse as YAML. */
  YAML = "yaml",
  /** Parse as TOML. */
  TOML = "toml",
  /** Parse as INI. Numbers are returned as strings. */
  INI = "ini",
  /** Parse as XML using the xmlbuilder2 object format. All values are strings. */
  XML = "xml",
  /** Parse as a Java properties file. Keys stay flattened and all values are strings. */
  PROPERTIES = "properties",
  /** Do not parse, return the content as a string. */
  TEXT = "text",
}

/**
 * Options for `Testing.snapshot()`.
 */
export interface TestingSnapshotOptions {
  /**
   * Run post-synthesis steps, such as installing dependencies and `postSynthesize()` of components.
   *
   * @default false
   */
  readonly post?: boolean;

  /**
   * Synthesize the project again instead of returning the output of an earlier call.
   *
   * Use this after changing a project that was already synthesized by `Testing.snapshot()` or `Testing.files()`.
   *
   * @default false
   */
  readonly resynth?: boolean;
}

/**
 * Options for `Testing.files()`.
 */
export interface TestingFilesOptions extends TestingSnapshotOptions {
  /**
   * Parse files created by object file components into JS objects.
   *
   * Applies to `JsonFile`, `YamlFile`, `TomlFile`, `IniFile`, `XmlFile`, `PropertiesFile` and their subclasses.
   * The parser is selected by the type of the file component, not by the file extension.
   * All other files are returned as strings.
   *
   * Some formats do not keep all value types: INI numbers and all XML and properties values are parsed as strings,
   * and properties keys stay flattened (e.g. `{ "a.b": "1" }`).
   *
   * @default true
   */
  readonly parseFiles?: boolean;

  /**
   * Parsers for specific files, keyed by file path relative to the project's outdir.
   *
   * Use this for files that are not created by an object file component, or to override the parser for a file.
   * Takes precedence over `parseFiles`.
   *
   * @default - the parser is selected by the type of the file component
   */
  readonly parsers?: { [filePath: string]: TestingFileParser };
}

const synthCache = new WeakMap<
  Project,
  Map<boolean, { [filePath: string]: string }>
>();

/**
 * A Testing static class with helpers for testing the files a project generates.
 *
 * A project is synthesized once per value of `post`. Later calls for the same project return the output of that
 * synthesis, unless `resynth` is set.
 *
 * @example `expect(Testing.snapshot(someProject)).toMatchSnapshot()`
 */
export class Testing {
  /**
   * Synthesizes the project and returns the text of all generated files, keyed by file path.
   *
   * The content is exactly what is written to disk. Binary `.png` and `.ico` files are not included.
   * Use this for snapshot tests.
   *
   * @param project the project to produce a snapshot for
   */
  public static snapshot(
    project: Project,
    options: TestingSnapshotOptions = {},
  ): { [filePath: string]: string } {
    return { ...synthesize(project, options) };
  }

  /**
   * Synthesizes the project and returns the contents of all generated files, keyed by file path.
   *
   * Files created by object file components (e.g. `JsonFile`, `YamlFile`) are returned as JS objects,
   * all other files as strings. Use this to assert on individual values.
   *
   * @param project the project to synthesize
   * @return { [filename:string]: any }
   */
  public static files(
    project: Project,
    options: TestingFilesOptions = {},
  ): Record<string, any> {
    const output = { ...synthesize(project, options) };

    const parsers: Record<string, TestingFileParser> = {};
    if (options.parseFiles ?? true) {
      for (const file of allFiles(project)) {
        const parser = parserFor(file);
        if (parser) {
          parsers[relativePath(project, file)] = parser;
        }
      }
    }
    for (const [filePath, parser] of Object.entries(options.parsers ?? {})) {
      if (!(filePath in output)) {
        throw new Error(
          `Cannot parse "${filePath}" as ${parser}: no such file in the output of Testing.files(). Use a path relative to the project's outdir.`,
        );
      }
      parsers[filePath] = parser;
    }

    for (const [filePath, parser] of Object.entries(parsers)) {
      const content = output[filePath];
      if (typeof content === "string") {
        output[filePath] = parse(parser, content);
      }
    }
    return output;
  }

  /**
   * Produces a simple JS object that represents the contents of the projects with field names being file paths.
   * @param project the project to produce a snapshot for
   * @return { [filename:string]: any }
   * @deprecated use `Testing.snapshot()` or `Testing.files()`
   */
  public static synth(
    project: Project,
    options: SnapshotOptions = {},
  ): Record<string, any> {
    markSynthesized(project);
    return synthOutput(project, options);
  }

  private constructor() {} // utility
}

function synthesize(
  project: Project,
  options: TestingSnapshotOptions,
): { [filePath: string]: string } {
  const post = options.post ?? false;
  let outputs = synthCache.get(project);
  if (!outputs || options.resynth) {
    outputs = new Map();
    synthCache.set(project, outputs);
  }
  let output = outputs.get(post);
  if (!output) {
    output = synthOutput(project, { parseJson: false, post });
    outputs.set(post, output);
  }
  return output;
}

function allFiles(project: Project): FileBase[] {
  return [...project.files, ...project.subprojects.flatMap(allFiles)];
}

function relativePath(project: Project, file: FileBase): string {
  return path
    .relative(project.outdir, file.absolutePath)
    .split(path.sep)
    .join("/");
}

function parserFor(file: FileBase): TestingFileParser | undefined {
  if (file instanceof JsonFile) {
    return TestingFileParser.JSON;
  }
  if (file instanceof YamlFile) {
    return TestingFileParser.YAML;
  }
  if (file instanceof TomlFile) {
    return TestingFileParser.TOML;
  }
  if (file instanceof IniFile) {
    return TestingFileParser.INI;
  }
  if (file instanceof XmlFile) {
    return TestingFileParser.XML;
  }
  if (file instanceof PropertiesFile) {
    return TestingFileParser.PROPERTIES;
  }
  return undefined;
}

function parse(parser: TestingFileParser, content: string): any {
  switch (parser) {
    case TestingFileParser.JSON:
      return cleanCommentArrays(JSONC.parse(content, undefined, true));
    case TestingFileParser.YAML:
      return yaml.parse(content);
    case TestingFileParser.TOML:
      return toml.parse(content);
    case TestingFileParser.INI:
      return ini.parse(content);
    case TestingFileParser.XML:
      return convertXml(content, { format: "object" });
    case TestingFileParser.PROPERTIES:
      return getProperties(content);
    case TestingFileParser.TEXT:
      return content;
  }
}

export type { SnapshotOptions } from "./util/synth";
