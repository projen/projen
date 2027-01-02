import type { IResolveContext } from "../deferred";
import { resolveDeep } from "./resolve-deep";

/**
 * Marks objects created by the `Deferred` base class.
 */
export const isDeferredSymbol = Symbol.for("projen.Deferred");

/**
 * What a value is worked out from.
 */
export type Source =
  | { readonly type: "value"; readonly value: any }
  | {
      readonly type: "producer";
      readonly produce: () => any;
      done?: boolean;
      result?: any;
    }
  | {
      readonly type: "derived";
      readonly inputs: any[];
      readonly fn: (values: any[]) => any;
      /** Skip `fn` and give `undefined` when the first input is `undefined`. */
      readonly skipUndefined: boolean;
    };

/**
 * A change to apply after the source is worked out.
 */
export type Change = (value: any, context?: IResolveContext) => any;

/**
 * The kind a value must resolve to.
 */
export interface KindSpec {
  /** Name used in messages, e.g. "string" or "list". */
  readonly name: string;
  /** Returns true if `value` is of this kind. `undefined` is always allowed. */
  readonly test: (value: any) => boolean;
  /**
   * Set to stop casts to `string`, `number` and `string[]`. Holds the error
   * message. For values that must not leak into plain data.
   */
  readonly castError?: string;
}

const states = new WeakMap<object, DeferredState>();

/**
 * Values being resolved right now, to find values that depend on themselves.
 */
const resolving: DeferredState[] = [];

/**
 * The hidden state behind every deferred value.
 *
 * Kept out of the public classes so jsii does not see it.
 */
export class DeferredState {
  public static attach(owner: object, className: string): DeferredState {
    const state = new DeferredState(className);
    states.set(owner, state);
    return state;
  }

  public static find(owner: object): DeferredState | undefined {
    return states.get(owner);
  }

  public static of(owner: object): DeferredState {
    const state = states.get(owner);
    if (!state) {
      throw new Error("Not a deferred value");
    }
    return state;
  }

  public kind?: KindSpec;
  private source: Source = { type: "value", value: undefined };
  private changes: Change[] = [];
  private lockedAt?: string;

  private constructor(public readonly className: string) {}

  /**
   * Replace the source and drop all changes.
   */
  public setSource(source: Source) {
    this.assertNotLocked();
    this.source = source;
    this.changes = [];
  }

  /**
   * Add a change that runs after the source is worked out.
   */
  public addChange(change: Change) {
    this.assertNotLocked();
    this.changes.push(change);
  }

  public get locked(): boolean {
    return this.lockedAt !== undefined;
  }

  public resolve(context?: IResolveContext): any {
    if (resolving.includes(this)) {
      const chain = [...resolving.slice(resolving.indexOf(this)), this]
        .map((s) => s.className)
        .join(" -> ");
      throw new Error(`Deferred value depends on itself: ${chain}`);
    }

    resolving.push(this);
    try {
      if (this.lockedAt === undefined) {
        this.lockedAt = describeWhere(context) ?? captureCallSite();
      }

      let value = this.resolveSource(context);
      for (const change of this.changes) {
        value = change(value, context);
      }

      if (value !== undefined && this.kind && !this.kind.test(value)) {
        const where = describeWhere(context);
        throw new Error(
          `Expected a ${this.kind.name}, got ${describeType(value)}${where ? ` (${where})` : ""}`,
        );
      }

      return value;
    } finally {
      resolving.pop();
    }
  }

  private resolveSource(context?: IResolveContext): any {
    const source = this.source;
    switch (source.type) {
      case "value":
        return resolveDeep(source.value, context);

      case "producer":
        // A producer counts as input: it runs once and its result is kept.
        if (!source.done) {
          source.result = source.produce();
          source.done = true;
        }
        return resolveDeep(source.result, context);

      case "derived":
        const values = source.inputs.map((input) =>
          resolveDeep(input, context),
        );
        if (source.skipUndefined && values[0] === undefined) {
          return undefined;
        }
        return source.fn(values);
    }
  }

  private assertNotLocked() {
    if (this.lockedAt !== undefined) {
      const name = this.kind?.name ?? "value";
      throw new Error(
        `Can't change this ${name}: it was already resolved (${this.lockedAt}). ` +
          "Change it before it is resolved, for example in preSynthesize().",
      );
    }
  }
}

/**
 * Describe where a value is written, from the resolve context.
 */
export function describeWhere(context?: IResolveContext): string | undefined {
  if (!context) {
    return undefined;
  }
  const path = context.documentPath?.length
    ? ` at ${context.documentPath.join(".")}`
    : "";
  return `for ${context.file.path}${path}`;
}

/**
 * Name the type of a value for messages.
 */
export function describeType(value: any): string {
  if (value === null) {
    return "null";
  }
  if (Array.isArray(value)) {
    return "list";
  }
  return typeof value;
}

/**
 * The first stack frame outside of projen's deferred value code.
 */
function captureCallSite(): string {
  const stack = new Error().stack?.split("\n").slice(1) ?? [];
  const frame = stack.find(
    (line) =>
      !/[\\/](deferred|_resolve)[\\/.]/.test(line) &&
      !line.includes("node:internal") &&
      !line.includes("node_modules"),
  );
  return frame ? `resolved ${frame.trim()}` : "resolved earlier";
}
