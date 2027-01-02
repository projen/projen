import { opaqueSymbol } from "../../deferred/private/opaque";

/**
 * Code that a `JsCode` resolved to. The resolver passes it on untouched, so
 * that it is not mistaken for text, which `JsCode.data()` would quote.
 */
export class RenderedCode {
  public static is(value: any): value is RenderedCode {
    return value instanceof RenderedCode;
  }

  public readonly [opaqueSymbol] = true;

  constructor(public readonly code: string) {}

  public toString(): string {
    return this.code;
  }
}
