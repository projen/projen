import { existsSync, mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { snake } from "case";
import { PROJEN_VERSION } from "../common";
import { DependencyType } from "../dependencies";
import type { JsiiPropertyType, JsiiTypes } from "../inventory";
import {
  isStructType,
  readJsiiManifest,
  resolveJsiiTypes,
} from "../inventory";
import type { InitProject, Project } from "../project";
import { ProjenrcFile } from "../projenrc";
import { isObject } from "../util";

/**
 * Options for `Projenrc`.
 */
export interface ProjenrcOptions {
  /**
   * The name of the projenrc file.
   * @default ".projenrc.py"
   */
  readonly filename?: string;

  /**
   * The projen version to use
   * @default - current version
   */
  readonly projenVersion?: string;

  /**
   * Path to the python executable to use.
   * @default "python"
   */
  readonly pythonExec?: string;
}

/**
 * Allows writing projenrc files in python.
 *
 * This will install `projen` as a Python dependency and will add a
 * `synth` task which will run `.projenrc.py`.
 */
export class Projenrc extends ProjenrcFile {
  /**
   * The name of the projenrc file.
   */
  public readonly filePath: string;

  /**
   * Path to the python executable to use.
   */
  public readonly pythonExec: string;

  constructor(project: Project, options: ProjenrcOptions = {}) {
    super(project);

    const projenVersion = options.projenVersion ?? PROJEN_VERSION;
    this.filePath = options.filename ?? ".projenrc.py";
    this.pythonExec = options.pythonExec ?? "python";
    project.deps.addDependency(
      `projen@${projenVersion}`,
      DependencyType.DEVENV,
    );

    // set up the "default" task which is the task executed when `projen` is executed for this project.
    project.defaultTask?.execArgs([this.pythonExec, ".projenrc.py"]);
  }

  public projectCreation(initProject: InitProject) {
    this.generateProjenrc(initProject);
  }

  private generateProjenrc(bootstrap: InitProject) {
    const jsiiFqn = bootstrap.fqn;
    const jsiiManifest = readJsiiManifest(jsiiFqn);
    const jsiiType = jsiiManifest.types[jsiiFqn];
    const optionsTypeFqn = jsiiType.initializer?.parameters?.[0].type?.fqn;
    if (!optionsTypeFqn) {
      this.project.logger.warn(
        "cannot determine jsii type for project options",
      );
      return;
    }

    const pythonFile = join(this.project.outdir, this.filePath);

    // skip if file exists
    if (existsSync(pythonFile)) {
      return;
    }

    const lines = new Array<string>();

    let indent = 0;
    const emit = (line: string = "") =>
      lines.push(" ".repeat(indent * 4) + line);
    // const openBlock = (line: string = '') => { emit(line + ' {'); indent++; };
    // const closeBlock = () => { indent--; emit('}'); };

    const optionTypes: Record<string, JsiiPropertyType> = {};
    for (const option of bootstrap.type.options) {
      optionTypes[option.name] = option.fqn ? { fqn: option.fqn } : option.type;
    }

    const { renderedOptions, imports } = renderPythonOptions(
      indent,
      optionTypes,
      // structs can come from the modules that the project type depends on
      resolveJsiiTypes(jsiiFqn),
      bootstrap.args,
    );

    const importName = resolvePythonImportName(jsiiFqn, jsiiManifest);
    emit(toPythonImport(importName));

    for (const fqn of imports) {
      emit(toPythonImport(fqn));
    }
    emit();
    emit(`project = ${jsiiType.name}(${renderedOptions})`);
    emit();
    emit("project.synth()");

    mkdirSync(dirname(pythonFile), { recursive: true });
    writeFileSync(pythonFile, lines.join("\n"));

    this.project.logger.info(
      `Project definition file was created at ${pythonFile}`,
    );
  }
}

export function resolvePythonImportName(jsiiFqn: string, jsiiManifest: any) {
  const moduleName = jsiiManifest?.targets?.python?.module;

  // Module name prefix should take precedence in the event moduleName !== fqn prefix
  return moduleName
    ? [moduleName, ...jsiiFqn.split(".").slice(1)].join(".")
    : jsiiFqn;
}

function renderPythonOptions(
  indent: number,
  optionTypes: Record<string, JsiiPropertyType>,
  jsii: JsiiTypes,
  initOptions?: Record<string, any>,
) {
  const imports = new Set<string>();
  if (!initOptions || Object.keys(initOptions).length === 0) {
    // no options
    return { renderedOptions: "", imports };
  }

  const lines = [""];

  for (const [name, value] of Object.entries(initOptions)) {
    const type = optionTypes[name];
    let pythonValue: string;
    if (typeof value === "string" && type?.fqn) {
      imports.add(type.fqn);
      const base = type.fqn.split(".").pop();
      const choice = value.toUpperCase().replace(/-/g, "_");
      pythonValue = `${base}.${choice}`;
    } else {
      pythonValue = toPythonValue(value, jsii, type);
    }
    lines.push(`${toPythonProperty(name)}=${pythonValue},`);
  }

  const renderedOptions = lines
    .join(`\n${" ".repeat((indent + 1) * 4)}`)
    .concat("\n");
  return { renderedOptions, imports };
}

function toPythonProperty(prop: string) {
  return snake(prop);
}

function memberType(
  jsii: JsiiTypes,
  fqn: string,
  key: string,
): JsiiPropertyType | undefined {
  const target = jsii[fqn];
  const member = target?.properties?.find((p) => p.name === key);
  if (member) return member.type;
  for (const parent of target?.interfaces ?? []) {
    const inherited = memberType(jsii, parent, key);
    if (inherited) return inherited;
  }
  return undefined;
}

function toPythonValue(
  value: any,
  jsii: JsiiTypes,
  type?: JsiiPropertyType,
): string {
  if (value === undefined || value === null) {
    return "None";
  } else if (typeof value === "boolean") {
    return value ? "True" : "False";
  } else if (Array.isArray(value)) {
    const items = value.map((item) =>
      toPythonValue(item, jsii, type?.collection?.elementtype),
    );
    return `[${items.join(",")}]`;
  } else if (isObject(value)) {
    const struct =
      type?.fqn && isStructType(jsii[type.fqn]) ? type.fqn : undefined;
    const entries = Object.entries(value).map(([key, item]) => {
      const itemType = struct
        ? memberType(jsii, struct, key)
        : type?.collection?.elementtype;
      return `${JSON.stringify(struct ? snake(key) : key)}:${toPythonValue(item, jsii, itemType)}`;
    });
    return `{${entries.join(",")}}`;
  } else {
    return JSON.stringify(value);
  }
}

function toPythonImport(fqn: string) {
  const parts = fqn.split(".");
  if (parts.length === 1) {
    return `import ${parts[0]}`;
  } else {
    return `from ${parts.slice(0, -1).join(".")} import ${
      parts[parts.length - 1]
    }`;
  }
}
