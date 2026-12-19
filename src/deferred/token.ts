import type { IDeferred } from "./deferred";
import { Deferred } from "./deferred";
import { DeferredState } from "./private/state";
import {
  decodeNumber,
  exactListToken,
  hasStringToken,
  listToken,
  numberToken,
  register,
  stringToken,
} from "./private/tokens";

/**
 * Casts a deferred value to a plain `string`, `number` or `string[]`, so it
 * fits a typed field.
 *
 * The result holds a marker that projen swaps for the real value when it
 * writes a file. Don't change the result with string methods or math; use
 * the deferred value's operations instead.
 */
export class Token {
  /**
   * Cast a deferred value to a string.
   *
   * The result can be used inside other strings, e.g. in a task command.
   * The value must resolve to a string, a number or a boolean.
   */
  public static asString(value: IDeferred): string {
    assertCastable(value);
    return stringToken(register(value, "string"));
  }

  /**
   * Cast a deferred value to a number.
   *
   * Math on the result is not safe. `Token.asNumber(x) + 1` is lost without
   * an error; use `x.plus(1)` instead.
   */
  public static asNumber(value: IDeferred): number {
    assertCastable(value);
    return numberToken(register(value, "number"));
  }

  /**
   * Cast a deferred value to a list of strings.
   *
   * The result can be used inside other lists; its items are put in its
   * place.
   */
  public static asStringList(value: IDeferred): string[] {
    assertCastable(value);
    return [listToken(register(value, "list"))];
  }

  /**
   * Checks if a value is, or holds, a deferred value or a token.
   */
  public static isUnresolved(value: any): boolean {
    return isUnresolved(value, new Set());
  }

  private constructor() {}
}

function assertCastable(value: IDeferred) {
  const error = DeferredState.find(value)?.kind?.castError;
  if (error) {
    throw new Error(error);
  }
}

function isUnresolved(value: any, seen: Set<any>): boolean {
  if (value == null) {
    return false;
  }
  switch (typeof value) {
    case "string":
      return hasStringToken(value) || exactListToken(value) !== undefined;
    case "number":
      return decodeNumber(value) !== undefined;
    case "function":
      return true;
    case "object":
      if (seen.has(value)) {
        return false;
      }
      seen.add(value);
      if (Deferred.isDeferred(value) || typeof value.toJSON === "function") {
        return true;
      }
      if (Array.isArray(value)) {
        return value.some((v) => isUnresolved(v, seen));
      }
      return Object.values(value).some((v) => isUnresolved(v, seen));
    default:
      return false;
  }
}
