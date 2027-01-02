import { resolve } from "../../_resolve";
import type { IResolveContext } from "../deferred";

/**
 * Resolve a value and everything inside it, including deferred values and
 * tokens, with the given context.
 */
export function resolveDeep(value: any, context?: IResolveContext): any {
  return resolve(value, {}, context);
}
