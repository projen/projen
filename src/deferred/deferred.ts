import type { FileBase } from "../file";
import type { Project } from "../project";
import { DeferredState, isDeferredSymbol } from "./private/state";
import { Token } from "./token";

/**
 * A value that is worked out later.
 *
 * Anything that implements this interface can be used in file data. projen
 * calls `resolve()` with a context when it writes a file.
 */
export interface IDeferred {
  /**
   * Work out the final value and lock the inputs it read.
   *
   * projen passes a context when it writes a file. User code and producers
   * call it without one.
   *
   * The returned value may contain other deferred values or tokens. They are
   * resolved too.
   *
   * @param context Details about the file being written, if any.
   */
  resolve(context?: IResolveContext): any;
}

/**
 * Details about where a deferred value is being written.
 */
export interface IResolveContext {
  /**
   * The project that owns the file being written.
   */
  readonly project: Project;

  /**
   * The file being written.
   */
  readonly file: FileBase;

  /**
   * Where in the document the value sits, e.g. `["scripts", "build"]`.
   *
   * Only set in structured files such as JSON, YAML or TOML.
   *
   * @default - not a structured file
   */
  readonly documentPath?: string[];
}

/**
 * Base class of all deferred value kinds.
 *
 * Use the `Defer` class to create deferred values.
 */
export abstract class Deferred implements IDeferred {
  /**
   * Checks if `x` is a deferred value.
   */
  public static isDeferred(x: any): x is IDeferred {
    if (x == null || typeof x !== "object") {
      return false;
    }
    if (isDeferredSymbol in x) {
      return true;
    }
    // Objects implemented in other jsii languages and class instances that
    // implement `IDeferred`. Plain object literals are treated as data, so a
    // data key named "resolve" keeps working as before.
    return (
      typeof x.resolve === "function" &&
      Object.getPrototypeOf(x) !== Object.prototype &&
      Object.getPrototypeOf(x) !== null
    );
  }

  protected constructor() {
    Object.defineProperty(this, isDeferredSymbol, { value: true });
    DeferredState.attach(this, this.constructor.name);
  }

  /**
   * Work out the final value and lock the inputs it read.
   *
   * After this, changing any input this value read throws an error.
   *
   * @param context Details about the file being written, if any.
   */
  public resolve(context?: IResolveContext): any {
    return DeferredState.of(this).resolve(context);
  }

  /**
   * Cast to a string token, e.g. for template strings.
   *
   * The value must resolve to a string, a number or a boolean.
   */
  public toString(): string {
    return Token.asString(this);
  }

  /**
   * Deferred values can't be turned into JSON directly. Throws an error.
   */
  public toJSON(): any {
    throw new Error(
      `${this.constructor.name} can't be turned into JSON directly. Use it in file data, or call resolve().`,
    );
  }
}
