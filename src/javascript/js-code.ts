import { resolve } from "../_resolve";
import { CodeLanguage } from "../code-file";
import type { ICodeFile } from "../code-file";
import { Deferred } from "../deferred/deferred";
import type { IResolveContext } from "../deferred/deferred";
import { RenderedCode } from "./private/rendered-code";
import { DeferredState, describeType } from "../deferred/private/state";

type Render = (file: ICodeFile, context: IResolveContext) => string;

/**
 * JavaScript code that is written as it is, not as a quoted string.
 *
 * It resolves only in a file that implements `ICodeFile` for JavaScript,
 * such as `JsModuleFile`. Code that needs an import asks the file for it, so
 * the same code can be used more than once.
 *
 * Code can't be turned into a string with `Token.asString()` or a template
 * string, because the text would lose its imports. Use `JsCode.concat()`.
 *
 * @example
 * const join = JsCode.importFrom("node:path", "join");
 * JsCode.concat(join, "(__dirname, 'a')");
 */
export class JsCode extends Deferred {
  /**
   * Code written exactly as given. It may hold tokens.
   */
  public static literal(text: string): JsCode {
    return JsCode.concat(text);
  }

  /**
   * A reference to something imported from a module.
   *
   * It resolves to the name the file gives the import. Importing the same
   * thing again gives the same name.
   *
   * @param module The module to import from, e.g. `"node:path"`.
   * @param name What to import. Leave it out for the default export.
   * @param alias The name to use in the code, if the file can.
   * @default - the import name, or a name made from the module
   */
  public static importFrom(
    module: string,
    name?: string,
    alias?: string,
  ): JsCode {
    return new JsCode((file) => file.addImport(module, name, alias));
  }

  /**
   * Code made of several parts, written one after the other.
   *
   * @param parts Text (written as code), numbers, `JsCode` and tokens.
   */
  public static concat(...parts: any[]): JsCode {
    return new JsCode((_file, context) =>
      parts
        .map((part) => {
          const value = resolve(part, {}, context);
          if (RenderedCode.is(value)) {
            return value.code;
          }
          if (typeof value === "string" || typeof value === "number") {
            return String(value);
          }
          throw new Error(
            `JsCode.concat() takes text, numbers and code, got ${describeType(value)}`,
          );
        })
        .join(""),
    );
  }

  /**
   * Data written as a JavaScript literal. It may hold `JsCode` anywhere,
   * and deferred values and tokens.
   *
   * Strings are quoted, `JsCode` is not. Without this, code inside data
   * would be written as a quoted string.
   *
   * @example
   * JsCode.data({ plugins: [JsCode.importFrom("my-plugin")], root: true });
   */
  public static data(value: any): JsCode {
    return new JsCode((_file, context) =>
      writeData(resolve(value, {}, context), 0),
    );
  }

  private constructor(private readonly render: Render) {
    super();
    DeferredState.of(this).kind = {
      name: "JavaScript code",
      test: () => true,
      castError:
        "JavaScript code can't be turned into a string, because the text would lose its imports. " +
        "Use JsCode.concat() to join code, or JsCode.data() to put it in data.",
    };
  }

  /**
   * Write the code for the file it is used in.
   *
   * Throws without a context, and in files that don't hold JavaScript.
   *
   * @param context Details about the file being written.
   */
  public resolve(context?: IResolveContext): any {
    if (!context) {
      throw new Error(
        "JavaScript code can only be resolved while a file is written, and resolve() was called without a file",
      );
    }
    return new RenderedCode(this.render(codeFileOf(context), context));
  }
}

function codeFileOf(context: IResolveContext): ICodeFile {
  const file: any = context.file;
  const language = file.codeLanguage;
  if (typeof file.addImport !== "function" || !language) {
    throw new Error(
      `JavaScript code can't be written to ${context.file.path} (a ${context.file.constructor.name} can't hold code)`,
    );
  }
  if (language.name !== CodeLanguage.JAVASCRIPT.name) {
    throw new Error(
      `JavaScript code can't be written to ${context.file.path} (it holds ${language.name} code)`,
    );
  }
  return file;
}

/**
 * Write resolved data as a JavaScript literal. Code is written as it is.
 */
function writeData(value: any, depth: number): string {
  const indent = (n: number) => "  ".repeat(n);
  if (RenderedCode.is(value)) {
    // continue the indentation of lines after the first
    return value.code.split("\n").join(`\n${indent(depth)}`);
  }
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }
    const items = value.map((v) => indent(depth + 1) + writeData(v, depth + 1));
    return `[\n${items.join(",\n")},\n${indent(depth)}]`;
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value);
    if (entries.length === 0) {
      return "{}";
    }
    const props = entries.map(
      ([k, v]) =>
        `${indent(depth + 1)}${JSON.stringify(k)}: ${writeData(v, depth + 1)}`,
    );
    return `{\n${props.join(",\n")},\n${indent(depth)}}`;
  }
  return value === undefined ? "undefined" : JSON.stringify(value);
}
