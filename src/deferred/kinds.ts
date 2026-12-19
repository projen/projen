import type {
  IBooleanMapper,
  IBooleanProducer,
  IComparator,
  IItemMapper,
  IItemPredicate,
  IListMapper,
  IListProducer,
  INumberMapper,
  INumberProducer,
  IObjectMapper,
  IObjectProducer,
  IStringMapper,
  IStringProducer,
} from "./callbacks";
import type { IDeferred } from "./deferred";
import { Deferred } from "./deferred";
import { resolveDeep } from "./private/resolve-deep";
import type { KindSpec } from "./private/state";
import { DeferredState, describeType } from "./private/state";
import { Token } from "./token";

const STRING: KindSpec = { name: "string", test: (v) => typeof v === "string" };
const NUMBER: KindSpec = { name: "number", test: (v) => typeof v === "number" };
const BOOLEAN: KindSpec = {
  name: "boolean",
  test: (v) => typeof v === "boolean",
};
const LIST: KindSpec = { name: "list", test: (v) => Array.isArray(v) };
const OBJECT: KindSpec = {
  name: "object",
  test: (v) => typeof v === "object" && v !== null && !Array.isArray(v),
};

/**
 * Text that is worked out later.
 */
export class DeferredString extends Deferred {
  protected constructor() {
    super();
    DeferredState.of(this).kind = STRING;
  }

  /**
   * Replace the value.
   */
  public set(value: string): void {
    setValue(this, value);
  }

  /**
   * A part of the text, like `String.slice`.
   */
  public slice(start: number, end?: number): DeferredString {
    return derive(DeferredString, [this, start, end], ([s, a, b]) =>
      s.slice(a, b),
    );
  }

  /**
   * The text in upper case.
   */
  public toUpperCase(): DeferredString {
    return derive(DeferredString, [this], ([s]) => s.toUpperCase());
  }

  /**
   * The text in lower case.
   */
  public toLowerCase(): DeferredString {
    return derive(DeferredString, [this], ([s]) => s.toLowerCase());
  }

  /**
   * The text with every `search` replaced by `replacement`.
   */
  public replaceAll(search: string, replacement: string): DeferredString {
    return derive(DeferredString, [this, search, replacement], ([s, a, b]) =>
      s.split(a).join(b),
    );
  }

  /**
   * The text followed by `parts`.
   */
  public concat(...parts: string[]): DeferredString {
    return derive(DeferredString, [this, ...parts], ([s, ...rest]) =>
      [s, ...rest.map((p) => text(p, "concat"))].join(""),
    );
  }

  /**
   * The text cut at each `separator`.
   */
  public split(separator: string): DeferredList {
    return derive(DeferredList, [this, separator], ([s, sep]) => s.split(sep));
  }

  /**
   * The number of characters.
   */
  public length(): DeferredNumber {
    return derive(DeferredNumber, [this], ([s]) => s.length);
  }

  /**
   * Whether the text starts with `prefix`.
   */
  public startsWith(prefix: string): DeferredBoolean {
    return derive(DeferredBoolean, [this, prefix], ([s, p]) => s.startsWith(p));
  }

  /**
   * Whether the text holds `search`.
   */
  public includes(search: string): DeferredBoolean {
    return derive(DeferredBoolean, [this, search], ([s, p]) => s.includes(p));
  }

  /**
   * Whether the text is the same as `other`.
   */
  public isEqualTo(other: string): DeferredBoolean {
    return derive(DeferredBoolean, [this, other], ([s, o]) => s === o);
  }

  /**
   * The text, or `fallback` if it resolves to `undefined`.
   */
  public orElse(fallback: string): DeferredString {
    return orElse(DeferredString, this, fallback);
  }

  /**
   * The text changed by `mapper`.
   */
  public map(mapper: IStringMapper): DeferredString {
    return derive(DeferredString, [this], ([s]) => mapper.map(s));
  }

  /**
   * Cast to a string token, e.g. for template strings.
   */
  public toString(): string {
    return Token.asString(this);
  }
}

/**
 * A number that is worked out later.
 */
export class DeferredNumber extends Deferred {
  protected constructor() {
    super();
    DeferredState.of(this).kind = NUMBER;
  }

  /**
   * Replace the value.
   */
  public set(value: number): void {
    setValue(this, value);
  }

  /**
   * This number plus `other`.
   */
  public plus(other: number): DeferredNumber {
    return derive(DeferredNumber, [this, other], ([a, b]) => a + b);
  }

  /**
   * This number minus `other`.
   */
  public minus(other: number): DeferredNumber {
    return derive(DeferredNumber, [this, other], ([a, b]) => a - b);
  }

  /**
   * This number times `other`.
   */
  public times(other: number): DeferredNumber {
    return derive(DeferredNumber, [this, other], ([a, b]) => a * b);
  }

  /**
   * The smaller of this number and `other`.
   */
  public min(other: number): DeferredNumber {
    return derive(DeferredNumber, [this, other], ([a, b]) => Math.min(a, b));
  }

  /**
   * The larger of this number and `other`.
   */
  public max(other: number): DeferredNumber {
    return derive(DeferredNumber, [this, other], ([a, b]) => Math.max(a, b));
  }

  /**
   * Whether this number is the same as `other`.
   */
  public isEqualTo(other: number): DeferredBoolean {
    return derive(DeferredBoolean, [this, other], ([a, b]) => a === b);
  }

  /**
   * Whether this number is larger than `other`.
   */
  public greaterThan(other: number): DeferredBoolean {
    return derive(DeferredBoolean, [this, other], ([a, b]) => a > b);
  }

  /**
   * This number as text.
   */
  public format(): DeferredString {
    return derive(DeferredString, [this], ([n]) => String(n));
  }

  /**
   * This number, or `fallback` if it resolves to `undefined`.
   */
  public orElse(fallback: number): DeferredNumber {
    return orElse(DeferredNumber, this, fallback);
  }

  /**
   * This number changed by `mapper`.
   */
  public map(mapper: INumberMapper): DeferredNumber {
    return derive(DeferredNumber, [this], ([n]) => mapper.map(n));
  }

  /**
   * Cast to a string token of this number as text.
   */
  public toString(): string {
    return Token.asString(this.format());
  }
}

/**
 * `true` or `false`, worked out later.
 */
export class DeferredBoolean extends Deferred {
  protected constructor() {
    super();
    DeferredState.of(this).kind = BOOLEAN;
  }

  /**
   * Replace the value.
   */
  public set(value: boolean): void {
    setValue(this, value);
  }

  /**
   * True if this and all `others` are true.
   */
  public allOf(...others: DeferredBoolean[]): DeferredBoolean {
    return derive(DeferredBoolean, [this, ...others], (values) =>
      values.some((v) => v === undefined)
        ? undefined
        : values.every((v) => v === true),
    );
  }

  /**
   * True if this or any of `others` is true.
   */
  public anyOf(...others: DeferredBoolean[]): DeferredBoolean {
    return derive(DeferredBoolean, [this, ...others], (values) =>
      values.some((v) => v === undefined)
        ? undefined
        : values.some((v) => v === true),
    );
  }

  /**
   * The opposite value.
   */
  public negate(): DeferredBoolean {
    return derive(DeferredBoolean, [this], ([b]) => !b);
  }

  /**
   * `whenTrue` if this is true, else `whenFalse`.
   */
  public choose(whenTrue: any, whenFalse: any): IDeferred {
    return derive(DeferredAny, [this, whenTrue, whenFalse], ([b, t, f]) =>
      b ? t : f,
    );
  }

  /**
   * This value, or `fallback` if it resolves to `undefined`.
   */
  public orElse(fallback: boolean): DeferredBoolean {
    return orElse(DeferredBoolean, this, fallback);
  }

  /**
   * This value changed by `mapper`.
   */
  public map(mapper: IBooleanMapper): DeferredBoolean {
    return derive(DeferredBoolean, [this], ([b]) => mapper.map(b));
  }

  /**
   * Cast to a string token of `"true"` or `"false"`.
   */
  public toString(): string {
    return Token.asString(
      derive(DeferredString, [this], ([b]) => String(b)) as DeferredString,
    );
  }
}

/**
 * A list that is worked out later.
 */
export class DeferredList extends Deferred {
  protected constructor() {
    super();
    DeferredState.of(this).kind = LIST;
  }

  /**
   * Replace the list.
   */
  public set(items: any[]): void {
    setValue(this, items);
  }

  /**
   * Add items at the end.
   */
  public push(...items: any[]): void {
    DeferredState.of(this).addChange((v, ctx) => [
      ...(v ?? []),
      ...resolveDeep(items, ctx),
    ]);
  }

  /**
   * Take out every item equal to `item`.
   */
  public remove(item: any): void {
    DeferredState.of(this).addChange((v, ctx) => {
      const k = itemKey(resolveDeep(item, ctx));
      return v?.filter((x: any) => itemKey(x) !== k);
    });
  }

  /**
   * Make the list empty.
   */
  public clear(): void {
    setValue(this, []);
  }

  /**
   * The items `predicate` keeps.
   */
  public filter(predicate: IItemPredicate): DeferredList {
    return derive(DeferredList, [this], ([l]) =>
      l.filter((x: any) => predicate.test(x)),
    );
  }

  /**
   * The items in order. Without a comparator, items are sorted as text.
   */
  public sort(comparator?: IComparator): DeferredList {
    return derive(DeferredList, [this], ([l]) =>
      comparator
        ? [...l].sort((a, b) => comparator.compare(a, b))
        : [...l].sort(),
    );
  }

  /**
   * The items without repeats. The first of each is kept.
   */
  public unique(): DeferredList {
    return derive(DeferredList, [this], ([l]) => {
      const seen = new Set<string>();
      return l.filter((x: any) => {
        const k = itemKey(x);
        if (seen.has(k)) {
          return false;
        }
        seen.add(k);
        return true;
      });
    });
  }

  /**
   * Each item changed by `mapper`.
   */
  public mapItems(mapper: IItemMapper): DeferredList {
    return derive(DeferredList, [this], ([l]) =>
      l.map((x: any) => mapper.map(x)),
    );
  }

  /**
   * The items followed by the items of each of `lists`.
   */
  public concat(...lists: any[]): DeferredList {
    return derive(DeferredList, [this, ...lists], ([l, ...rest]) => [
      ...l,
      ...rest.flatMap((x) => {
        if (x === undefined) {
          return [];
        }
        if (!Array.isArray(x)) {
          throw new Error(
            `DeferredList.concat() takes lists, got ${describeType(x)}`,
          );
        }
        return x;
      }),
    ]);
  }

  /**
   * The items as text, with `separator` between them.
   *
   * @param separator @default ","
   */
  public join(separator?: string): DeferredString {
    return derive(DeferredString, [this, separator], ([l, sep]) =>
      l.map((x: any) => text(x, "join")).join(sep ?? ","),
    );
  }

  /**
   * The number of items.
   */
  public size(): DeferredNumber {
    return derive(DeferredNumber, [this], ([l]) => l.length);
  }

  /**
   * Whether the list holds an item equal to `item`.
   */
  public includes(item: any): DeferredBoolean {
    return derive(DeferredBoolean, [this, item], ([l, i]) => {
      const k = itemKey(i);
      return l.some((x: any) => itemKey(x) === k);
    });
  }

  /**
   * The list, or `undefined` if it is empty. An `undefined` value is left
   * out of the file.
   */
  public omitIfEmpty(): DeferredList {
    return derive(DeferredList, [this], ([l]) =>
      l.length === 0 ? undefined : l,
    );
  }

  /**
   * The list, or `fallback` if it resolves to `undefined`.
   */
  public orElse(fallback: any[]): DeferredList {
    return orElse(DeferredList, this, fallback);
  }

  /**
   * The list changed by `mapper`.
   */
  public map(mapper: IListMapper): DeferredList {
    return derive(DeferredList, [this], ([l]) => mapper.map(l));
  }
}

/**
 * An object with string keys that is worked out later.
 *
 * Keys whose value resolves to `undefined` are left out.
 */
export class DeferredObject extends Deferred {
  protected constructor() {
    super();
    DeferredState.of(this).kind = OBJECT;
  }

  /**
   * Replace the object.
   */
  public set(value: { [key: string]: any }): void {
    setValue(this, value);
  }

  /**
   * Set one key.
   */
  public put(key: string, value: any): void {
    DeferredState.of(this).addChange((v, ctx) => {
      const result = { ...(v ?? {}) };
      const resolved = resolveDeep(value, ctx);
      if (resolved === undefined) {
        delete result[key];
      } else {
        result[key] = resolved;
      }
      return result;
    });
  }

  /**
   * Take out one key.
   */
  public remove(key: string): void {
    DeferredState.of(this).addChange((v) => {
      if (v === undefined) {
        return v;
      }
      const result = { ...v };
      delete result[key];
      return result;
    });
  }

  /**
   * Make the object empty.
   */
  public clear(): void {
    setValue(this, {});
  }

  /**
   * The value of `key`, which must be a string.
   */
  public getString(key: string): DeferredString {
    return derive(DeferredString, [this], ([o]) => o[key]);
  }

  /**
   * The value of `key`, which must be a number.
   */
  public getNumber(key: string): DeferredNumber {
    return derive(DeferredNumber, [this], ([o]) => o[key]);
  }

  /**
   * The value of `key`, which must be a boolean.
   */
  public getBoolean(key: string): DeferredBoolean {
    return derive(DeferredBoolean, [this], ([o]) => o[key]);
  }

  /**
   * The value of `key`, which must be a list.
   */
  public getList(key: string): DeferredList {
    return derive(DeferredList, [this], ([o]) => o[key]);
  }

  /**
   * The value of `key`, which must be an object.
   */
  public getObject(key: string): DeferredObject {
    return derive(DeferredObject, [this], ([o]) => o[key]);
  }

  /**
   * The keys of this object and of `other`. Keys of `other` win. Only the
   * top level is merged.
   */
  public merge(other: any): DeferredObject {
    return derive(DeferredObject, [this, other], ([a, b]) => {
      if (b !== undefined && !OBJECT.test(b)) {
        throw new Error(
          `DeferredObject.merge() takes an object, got ${describeType(b)}`,
        );
      }
      return { ...a, ...b };
    });
  }

  /**
   * Whether `key` is set. A key whose value resolves to `undefined` is not
   * set, the same as in the written file.
   */
  public hasKey(key: string): DeferredBoolean {
    return derive(DeferredBoolean, [this], ([o]) => o[key] !== undefined);
  }

  /**
   * The object, or `undefined` if it has no keys. An `undefined` value is
   * left out of the file.
   */
  public omitIfEmpty(): DeferredObject {
    return derive(DeferredObject, [this], ([o]) =>
      Object.keys(o).length === 0 ? undefined : o,
    );
  }

  /**
   * The object, or `fallback` if it resolves to `undefined`.
   */
  public orElse(fallback: { [key: string]: any }): DeferredObject {
    return orElse(DeferredObject, this, fallback);
  }

  /**
   * The object changed by `mapper`.
   */
  public map(mapper: IObjectMapper): DeferredObject {
    return derive(DeferredObject, [this], ([o]) => mapper.map(o));
  }
}

/**
 * A value of any kind. Only returned as `IDeferred`.
 */
class DeferredAny extends Deferred {
  public constructor() {
    super();
  }
}

/**
 * Creates deferred values.
 *
 * Every deferred value can change until it is resolved. projen resolves it
 * when it writes a file, or you call `resolve()`.
 *
 * @example
 * const keywords = Defer.list(["cdk"]);
 * project.package.addField("keywords", keywords.unique().sort());
 * keywords.push("aws");
 */
export class Defer {
  /**
   * A string. Also turns a token string back into a `DeferredString`.
   *
   * @param value @default undefined
   */
  public static string(value?: string): DeferredString {
    return fromValue(DeferredString, value);
  }

  /**
   * A number. Also turns a number token back into a `DeferredNumber`.
   *
   * @param value @default undefined
   */
  public static number(value?: number): DeferredNumber {
    return fromValue(DeferredNumber, value);
  }

  /**
   * A boolean.
   *
   * Named `bool` because `boolean` is a reserved word in Java.
   *
   * @param value @default undefined
   */
  public static bool(value?: boolean): DeferredBoolean {
    return fromValue(DeferredBoolean, value);
  }

  /**
   * A list. Also turns a list token back into a `DeferredList`.
   *
   * @param items @default []
   */
  public static list(items?: any[]): DeferredList {
    return fromValue(DeferredList, items ?? []);
  }

  /**
   * An object.
   *
   * @param value @default {}
   */
  public static object(value?: { [key: string]: any }): DeferredObject {
    return fromValue(DeferredObject, value ?? {});
  }

  /**
   * A string from `producer`. The producer runs once, when the value is
   * first resolved.
   */
  public static stringFrom(producer: IStringProducer): DeferredString {
    return fromProducer(DeferredString, () => producer.produce());
  }

  /**
   * A number from `producer`. The producer runs once, when the value is
   * first resolved.
   */
  public static numberFrom(producer: INumberProducer): DeferredNumber {
    return fromProducer(DeferredNumber, () => producer.produce());
  }

  /**
   * A boolean from `producer`. The producer runs once, when the value is
   * first resolved.
   */
  public static boolFrom(producer: IBooleanProducer): DeferredBoolean {
    return fromProducer(DeferredBoolean, () => producer.produce());
  }

  /**
   * A list from `producer`. The producer runs once, when the value is first
   * resolved.
   */
  public static listFrom(producer: IListProducer): DeferredList {
    return fromProducer(DeferredList, () => producer.produce());
  }

  /**
   * An object from `producer`. The producer runs once, when the value is
   * first resolved.
   */
  public static objectFrom(producer: IObjectProducer): DeferredObject {
    return fromProducer(DeferredObject, () => producer.produce());
  }

  /**
   * Text built from a template. `{0}` is replaced by the first of `args`,
   * `{1}` by the second, and so on. Args may be deferred values or tokens.
   *
   * @example Defer.format("{0}@{1}", [name, version])
   */
  public static format(template: string, args: any[]): DeferredString {
    return derive(
      DeferredString,
      [template, ...args],
      ([t, ...values]) =>
        t.replace(/\{(\d+)\}/g, (_: string, i: string) => {
          const index = Number(i);
          if (index >= values.length) {
            throw new Error(
              `Defer.format(): template "${t}" uses {${index}}, but only ${values.length} args were given`,
            );
          }
          return text(values[index], "Defer.format()");
        }),
      false,
    );
  }

  private constructor() {}
}

// ---------------------------------------------------------------------------
// helpers

type Kind<T> = { prototype: T };

function create<T extends Deferred>(kind: Kind<T>): T {
  return new (kind as any)();
}

function fromValue<T extends Deferred>(kind: Kind<T>, value: any): T {
  const d = create(kind);
  DeferredState.of(d).setSource({ type: "value", value });
  return d;
}

function fromProducer<T extends Deferred>(
  kind: Kind<T>,
  produce: () => any,
): T {
  const d = create(kind);
  DeferredState.of(d).setSource({ type: "producer", produce });
  return d;
}

function derive<T extends Deferred>(
  kind: Kind<T>,
  inputs: any[],
  fn: (values: any[]) => any,
  skipUndefined = true,
): T {
  const d = create(kind);
  DeferredState.of(d).setSource({
    type: "derived",
    inputs,
    fn,
    skipUndefined,
  });
  return d;
}

function orElse<T extends Deferred>(
  kind: Kind<T>,
  source: Deferred,
  fallback: any,
): T {
  return derive(kind, [source, fallback], ([v, f]) => v ?? f, false);
}

function setValue(d: Deferred, value: any) {
  DeferredState.of(d).setSource({ type: "value", value });
}

/**
 * A key that is the same for equal items.
 */
function itemKey(value: any): string {
  return JSON.stringify(value) ?? "undefined";
}

/**
 * A value that is put inside text.
 */
function text(value: any, where: string): string {
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }
  throw new Error(
    `${where} can only put text, numbers and booleans inside text, got ${describeType(value)}`,
  );
}
