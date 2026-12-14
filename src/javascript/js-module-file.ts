import type { IConstruct } from "constructs";
import { CodeLanguage } from "../code-file";
import type { ICodeFile } from "../code-file";
import type { FileBaseOptions, IResolver } from "../file";
import { FileBase } from "../file";
import { JsCode } from "./js-code";
import { ModuleType } from "./module-type";
import { Imports } from "./private/imports";

/**
 * Options for `JsModuleFile`.
 */
export interface JsModuleFileOptions extends FileBaseOptions {
  /**
   * ESM or CommonJS. Decides how imports and the default export are written.
   *
   * The file name is not changed. Pick one that fits, e.g. `.mjs` or `.cjs`.
   *
   * @default ModuleType.ESM
   */
  readonly moduleType?: ModuleType;

  /**
   * The value the module exports as default.
   *
   * It is written as a JavaScript literal and may hold `JsCode`, deferred
   * values and tokens. `export default` for ESM and `module.exports =` for
   * CommonJS.
   *
   * @default - no export
   */
  readonly defaultExport?: any;

  /**
   * Code to write before the export, one statement each.
   *
   * Text is written as code. It may also be `JsCode`.
   *
   * @default []
   */
  readonly statements?: any[];
}

/**
 * A JavaScript module that is generated from code values.
 *
 * Imports used by `JsCode` in the file are collected and written at the top.
 */
export class JsModuleFile extends FileBase implements ICodeFile {
  public readonly codeLanguage = CodeLanguage.JAVASCRIPT;

  private readonly moduleType: ModuleType;
  private readonly imports = new Imports();
  private readonly statements: any[];
  private defaultExport?: any;

  constructor(
    scope: IConstruct,
    filePath: string,
    options: JsModuleFileOptions = {},
  ) {
    super(scope, filePath, options);
    this.moduleType = options.moduleType ?? ModuleType.ESM;
    this.statements = [...(options.statements ?? [])];
    this.defaultExport = options.defaultExport;
  }

  /**
   * Add a statement before the export.
   *
   * @param code Text (written as code) or `JsCode`.
   */
  public addStatement(code: any): void {
    this.statements.push(code);
  }

  /**
   * Set the default export.
   *
   * @param value Data, which may hold `JsCode`.
   */
  public exportDefault(value: any): void {
    this.defaultExport = value;
  }

  public addImport(module: string, name?: string, alias?: string): string {
    return this.imports.add(module, name, alias);
  }

  protected synthesizeContent(resolver: IResolver): string {
    // the body is written first, because it collects the imports
    this.imports.clear();
    const body = this.statements.map((s) =>
      String(resolver.resolve(JsCode.concat(s))),
    );
    if (this.defaultExport !== undefined) {
      const data = String(resolver.resolve(JsCode.data(this.defaultExport)));
      body.push(
        this.moduleType._isEsm()
          ? `export default ${data};`
          : `module.exports = ${data};`,
      );
    }

    const imports = this.imports.render(this.moduleType);
    const marker = this.marker ? [`// ${this.marker}`, ""] : [];
    const sections = [imports.join("\n"), body.join("\n\n")].filter(Boolean);
    return [...marker, sections.join("\n\n"), ""].join("\n");
  }
}
