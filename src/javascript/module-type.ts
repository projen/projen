/**
 * How a JavaScript file loads and shares code.
 */
export class ModuleType {
  /**
   * CommonJS: `require()` and `module.exports`.
   */
  public static readonly COMMON_JS = new ModuleType("commonjs");

  /**
   * ECMAScript modules: `import` and `export`.
   */
  public static readonly ESM = new ModuleType("module");

  private constructor(private readonly type: "commonjs" | "module") {}

  /**
   * Whether this is ESM.
   *
   * @internal
   */
  public _isEsm(): boolean {
    return this.type === "module";
  }
}
