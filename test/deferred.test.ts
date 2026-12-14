import { synthSnapshot, TestProject } from "./util";
import type { IDeferred, IResolveContext } from "../src";
import { Defer, DeferredString, JsonFile, TextFile, Token } from "../src";

function json(obj: any, path = "out.json") {
  const project = new TestProject();
  new JsonFile(project, path, { obj, marker: false });
  return synthSnapshot(project)[path];
}

describe("creating values", () => {
  test("plain values", () => {
    expect(Defer.string("a").resolve()).toBe("a");
    expect(Defer.number(1).resolve()).toBe(1);
    expect(Defer.bool(true).resolve()).toBe(true);
    expect(Defer.list([1, 2]).resolve()).toStrictEqual([1, 2]);
    expect(Defer.object({ a: 1 }).resolve()).toStrictEqual({ a: 1 });
  });

  test("defaults", () => {
    expect(Defer.string().resolve()).toBeUndefined();
    expect(Defer.list().resolve()).toStrictEqual([]);
    expect(Defer.object().resolve()).toStrictEqual({});
  });

  test("a producer runs once, at the first resolve", () => {
    let calls = 0;
    const v = Defer.stringFrom({
      produce: () => {
        calls++;
        return "x";
      },
    });
    expect(calls).toBe(0);
    expect(v.resolve()).toBe("x");
    expect(v.resolve()).toBe("x");
    expect(calls).toBe(1);
  });

  test("values inside values are resolved", () => {
    const name = Defer.string("n");
    expect(
      Defer.object({ a: name, b: [name], c: undefined }).resolve(),
    ).toStrictEqual({ a: "n", b: ["n"] });
  });

  test("format", () => {
    const name = Defer.string("app");
    const version = Defer.number(2);
    expect(Defer.format("{0}@{1}", [name, version]).resolve()).toBe("app@2");
    expect(() => Defer.format("{1}", ["a"]).resolve()).toThrow(
      /only 1 args were given/,
    );
  });

  test("lifting a token string", () => {
    const version = Defer.string("1.2.3-beta");
    const short = Defer.string(Token.asString(version)).slice(0, 5);
    expect(short.resolve()).toBe("1.2.3");
  });
});

describe("operations", () => {
  test("strings", () => {
    const s = Defer.string("Hello World");
    expect(s.toUpperCase().resolve()).toBe("HELLO WORLD");
    expect(s.toLowerCase().resolve()).toBe("hello world");
    expect(s.replaceAll("o", "0").resolve()).toBe("Hell0 W0rld");
    expect(s.concat("!", "?").resolve()).toBe("Hello World!?");
    expect(s.split(" ").resolve()).toStrictEqual(["Hello", "World"]);
    expect(s.length().resolve()).toBe(11);
    expect(s.startsWith("He").resolve()).toBe(true);
    expect(s.includes("xyz").resolve()).toBe(false);
    expect(s.isEqualTo("Hello World").resolve()).toBe(true);
    expect(s.map({ map: (v) => v.trim() + "." }).resolve()).toBe(
      "Hello World.",
    );
  });

  test("numbers", () => {
    const n = Defer.number(5);
    expect(n.plus(1).resolve()).toBe(6);
    expect(n.minus(1).resolve()).toBe(4);
    expect(n.times(2).resolve()).toBe(10);
    expect(n.min(3).resolve()).toBe(3);
    expect(n.max(9).resolve()).toBe(9);
    expect(n.greaterThan(4).resolve()).toBe(true);
    expect(n.format().resolve()).toBe("5");
  });

  test("booleans", () => {
    const t = Defer.bool(true);
    const f = Defer.bool(false);
    expect(t.allOf(f).resolve()).toBe(false);
    expect(t.anyOf(f).resolve()).toBe(true);
    expect(t.negate().resolve()).toBe(false);
    expect(f.choose("yes", "no").resolve()).toBe("no");
  });

  test("lists", () => {
    const l = Defer.list(["b", "a", "b", "c"]);
    expect(l.unique().resolve()).toStrictEqual(["b", "a", "c"]);
    expect(l.sort().resolve()).toStrictEqual(["a", "b", "b", "c"]);
    expect(
      l.sort({ compare: (a, b) => b.localeCompare(a) }).resolve(),
    ).toStrictEqual(["c", "b", "b", "a"]);
    expect(l.filter({ test: (x) => x !== "b" }).resolve()).toStrictEqual([
      "a",
      "c",
    ]);
    expect(l.mapItems({ map: (x) => x + "!" }).resolve()).toStrictEqual([
      "b!",
      "a!",
      "b!",
      "c!",
    ]);
    expect(l.concat(["d"], Defer.list(["e"])).resolve()).toStrictEqual([
      "b",
      "a",
      "b",
      "c",
      "d",
      "e",
    ]);
    expect(l.join("-").resolve()).toBe("b-a-b-c");
    expect(l.size().resolve()).toBe(4);
    expect(l.includes("c").resolve()).toBe(true);
    expect(Defer.list([]).omitIfEmpty().resolve()).toBeUndefined();
  });

  test("objects", () => {
    const o = Defer.object({ name: "x", n: 1, flag: true, l: [1], o: {} });
    expect(o.getString("name").resolve()).toBe("x");
    expect(o.getNumber("n").resolve()).toBe(1);
    expect(o.getBoolean("flag").resolve()).toBe(true);
    expect(o.getList("l").resolve()).toStrictEqual([1]);
    expect(o.getObject("o").resolve()).toStrictEqual({});
    expect(o.hasKey("name").resolve()).toBe(true);
    expect(o.hasKey("missing").resolve()).toBe(false);
    expect(Defer.object({ a: 1 }).merge({ a: 2, b: 3 }).resolve()).toEqual({
      a: 2,
      b: 3,
    });
    expect(Defer.object().omitIfEmpty().resolve()).toBeUndefined();
    expect(() => o.getString("n").resolve()).toThrow(
      /Expected a string, got number/,
    );
  });

  test("hasKey is false when the value resolves to undefined", () => {
    const o = Defer.object({ a: Defer.string() });
    expect(o.hasKey("a").resolve()).toBe(false);
  });

  test("operations leave the source alone", () => {
    const l = Defer.list(["b", "a"]);
    l.sort();
    expect(l.resolve()).toStrictEqual(["b", "a"]);
  });

  test("operations skip undefined; orElse gives a default", () => {
    const s = Defer.string();
    let called = false;
    const mapped = s.map({
      map: (v) => {
        called = true;
        return v;
      },
    });
    expect(mapped.resolve()).toBeUndefined();
    expect(called).toBe(false);
    expect(s.orElse("UNLICENSED").resolve()).toBe("UNLICENSED");
  });
});

describe("changes", () => {
  test("lists", () => {
    const l = Defer.list(["a", "b", "a"]);
    l.push("c", "d");
    l.remove("a");
    expect(l.resolve()).toStrictEqual(["b", "c", "d"]);

    const k = Defer.list(["a"]);
    k.clear();
    k.push("x");
    expect(k.resolve()).toStrictEqual(["x"]);
  });

  test("objects", () => {
    const o = Defer.object({ a: 1, b: 2 });
    o.put("c", 3);
    o.remove("a");
    o.put("b", undefined);
    expect(o.resolve()).toStrictEqual({ c: 3 });
  });

  test("set replaces the value and earlier changes", () => {
    const l = Defer.list(["a"]);
    l.push("b");
    l.set(["x"]);
    expect(l.resolve()).toStrictEqual(["x"]);
  });

  test("changes on a result run after its operations", () => {
    const kw = Defer.list(["b", "a", "b"]);
    const out = kw.unique();
    out.push("b");
    kw.push("c");
    expect(out.resolve()).toStrictEqual(["b", "a", "c", "b"]);
  });

  test("set on a result stops reading the source", () => {
    const kw = Defer.list(["a"]);
    const out = kw.unique();
    out.set(["x"]);
    kw.push("b");
    expect(out.resolve()).toStrictEqual(["x"]);
  });

  test("producer values can be changed", () => {
    const l = Defer.listFrom({ produce: () => ["a"] });
    l.push("b");
    expect(l.resolve()).toStrictEqual(["a", "b"]);
  });
});

describe("locking", () => {
  test("resolve locks the inputs it read", () => {
    const kw = Defer.list(["b", "a"]);
    const out = kw.unique().sort();
    out.push("z");

    expect(out.resolve()).toStrictEqual(["a", "b", "z"]);
    expect(() => kw.push("c")).toThrow(/Can't change this list/);
    expect(() => out.push("y")).toThrow(/Can't change this list/);
  });

  test("new values can still be made from a locked value", () => {
    const kw = Defer.list(["a"]);
    kw.resolve();
    const more = kw.concat(["b"]);
    more.push("c");
    expect(more.resolve()).toStrictEqual(["a", "b", "c"]);
  });

  test("checks don't lock until they are resolved", () => {
    const kw = Defer.list(["a"]);
    const hasB = kw.includes("b");
    kw.push("b");
    expect(hasB.resolve()).toBe(true);
    expect(() => kw.push("c")).toThrow(/already resolved/);
  });

  test("resolve inside a producer locks what it read", () => {
    const name = Defer.string("app");
    const tag = Defer.stringFrom({ produce: () => `${name.resolve()}@1` });
    expect(tag.resolve()).toBe("app@1");
    expect(() => name.set("other")).toThrow(/already resolved/);
  });

  test("writing a file locks and says which file", () => {
    const project = new TestProject();
    const kw = Defer.list(["a"]);
    new JsonFile(project, "meta.json", { obj: { keywords: kw } });
    synthSnapshot(project);
    expect(() => kw.push("b")).toThrow(
      /already resolved \(for meta.json at keywords\)/,
    );
  });

  test("a value that depends on itself", () => {
    const a: DeferredString = Defer.stringFrom({
      produce: () => b.resolve(),
    });
    const b: DeferredString = Defer.stringFrom({
      produce: () => a.resolve(),
    });
    expect(() => a.resolve()).toThrow(/depends on itself/);
  });
});

describe("in files", () => {
  test("free-form data", () => {
    const kw = Defer.list(["cdk"]);
    const project = new TestProject();
    new JsonFile(project, "meta.json", {
      obj: { keywords: kw.unique().sort() },
      marker: false,
    });
    kw.push("aws", "cdk");
    expect(synthSnapshot(project)["meta.json"]).toStrictEqual({
      keywords: ["aws", "cdk"],
    });
  });

  test("undefined values leave the key out", () => {
    expect(json({ a: Defer.string(), b: 1 })).toStrictEqual({ b: 1 });
  });

  test("plain data with a resolve key stays data", () => {
    const data = { resolve: { alias: { a: "b" } }, fn: { resolve: () => 1 } };
    expect(json(data)).toStrictEqual({
      resolve: { alias: { a: "b" } },
      fn: { resolve: 1 },
    });
  });

  test("own IDeferred class gets the context", () => {
    class WhereAmI implements IDeferred {
      public resolve(context?: IResolveContext) {
        return `${context?.file.path} ${context?.documentPath?.join("/")}`;
      }
    }
    expect(json({ a: { b: new WhereAmI() } })).toStrictEqual({
      a: { b: "out.json a/b" },
    });
  });

  test("custom kind", () => {
    class Shout extends DeferredString {
      public constructor(private readonly word: string) {
        super();
      }
      public resolve(context?: IResolveContext) {
        if (!context) {
          throw new Error("Shout can only be used in a file");
        }
        return `${this.word.toUpperCase()} in ${context.file.path}`;
      }
    }
    const s = new Shout("hi");
    expect(json({ s, t: s.concat("!") })).toStrictEqual({
      s: "HI in out.json",
      t: "HI in out.json!",
    });
    expect(() => s.resolve()).toThrow(/only be used in a file/);
  });

  test("text files", () => {
    const project = new TestProject();
    const name = Defer.string("world");
    new TextFile(project, "hello.txt", { lines: [`hello ${name}`] });
    name.set("projen");
    expect(synthSnapshot(project)["hello.txt"]).toContain("hello projen");
  });

  test("JSON.stringify on a deferred value throws", () => {
    expect(() => JSON.stringify(Defer.string("a"))).toThrow(
      /can't be turned into JSON/,
    );
  });

  test("file paths can't hold tokens", () => {
    const project = new TestProject();
    const name = Defer.string("x");
    expect(() => new TextFile(project, `${name}.txt`)).toThrow(
      /File paths can't hold tokens/,
    );
    new TextFile(project, `${name.resolve()}.txt`);
  });
});

describe("tokens", () => {
  test("strings in typed fields", () => {
    const project = new TestProject();
    const target = Defer.string("es2022");
    project.addTask("my-compile", { exec: `tsc --target ${target}` });
    project.addTask("my-show", {
      exec: Token.asString(target.toUpperCase()),
    });
    target.set("es2023");

    const tasks = synthSnapshot(project)[".projen/tasks.json"].tasks;
    expect(tasks["my-compile"].steps).toStrictEqual([
      { exec: "tsc --target es2023" },
    ]);
    expect(tasks["my-show"].steps).toStrictEqual([{ exec: "ES2023" }]);
  });

  test("numbers", () => {
    const port = Defer.number(8080);
    const n = Token.asNumber(port);
    expect(typeof n).toBe("number");
    expect(json({ port: n, text: `port ${n}` })).toStrictEqual({
      port: 8080,
      text: "port 8080",
    });
  });

  test("n + 1 is lost (accepted limit)", () => {
    const n = Token.asNumber(Defer.number(5));
    expect(n + 1).toBe(n);
  });

  test("lists are spliced into other lists", () => {
    const extra = Defer.list(["b", "c"]);
    expect(
      json({ items: ["a", ...Token.asStringList(extra), "d"] }),
    ).toStrictEqual({ items: ["a", "b", "c", "d"] });
  });

  test("numbers and booleans can go inside text", () => {
    expect(json({ t: `${Defer.number(3)} ${Defer.bool(true)}` })).toStrictEqual(
      { t: "3 true" },
    );
  });

  test("casts are checked", () => {
    expect(() => json({ a: Token.asString(Defer.number(1)) })).toThrow(
      /Expected a string in out.json at a, got number/,
    );
    expect(() => json({ a: Token.asStringList(Defer.list([1])) })).toThrow(
      /Expected a list of strings in out.json at a, got a list with number items/,
    );
    expect(() => json({ a: `x ${Defer.list([1])}` })).toThrow(
      /Expected a string/,
    );
  });

  test("broken string tokens fail the synth", () => {
    const t = Token.asString(Defer.string("abcdef"));
    expect(() => json({ a: t.slice(0, 8) })).toThrow(
      /Unresolved or broken token in out.json/,
    );
    expect(() => json({ a: t.toUpperCase() })).toThrow(
      /Unresolved or broken token/,
    );
  });

  test("broken number tokens fail the synth", () => {
    const n = Token.asNumber(Defer.number(5));
    expect(() => json({ a: n * 2 })).toThrow(/Broken number token in out.json/);
  });

  test("isUnresolved", () => {
    const d = Defer.string("a");
    expect(Token.isUnresolved("plain")).toBe(false);
    expect(Token.isUnresolved(Token.asString(d))).toBe(true);
    expect(Token.isUnresolved(`x ${d}`)).toBe(true);
    expect(Token.isUnresolved(Token.asNumber(Defer.number(1)))).toBe(true);
    expect(Token.isUnresolved(Token.asStringList(Defer.list()))).toBe(true);
    expect(Token.isUnresolved({ a: [d] })).toBe(true);
    expect(Token.isUnresolved({ a: [1, "b"] })).toBe(false);
  });

  test("the same value gives the same token", () => {
    const d = Defer.string("a");
    expect(Token.asString(d)).toBe(Token.asString(d));
  });
});
