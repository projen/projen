import { types } from "util";
import { Deferred, type IResolveContext } from "./deferred/deferred";
import { isOpaque } from "./deferred/private/opaque";
import { describeType } from "./deferred/private/state";
import type { TokenType } from "./deferred/private/tokens";
import {
  NUMBER_IN_TEXT,
  STRING_TOKEN,
  decodeNumber,
  exactListToken,
  exactStringToken,
  isBrokenNumber,
  lookup,
} from "./deferred/private/tokens";
import type { ResolveOptions, IResolvable } from "./file";

function isResolvable(obj: any): obj is IResolvable {
  return (obj as IResolvable).toJSON !== undefined;
}

/**
 * Resolve a value and everything inside it.
 *
 * @param value the value
 * @param options resolve options
 * @param context the file being written, if any. Deferred values receive it
 * with the document path of the place they sit.
 */
export function resolve(
  value: any,
  options: ResolveOptions = {},
  context?: IResolveContext,
): any {
  return resolveAt(value, options, context, context?.documentPath ?? []);
}

function resolveAt(
  value: any,
  options: ResolveOptions,
  context: IResolveContext | undefined,
  path: string[],
): any {
  const args = options.args ?? [];
  const omitEmpty = options.omitEmpty ?? false;
  const recurse = (v: any, p: string[] = path) =>
    resolveAt(v, options, context, p);

  if (value == null) {
    return value;
  }

  if (typeof value === "string") {
    return resolveString(value, context, path);
  }

  if (typeof value === "number") {
    return resolveNumber(value, context, path);
  }

  if (Deferred.isDeferred(value)) {
    return recurse(value.resolve(contextAt(context, path)));
  }

  // already resolved, and the file knows how to write it (e.g. code)
  if (isOpaque(value)) {
    return value;
  }

  if (isResolvable(value)) {
    const resolved = value.toJSON();
    return recurse(resolved);
  }

  // Special resolution for few JavaScript built-in types
  // that by default would be stringified as empty objects ('{}')
  // as they are missing a `toJSON` implementation.
  switch (true) {
    case types.isRegExp(value):
      if (value.flags) {
        throw new Error(
          "RegExp with flags should be explicitly converted to a string",
        );
      }
      return value.source;

    case types.isSet(value):
      return recurse(Array.from(value));

    case types.isMap(value):
      return recurse(Object.fromEntries(value));

    case types.isBoxedPrimitive(value):
      return recurse(value.valueOf());
  }

  // if value is a function, call it and resolve the result.
  if (typeof value === "function") {
    const resolved = value.apply(undefined, args);
    return recurse(resolved);
  }

  if (typeof value !== "object") {
    return value;
  }

  if (Array.isArray(value)) {
    if (omitEmpty && value.length === 0) {
      return undefined;
    }
    const result = [];
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      const listId =
        typeof item === "string" ? exactListToken(item) : undefined;
      if (listId !== undefined) {
        // a list token: put the items of the list in its place
        const items = resolveToken(listId, context, path);
        if (items !== undefined) {
          result.push(...recurse(items));
        }
        continue;
      }
      result.push(recurse(item, [...path, String(i)]));
    }
    return result.filter((x) => x != null); // filter undefined/null/omitted
  }

  // only allow data types (i.e. objects without constructors)
  if (value.constructor && value.constructor?.name !== "Object") {
    throw new Error(
      `only data types can be resolved. trying to resolve object of type ${value.constructor?.name}`,
    );
  }

  const result: any = {};

  for (const [k, v] of Object.entries(value)) {
    const resolved = recurse(v, [...path, k]);

    // skip undefined values
    if (resolved === undefined) {
      continue;
    }

    result[k] = resolved;
  }

  if (omitEmpty && Object.keys(result).length === 0) {
    return undefined;
  }

  return result;
}

function resolveString(
  value: string,
  context: IResolveContext | undefined,
  path: string[],
): any {
  // the whole string is one token: keep the type of the value
  const exact = exactStringToken(value);
  if (exact !== undefined) {
    return resolveToken(exact, context, path);
  }

  STRING_TOKEN.lastIndex = 0;
  let result = value.replace(STRING_TOKEN, (piece, id) =>
    inText(resolveToken(Number(id), context, path), piece, context, path),
  );

  // number tokens that were turned into text, e.g. `port ${n}`
  NUMBER_IN_TEXT.lastIndex = 0;
  result = result.replace(NUMBER_IN_TEXT, (piece) => {
    const id = decodeNumber(Number(piece));
    if (id === undefined) {
      return piece;
    }
    return inText(resolveToken(id, context, path), piece, context, path);
  });

  return result;
}

function resolveNumber(
  value: number,
  context: IResolveContext | undefined,
  path: string[],
): any {
  const id = decodeNumber(value);
  if (id !== undefined) {
    return resolveToken(id, context, path);
  }
  if (isBrokenNumber(value)) {
    throw new Error(
      `Broken number token${where(context, path)}: ${value}. ` +
        "Math on Token.asNumber() breaks the token; use the DeferredNumber operations instead, e.g. plus() or times().",
    );
  }
  return value;
}

function resolveToken(
  id: number,
  context: IResolveContext | undefined,
  path: string[],
): any {
  const entry = lookup(id);
  if (!entry) {
    throw new Error(`Unknown token ${id}${where(context, path)}`);
  }
  const value = resolve(
    entry.value.resolve(contextAt(context, path)),
    {},
    contextAt(context, path),
  );
  check(entry.type, value, context, path);
  return value;
}

const CHECKS: Record<TokenType, (v: any) => boolean> = {
  string: (v) => typeof v === "string",
  number: (v) => typeof v === "number",
  list: (v) => Array.isArray(v) && v.every((x) => typeof x === "string"),
};

function check(
  type: TokenType,
  value: any,
  context: IResolveContext | undefined,
  path: string[],
) {
  if (value === undefined || CHECKS[type](value)) {
    return;
  }
  const expected = type === "list" ? "a list of strings" : `a ${type}`;
  const got =
    type === "list" && Array.isArray(value)
      ? `a list with ${describeType(value.find((x) => typeof x !== "string"))} items`
      : describeType(value);
  throw new Error(
    `Expected ${expected}${where(context, path)}, got ${got}. Check the Token.as*() cast or the value.`,
  );
}

function inText(
  value: any,
  piece: string,
  context: IResolveContext | undefined,
  path: string[],
): string {
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }
  throw new Error(
    `A token inside text resolved to ${describeType(value)}${where(context, path)}. ` +
      `Only text, numbers and booleans can go inside text (token ${piece}).`,
  );
}

function contextAt(
  context: IResolveContext | undefined,
  path: string[],
): IResolveContext | undefined {
  if (!context) {
    return undefined;
  }
  return {
    project: context.project,
    file: context.file,
    documentPath: path.length > 0 ? path : undefined,
  };
}

function where(context: IResolveContext | undefined, path: string[]) {
  if (!context) {
    return path.length > 0 ? ` at ${path.join(".")}` : "";
  }
  return ` in ${context.file.path}${path.length > 0 ? ` at ${path.join(".")}` : ""}`;
}
