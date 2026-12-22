const languages = new Map<string, CodeLanguage>();

/**
 * A language that code in a file is written in.
 */
export class CodeLanguage {
  /**
   * JavaScript, including its module systems (ESM and CommonJS).
   */
  public static readonly JAVASCRIPT = CodeLanguage.of("javascript");

  /**
   * A language by name, e.g. `"python"`. The same name gives the same
   * language, and names are not case sensitive.
   */
  public static of(name: string): CodeLanguage {
    const key = name.trim().toLowerCase();
    if (!key) {
      throw new Error("A code language needs a name");
    }
    let language = languages.get(key);
    if (!language) {
      language = new CodeLanguage(key);
      languages.set(key, language);
    }
    return language;
  }

  private constructor(
    /**
     * The name of the language, in lower case.
     */
    public readonly name: string,
  ) {}

  /**
   * The name of the language.
   */
  public toString(): string {
    return this.name;
  }
}

/**
 * A file that holds code, and tracks what the code needs from the file.
 *
 * Deferred values that write code, such as `JsCode`, look at
 * `IResolveContext.file`. They only resolve in a file that implements this
 * interface for their language.
 */
export interface ICodeFile {
  /**
   * The language the file is written in.
   */
  readonly codeLanguage: CodeLanguage;

  /**
   * Make sure the file imports something and return the name to use for it
   * in the code.
   *
   * The same import always gives the same name, so it is safe to call this
   * more than once. The name can differ from the one asked for, to avoid a
   * clash with another import or a reserved word.
   *
   * @param module The module to import from, e.g. `"node:path"`.
   * @param name What to import. Leave it out for the default export.
   * @param alias The name to use in the code.
   * @default - the import name, or a name made from the module
   */
  addImport(module: string, name?: string, alias?: string): string;
}
