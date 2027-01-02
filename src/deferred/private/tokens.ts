import type { IDeferred } from "../deferred";

/**
 * What a token was cast to.
 */
export type TokenType = "string" | "number" | "list";

interface TokenEntry {
  readonly value: IDeferred;
  readonly type: TokenType;
}

const entries = new Array<TokenEntry>();
const ids = new WeakMap<IDeferred, Map<TokenType, number>>();

/**
 * Register a deferred value under a cast and return its id.
 */
export function register(value: IDeferred, type: TokenType): number {
  let byType = ids.get(value);
  if (!byType) {
    byType = new Map();
    ids.set(value, byType);
  }
  let id = byType.get(type);
  if (id === undefined) {
    id = entries.length;
    entries.push({ value, type });
    byType.set(type, id);
  }
  return id;
}

export function lookup(id: number): TokenEntry | undefined {
  return entries[id];
}

// ---------------------------------------------------------------------------
// strings and lists

/** A string token, e.g. `${projen.Token[3]}`. */
export const STRING_TOKEN = /\$\{projen\.Token\[(\d+)\]\}/g;
const EXACT_STRING_TOKEN = /^\$\{projen\.Token\[(\d+)\]\}$/;
const EXACT_LIST_TOKEN = /^#\{projen\.Token\[(\d+)\]\}$/;

/**
 * Text that is left over from a token. Any of it in a written file means a
 * token was changed by a string method or was never resolved.
 */
const TOKEN_PIECE = /projen\.token\[|[$#]\{projen\b/i;

export function stringToken(id: number): string {
  return `\${projen.Token[${id}]}`;
}

export function listToken(id: number): string {
  return `#{projen.Token[${id}]}`;
}

export function exactStringToken(s: string): number | undefined {
  const m = EXACT_STRING_TOKEN.exec(s);
  return m ? Number(m[1]) : undefined;
}

export function exactListToken(s: string): number | undefined {
  const m = EXACT_LIST_TOKEN.exec(s);
  return m ? Number(m[1]) : undefined;
}

export function hasStringToken(s: string): boolean {
  STRING_TOKEN.lastIndex = 0;
  return STRING_TOKEN.test(s);
}

// ---------------------------------------------------------------------------
// numbers
//
// A number token is a double whose high 32 bits are fixed and whose low 32
// bits are the token id. Its value is close to -1.888e+289, far away from any
// number a project would use.

const view = new DataView(new ArrayBuffer(8));
view.setFloat64(0, -1.8881545897087626e289);
const NUMBER_TOKEN_HIGH = view.getUint32(0);

/** Numbers this large are treated as (possibly broken) tokens. */
const NUMBER_TOKEN_RANGE = [1e288, 1e291];

export function numberToken(id: number): number {
  view.setUint32(0, NUMBER_TOKEN_HIGH);
  view.setUint32(4, id);
  return view.getFloat64(0);
}

/**
 * Returns the token id of `n`, or `undefined` if it is not a number token.
 */
export function decodeNumber(n: number): number | undefined {
  if (!Number.isFinite(n)) {
    return undefined;
  }
  view.setFloat64(0, n);
  if (view.getUint32(0) !== NUMBER_TOKEN_HIGH) {
    return undefined;
  }
  const id = view.getUint32(4);
  return lookup(id) ? id : undefined;
}

/**
 * True for numbers close to the token range that are not tokens, for example
 * the result of `Token.asNumber(x) * 2`.
 */
export function isBrokenNumber(n: number): boolean {
  if (decodeNumber(n) !== undefined) {
    return false;
  }
  const abs = Math.abs(n);
  return n < 0 && abs >= NUMBER_TOKEN_RANGE[0] && abs <= NUMBER_TOKEN_RANGE[1];
}

/** A number written as text, as `String(n)` writes token numbers. */
export const NUMBER_IN_TEXT = /-\d(?:\.\d+)?e\+\d{3}/g;

// ---------------------------------------------------------------------------
// checks

/**
 * Returns a short piece of `text` around a left-over token, or `undefined`
 * if `text` has none.
 */
export function findTokenLeftover(text: string): string | undefined {
  const m = TOKEN_PIECE.exec(text);
  if (m) {
    return snippet(text, m.index);
  }
  NUMBER_IN_TEXT.lastIndex = 0;
  for (const n of text.matchAll(NUMBER_IN_TEXT)) {
    const value = Number(n[0]);
    if (decodeNumber(value) !== undefined || isBrokenNumber(value)) {
      return snippet(text, n.index ?? 0);
    }
  }
  return undefined;
}

function snippet(text: string, index: number): string {
  const start = Math.max(0, index - 20);
  return text.slice(start, index + 40).replace(/\s+/g, " ");
}
