---
sidebar_position: 7
---
# Deferred values

Sometimes a value is not known when you write it down. A component may add
more keywords later. A task command may depend on a name set further down in
your `.projenrc`.

A **deferred value** stands in for such a value. You can keep changing it.
projen works out the real value when it writes your files.

```ts
import { Defer, JsonFile } from "projen";

const keywords = Defer.list(["cdk"]);

new JsonFile(project, "meta.json", {
  obj: { keywords: keywords.unique().sort() },
});

keywords.push("aws", "cdk"); // later in your .projenrc

// meta.json: { "keywords": ["aws", "cdk"] }
```

## Kinds of deferred values

| Kind              | Holds                      | From a value    | From a producer      |
| ----------------- | -------------------------- | --------------- | -------------------- |
| `DeferredString`  | text                       | `Defer.string`  | `Defer.stringFrom`   |
| `DeferredNumber`  | a number                   | `Defer.number`  | `Defer.numberFrom`   |
| `DeferredBoolean` | `true` or `false`          | `Defer.bool`    | `Defer.boolFrom`     |
| `DeferredList`    | a list                     | `Defer.list`    | `Defer.listFrom`     |
| `DeferredObject`  | an object with string keys | `Defer.object`  | `Defer.objectFrom`   |

`Defer.bool` is not called `Defer.boolean`, because `boolean` is a reserved
word in Java.

A producer is a function projen calls once, when it first needs the value:

```ts
const description = Defer.stringFrom({ produce: () => buildDescription() });
```

`Defer.format("{0}@{1}", [name, version])` builds text from other values.

## Using a deferred value

### In free-form data

Any place that takes free-form data (`obj` of a `JsonFile`, `addFields`,
`addOverride`, the lines of a `TextFile`) takes deferred values as they are:

```ts
project.package.addField("description", description);
```

### In typed fields

Typed fields want a plain `string`, `number` or `string[]`. Turn a deferred
value into one with `Token`:

```ts
import { Defer, Token } from "projen";

const target = Defer.string("es2022");

project.addTask("compile:target", {
  exec: `tsc --target ${target}`, // template strings call toString()
  description: Token.asString(target.toUpperCase()),
});

target.set("es2023"); // both places see es2023
```

The result looks like a normal string, so it fits every `string` field. It
holds a marker that projen swaps for the real value when it writes the file.

| Cast                        | Gives      |
| --------------------------- | ---------- |
| `Token.asString(value)`     | `string`   |
| `Token.asNumber(value)`     | `number`   |
| `Token.asStringList(value)` | `string[]` |

A string token can sit inside other text. A list token can sit inside other
lists; its items are put in its place. Casts are checked when the file is
written: `Token.asString` of a value that resolves to a number fails.

There is no cast to `boolean` or to a struct type. Pass those where a field
accepts a deferred value or free-form data.

### Do not change tokens yourself

A token only looks like a plain value. Changing it with string methods or
math breaks the marker:

```ts
const short = Token.asString(version).slice(0, 8); // wrong
const short = Token.asString(Defer.string(version).slice(0, 8)); // right
```

`Defer.string(x)` turns any string, token or not, back into a
`DeferredString`, so you can use its operations. projen fails the synth when
it finds a broken marker in a file, so most of these mistakes don't reach
your files.

Two mistakes projen can't see:

- `===` on a token is always `false`. Use `isEqualTo`.
- `Token.asNumber(x) + 1` is lost without an error. Use `x.plus(1)`.

Tokens can't be used in file paths. Call `resolve()` first.

## Changing a value

Every deferred value can change:

| Kind                    | Changes                                                    |
| ----------------------- | ---------------------------------------------------------- |
| string, number, boolean | `set(value)`                                               |
| list                    | `set(items)`, `push(...items)`, `remove(item)`, `clear()`  |
| object                  | `set(value)`, `put(key, value)`, `remove(key)`, `clear()`  |

`remove(item)` takes out every item equal to `item`.

## Operations

Operations return a new value. The value you call them on is left alone.

```ts
const name = Defer.string(project.name);

name.toUpperCase(); // DeferredString
name.length(); // DeferredNumber
name.isEqualTo("my-app"); // DeferredBoolean

const files = Defer.list(["src/**"]);
files
  .filter({ test: (f) => !f.startsWith("!") })
  .sort({ compare: (a, b) => b.localeCompare(a) })
  .unique()
  .omitIfEmpty(); // leave the key out if the list is empty
```

| Kind              | Operations                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DeferredString`  | `slice`, `toUpperCase`, `toLowerCase`, `replaceAll`, `concat`, `split`, `length`, `startsWith`, `includes`, `isEqualTo`, `orElse`, `map`               |
| `DeferredNumber`  | `plus`, `minus`, `times`, `min`, `max`, `isEqualTo`, `greaterThan`, `format`, `orElse`, `map`                                                          |
| `DeferredBoolean` | `allOf`, `anyOf`, `negate`, `choose`, `orElse`, `map`                                                                                                  |
| `DeferredList`    | `filter`, `sort`, `unique`, `mapItems`, `concat`, `join`, `size`, `includes`, `omitIfEmpty`, `orElse`, `map`                                           |
| `DeferredObject`  | `getString`, `getNumber`, `getBoolean`, `getList`, `getObject`, `merge`, `hasKey`, `omitIfEmpty`, `orElse`, `map`                                      |

`sort()` with no argument sorts items as text. It returns a new list, unlike
JavaScript's `Array.sort`.

Use `map` for anything the built-in operations do not cover:

```ts
const slug = name.map({ map: (n) => n.replace(/[^a-z0-9]/g, "-") });
```

### Changes after operations

A value made by an operation can change too. The change runs after its
operations:

```ts
const kw = Defer.list(["b", "a", "b"]);
const out = kw.unique();

out.push("b"); // after unique: ["b", "a", "b"]
kw.push("c"); // out sees it:  ["b", "a", "c", "b"]
out.set(["x"]); // out no longer reads kw
```

### Missing values

A value that resolves to `undefined` leaves its key out of the file.
Operations and `map` skip `undefined` and pass it on, so your mapper never
sees it. To use a default instead, call `orElse`:

```ts
const license = Defer.stringFrom({ produce: () => this.license });
project.package.addField("license", license.orElse("UNLICENSED"));
```

## Combining values

Read other deferred values with `resolve()` inside a producer:

```ts
const tag = Defer.stringFrom({
  produce: () => `${name.resolve()}@${version.resolve()}`,
});
```

For plain text, `Defer.format` is shorter:

```ts
const tag = Defer.format("{0}@{1}", [name, version]);
```

## Reading a value: `resolve()`

`resolve()` gives you the final value now. projen calls the same method,
with details about the file, when it writes a file.

`resolve()` locks the **input** it read: the starting value, every change,
and every producer, all the way back up the chain. Operations are not
locked, because projen can always run them again.

```ts
const kw = Defer.list(["b", "a"]);
const out = kw.unique().sort();
out.push("z");

out.resolve(); // ["a", "b", "z"]
kw.push("c"); // throws: resolve() read kw
out.push("y"); // throws: resolve() read out
kw.concat(["c"]); // ok: a new value
```

So make changes before synthesis: in your `.projenrc`, a constructor, or
`preSynthesize()`. A change that comes too late fails with an error that
says where the value was read, instead of being lost.

A producer runs once, at the first `resolve()`. Its result is kept.

`resolve()` is also how you use a deferred value where projen needs a plain
value right away, such as a file path:

```ts
new TextFile(project, `docs/${slug.resolve()}.md`);
```

## For component authors

Keep deferred values private. Expose methods that change them. Component
outputs should not typically be deferred values.

```ts
export class Changelog extends Component {
  private readonly sections = Defer.list();

  constructor(project: Project) {
    super(project);
    new JsonFile(project, "changelog.json", {
      obj: { sections: this.sections.unique().omitIfEmpty() },
    });
  }

  public addSection(title: string) {
    this.sections.push(title); // unique() drops repeats
  }
}
```

Checks are operations too. `includes(item)` on a list and `hasKey(key)` on
an object return a `DeferredBoolean`, so they don't lock anything until they
are resolved:

```ts
const hasCdk = this.sections.includes("cdk"); // no lock
this.sections.push("aws"); // ok
hasCdk.resolve(); // locks sections
```

`hasKey(key)` is `false` when the key is missing or its value resolves to
`undefined`, the same as in the written file.

### Writing your own kind

Subclass a kind and override `resolve`. When projen writes a file, it passes
an `IResolveContext` with the project, the file and, for structured files,
the place in the document. A kind that needs the file throws without one:

```ts
class RelativePath extends DeferredString {
  constructor(private readonly target: string) {
    super();
  }

  public resolve(context?: IResolveContext): string {
    if (!context) {
      throw new Error("RelativePath can only be used in a file");
    }
    return path.relative(path.dirname(context.file.path), this.target);
  }
}
```

Operations on a custom kind work as usual: `new RelativePath("a").toUpperCase()`.

Instances of any class that implements `IDeferred` also work in file data.
Plain object literals are always treated as data, so a data key named
`resolve` keeps working.

## Code in JavaScript files

Some values are code, not data: a reference to an import, or an expression.
`JsCode` values are written as they are, not as quoted strings, and they ask
the file for the imports they need.

```ts
import { javascript } from "projen";
const { JsCode, JsModuleFile, ModuleType } = javascript;

const defineConfig = JsCode.importFrom("my-lib/config", "defineConfig");

new JsModuleFile(project, "my.config.mjs", {
  moduleType: ModuleType.ESM, // or ModuleType.COMMON_JS
  defaultExport: JsCode.concat(defineConfig, "(", JsCode.data({
    plugin: JsCode.importFrom("my-plugin"),
    name: "app",
  }), ")"),
});
```

```js
// my.config.mjs
import { defineConfig } from "my-lib/config";
import myPlugin from "my-plugin";

export default defineConfig({
  "plugin": myPlugin,
  "name": "app",
});
```

| Value                                      | Writes                                              |
| ------------------------------------------ | --------------------------------------------------- |
| `JsCode.literal(text)`                     | the text as code                                    |
| `JsCode.importFrom(module, name?, alias?)` | the local name of an import; no `name` is the default export |
| `JsCode.concat(...parts)`                  | text, numbers, `JsCode` and tokens, joined          |
| `JsCode.data(value)`                       | data as a JavaScript literal; strings are quoted, `JsCode` is not |

Using the same import again gives the same name, so one value can be used
many times. When two imports want the same name, the second gets a number
(`x1`). A reserved word gets an underscore (`delete_`).

Code only resolves in a file that implements `ICodeFile` for JavaScript, such
as `JsModuleFile`. In a `JsonFile`, in a `TextFile` or without a file
(`resolve()`) it throws. Code can't be cast with `Token.asString()` or put in
a template string either, because the text would lose its imports. Use
`JsCode.concat()`. `JsCode` inside `Defer.list()` or `Defer.object()` works
when the result is used in `defaultExport` or `JsCode.data()`.

To write code in your own file type, implement `ICodeFile`: set
`codeLanguage` to `CodeLanguage.JAVASCRIPT` and return the final name from
`addImport()`.

## Other languages

Everything above works from Python, Java and Go. Producers and mappers are
interfaces you implement.

```python
import jsii
from projen import Defer, Token, IStringProducer

@jsii.implements(IStringProducer)
class Description:
    def produce(self) -> str:
        return build_description()

keywords = Defer.list(["cdk"])
project.package.add_field("keywords", keywords.unique().sort())
project.package.add_field("description", Defer.string_from(Description()))

target = Defer.string("es2022")
project.add_task("compile:target", exec=f"tsc --target {Token.as_string(target)}")
```

## Errors you may see

| Message                                                    | Cause                                             | Fix                                            |
| ---------------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------- |
| `Can't change this list: it was already resolved (...)`    | changed after `resolve()` or a file write read it | change it earlier, e.g. in `preSynthesize()`   |
| `Unresolved or broken token in tasks.json`                 | a string method was used on a token               | use the deferred value's operations            |
| `Broken number token`                                      | math was used on `Token.asNumber()`               | use `plus`, `minus` or `times`                 |
| `Expected a string in package.json at name, got number`    | a producer or cast gave the wrong type            | fix the producer, or use the right cast        |
| `Deferred value depends on itself: ...`                    | two producers read each other                     | break the loop                                 |
| `File paths can't hold tokens`                             | a token in a file path                            | call `resolve()` first                         |

## Older APIs

Functions in file data (`{ scripts: () => this.renderScripts() }`) and
classes with `toJSON()` (`IResolvable`) keep working.
