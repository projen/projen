import { RESERVED_WORDS } from "./reserved-words";
import type { ModuleType } from "../module-type";

const DEFAULT = "default";
const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

interface ImportEntry {
  readonly module: string;
  /** What is imported; "default" for the default export. */
  readonly name: string;
  /** The alias that was asked for, if any. */
  readonly alias?: string;
  /** The name used in the code. */
  readonly local: string;
}

/**
 * The imports of one file: gives each import a unique local name and
 * renders them as ESM or CommonJS.
 */
export class Imports {
  private entries: ImportEntry[] = [];

  public clear() {
    this.entries = [];
  }

  /**
   * Add an import and return the name to use for it. The same import gives
   * the same name.
   */
  public add(module: string, name?: string, alias?: string): string {
    const importName = name ?? DEFAULT;
    if (!module) {
      throw new Error("An import needs a module name");
    }
    if (importName !== DEFAULT && !IDENTIFIER.test(importName)) {
      throw new Error(`"${importName}" is not a valid import name`);
    }
    if (alias !== undefined && !IDENTIFIER.test(alias)) {
      throw new Error(`"${alias}" is not a valid import alias`);
    }

    const existing = this.entries.find(
      (e) =>
        e.module === module &&
        e.name === importName &&
        (alias === undefined || e.alias === alias),
    );
    if (existing) {
      return existing.local;
    }

    let wanted =
      alias ?? (importName === DEFAULT ? nameFromModule(module) : importName);
    if (RESERVED_WORDS.has(wanted)) {
      wanted = `${wanted}_`;
    }
    const taken = new Set(this.entries.map((e) => e.local));
    let local = wanted;
    for (let i = 1; taken.has(local); i++) {
      local = `${wanted}${i}`;
    }

    this.entries.push({ module, name: importName, alias, local });
    return local;
  }

  /**
   * The import statements, one per module, sorted by module.
   */
  public render(moduleType: ModuleType): string[] {
    const byModule = new Map<string, ImportEntry[]>();
    for (const e of this.entries) {
      byModule.set(e.module, [...(byModule.get(e.module) ?? []), e]);
    }
    return [...byModule.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .flatMap(([module, entries]) => {
        const def = entries.find((e) => e.name === DEFAULT);
        const named = entries
          .filter((e) => e.name !== DEFAULT)
          .sort((a, b) => a.name.localeCompare(b.name));
        const from = JSON.stringify(module);
        if (moduleType._isEsm()) {
          const props = named
            .map((e) =>
              e.local === e.name ? e.name : `${e.name} as ${e.local}`,
            )
            .join(", ");
          const parts = [def?.local, named.length ? `{ ${props} }` : undefined];
          return [`import ${parts.filter(Boolean).join(", ")} from ${from};`];
        }
        const lines: string[] = [];
        if (def) {
          lines.push(`const ${def.local} = require(${from});`);
        }
        if (named.length) {
          const props = named
            .map((e) => (e.local === e.name ? e.name : `${e.name}: ${e.local}`))
            .join(", ");
          lines.push(`const { ${props} } = require(${from});`);
        }
        return lines;
      });
  }
}

/**
 * A name for a default import, e.g. "@scope/my-lib" gives "myLib".
 */
function nameFromModule(module: string): string {
  const last = module
    .split("/")
    .pop()!
    .replace(/^node:/, "");
  const words = last.replace(/\.[cm]?[jt]s$/, "").split(/[^A-Za-z0-9_$]+/);
  const name = words
    .filter(Boolean)
    .map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1)))
    .join("");
  if (!name) {
    return "module_";
  }
  return /^[0-9]/.test(name) ? `_${name}` : name;
}
