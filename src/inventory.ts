import * as fs from "fs";
import * as path from "path";
import { unzipSync } from "zlib";
import { snake } from "case";
import { isObject } from "./util";

const PROJEN_MODULE_ROOT = path.join(__dirname, "..");
const PROJECT_BASE_FQN = "projen.Project";

export type JsiiTypes = { [name: string]: JsiiType };

export interface ProjectOption {
  readonly name: string;
  readonly fqn?: string;
  readonly docs?: string;
  readonly default?: string;
  readonly optional?: boolean;
  readonly deprecated?: boolean;
  readonly featured?: boolean;
  readonly initialValue?: string;
  readonly type: any;
}

export interface ProjectType {
  readonly moduleName: string;
  readonly pjid: string;
  readonly fqn: string;
  readonly typename: string;
  readonly options: ProjectOption[];
  readonly docs?: string;
  readonly docsurl: string;
}

export interface InventoryProjectOption extends ProjectOption {
  readonly path: string[];
  readonly parent: string;
  readonly switch: string;
  readonly jsonLike?: boolean;
  /** Simple type name, e.g. "string", "boolean", "number", "EslintOptions", "MyEnum". Collections are "unknown" */
  readonly simpleType: string;
  /** Full JSII type, e.g. { primitive: "string" } or { collection: { elementtype: { primitive: 'string' }, kind: 'map' } } */
  readonly type: JsiiPropertyType;
  readonly kind?: "class" | "enum" | "interface";
}

export interface InventoryProjectType extends ProjectType {
  moduleName: string;
  pjid: string;
  fqn: string;
  typename: string;
  options: InventoryProjectOption[];
  docs?: string;
  docsurl: string;
}

interface JsiiType {
  name: string;
  assembly: string;
  kind: string;
  datatype?: boolean;
  abstract?: boolean;
  base?: string;
  fqn: string;
  interfaces?: string[];
  initializer?: {
    parameters?: Array<{
      name: string;
      type?: { fqn?: string };
    }>;
  };
  properties?: Array<{
    name: string;
    overrides?: string;
    docs: {
      summary?: string;
      default?: string;
      deprecated?: string;
      stability?: string;
      custom?: { [name: string]: string };
    };
    optional?: boolean;
    type?: JsiiPropertyType;
  }>;
  docs?: {
    summary?: string;
    deprecated?: string;
    custom?: {
      pjid?: string;
      pjnew?: string;
    };
  };
}

export interface JsiiPropertyType {
  primitive?: string;
  fqn?: string;
  collection?: {
    elementtype: JsiiPropertyType;
    kind: string;
  };
}

/**
 * Returns a list of project types exported the modules defined in `moduleDirs`.
 * This list will always also include the built-in projen project types.
 * Modules without a .jsii manifest are skipped.
 *
 * @param moduleDirs A list of npm module directories
 */
export function discover(...moduleDirs: string[]): InventoryProjectType[] {
  const jsii = discoverJsiiTypes(...moduleDirs);

  const result = new Array<InventoryProjectType>();

  for (const fqn of Object.keys(jsii)) {
    if (isProjectType(jsii, fqn)) {
      const p = toProjectType(jsii, fqn);
      result.push(p);
    }
  }

  return result.sort((r1, r2) => r1.pjid.localeCompare(r2.pjid));
}

export function readManifest(dir: string) {
  const jsiiFile = path.join(dir, ".jsii");
  if (!fs.existsSync(jsiiFile)) {
    return undefined;
  } // no jsii manifest
  let manifest = JSON.parse(fs.readFileSync(jsiiFile, "utf-8"));

  if (manifest.schema === "jsii/file-redirect") {
    const compressedFile = path.join(dir, manifest.filename);

    if (!fs.existsSync(compressedFile)) {
      throw new Error(`${compressedFile} does not exist.`);
    }

    switch (manifest.compression) {
      case "gzip":
        manifest = JSON.parse(
          unzipSync(fs.readFileSync(compressedFile)).toString(),
        );
        break;
      default:
        throw new Error(
          `Unsupported compression format: ${manifest.compression}`,
        );
    }
  }

  return manifest;
}

/**
 * Resolve all jsii types from @modulesDirs.
 * When a jsii module is found it will recusively list the types from the dependant module as well
 *
 * @param moduleDirs
 * @returns
 */
function discoverJsiiTypes(...moduleDirs: string[]) {
  const jsii: JsiiTypes = {};
  const discoveredManifests: Array<string> = [];

  const discoverJsii = (dir: string) => {
    const manifest = readManifest(dir);

    if (!manifest) {
      return;
    }

    if (discoveredManifests.includes(manifest.fingerprint)) {
      return;
    }
    discoveredManifests.push(manifest.fingerprint);

    for (const [fqn, type] of Object.entries(manifest.types as JsiiTypes)) {
      jsii[fqn] = {
        ...type,
      };
    }

    // Also search recursively in nested project dependencies. If the requested module is an external module
    // this will also end-up in the projen module and add the projen types
    if (manifest.dependencies) {
      for (const dependency of Object.keys(manifest.dependencies)) {
        const nestedDependencyFolder = path.dirname(
          require.resolve(`${dependency}/package.json`, {
            paths: [dir],
          }),
        );

        if (fs.existsSync(nestedDependencyFolder)) {
          discoverJsii(nestedDependencyFolder);
        }
      }
    }
  };

  // read all .jsii manifests from all requested modules and merge
  // them all into a single map of fqn->type.
  for (const dir of [...moduleDirs, PROJEN_MODULE_ROOT]) {
    discoverJsii(dir);

    // Read from scoped packages
    if (dir.includes("@") && fs.lstatSync(dir).isDirectory()) {
      const childDirs = fs.readdirSync(dir).map((file) => path.join(dir, file));
      for (const child of childDirs) {
        discoverJsii(child);
      }
    }
  }

  return jsii;
}

export function resolveProjectType(projectFqn: string): InventoryProjectType {
  return toProjectType(resolveJsiiTypes(projectFqn), projectFqn);
}

/**
 * Reads the jsii types of the module that declares a project type, and of every
 * jsii module it depends on.
 */
export function resolveJsiiTypes(projectFqn: string): JsiiTypes {
  let [moduleName] = projectFqn.split(".");
  if (moduleName === "projen") {
    moduleName = PROJEN_MODULE_ROOT;
  }

  // try picking the manifest. We only need the base folder but this is directly a nice check if we request from a valid jsii package
  const jsiiManifestFile = require.resolve(`${moduleName}/.jsii`, {
    paths: [process.cwd()],
  });

  // Read all jsii types that can be loaded from this project type
  return discoverJsiiTypes(path.dirname(jsiiManifestFile));
}

export function toProjectType(
  jsii: JsiiTypes,
  fqn: string,
): InventoryProjectType {
  if (!isProjectType(jsii, fqn)) {
    throw new Error(
      `Fully qualified name "${fqn}" is not a valid project type.`,
    );
  }

  const typeinfo = jsii[fqn];

  // projen.web.ReactProject -> web.ReactProject
  const typename = fqn.substring(fqn.indexOf(".") + 1);

  // projen.web.ReactProject -> web
  // projen.Project -> projen
  const readmeFileName = typename.includes(".")
    ? typename.split(".", 1)[0]
    : typeinfo.assembly;

  // * [java](https://projen.io/docs/api/java#javaproject-) - Java project.

  const docsurl = `https://projen.io/docs/api/${readmeFileName}#${typename
    .substring(typename.indexOf(".") + 1)
    .toLowerCase()}-`;
  let pjid =
    typeinfo.docs?.custom?.pjid ?? snake(typename).replace(/_project$/, "");
  return {
    moduleName: typeinfo.assembly,
    typename,
    pjid,
    fqn,
    options: discoverOptions(jsii, fqn),
    docs: typeinfo.docs?.summary,
    docsurl,
  } as InventoryProjectType;
}

export function readJsiiManifest(jsiiFqn: string): any {
  let [moduleName] = jsiiFqn.split(".");
  if (moduleName === "projen") {
    moduleName = PROJEN_MODULE_ROOT;
  }

  const jsiiManifestFile = require.resolve(`${moduleName}/.jsii`);
  return JSON.parse(fs.readFileSync(jsiiManifestFile, "utf-8"));
}

function discoverOptions(
  jsii: JsiiTypes,
  fqn: string,
): InventoryProjectOption[] {
  const options: { [name: string]: InventoryProjectOption } = {};
  const params = jsii[fqn]?.initializer?.parameters ?? [];
  const optionsParam = params[0];
  const optionsTypeFqn = optionsParam?.type?.fqn;

  if (
    params.length > 1 ||
    (params.length === 1 && optionsParam?.name !== "options")
  ) {
    throw new Error(
      `constructor for project ${fqn} must have a single "options" argument of a struct type. got ${JSON.stringify(
        params,
      )}`,
    );
  }

  const optionStructs = new Map<string, JsiiType>();
  const overridden = new Set<string>();
  collectOptionStructs(optionsTypeFqn);
  for (const [ofqn, struct] of optionStructs) {
    addOptions(ofqn, struct);
  }

  const opts = Object.values(options);

  return opts.sort((a, b) => a.name.localeCompare(b.name));

  function collectOptionStructs(ofqn?: string) {
    if (!ofqn || optionStructs.has(ofqn)) {
      return;
    }

    const struct = jsii[ofqn];
    if (!struct) {
      throw new Error(`unable to find options type ${ofqn} for project ${fqn}`);
    }

    optionStructs.set(ofqn, struct);
    // A base can also be reached through a sibling before its override.
    for (const prop of struct.properties ?? []) {
      if (prop.overrides) {
        // jsii names only one base even when several supply the same property.
        markOverridden(struct.interfaces ?? [], prop.name);
      }
    }
    for (const ifc of struct.interfaces ?? []) {
      collectOptionStructs(ifc);
    }
  }

  function markOverridden(bases: string[], name: string) {
    for (const base of bases) {
      const member = `${base}.${name}`;
      if (!overridden.has(member)) {
        overridden.add(member);
        markOverridden(jsii[base]?.interfaces ?? [], name);
      }
    }
  }

  function addOptions(ofqn: string, struct: JsiiType) {
    for (const prop of struct.properties ?? []) {
      if (overridden.has(`${ofqn}.${prop.name}`)) {
        continue;
      }
      const propPath = [prop.name];

      // protect against double-booking
      if (prop.name in options) {
        throw new Error(
          `duplicate option "${prop.name}" in ${fqn} (already declared in ${
            options[prop.name].parent
          })`,
        );
      }

      const jsiiType = prop.type?.fqn ? jsii[prop.type.fqn] : undefined;
      const jsiiKind = jsiiType?.kind; // e.g. 'class', 'interface', 'enum'

      const isOptional = prop.optional;
      const defaultValue = sanitizeValue(prop.docs?.default);
      const pjnew = sanitizeValue(prop.docs?.custom?.pjnew);

      // if this is a mandatory option and we have a default value,
      // or the option is tagged to be rendered with an initial value,
      // the value has to be JSON-parsable to the correct type
      const initialValue = getInitialValue(defaultValue, pjnew, isOptional);
      if (initialValue) {
        checkDefaultIsParsable(
          prop.name,
          initialValue,
          jsii,
          prop.type,
          pjnew ? "@pjnew" : "@default",
        );
      }

      options[prop.name] = filterUndefined({
        path: propPath,
        parent: struct.name,
        name: prop.name,
        fqn: prop.type?.fqn,
        docs: prop.docs.summary,
        simpleType: prop.type ? getSimpleTypeName(prop.type) : "unknown",
        type: prop.type,
        kind: jsiiKind,
        jsonLike: prop.type ? isJsonLike(jsii, prop.type) : undefined,
        switch: propPath.map((p) => snake(p).replace(/_/g, "-")).join("-"),
        default: defaultValue,
        initialValue: initialValue,
        optional: isOptional,
        featured: prop.docs?.custom?.featured === "true",
        deprecated: prop.docs.stability === "deprecated" ? true : undefined,
      });
    }
  }
}

function getInitialValue(
  defaultValue?: string,
  pjnew?: string,
  isOptional: boolean = false,
) {
  if (pjnew) {
    return pjnew;
  }

  if (!isOptional) {
    return defaultValue;
  }

  return undefined;
}

function sanitizeValue(val?: string) {
  if (val === "undefined") {
    return undefined;
  }

  return val;
}

function getSimpleTypeName(type: JsiiPropertyType): string {
  if (type?.primitive) {
    return type.primitive; // e.g. 'string', 'boolean', 'number'
  } else if (type?.fqn) {
    return type.fqn.split(".").pop()!; // projen.NodeProjectOptions -> NodeProjectOptions
  } else {
    // any other types such as collection types
    return "unknown";
  }
}

/**
 * Whether a value of this type is serializable into JSON.
 */
function isJsonLike(jsii: JsiiTypes, type: JsiiPropertyType): boolean {
  if (type.primitive) {
    // string, boolean, number, any
    return true;
  } else if (type.fqn) {
    const kind = jsii[type.fqn].kind;
    if (["interface", "enum"].includes(kind)) {
      // not 'class'
      return true;
    }
  } else if (type.collection) {
    return isJsonLike(jsii, type.collection.elementtype);
  }
  return false;
}

function filterUndefined(obj: any) {
  const ret: any = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      ret[k] = v;
    }
  }
  return ret;
}

function isProjectType(jsii: JsiiTypes, fqn: string) {
  const type = jsii[fqn];

  if (!type) {
    throw new Error(
      `Could not find project type with fqn "${fqn}" in  .jsii file.`,
    );
  }

  if (type.kind !== "class") {
    return false;
  }
  if (type.abstract) {
    return false;
  }

  if (type.docs?.deprecated) {
    return false;
  }

  let curr = type;
  while (true) {
    if (curr.fqn === PROJECT_BASE_FQN) {
      return true;
    }

    if (!curr.base) {
      return false;
    }

    curr = jsii[curr.base];
    if (!curr) {
      return false;
    }
  }
}

function isPrimitiveArray({ collection }: JsiiPropertyType) {
  return Boolean(
    collection?.kind === "array" && collection?.elementtype.primitive,
  );
}

function isPrimitiveOrPrimitiveArray(type: JsiiPropertyType) {
  return Boolean(type?.primitive || isPrimitiveArray(type));
}

export function isStructType(jsiiType?: JsiiType) {
  return Boolean(jsiiType?.kind === "interface" && jsiiType?.datatype === true);
}

function checkDefaultIsParsable(
  prop: string,
  value: string,
  jsii: JsiiTypes,
  type: JsiiPropertyType | undefined,
  tag: string,
) {
  // macros are pass-through
  if (value.startsWith("$")) {
    return;
  }

  const isStruct = Boolean(type?.fqn && isStructType(jsii[type.fqn]));

  if (!(type && (isPrimitiveOrPrimitiveArray(type) || isStruct))) {
    throw new Error(
      `Option "${prop}": ${tag} must use primitive types (string, number and boolean), a primitive array, or a struct. type found is: ${JSON.stringify(
        type,
      )}. ` +
        (tag === "@default"
          ? `Remove @default from "${prop}", or make "${prop}" optional.`
          : `Remove @pjnew from "${prop}".`),
    );
  }

  if (isStruct) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(value);
    } catch {
      // Report invalid JSON and non-object values together.
    }
    if (!isObject(parsed)) {
      throw new Error(
        `Option "${prop}": ${tag} must be a JSON object that sets every required property. Found: ${value}.` +
          (tag === "@default"
            ? " Alternatively, make the option optional and use @pjnew."
            : ""),
      );
    }
    checkStructMembers(jsii, type, parsed, prop, tag);
    return;
  }

  try {
    const parsed = JSON.parse(value);

    // Primitive type
    if (typeof parsed === type.primitive) {
      return;
    }

    // Primitive array
    if (Array.isArray(parsed) && isPrimitiveArray(type)) {
      // but empty (which is okay)
      if (parsed.length === 0) {
        return;
      }

      // if first element matches the type, assume it's correct
      if (typeof parsed[0] === type?.collection?.elementtype.primitive) {
        return;
      }
    }

    // Parsed value does not match type
    throw new Error(
      `cannot parse @default value for mandatory option ${prop} as a ${type}: ${parsed}`,
    );
  } catch (e) {
    throw new Error(
      `unable to JSON.parse() value "${value}" specified as @default for mandatory option "${prop}": ${
        (e as any).message
      }`,
    );
  }
}

function checkStructMembers(
  jsii: JsiiTypes,
  type: JsiiPropertyType,
  value: unknown,
  memberPath: string,
  tag: string,
  removable = true,
) {
  const target = type.fqn && jsii[type.fqn];
  // enums, classes and behavioral interfaces
  if (target && !isStructType(target)) {
    throw new Error(
      `Cannot render ${memberPath} of type ${target.fqn} as JSON. ` +
        (removable
          ? `Remove ${memberPath} from the ${tag} value, or remove ${tag}.`
          : `Remove ${tag}.`),
    );
  }

  if (target && !isObject(value)) {
    throw new Error(
      `${memberPath} must be a JSON object. Found: ${JSON.stringify(value)}. ` +
        (removable
          ? `Set ${memberPath} to an object, or remove it from the ${tag} value.`
          : `Set ${memberPath} to an object, or remove ${tag}.`),
    );
  }

  if (value === null || typeof value !== "object") {
    return;
  }

  if (type.collection) {
    for (const [key, item] of Object.entries(value)) {
      checkStructMembers(
        jsii,
        type.collection.elementtype,
        item,
        `${memberPath}[${key}]`,
        tag,
      );
    }
  }

  if (target) {
    const members = structMembers(jsii, target);
    for (const key of Object.keys(value)) {
      if (!members.has(key)) {
        throw new Error(
          `${memberPath} has unknown property "${key}". Remove "${key}" from the ${tag} value.`,
        );
      }
    }
    for (const [name, member] of members) {
      if (Object.prototype.hasOwnProperty.call(value, name)) {
        if (member.type) {
          checkStructMembers(
            jsii,
            member.type,
            (value as Record<string, unknown>)[name],
            `${memberPath}.${name}`,
            tag,
            member.optional ?? false,
          );
        }
      } else if (!member.optional) {
        throw new Error(
          `${memberPath} is missing required property "${name}". Add "${name}" to the ${tag} value, or remove ${tag}.`,
        );
      }
    }
  }
}

type JsiiMember = NonNullable<JsiiType["properties"]>[number];

/**
 * All properties of a struct by name, including the inherited ones.
 */
export function structMembers(
  jsii: JsiiTypes,
  struct: JsiiType,
): Map<string, JsiiMember> {
  const members = new Map<string, JsiiMember>();
  for (const parent of struct.interfaces ?? []) {
    const type = jsii[parent];
    if (type) {
      for (const [name, member] of structMembers(jsii, type)) {
        members.set(name, member);
      }
    }
  }
  for (const member of struct.properties ?? []) {
    members.set(member.name, member);
  }
  return members;
}
