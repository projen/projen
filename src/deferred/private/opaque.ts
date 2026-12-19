/**
 * Marks a resolved value that the resolver must leave as it is, because the
 * file that receives it knows how to write it.
 */
export const opaqueSymbol = Symbol.for("projen.OpaqueValue");

export function isOpaque(value: any): boolean {
  return value != null && typeof value === "object" && opaqueSymbol in value;
}
