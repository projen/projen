# `python.uvConfig` Submodule <a name="`python.uvConfig` Submodule" id="projen.python.uvConfig"></a>


## Structs <a name="Structs" id="Structs"></a>

### AuditOptions <a name="AuditOptions" id="projen.python.uvConfig.AuditOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.uvConfig.AuditOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const auditOptions: python.uvConfig.AuditOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.AuditOptions.property.ignore">ignore</a></code> | <code>string[]</code> | A list of vulnerability IDs to ignore during auditing. |
| <code><a href="#projen.python.uvConfig.AuditOptions.property.ignoreUntilFixed">ignoreUntilFixed</a></code> | <code>string[]</code> | A list of vulnerability IDs to ignore during auditing, but only while no fix is available. |
| <code><a href="#projen.python.uvConfig.AuditOptions.property.malwareCheck">malwareCheck</a></code> | <code>boolean</code> | Whether to run the automatic malware check during sync operations. |
| <code><a href="#projen.python.uvConfig.AuditOptions.property.malwareCheckUrl">malwareCheckUrl</a></code> | <code>string</code> | The vulnerability service URL to use for automatic malware checks. |

---

##### `ignore`<sup>Optional</sup> <a name="ignore" id="projen.python.uvConfig.AuditOptions.property.ignore"></a>

```typescript
public readonly ignore: string[];
```

- *Type:* string[]

A list of vulnerability IDs to ignore during auditing.

Vulnerabilities matching any of the provided IDs (including aliases) will be excluded from
the audit results.

---

##### `ignoreUntilFixed`<sup>Optional</sup> <a name="ignoreUntilFixed" id="projen.python.uvConfig.AuditOptions.property.ignoreUntilFixed"></a>

```typescript
public readonly ignoreUntilFixed: string[];
```

- *Type:* string[]

A list of vulnerability IDs to ignore during auditing, but only while no fix is available.

Vulnerabilities matching any of the provided IDs (including aliases) will be excluded from
the audit results as long as they have no known fix versions. Once a fix version becomes
available, the vulnerability will be reported again.

---

##### `malwareCheck`<sup>Optional</sup> <a name="malwareCheck" id="projen.python.uvConfig.AuditOptions.property.malwareCheck"></a>

```typescript
public readonly malwareCheck: boolean;
```

- *Type:* boolean

Whether to run the automatic malware check during sync operations.

---

##### `malwareCheckUrl`<sup>Optional</sup> <a name="malwareCheckUrl" id="projen.python.uvConfig.AuditOptions.property.malwareCheckUrl"></a>

```typescript
public readonly malwareCheckUrl: string;
```

- *Type:* string

The vulnerability service URL to use for automatic malware checks.

---

### BuildBackendSettings <a name="BuildBackendSettings" id="projen.python.uvConfig.BuildBackendSettings"></a>

Settings for the uv build backend (`uv_build`).

Note that those settings only apply when using the `uv_build` backend, other build backends
(such as hatchling) have their own configuration.

All options that accept globs use the portable glob patterns from
[PEP 639](https://packaging.python.org/en/latest/specifications/glob-patterns/).

#### Initializer <a name="Initializer" id="projen.python.uvConfig.BuildBackendSettings.Initializer"></a>

```typescript
import { python } from 'projen'

const buildBackendSettings: python.uvConfig.BuildBackendSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.data">data</a></code> | <code>projen.python.uvConfig.WheelDataIncludes</code> | Data includes for wheels. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.defaultExcludes">defaultExcludes</a></code> | <code>boolean</code> | If set to `false`, the default excludes aren't applied. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.moduleName">moduleName</a></code> | <code>any</code> | The name of the module directory inside `module-root`. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.moduleRoot">moduleRoot</a></code> | <code>string</code> | The directory that contains the module directory. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.namespace">namespace</a></code> | <code>boolean</code> | Build a namespace package. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.sourceExclude">sourceExclude</a></code> | <code>string[]</code> | Glob expressions which files and directories to exclude from the source distribution. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.sourceInclude">sourceInclude</a></code> | <code>string[]</code> | Glob expressions which files and directories to additionally include in the source distribution. |
| <code><a href="#projen.python.uvConfig.BuildBackendSettings.property.wheelExclude">wheelExclude</a></code> | <code>string[]</code> | Glob expressions which files and directories to exclude from the wheel. |

---

##### `data`<sup>Optional</sup> <a name="data" id="projen.python.uvConfig.BuildBackendSettings.property.data"></a>

```typescript
public readonly data: WheelDataIncludes;
```

- *Type:* projen.python.uvConfig.WheelDataIncludes

Data includes for wheels.

Each entry is a directory, whose contents are copied to the matching directory in the wheel
in `<name>-<version>.data/(purelib|platlib|headers|scripts|data)`. Upon installation, this
data is moved to its target location, as defined by
<https://docs.python.org/3.12/library/sysconfig.html#installation-paths>. Usually, small
data files are included by placing them in the Python module instead of using data includes.

- `scripts`: Installed to the directory for executables, `<venv>/bin` on Unix or
`<venv>\Scripts` on Windows. This directory is added to `PATH` when the virtual
environment  is activated or when using `uv run`, so this data type can be used to install
additional binaries. Consider using `project.scripts` instead for Python entrypoints.
- `data`: Installed over the virtualenv environment root.

Warning: This may override existing files!

- `headers`: Installed to the include directory. Compilers building Python packages
with this package as build requirement use the include directory to find additional header
files.
- `purelib` and `platlib`: Installed to the `site-packages` directory. It is not recommended
to use these two options.

---

##### `defaultExcludes`<sup>Optional</sup> <a name="defaultExcludes" id="projen.python.uvConfig.BuildBackendSettings.property.defaultExcludes"></a>

```typescript
public readonly defaultExcludes: boolean;
```

- *Type:* boolean

If set to `false`, the default excludes aren't applied.

Default excludes: `__pycache__`, `*.pyc`, and `*.pyo`.

---

##### `moduleName`<sup>Optional</sup> <a name="moduleName" id="projen.python.uvConfig.BuildBackendSettings.property.moduleName"></a>

```typescript
public readonly moduleName: any;
```

- *Type:* any

The name of the module directory inside `module-root`.

The default module name is the package name with dots and dashes replaced by underscores.

Package names need to be valid Python identifiers, and the directory needs to contain a
`__init__.py`. An exception are stubs packages, whose name ends with `-stubs`, with the stem
being the module name, and which contain a `__init__.pyi` file.

For namespace packages with a single module, the path can be dotted, e.g., `foo.bar` or
`foo-stubs.bar`.

For namespace packages with multiple modules, the path can be a list, e.g.,
`["foo", "bar"]`. We recommend using a single module per package, splitting multiple
packages into a workspace.

Note that using this option runs the risk of creating two packages with different names but
the same module names. Installing such packages together leads to unspecified behavior,
often with corrupted files or directory trees.

---

##### `moduleRoot`<sup>Optional</sup> <a name="moduleRoot" id="projen.python.uvConfig.BuildBackendSettings.property.moduleRoot"></a>

```typescript
public readonly moduleRoot: string;
```

- *Type:* string

The directory that contains the module directory.

Common values are `src` (src layout, the default) or an empty path (flat layout).

---

##### `namespace`<sup>Optional</sup> <a name="namespace" id="projen.python.uvConfig.BuildBackendSettings.property.namespace"></a>

```typescript
public readonly namespace: boolean;
```

- *Type:* boolean

Build a namespace package.

Build a PEP 420 implicit namespace package, allowing more than one root `__init__.py`.

Use this option when the namespace package contains multiple root `__init__.py`, for
namespace packages with a single root `__init__.py` use a dotted `module-name` instead.

To compare dotted `module-name` and `namespace = true`, the first example below can be
expressed with `module-name = "cloud.database"`: There is one root `__init__.py` `database`.
In the second example, we have three roots (`cloud.database`, `cloud.database_pro`,
`billing.modules.database_pro`), so `namespace = true` is required.

```text
src
└── cloud
└── database
├── __init__.py
├── query_builder
│   └── __init__.py
└── sql
├── parser.py
└── __init__.py
```

```text
src
├── cloud
│   ├── database
│   │   ├── __init__.py
│   │   ├── query_builder
│   │   │   └── __init__.py
│   │   └── sql
│   │       ├── __init__.py
│   │       └── parser.py
│   └── database_pro
│       ├── __init__.py
│       └── query_builder.py
└── billing
└── modules
└── database_pro
├── __init__.py
└── sql.py
```

---

##### `sourceExclude`<sup>Optional</sup> <a name="sourceExclude" id="projen.python.uvConfig.BuildBackendSettings.property.sourceExclude"></a>

```typescript
public readonly sourceExclude: string[];
```

- *Type:* string[]

Glob expressions which files and directories to exclude from the source distribution.

These exclusions are also applied to wheels to ensure that a wheel built from a source tree
is consistent with a wheel built from a source distribution.

---

##### `sourceInclude`<sup>Optional</sup> <a name="sourceInclude" id="projen.python.uvConfig.BuildBackendSettings.property.sourceInclude"></a>

```typescript
public readonly sourceInclude: string[];
```

- *Type:* string[]

Glob expressions which files and directories to additionally include in the source distribution.

`pyproject.toml` and the contents of the module directory are always included.

---

##### `wheelExclude`<sup>Optional</sup> <a name="wheelExclude" id="projen.python.uvConfig.BuildBackendSettings.property.wheelExclude"></a>

```typescript
public readonly wheelExclude: string[];
```

- *Type:* string[]

Glob expressions which files and directories to exclude from the wheel.

---

### DependencyGroupSettings <a name="DependencyGroupSettings" id="projen.python.uvConfig.DependencyGroupSettings"></a>

#### Initializer <a name="Initializer" id="projen.python.uvConfig.DependencyGroupSettings.Initializer"></a>

```typescript
import { python } from 'projen'

const dependencyGroupSettings: python.uvConfig.DependencyGroupSettings = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.DependencyGroupSettings.property.requiresPython">requiresPython</a></code> | <code>string</code> | Version of python to require when installing this group. |

---

##### `requiresPython`<sup>Optional</sup> <a name="requiresPython" id="projen.python.uvConfig.DependencyGroupSettings.property.requiresPython"></a>

```typescript
public readonly requiresPython: string;
```

- *Type:* string

Version of python to require when installing this group.

---

### Index <a name="Index" id="projen.python.uvConfig.Index"></a>

#### Initializer <a name="Initializer" id="projen.python.uvConfig.Index.Initializer"></a>

```typescript
import { python } from 'projen'

const index: python.uvConfig.Index = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.Index.property.url">url</a></code> | <code>string</code> | The URL of the index. |
| <code><a href="#projen.python.uvConfig.Index.property.artifactBaseUrl">artifactBaseUrl</a></code> | <code>string</code> | The URL prefix from which this index serves package files. |
| <code><a href="#projen.python.uvConfig.Index.property.authenticate">authenticate</a></code> | <code>projen.python.uvConfig.AuthPolicy</code> | When uv should use authentication for requests to the index. |
| <code><a href="#projen.python.uvConfig.Index.property.cacheControl">cacheControl</a></code> | <code>projen.python.uvConfig.IndexCacheControl</code> | Cache control configuration for this index. |
| <code><a href="#projen.python.uvConfig.Index.property.default">default</a></code> | <code>boolean</code> | Mark the index as the default index. |
| <code><a href="#projen.python.uvConfig.Index.property.excludeNewer">excludeNewer</a></code> | <code>projen.python.uvConfig.ExcludeNewerOverride</code> | An index-specific `exclude-newer` cutoff. |
| <code><a href="#projen.python.uvConfig.Index.property.excludeNewerPackage">excludeNewerPackage</a></code> | <code>{[ key: string ]: projen.python.uvConfig.ExcludeNewerOverride}</code> | Package-specific cutoffs for distributions resolved from this index. |
| <code><a href="#projen.python.uvConfig.Index.property.explicit">explicit</a></code> | <code>boolean</code> | Mark the index as explicit. |
| <code><a href="#projen.python.uvConfig.Index.property.format">format</a></code> | <code>projen.python.uvConfig.IndexFormat</code> | The format used by the index. |
| <code><a href="#projen.python.uvConfig.Index.property.hashAlgorithm">hashAlgorithm</a></code> | <code>projen.python.uvConfig.IndexHashAlgorithm</code> | The hash algorithm that must be used for distributions resolved from this index. |
| <code><a href="#projen.python.uvConfig.Index.property.ignoreErrorCodes">ignoreErrorCodes</a></code> | <code>number[]</code> | Status codes that uv should ignore when deciding whether to continue resolution after a request to this index fails. |
| <code><a href="#projen.python.uvConfig.Index.property.name">name</a></code> | <code>string</code> | The name of the index. |
| <code><a href="#projen.python.uvConfig.Index.property.publishUrl">publishUrl</a></code> | <code>string</code> | The URL of the upload endpoint. |

---

##### `url`<sup>Required</sup> <a name="url" id="projen.python.uvConfig.Index.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

The URL of the index.

Expects to receive a URL (e.g., `https://pypi.org/simple`) or a local path.

---

##### `artifactBaseUrl`<sup>Optional</sup> <a name="artifactBaseUrl" id="projen.python.uvConfig.Index.property.artifactBaseUrl"></a>

```typescript
public readonly artifactBaseUrl: string;
```

- *Type:* string

The URL prefix from which this index serves package files.

When this index is proxied, uv uses its `artifact-base-url` and the proxy's
`artifact-base-url` to download packages without changing the URLs recorded in the
lockfile.

PyPI defaults to `https://files.pythonhosted.org/packages/`.

---

##### `authenticate`<sup>Optional</sup> <a name="authenticate" id="projen.python.uvConfig.Index.property.authenticate"></a>

```typescript
public readonly authenticate: AuthPolicy;
```

- *Type:* projen.python.uvConfig.AuthPolicy

When uv should use authentication for requests to the index.

```toml
[[tool.uv.index]]
name = "my-index"
url = "https://<omitted>/simple"
authenticate = "always"
```

---

##### `cacheControl`<sup>Optional</sup> <a name="cacheControl" id="projen.python.uvConfig.Index.property.cacheControl"></a>

```typescript
public readonly cacheControl: IndexCacheControl;
```

- *Type:* projen.python.uvConfig.IndexCacheControl

Cache control configuration for this index.

When set, these headers will override the server's cache control headers
for both package metadata requests and artifact downloads.

```toml
[[tool.uv.index]]
name = "my-index"
url = "https://<omitted>/simple"
cache-control = { api = "max-age=600", files = "max-age=3600" }
```

---

##### `default`<sup>Optional</sup> <a name="default" id="projen.python.uvConfig.Index.property.default"></a>

```typescript
public readonly default: boolean;
```

- *Type:* boolean

Mark the index as the default index.

By default, uv uses PyPI as the default index, such that even if additional indexes are
defined via `[[tool.uv.index]]`, PyPI will still be used as a fallback for packages that
aren't found elsewhere. To disable the PyPI default, set `default = true` on at least one
other index.

Marking an index as default will move it to the front of the list of indexes, such that it
is given the highest priority when resolving packages.

---

##### `excludeNewer`<sup>Optional</sup> <a name="excludeNewer" id="projen.python.uvConfig.Index.property.excludeNewer"></a>

```typescript
public readonly excludeNewer: ExcludeNewerOverride;
```

- *Type:* projen.python.uvConfig.ExcludeNewerOverride

An index-specific `exclude-newer` cutoff.

Accepts the same date, timestamp, and duration values as the global `exclude-newer`
setting. Set this to `false` to disable `exclude-newer` for this index entirely.

When set to a value, packages resolved from this index will use that cutoff instead of the
globally-specified value, unless a package-specific `exclude-newer-package` override is
present.

This option is in preview and may change in any future release.

```toml
[tool.uv]
exclude-newer = "2025-01-01T00:00:00Z"

[[tool.uv.index]]
name = "internal"
url = "https://internal.example.com/simple"
exclude-newer = "7 days"
```

---

##### `excludeNewerPackage`<sup>Optional</sup> <a name="excludeNewerPackage" id="projen.python.uvConfig.Index.property.excludeNewerPackage"></a>

```typescript
public readonly excludeNewerPackage: {[ key: string ]: ExcludeNewerOverride};
```

- *Type:* {[ key: string ]: projen.python.uvConfig.ExcludeNewerOverride}

Package-specific cutoffs for distributions resolved from this index.

For each package, accepts the same date, timestamp, and duration values as the global
`exclude-newer` setting. Set a package's value to `false` to disable `exclude-newer` for that
package on this index.

These override the index's `exclude-newer` value and the global cutoff. Top-level
`exclude-newer-package` settings take precedence over these overrides.

This option is in preview and may change in any future release.

```toml
[[tool.uv.index]]
name = "internal"
url = "https://internal.example.com/simple"
exclude-newer = "7 days"
exclude-newer-package = { example = false }
```

---

##### `explicit`<sup>Optional</sup> <a name="explicit" id="projen.python.uvConfig.Index.property.explicit"></a>

```typescript
public readonly explicit: boolean;
```

- *Type:* boolean

Mark the index as explicit.

Explicit indexes will _only_ be used when explicitly requested via a `[tool.uv.sources]`
definition, as in:

```toml
[[tool.uv.index]]
name = "pytorch"
url = "https://download.pytorch.org/whl/cu130"
explicit = true

[tool.uv.sources]
torch = { index = "pytorch" }
```

---

##### `format`<sup>Optional</sup> <a name="format" id="projen.python.uvConfig.Index.property.format"></a>

```typescript
public readonly format: IndexFormat;
```

- *Type:* projen.python.uvConfig.IndexFormat

The format used by the index.

Indexes can either be PEP 503-compliant (i.e., a PyPI-style registry implementing the Simple
API) or structured as a flat list of distributions (e.g., `--find-links`). In both cases,
indexes can point to either local or remote resources.

---

##### `hashAlgorithm`<sup>Optional</sup> <a name="hashAlgorithm" id="projen.python.uvConfig.Index.property.hashAlgorithm"></a>

```typescript
public readonly hashAlgorithm: IndexHashAlgorithm;
```

- *Type:* projen.python.uvConfig.IndexHashAlgorithm

The hash algorithm that must be used for distributions resolved from this index.

If a distribution does not advertise a hash using this algorithm, lockfile generation
will fail.

This option is in preview and may change in any future release.

```toml
[[tool.uv.index]]
name = "my-index"
url = "https://<omitted>/simple"
hash-algorithm = "sha256"
```

---

##### `ignoreErrorCodes`<sup>Optional</sup> <a name="ignoreErrorCodes" id="projen.python.uvConfig.Index.property.ignoreErrorCodes"></a>

```typescript
public readonly ignoreErrorCodes: number[];
```

- *Type:* number[]

Status codes that uv should ignore when deciding whether to continue resolution after a request to this index fails.

```toml
[[tool.uv.index]]
name = "my-index"
url = "https://<omitted>/simple"
ignore-error-codes = [401, 403]
```

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.python.uvConfig.Index.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the index.

Index names can be used to reference indexes elsewhere in the configuration. For example,
you can pin a package to a specific index by name:

```toml
[[tool.uv.index]]
name = "pytorch"
url = "https://download.pytorch.org/whl/cu130"

[tool.uv.sources]
torch = { index = "pytorch" }
```

---

##### `publishUrl`<sup>Optional</sup> <a name="publishUrl" id="projen.python.uvConfig.Index.property.publishUrl"></a>

```typescript
public readonly publishUrl: string;
```

- *Type:* string

The URL of the upload endpoint.

When using `uv publish --index <name>`, this URL is used for publishing.

A configuration for the default index PyPI would look as follows:

```toml
[[tool.uv.index]]
name = "pypi"
url = "https://pypi.org/simple"
publish-url = "https://upload.pypi.org/legacy/"
```

---

### IndexCacheControl <a name="IndexCacheControl" id="projen.python.uvConfig.IndexCacheControl"></a>

Cache control configuration for an index.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.IndexCacheControl.Initializer"></a>

```typescript
import { python } from 'projen'

const indexCacheControl: python.uvConfig.IndexCacheControl = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.IndexCacheControl.property.api">api</a></code> | <code>string</code> | Cache control header for Simple API requests. |
| <code><a href="#projen.python.uvConfig.IndexCacheControl.property.files">files</a></code> | <code>string</code> | Cache control header for file downloads. |

---

##### `api`<sup>Optional</sup> <a name="api" id="projen.python.uvConfig.IndexCacheControl.property.api"></a>

```typescript
public readonly api: string;
```

- *Type:* string

Cache control header for Simple API requests.

---

##### `files`<sup>Optional</sup> <a name="files" id="projen.python.uvConfig.IndexCacheControl.property.files"></a>

```typescript
public readonly files: string;
```

- *Type:* string

Cache control header for file downloads.

---

### MinimumLibcVersion <a name="MinimumLibcVersion" id="projen.python.uvConfig.MinimumLibcVersion"></a>

The oldest required release of each Linux libc.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.MinimumLibcVersion.Initializer"></a>

```typescript
import { python } from 'projen'

const minimumLibcVersion: python.uvConfig.MinimumLibcVersion = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.MinimumLibcVersion.property.glibc">glibc</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.MinimumLibcVersion.property.musl">musl</a></code> | <code>string</code> | *No description.* |

---

##### `glibc`<sup>Optional</sup> <a name="glibc" id="projen.python.uvConfig.MinimumLibcVersion.property.glibc"></a>

```typescript
public readonly glibc: string;
```

- *Type:* string

---

##### `musl`<sup>Optional</sup> <a name="musl" id="projen.python.uvConfig.MinimumLibcVersion.property.musl"></a>

```typescript
public readonly musl: string;
```

- *Type:* string

---

### PipGroupName <a name="PipGroupName" id="projen.python.uvConfig.PipGroupName"></a>

The pip-compatible variant of a [`GroupName`].

Either <groupname> or <path>:<groupname>.
If <path> is omitted it defaults to "pyproject.toml".

#### Initializer <a name="Initializer" id="projen.python.uvConfig.PipGroupName.Initializer"></a>

```typescript
import { python } from 'projen'

const pipGroupName: python.uvConfig.PipGroupName = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.PipGroupName.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.PipGroupName.property.path">path</a></code> | <code>string</code> | *No description.* |

---

##### `name`<sup>Required</sup> <a name="name" id="projen.python.uvConfig.PipGroupName.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `path`<sup>Optional</sup> <a name="path" id="projen.python.uvConfig.PipGroupName.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

---

### PipOptions <a name="PipOptions" id="projen.python.uvConfig.PipOptions"></a>

Settings that are specific to the `uv pip` command-line interface.

These values will be ignored when running commands outside the `uv pip` namespace (e.g.,
`uv lock`, `uvx`).

#### Initializer <a name="Initializer" id="projen.python.uvConfig.PipOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pipOptions: python.uvConfig.PipOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.PipOptions.property.allExtras">allExtras</a></code> | <code>boolean</code> | Include all optional dependencies. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.allowEmptyRequirements">allowEmptyRequirements</a></code> | <code>boolean</code> | Allow `uv pip sync` with empty requirements, which will clear the environment of all packages. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.annotationStyle">annotationStyle</a></code> | <code>projen.python.uvConfig.AnnotationStyle</code> | The style of the annotation comments included in the output file, used to indicate the source of each package. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.breakSystemPackages">breakSystemPackages</a></code> | <code>boolean</code> | Allow uv to modify an `EXTERNALLY-MANAGED` Python installation. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.compileBytecode">compileBytecode</a></code> | <code>boolean</code> | Compile Python files to bytecode after installation. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.configSettings">configSettings</a></code> | <code>{[ key: string ]: any}</code> | Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend, specified as `KEY=VALUE` pairs. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.configSettingsPackage">configSettingsPackage</a></code> | <code>{[ key: string ]: {[ key: string ]: any}}</code> | Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend for specific packages, specified as `KEY=VALUE` pairs. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.customCompileCommand">customCompileCommand</a></code> | <code>string</code> | The header comment to include at the top of the output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.dependencyMetadata">dependencyMetadata</a></code> | <code>projen.python.uvConfig.StaticMetadata[]</code> | Pre-defined static metadata for dependencies of the project (direct or transitive). |
| <code><a href="#projen.python.uvConfig.PipOptions.property.emitBuildOptions">emitBuildOptions</a></code> | <code>boolean</code> | Include `--no-binary` and `--only-binary` entries in the output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.emitFindLinks">emitFindLinks</a></code> | <code>boolean</code> | Include `--find-links` entries in the output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.emitIndexAnnotation">emitIndexAnnotation</a></code> | <code>boolean</code> | Include comment annotations indicating the index used to resolve each package (e.g., `# from https://pypi.org/simple`). |
| <code><a href="#projen.python.uvConfig.PipOptions.property.emitIndexUrl">emitIndexUrl</a></code> | <code>boolean</code> | Include `--index-url` and `--extra-index-url` entries in the output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.emitMarkerExpression">emitMarkerExpression</a></code> | <code>boolean</code> | Whether to emit a marker string indicating the conditions under which the set of pinned dependencies is valid. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.excludeNewer">excludeNewer</a></code> | <code>projen.python.uvConfig.ExcludeNewerOverride</code> | Limit candidate packages to those that were uploaded prior to a given point in time. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.excludeNewerPackage">excludeNewerPackage</a></code> | <code>{[ key: string ]: projen.python.uvConfig.ExcludeNewerOverride}</code> | Limit candidate packages for specific packages to those that were uploaded prior to the given date. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.extra">extra</a></code> | <code>string[]</code> | Include optional dependencies from the specified extra; may be provided more than once. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.extraBuildDependencies">extraBuildDependencies</a></code> | <code>{[ key: string ]: any[]}</code> | Additional build dependencies for packages. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.extraBuildVariables">extraBuildVariables</a></code> | <code>{[ key: string ]: {[ key: string ]: string}}</code> | Extra environment variables to set when building certain packages. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.extraIndexUrl">extraIndexUrl</a></code> | <code>string[]</code> | Extra URLs of package indexes to use, in addition to `--index-url`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.findLinks">findLinks</a></code> | <code>string[]</code> | Locations to search for candidate distributions, in addition to those found in the registry indexes. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.forkStrategy">forkStrategy</a></code> | <code>projen.python.uvConfig.ForkStrategy</code> | The strategy to use when selecting multiple versions of a given package across Python versions and platforms. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.generateHashes">generateHashes</a></code> | <code>boolean</code> | Include distribution hashes in the output file. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.group">group</a></code> | <code>projen.python.uvConfig.PipGroupName[]</code> | Include the following dependency groups. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.indexStrategy">indexStrategy</a></code> | <code>projen.python.uvConfig.IndexStrategy</code> | The strategy to use when resolving against multiple index URLs. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.indexUrl">indexUrl</a></code> | <code>string</code> | The URL of the Python package index (by default: <https://pypi.org/simple>). |
| <code><a href="#projen.python.uvConfig.PipOptions.property.keyringProvider">keyringProvider</a></code> | <code>projen.python.uvConfig.KeyringProviderType</code> | Attempt to use `keyring` for authentication for index URLs. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.linkMode">linkMode</a></code> | <code>projen.python.uvConfig.LinkMode</code> | The method to use when installing packages from the global cache. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noAnnotate">noAnnotate</a></code> | <code>boolean</code> | Exclude comment annotations indicating the source of each package from the output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noBinary">noBinary</a></code> | <code>string[]</code> | Don't install pre-built wheels. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noBuild">noBuild</a></code> | <code>boolean</code> | Don't build source distributions. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noBuildIsolation">noBuildIsolation</a></code> | <code>boolean</code> | Disable isolation when building source distributions. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noBuildIsolationPackage">noBuildIsolationPackage</a></code> | <code>string[]</code> | Disable isolation when building source distributions for a specific package. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noDeps">noDeps</a></code> | <code>boolean</code> | Ignore package dependencies, instead only add those packages explicitly listed on the command line to the resulting requirements file. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noEmitPackage">noEmitPackage</a></code> | <code>string[]</code> | Specify a package to omit from the output resolution. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noExtra">noExtra</a></code> | <code>string[]</code> | Exclude the specified optional dependencies if `all-extras` is supplied. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noHeader">noHeader</a></code> | <code>boolean</code> | Exclude the comment header at the top of output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noIndex">noIndex</a></code> | <code>boolean</code> | Ignore all registry indexes (e.g., PyPI), instead relying on direct URL dependencies and those provided via `--find-links`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noSources">noSources</a></code> | <code>boolean</code> | Ignore the `tool.uv.sources` table when resolving dependencies. Used to lock against the standards-compliant, publishable package metadata, as opposed to using any local or Git sources. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noSourcesPackage">noSourcesPackage</a></code> | <code>string[]</code> | Ignore `tool.uv.sources` for the specified packages. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noStripExtras">noStripExtras</a></code> | <code>boolean</code> | Include extras in the output file. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.noStripMarkers">noStripMarkers</a></code> | <code>boolean</code> | Include environment markers in the output file generated by `uv pip compile`. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.onlyBinary">onlyBinary</a></code> | <code>string[]</code> | Only use pre-built wheels; don't build source distributions. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.outputFile">outputFile</a></code> | <code>string</code> | Write the requirements generated by `uv pip compile` to the given `requirements.txt` file. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.prefix">prefix</a></code> | <code>string</code> | Install packages into `lib`, `bin`, and other top-level folders under the specified directory, as if a virtual environment were present at that location. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.prerelease">prerelease</a></code> | <code>projen.python.uvConfig.PrereleaseMode</code> | The strategy to use when considering pre-release versions. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.python">python</a></code> | <code>string</code> | The Python interpreter into which packages should be installed. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.pythonPlatform">pythonPlatform</a></code> | <code>projen.python.uvConfig.TargetTriple</code> | The platform for which requirements should be resolved. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.pythonVersion">pythonVersion</a></code> | <code>string</code> | The minimum Python version that should be supported by the resolved requirements (e.g., `3.8` or `3.8.17`). |
| <code><a href="#projen.python.uvConfig.PipOptions.property.reinstall">reinstall</a></code> | <code>boolean</code> | Reinstall all packages, regardless of whether they're already installed. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.reinstallPackage">reinstallPackage</a></code> | <code>string[]</code> | Reinstall a specific package, regardless of whether it's already installed. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.requireBuildHashes">requireBuildHashes</a></code> | <code>boolean</code> | Require hashes for all build dependencies in `uv pip` commands. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.requireHashes">requireHashes</a></code> | <code>boolean</code> | Require a matching hash for each requirement. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.resolution">resolution</a></code> | <code>projen.python.uvConfig.ResolutionMode</code> | The strategy to use when selecting between the different compatible versions for a given package requirement. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.strict">strict</a></code> | <code>boolean</code> | Validate the Python environment, to detect packages with missing dependencies and other issues. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.system">system</a></code> | <code>boolean</code> | Install packages into the system Python environment. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.target">target</a></code> | <code>string</code> | Install packages into the specified directory, rather than into the virtual or system Python environment. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.torchBackend">torchBackend</a></code> | <code>projen.python.uvConfig.TorchMode</code> | The backend to use when fetching packages in the PyTorch ecosystem. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.universal">universal</a></code> | <code>boolean</code> | Perform a universal resolution, attempting to generate a single `requirements.txt` output file that is compatible with all operating systems, architectures, and Python implementations. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.upgrade">upgrade</a></code> | <code>boolean</code> | Allow package upgrades, ignoring pinned versions in any existing output file. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.upgradePackage">upgradePackage</a></code> | <code>string[]</code> | Allow upgrades for a specific package, ignoring pinned versions in any existing output file. |
| <code><a href="#projen.python.uvConfig.PipOptions.property.verifyHashes">verifyHashes</a></code> | <code>boolean</code> | Validate any hashes provided in the requirements file. |

---

##### `allExtras`<sup>Optional</sup> <a name="allExtras" id="projen.python.uvConfig.PipOptions.property.allExtras"></a>

```typescript
public readonly allExtras: boolean;
```

- *Type:* boolean

Include all optional dependencies.

Only applies to `pyproject.toml`, `setup.py`, and `setup.cfg` sources.

---

##### `allowEmptyRequirements`<sup>Optional</sup> <a name="allowEmptyRequirements" id="projen.python.uvConfig.PipOptions.property.allowEmptyRequirements"></a>

```typescript
public readonly allowEmptyRequirements: boolean;
```

- *Type:* boolean

Allow `uv pip sync` with empty requirements, which will clear the environment of all packages.

---

##### `annotationStyle`<sup>Optional</sup> <a name="annotationStyle" id="projen.python.uvConfig.PipOptions.property.annotationStyle"></a>

```typescript
public readonly annotationStyle: AnnotationStyle;
```

- *Type:* projen.python.uvConfig.AnnotationStyle

The style of the annotation comments included in the output file, used to indicate the source of each package.

---

##### `breakSystemPackages`<sup>Optional</sup> <a name="breakSystemPackages" id="projen.python.uvConfig.PipOptions.property.breakSystemPackages"></a>

```typescript
public readonly breakSystemPackages: boolean;
```

- *Type:* boolean

Allow uv to modify an `EXTERNALLY-MANAGED` Python installation.

WARNING: `--break-system-packages` is intended for use in continuous integration (CI)
environments, when installing into Python installations that are managed by an external
package manager, like `apt`. It should be used with caution, as such Python installations
explicitly recommend against modifications by other package managers (like uv or pip).

---

##### `compileBytecode`<sup>Optional</sup> <a name="compileBytecode" id="projen.python.uvConfig.PipOptions.property.compileBytecode"></a>

```typescript
public readonly compileBytecode: boolean;
```

- *Type:* boolean

Compile Python files to bytecode after installation.

By default, uv does not compile Python (`.py`) files to bytecode (`__pycache__/*.pyc`);
instead, compilation is performed lazily the first time a module is imported. For use-cases
in which start time is critical, such as CLI applications and Docker containers, this option
can be enabled to trade longer installation times for faster start times.

When enabled, uv will process the entire site-packages directory (including packages that
are not being modified by the current operation) for consistency. Like pip, it will also
ignore errors.

---

##### `configSettings`<sup>Optional</sup> <a name="configSettings" id="projen.python.uvConfig.PipOptions.property.configSettings"></a>

```typescript
public readonly configSettings: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend, specified as `KEY=VALUE` pairs.

---

##### `configSettingsPackage`<sup>Optional</sup> <a name="configSettingsPackage" id="projen.python.uvConfig.PipOptions.property.configSettingsPackage"></a>

```typescript
public readonly configSettingsPackage: {[ key: string ]: {[ key: string ]: any}};
```

- *Type:* {[ key: string ]: {[ key: string ]: any}}

Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend for specific packages, specified as `KEY=VALUE` pairs.

---

##### `customCompileCommand`<sup>Optional</sup> <a name="customCompileCommand" id="projen.python.uvConfig.PipOptions.property.customCompileCommand"></a>

```typescript
public readonly customCompileCommand: string;
```

- *Type:* string

The header comment to include at the top of the output file generated by `uv pip compile`.

Used to reflect custom build scripts and commands that wrap `uv pip compile`.

---

##### `dependencyMetadata`<sup>Optional</sup> <a name="dependencyMetadata" id="projen.python.uvConfig.PipOptions.property.dependencyMetadata"></a>

```typescript
public readonly dependencyMetadata: StaticMetadata[];
```

- *Type:* projen.python.uvConfig.StaticMetadata[]

Pre-defined static metadata for dependencies of the project (direct or transitive).

When
provided, enables the resolver to use the specified metadata instead of querying the
registry or building the relevant package from source.

Metadata should be provided in adherence with the [Metadata 2.3](https://packaging.python.org/en/latest/specifications/core-metadata/)
standard, though only the following fields are respected:

- `name`: The name of the package.
- (Optional) `version`: The version of the package. If omitted, the metadata will be applied
to all versions of the package.
- (Optional) `requires-dist`: The dependencies of the package (e.g., `werkzeug>=0.14`).
- (Optional) `requires-python`: The Python version required by the package (e.g., `>=3.10`).
- (Optional) `provides-extra`: The extras provided by the package.

---

##### `emitBuildOptions`<sup>Optional</sup> <a name="emitBuildOptions" id="projen.python.uvConfig.PipOptions.property.emitBuildOptions"></a>

```typescript
public readonly emitBuildOptions: boolean;
```

- *Type:* boolean

Include `--no-binary` and `--only-binary` entries in the output file generated by `uv pip compile`.

---

##### `emitFindLinks`<sup>Optional</sup> <a name="emitFindLinks" id="projen.python.uvConfig.PipOptions.property.emitFindLinks"></a>

```typescript
public readonly emitFindLinks: boolean;
```

- *Type:* boolean

Include `--find-links` entries in the output file generated by `uv pip compile`.

---

##### `emitIndexAnnotation`<sup>Optional</sup> <a name="emitIndexAnnotation" id="projen.python.uvConfig.PipOptions.property.emitIndexAnnotation"></a>

```typescript
public readonly emitIndexAnnotation: boolean;
```

- *Type:* boolean

Include comment annotations indicating the index used to resolve each package (e.g., `# from https://pypi.org/simple`).

---

##### `emitIndexUrl`<sup>Optional</sup> <a name="emitIndexUrl" id="projen.python.uvConfig.PipOptions.property.emitIndexUrl"></a>

```typescript
public readonly emitIndexUrl: boolean;
```

- *Type:* boolean

Include `--index-url` and `--extra-index-url` entries in the output file generated by `uv pip compile`.

---

##### `emitMarkerExpression`<sup>Optional</sup> <a name="emitMarkerExpression" id="projen.python.uvConfig.PipOptions.property.emitMarkerExpression"></a>

```typescript
public readonly emitMarkerExpression: boolean;
```

- *Type:* boolean

Whether to emit a marker string indicating the conditions under which the set of pinned dependencies is valid.

The pinned dependencies may be valid even when the marker expression is
false, but when the expression is true, the requirements are known to
be correct.

---

##### `excludeNewer`<sup>Optional</sup> <a name="excludeNewer" id="projen.python.uvConfig.PipOptions.property.excludeNewer"></a>

```typescript
public readonly excludeNewer: ExcludeNewerOverride;
```

- *Type:* projen.python.uvConfig.ExcludeNewerOverride

Limit candidate packages to those that were uploaded prior to a given point in time.

The date is compared against the upload time of each individual distribution artifact
(i.e., when each file was uploaded to the package index), not the release date of the
package version.

Accepts RFC 3339 timestamps (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g.,
`24 hours`, `1 week`, `30 days`), or an ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).

Durations do not respect semantics of the local time zone and are always resolved to a fixed
number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
Calendar units such as months and years are not allowed.

Set to `false` to disable `exclude-newer`.

---

##### `excludeNewerPackage`<sup>Optional</sup> <a name="excludeNewerPackage" id="projen.python.uvConfig.PipOptions.property.excludeNewerPackage"></a>

```typescript
public readonly excludeNewerPackage: {[ key: string ]: ExcludeNewerOverride};
```

- *Type:* {[ key: string ]: projen.python.uvConfig.ExcludeNewerOverride}

Limit candidate packages for specific packages to those that were uploaded prior to the given date.

Accepts a dictionary format of `PACKAGE = "DATE"` pairs, where `DATE` is an RFC 3339
timestamp (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g., `24 hours`, `1 week`,
`30 days`), or a ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).

Durations do not respect semantics of the local time zone and are always resolved to a fixed
number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
Calendar units such as months and years are not allowed.

Set a package to `false` to exempt it from the global [`exclude-newer`](#exclude-newer)
constraint entirely.

---

##### `extra`<sup>Optional</sup> <a name="extra" id="projen.python.uvConfig.PipOptions.property.extra"></a>

```typescript
public readonly extra: string[];
```

- *Type:* string[]

Include optional dependencies from the specified extra; may be provided more than once.

Only applies to `pyproject.toml`, `setup.py`, and `setup.cfg` sources.

---

##### `extraBuildDependencies`<sup>Optional</sup> <a name="extraBuildDependencies" id="projen.python.uvConfig.PipOptions.property.extraBuildDependencies"></a>

```typescript
public readonly extraBuildDependencies: {[ key: string ]: any[]};
```

- *Type:* {[ key: string ]: any[]}

Additional build dependencies for packages.

This allows extending the PEP 517 build environment for the project's dependencies with
additional packages. This is useful for packages that assume the presence of packages like
`pip`, and do not declare them as build dependencies.

---

##### `extraBuildVariables`<sup>Optional</sup> <a name="extraBuildVariables" id="projen.python.uvConfig.PipOptions.property.extraBuildVariables"></a>

```typescript
public readonly extraBuildVariables: {[ key: string ]: {[ key: string ]: string}};
```

- *Type:* {[ key: string ]: {[ key: string ]: string}}

Extra environment variables to set when building certain packages.

Environment variables will be added to the environment when building the
specified packages.

---

##### `extraIndexUrl`<sup>Optional</sup> <a name="extraIndexUrl" id="projen.python.uvConfig.PipOptions.property.extraIndexUrl"></a>

```typescript
public readonly extraIndexUrl: string[];
```

- *Type:* string[]

Extra URLs of package indexes to use, in addition to `--index-url`.

Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
(the simple repository API), or a local directory laid out in the same format.

All indexes provided via this flag take priority over the index specified by
[`index_url`](#index-url). When multiple indexes are provided, earlier values take priority.

To control uv's resolution strategy when multiple indexes are present, see
[`index_strategy`](#index-strategy).

---

##### `findLinks`<sup>Optional</sup> <a name="findLinks" id="projen.python.uvConfig.PipOptions.property.findLinks"></a>

```typescript
public readonly findLinks: string[];
```

- *Type:* string[]

Locations to search for candidate distributions, in addition to those found in the registry indexes.

If a path, the target must be a directory that contains packages as wheel files (`.whl`) or
source distributions (e.g., `.tar.gz` or `.zip`) at the top level.

If a URL, the page must contain a flat list of links to package files adhering to the
formats described above.

---

##### `forkStrategy`<sup>Optional</sup> <a name="forkStrategy" id="projen.python.uvConfig.PipOptions.property.forkStrategy"></a>

```typescript
public readonly forkStrategy: ForkStrategy;
```

- *Type:* projen.python.uvConfig.ForkStrategy

The strategy to use when selecting multiple versions of a given package across Python versions and platforms.

By default, uv will optimize for selecting the latest version of each package for each
supported Python version (`requires-python`), while minimizing the number of selected
versions across platforms.

Under `fewest`, uv will minimize the number of selected versions for each package,
preferring older versions that are compatible with a wider range of supported Python
versions or platforms.

---

##### `generateHashes`<sup>Optional</sup> <a name="generateHashes" id="projen.python.uvConfig.PipOptions.property.generateHashes"></a>

```typescript
public readonly generateHashes: boolean;
```

- *Type:* boolean

Include distribution hashes in the output file.

---

##### `group`<sup>Optional</sup> <a name="group" id="projen.python.uvConfig.PipOptions.property.group"></a>

```typescript
public readonly group: PipGroupName[];
```

- *Type:* projen.python.uvConfig.PipGroupName[]

Include the following dependency groups.

---

##### `indexStrategy`<sup>Optional</sup> <a name="indexStrategy" id="projen.python.uvConfig.PipOptions.property.indexStrategy"></a>

```typescript
public readonly indexStrategy: IndexStrategy;
```

- *Type:* projen.python.uvConfig.IndexStrategy

The strategy to use when resolving against multiple index URLs.

By default, uv will stop at the first index on which a given package is available, and
limit resolutions to those present on that first index (`first-index`). This prevents
"dependency confusion" attacks, whereby an attacker can upload a malicious package under the
same name to an alternate index.

---

##### `indexUrl`<sup>Optional</sup> <a name="indexUrl" id="projen.python.uvConfig.PipOptions.property.indexUrl"></a>

```typescript
public readonly indexUrl: string;
```

- *Type:* string

The URL of the Python package index (by default: <https://pypi.org/simple>).

Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
(the simple repository API), or a local directory laid out in the same format.

The index provided by this setting is given lower priority than any indexes specified via
[`extra_index_url`](#extra-index-url).

---

##### `keyringProvider`<sup>Optional</sup> <a name="keyringProvider" id="projen.python.uvConfig.PipOptions.property.keyringProvider"></a>

```typescript
public readonly keyringProvider: KeyringProviderType;
```

- *Type:* projen.python.uvConfig.KeyringProviderType

Attempt to use `keyring` for authentication for index URLs.

At present, only `--keyring-provider subprocess` is supported, which configures uv to
use the `keyring` CLI to handle authentication.

---

##### `linkMode`<sup>Optional</sup> <a name="linkMode" id="projen.python.uvConfig.PipOptions.property.linkMode"></a>

```typescript
public readonly linkMode: LinkMode;
```

- *Type:* projen.python.uvConfig.LinkMode
- *Default:* clone` (also known as Copy-on-Write) on macOS and Linux, and `hardlink` on

The method to use when installing packages from the global cache.

Defaults to `clone` (also known as Copy-on-Write) on macOS and Linux, and `hardlink` on
Windows.

WARNING: The use of symlink link mode is discouraged, as they create tight coupling between
the cache and the target environment. For example, clearing the cache (`uv cache clean`)
will break all installed packages by way of removing the underlying source files. Use
symlinks with caution.

---

##### `noAnnotate`<sup>Optional</sup> <a name="noAnnotate" id="projen.python.uvConfig.PipOptions.property.noAnnotate"></a>

```typescript
public readonly noAnnotate: boolean;
```

- *Type:* boolean

Exclude comment annotations indicating the source of each package from the output file generated by `uv pip compile`.

---

##### `noBinary`<sup>Optional</sup> <a name="noBinary" id="projen.python.uvConfig.PipOptions.property.noBinary"></a>

```typescript
public readonly noBinary: string[];
```

- *Type:* string[]

Don't install pre-built wheels.

The given packages will be built and installed from source. The resolver will still use
pre-built wheels to extract package metadata, if available.

Multiple packages may be provided. Disable binaries for all packages with `:all:`.
Clear previously specified packages with `:none:`.

---

##### `noBuild`<sup>Optional</sup> <a name="noBuild" id="projen.python.uvConfig.PipOptions.property.noBuild"></a>

```typescript
public readonly noBuild: boolean;
```

- *Type:* boolean

Don't build source distributions.

When enabled, uv will reuse cached wheels from previously built source distributions, but
operations that require building a source distribution will exit with an error. uv may
still build editable requirements, and their build backends may run arbitrary Python code.

Alias for `--only-binary :all:`.

---

##### `noBuildIsolation`<sup>Optional</sup> <a name="noBuildIsolation" id="projen.python.uvConfig.PipOptions.property.noBuildIsolation"></a>

```typescript
public readonly noBuildIsolation: boolean;
```

- *Type:* boolean

Disable isolation when building source distributions.

Assumes that build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
are already installed.

---

##### `noBuildIsolationPackage`<sup>Optional</sup> <a name="noBuildIsolationPackage" id="projen.python.uvConfig.PipOptions.property.noBuildIsolationPackage"></a>

```typescript
public readonly noBuildIsolationPackage: string[];
```

- *Type:* string[]

Disable isolation when building source distributions for a specific package.

Assumes that the packages' build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
are already installed.

---

##### `noDeps`<sup>Optional</sup> <a name="noDeps" id="projen.python.uvConfig.PipOptions.property.noDeps"></a>

```typescript
public readonly noDeps: boolean;
```

- *Type:* boolean

Ignore package dependencies, instead only add those packages explicitly listed on the command line to the resulting requirements file.

---

##### `noEmitPackage`<sup>Optional</sup> <a name="noEmitPackage" id="projen.python.uvConfig.PipOptions.property.noEmitPackage"></a>

```typescript
public readonly noEmitPackage: string[];
```

- *Type:* string[]

Specify a package to omit from the output resolution.

Its dependencies will still be
included in the resolution. Equivalent to pip-compile's `--unsafe-package` option.

---

##### `noExtra`<sup>Optional</sup> <a name="noExtra" id="projen.python.uvConfig.PipOptions.property.noExtra"></a>

```typescript
public readonly noExtra: string[];
```

- *Type:* string[]

Exclude the specified optional dependencies if `all-extras` is supplied.

---

##### `noHeader`<sup>Optional</sup> <a name="noHeader" id="projen.python.uvConfig.PipOptions.property.noHeader"></a>

```typescript
public readonly noHeader: boolean;
```

- *Type:* boolean

Exclude the comment header at the top of output file generated by `uv pip compile`.

---

##### `noIndex`<sup>Optional</sup> <a name="noIndex" id="projen.python.uvConfig.PipOptions.property.noIndex"></a>

```typescript
public readonly noIndex: boolean;
```

- *Type:* boolean

Ignore all registry indexes (e.g., PyPI), instead relying on direct URL dependencies and those provided via `--find-links`.

---

##### `noSources`<sup>Optional</sup> <a name="noSources" id="projen.python.uvConfig.PipOptions.property.noSources"></a>

```typescript
public readonly noSources: boolean;
```

- *Type:* boolean

Ignore the `tool.uv.sources` table when resolving dependencies. Used to lock against the standards-compliant, publishable package metadata, as opposed to using any local or Git sources.

---

##### `noSourcesPackage`<sup>Optional</sup> <a name="noSourcesPackage" id="projen.python.uvConfig.PipOptions.property.noSourcesPackage"></a>

```typescript
public readonly noSourcesPackage: string[];
```

- *Type:* string[]

Ignore `tool.uv.sources` for the specified packages.

---

##### `noStripExtras`<sup>Optional</sup> <a name="noStripExtras" id="projen.python.uvConfig.PipOptions.property.noStripExtras"></a>

```typescript
public readonly noStripExtras: boolean;
```

- *Type:* boolean

Include extras in the output file.

By default, uv strips extras, as any packages pulled in by the extras are already included
as dependencies in the output file directly. Further, output files generated with
`--no-strip-extras` cannot be used as constraints files in `install` and `sync` invocations.

---

##### `noStripMarkers`<sup>Optional</sup> <a name="noStripMarkers" id="projen.python.uvConfig.PipOptions.property.noStripMarkers"></a>

```typescript
public readonly noStripMarkers: boolean;
```

- *Type:* boolean

Include environment markers in the output file generated by `uv pip compile`.

By default, uv strips environment markers, as the resolution generated by `compile` is
only guaranteed to be correct for the target environment.

---

##### `onlyBinary`<sup>Optional</sup> <a name="onlyBinary" id="projen.python.uvConfig.PipOptions.property.onlyBinary"></a>

```typescript
public readonly onlyBinary: string[];
```

- *Type:* string[]

Only use pre-built wheels; don't build source distributions.

When enabled, uv will reuse cached wheels from previously built source distributions, but
operations that require building a source distribution for the given packages will exit
with an error. uv may still build editable requirements, and their build backends may run
arbitrary Python code.

Multiple packages may be provided. Disable binaries for all packages with `:all:`.
Clear previously specified packages with `:none:`.

---

##### `outputFile`<sup>Optional</sup> <a name="outputFile" id="projen.python.uvConfig.PipOptions.property.outputFile"></a>

```typescript
public readonly outputFile: string;
```

- *Type:* string

Write the requirements generated by `uv pip compile` to the given `requirements.txt` file.

If the file already exists, the existing versions will be preferred when resolving
dependencies, unless `--upgrade` is also specified.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="projen.python.uvConfig.PipOptions.property.prefix"></a>

```typescript
public readonly prefix: string;
```

- *Type:* string

Install packages into `lib`, `bin`, and other top-level folders under the specified directory, as if a virtual environment were present at that location.

In general, prefer the use of `--python` to install into an alternate environment, as
scripts and other artifacts installed via `--prefix` will reference the installing
interpreter, rather than any interpreter added to the `--prefix` directory, rendering them
non-portable.

---

##### `prerelease`<sup>Optional</sup> <a name="prerelease" id="projen.python.uvConfig.PipOptions.property.prerelease"></a>

```typescript
public readonly prerelease: PrereleaseMode;
```

- *Type:* projen.python.uvConfig.PrereleaseMode

The strategy to use when considering pre-release versions.

By default, uv will prefer stable candidates, falling back to pre-releases only after every
stable candidate that satisfies the active constraints is rejected
(`if-necessary`).

---

##### `python`<sup>Optional</sup> <a name="python" id="projen.python.uvConfig.PipOptions.property.python"></a>

```typescript
public readonly python: string;
```

- *Type:* string

The Python interpreter into which packages should be installed.

By default, uv installs into the virtual environment in the current working directory or
any parent directory. The `--python` option allows you to specify a different interpreter,
which is intended for use in continuous integration (CI) environments or other automated
workflows.

Supported formats:
- `3.10` looks for an installed Python 3.10 in the registry on Windows (see
`py --list-paths`), or `python3.10` on Linux and macOS.
- `python3.10` or `python.exe` looks for a binary with the given name in `PATH`.
- `/home/ferris/.local/bin/python3.10` uses the exact Python at the given path.

---

##### `pythonPlatform`<sup>Optional</sup> <a name="pythonPlatform" id="projen.python.uvConfig.PipOptions.property.pythonPlatform"></a>

```typescript
public readonly pythonPlatform: TargetTriple;
```

- *Type:* projen.python.uvConfig.TargetTriple

The platform for which requirements should be resolved.

Represented as a "target triple", a string that describes the target platform in terms of
its CPU, vendor, and operating system name, like `x86_64-unknown-linux-gnu` or
`aarch64-apple-darwin`.

---

##### `pythonVersion`<sup>Optional</sup> <a name="pythonVersion" id="projen.python.uvConfig.PipOptions.property.pythonVersion"></a>

```typescript
public readonly pythonVersion: string;
```

- *Type:* string

The minimum Python version that should be supported by the resolved requirements (e.g., `3.8` or `3.8.17`).

If a patch version is omitted, the minimum patch version is assumed. For example, `3.8` is
mapped to `3.8.0`.

---

##### `reinstall`<sup>Optional</sup> <a name="reinstall" id="projen.python.uvConfig.PipOptions.property.reinstall"></a>

```typescript
public readonly reinstall: boolean;
```

- *Type:* boolean

Reinstall all packages, regardless of whether they're already installed.

Implies `refresh`.

---

##### `reinstallPackage`<sup>Optional</sup> <a name="reinstallPackage" id="projen.python.uvConfig.PipOptions.property.reinstallPackage"></a>

```typescript
public readonly reinstallPackage: string[];
```

- *Type:* string[]

Reinstall a specific package, regardless of whether it's already installed.

Implies
`refresh-package`.

---

##### `requireBuildHashes`<sup>Optional</sup> <a name="requireBuildHashes" id="projen.python.uvConfig.PipOptions.property.requireBuildHashes"></a>

```typescript
public readonly requireBuildHashes: boolean;
```

- *Type:* boolean

Require hashes for all build dependencies in `uv pip` commands.

Overrides `require-build-hashes` in `[tool.uv]`. This does not require hashes for runtime
dependencies; use `require-hashes` for those.

---

##### `requireHashes`<sup>Optional</sup> <a name="requireHashes" id="projen.python.uvConfig.PipOptions.property.requireHashes"></a>

```typescript
public readonly requireHashes: boolean;
```

- *Type:* boolean

Require a matching hash for each requirement.

Hash-checking mode is all or nothing. If enabled, _all_ requirements must be provided
with a corresponding hash or set of hashes. Additionally, if enabled, _all_ requirements
must either be pinned to exact versions (e.g., `==1.0.0`), or be specified via direct URL.

Hash-checking mode introduces a number of additional constraints:

- Git dependencies are not supported.
- Editable installations are not supported.
- Local dependencies are not supported, unless they point to a specific wheel (`.whl`) or
source archive (`.zip`, `.tar.gz`), as opposed to a directory.

---

##### `resolution`<sup>Optional</sup> <a name="resolution" id="projen.python.uvConfig.PipOptions.property.resolution"></a>

```typescript
public readonly resolution: ResolutionMode;
```

- *Type:* projen.python.uvConfig.ResolutionMode

The strategy to use when selecting between the different compatible versions for a given package requirement.

By default, uv will use the latest compatible version of each package (`highest`).

---

##### `strict`<sup>Optional</sup> <a name="strict" id="projen.python.uvConfig.PipOptions.property.strict"></a>

```typescript
public readonly strict: boolean;
```

- *Type:* boolean

Validate the Python environment, to detect packages with missing dependencies and other issues.

---

##### `system`<sup>Optional</sup> <a name="system" id="projen.python.uvConfig.PipOptions.property.system"></a>

```typescript
public readonly system: boolean;
```

- *Type:* boolean

Install packages into the system Python environment.

By default, uv installs into the virtual environment in the current working directory or
any parent directory. The `--system` option instructs uv to instead use the first Python
found in the system `PATH`.

WARNING: `--system` is intended for use in continuous integration (CI) environments and
should be used with caution, as it can modify the system Python installation.

---

##### `target`<sup>Optional</sup> <a name="target" id="projen.python.uvConfig.PipOptions.property.target"></a>

```typescript
public readonly target: string;
```

- *Type:* string

Install packages into the specified directory, rather than into the virtual or system Python environment.

The packages will be installed at the top-level of the directory.

---

##### `torchBackend`<sup>Optional</sup> <a name="torchBackend" id="projen.python.uvConfig.PipOptions.property.torchBackend"></a>

```typescript
public readonly torchBackend: TorchMode;
```

- *Type:* projen.python.uvConfig.TorchMode

The backend to use when fetching packages in the PyTorch ecosystem.

When set, uv will ignore the configured index URLs for packages in the PyTorch ecosystem,
and will instead use the defined backend.

For example, when set to `cpu`, uv will use the CPU-only PyTorch index; when set to `cu126`,
uv will use the PyTorch index for CUDA 12.6.

The `auto` mode will attempt to detect the appropriate PyTorch index based on the currently
installed CUDA drivers.

This setting is only respected by `uv pip` commands.

This option is in preview and may change in any future release.

---

##### `universal`<sup>Optional</sup> <a name="universal" id="projen.python.uvConfig.PipOptions.property.universal"></a>

```typescript
public readonly universal: boolean;
```

- *Type:* boolean

Perform a universal resolution, attempting to generate a single `requirements.txt` output file that is compatible with all operating systems, architectures, and Python implementations.

In universal mode, the current Python version (or user-provided `--python-version`) will be
treated as a lower bound. For example, `--universal --python-version 3.7` would produce a
universal resolution for Python 3.7 and later.

---

##### `upgrade`<sup>Optional</sup> <a name="upgrade" id="projen.python.uvConfig.PipOptions.property.upgrade"></a>

```typescript
public readonly upgrade: boolean;
```

- *Type:* boolean

Allow package upgrades, ignoring pinned versions in any existing output file.

---

##### `upgradePackage`<sup>Optional</sup> <a name="upgradePackage" id="projen.python.uvConfig.PipOptions.property.upgradePackage"></a>

```typescript
public readonly upgradePackage: string[];
```

- *Type:* string[]

Allow upgrades for a specific package, ignoring pinned versions in any existing output file.

Accepts both standalone package names (`ruff`) and version specifiers (`ruff<0.5.0`).

---

##### `verifyHashes`<sup>Optional</sup> <a name="verifyHashes" id="projen.python.uvConfig.PipOptions.property.verifyHashes"></a>

```typescript
public readonly verifyHashes: boolean;
```

- *Type:* boolean

Validate any hashes provided in the requirements file.

Unlike `--require-hashes`, `--verify-hashes` does not require that all requirements have
hashes; instead, it will limit itself to verifying the hashes of those requirements that do
include them.

---

### ProxyIndex <a name="ProxyIndex" id="projen.python.uvConfig.ProxyIndex"></a>

A proxy for a package index.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.ProxyIndex.Initializer"></a>

```typescript
import { python } from 'projen'

const proxyIndex: python.uvConfig.ProxyIndex = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.artifactBaseUrl">artifactBaseUrl</a></code> | <code>string</code> | The URL prefix under which the proxy serves package files. |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.proxyFor">proxyFor</a></code> | <code>string</code> | The upstream index's name or Simple API URL. |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.url">url</a></code> | <code>string</code> | The proxy's Simple API endpoint. |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.authenticate">authenticate</a></code> | <code>projen.python.uvConfig.AuthPolicy</code> | When to authenticate requests to the proxy's Simple API. |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.cacheControl">cacheControl</a></code> | <code>projen.python.uvConfig.IndexCacheControl</code> | Cache control headers for the proxy's Simple API and package files. |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.ignoreErrorCodes">ignoreErrorCodes</a></code> | <code>number[]</code> | HTTP status codes to ignore when querying the proxy. |
| <code><a href="#projen.python.uvConfig.ProxyIndex.property.name">name</a></code> | <code>string</code> | The proxy's name, used for credential lookup. |

---

##### `artifactBaseUrl`<sup>Required</sup> <a name="artifactBaseUrl" id="projen.python.uvConfig.ProxyIndex.property.artifactBaseUrl"></a>

```typescript
public readonly artifactBaseUrl: string;
```

- *Type:* string

The URL prefix under which the proxy serves package files.

---

##### `proxyFor`<sup>Required</sup> <a name="proxyFor" id="projen.python.uvConfig.ProxyIndex.property.proxyFor"></a>

```typescript
public readonly proxyFor: string;
```

- *Type:* string

The upstream index's name or Simple API URL.

---

##### `url`<sup>Required</sup> <a name="url" id="projen.python.uvConfig.ProxyIndex.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

The proxy's Simple API endpoint.

---

##### `authenticate`<sup>Optional</sup> <a name="authenticate" id="projen.python.uvConfig.ProxyIndex.property.authenticate"></a>

```typescript
public readonly authenticate: AuthPolicy;
```

- *Type:* projen.python.uvConfig.AuthPolicy

When to authenticate requests to the proxy's Simple API.

---

##### `cacheControl`<sup>Optional</sup> <a name="cacheControl" id="projen.python.uvConfig.ProxyIndex.property.cacheControl"></a>

```typescript
public readonly cacheControl: IndexCacheControl;
```

- *Type:* projen.python.uvConfig.IndexCacheControl

Cache control headers for the proxy's Simple API and package files.

---

##### `ignoreErrorCodes`<sup>Optional</sup> <a name="ignoreErrorCodes" id="projen.python.uvConfig.ProxyIndex.property.ignoreErrorCodes"></a>

```typescript
public readonly ignoreErrorCodes: number[];
```

- *Type:* number[]

HTTP status codes to ignore when querying the proxy.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.python.uvConfig.ProxyIndex.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The proxy's name, used for credential lookup.

---

### SchemaConflictItem <a name="SchemaConflictItem" id="projen.python.uvConfig.SchemaConflictItem"></a>

A single item in a conflicting set.

Each item is a pair of an (optional) package and a corresponding extra or group name for that
package.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.SchemaConflictItem.Initializer"></a>

```typescript
import { python } from 'projen'

const schemaConflictItem: python.uvConfig.SchemaConflictItem = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.SchemaConflictItem.property.extra">extra</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.SchemaConflictItem.property.group">group</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.SchemaConflictItem.property.package">package</a></code> | <code>string</code> | *No description.* |

---

##### `extra`<sup>Optional</sup> <a name="extra" id="projen.python.uvConfig.SchemaConflictItem.property.extra"></a>

```typescript
public readonly extra: string;
```

- *Type:* string

---

##### `group`<sup>Optional</sup> <a name="group" id="projen.python.uvConfig.SchemaConflictItem.property.group"></a>

```typescript
public readonly group: string;
```

- *Type:* string

---

##### `package`<sup>Optional</sup> <a name="package" id="projen.python.uvConfig.SchemaConflictItem.property.package"></a>

```typescript
public readonly package: string;
```

- *Type:* string

---

### StaticMetadata <a name="StaticMetadata" id="projen.python.uvConfig.StaticMetadata"></a>

A subset of the Python Package Metadata 2.3 standard as specified in <https://packaging.python.org/specifications/core-metadata/>.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.StaticMetadata.Initializer"></a>

```typescript
import { python } from 'projen'

const staticMetadata: python.uvConfig.StaticMetadata = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.StaticMetadata.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.StaticMetadata.property.providesExtra">providesExtra</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.StaticMetadata.property.requiresDist">requiresDist</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.StaticMetadata.property.requiresPython">requiresPython</a></code> | <code>string</code> | PEP 508-style Python requirement, e.g., `>=3.10`. |
| <code><a href="#projen.python.uvConfig.StaticMetadata.property.version">version</a></code> | <code>string</code> | PEP 440-style package version, e.g., `1.2.3`. |

---

##### `name`<sup>Required</sup> <a name="name" id="projen.python.uvConfig.StaticMetadata.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `providesExtra`<sup>Optional</sup> <a name="providesExtra" id="projen.python.uvConfig.StaticMetadata.property.providesExtra"></a>

```typescript
public readonly providesExtra: string[];
```

- *Type:* string[]

---

##### `requiresDist`<sup>Optional</sup> <a name="requiresDist" id="projen.python.uvConfig.StaticMetadata.property.requiresDist"></a>

```typescript
public readonly requiresDist: string[];
```

- *Type:* string[]

---

##### `requiresPython`<sup>Optional</sup> <a name="requiresPython" id="projen.python.uvConfig.StaticMetadata.property.requiresPython"></a>

```typescript
public readonly requiresPython: string;
```

- *Type:* string

PEP 508-style Python requirement, e.g., `>=3.10`.

---

##### `version`<sup>Optional</sup> <a name="version" id="projen.python.uvConfig.StaticMetadata.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

PEP 440-style package version, e.g., `1.2.3`.

---

### ToolUvWorkspace <a name="ToolUvWorkspace" id="projen.python.uvConfig.ToolUvWorkspace"></a>

#### Initializer <a name="Initializer" id="projen.python.uvConfig.ToolUvWorkspace.Initializer"></a>

```typescript
import { python } from 'projen'

const toolUvWorkspace: python.uvConfig.ToolUvWorkspace = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.ToolUvWorkspace.property.exclude">exclude</a></code> | <code>string[]</code> | Packages to exclude as workspace members. If a package matches both `members` and `exclude`, it will be excluded. |
| <code><a href="#projen.python.uvConfig.ToolUvWorkspace.property.members">members</a></code> | <code>string[]</code> | Packages to include as workspace members. |

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="projen.python.uvConfig.ToolUvWorkspace.property.exclude"></a>

```typescript
public readonly exclude: string[];
```

- *Type:* string[]

Packages to exclude as workspace members. If a package matches both `members` and `exclude`, it will be excluded.

Supports both globs and explicit paths.

For more information on the glob syntax, refer to the [`glob` documentation](https://docs.rs/glob/latest/glob/struct.Pattern.html).

---

##### `members`<sup>Optional</sup> <a name="members" id="projen.python.uvConfig.ToolUvWorkspace.property.members"></a>

```typescript
public readonly members: string[];
```

- *Type:* string[]

Packages to include as workspace members.

Supports both globs and explicit paths.

For more information on the glob syntax, refer to the [`glob` documentation](https://docs.rs/glob/latest/glob/struct.Pattern.html).

---

### UvConfiguration <a name="UvConfiguration" id="projen.python.uvConfig.UvConfiguration"></a>

Metadata and configuration for uv.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.UvConfiguration.Initializer"></a>

```typescript
import { python } from 'projen'

const uvConfiguration: python.uvConfig.UvConfiguration = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.addBounds">addBounds</a></code> | <code>projen.python.uvConfig.AddBoundsKind</code> | The default version specifier when adding a dependency. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.allowInsecureHost">allowInsecureHost</a></code> | <code>string[]</code> | Allow insecure connections to host. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.attestations">attestations</a></code> | <code>projen.python.uvConfig.Attestations</code> | Control when to generate PEP 740 publish attestations. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.audit">audit</a></code> | <code>projen.python.uvConfig.AuditOptions</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.buildBackend">buildBackend</a></code> | <code>projen.python.uvConfig.BuildBackendSettings</code> | Configuration for the uv build backend. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.buildConstraintDependencies">buildConstraintDependencies</a></code> | <code>any[]</code> | Constraints to apply when solving build dependencies. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.cacheDir">cacheDir</a></code> | <code>string</code> | Path to the cache directory. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.cacheKeys">cacheKeys</a></code> | <code>any[]</code> | The keys to consider when caching builds for the project. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.checkUrl">checkUrl</a></code> | <code>string</code> | Check an index URL for existing files to skip duplicate uploads. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.compileBytecode">compileBytecode</a></code> | <code>boolean</code> | Compile Python files to bytecode after installation. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.concurrentBuilds">concurrentBuilds</a></code> | <code>number</code> | The maximum number of source distributions that uv will build concurrently at any given time. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.concurrentDownloads">concurrentDownloads</a></code> | <code>number</code> | The maximum number of in-flight concurrent downloads that uv will perform at any given time. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.concurrentInstalls">concurrentInstalls</a></code> | <code>number</code> | The number of threads used when installing and unzipping packages. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.configSettings">configSettings</a></code> | <code>{[ key: string ]: any}</code> | Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend, specified as `KEY=VALUE` pairs. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.configSettingsPackage">configSettingsPackage</a></code> | <code>{[ key: string ]: {[ key: string ]: any}}</code> | Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend for specific packages, specified as `KEY=VALUE` pairs. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.conflicts">conflicts</a></code> | <code>projen.python.uvConfig.SchemaConflictItem[][]</code> | A list of sets of conflicting groups or extras. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.constraintDependencies">constraintDependencies</a></code> | <code>string[]</code> | PEP 508-style requirements, e.g., `ruff==0.5.0`, or `ruff @ https://...`. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.defaultGroups">defaultGroups</a></code> | <code>any</code> | The list of `dependency-groups` to install by default. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.dependencyGroups">dependencyGroups</a></code> | <code>{[ key: string ]: projen.python.uvConfig.DependencyGroupSettings}</code> | Additional settings for `dependency-groups`. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.dependencyMetadata">dependencyMetadata</a></code> | <code>projen.python.uvConfig.StaticMetadata[]</code> | Pre-defined static metadata for dependencies of the project (direct or transitive). |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.devDependencies">devDependencies</a></code> | <code>string[]</code> | PEP 508-style requirements, e.g., `ruff==0.5.0`, or `ruff @ https://...`. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.environments">environments</a></code> | <code>string[]</code> | A list of environment markers, e.g., `python_version >= '3.6'`. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.excludeDependencies">excludeDependencies</a></code> | <code>any[]</code> | Dependencies to exclude when resolving the project's dependencies. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.excludeNewer">excludeNewer</a></code> | <code>projen.python.uvConfig.ExcludeNewerOverride</code> | Limit candidate packages to those that were uploaded prior to the given date. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.excludeNewerPackage">excludeNewerPackage</a></code> | <code>{[ key: string ]: projen.python.uvConfig.ExcludeNewerOverride}</code> | Limit candidate packages for specific packages to those that were uploaded prior to the given date. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.extraBuildDependencies">extraBuildDependencies</a></code> | <code>{[ key: string ]: any[]}</code> | Additional build dependencies for packages. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.extraBuildVariables">extraBuildVariables</a></code> | <code>{[ key: string ]: {[ key: string ]: string}}</code> | Extra environment variables to set when building certain packages. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.extraIndexUrl">extraIndexUrl</a></code> | <code>string[]</code> | Extra URLs of package indexes to use, in addition to `--index-url`. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.findLinks">findLinks</a></code> | <code>string[]</code> | Locations to search for candidate distributions, in addition to those found in the registry indexes. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.forkStrategy">forkStrategy</a></code> | <code>projen.python.uvConfig.ForkStrategy</code> | The strategy to use when selecting multiple versions of a given package across Python versions and platforms. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.graalpyInstallMirror">graalpyInstallMirror</a></code> | <code>string</code> | Mirror URL to use for downloading managed GraalPy installations. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.httpProxy">httpProxy</a></code> | <code>string</code> | The URL of the HTTP proxy to use. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.httpsProxy">httpsProxy</a></code> | <code>string</code> | The URL of the HTTPS proxy to use. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.index">index</a></code> | <code>projen.python.uvConfig.Index[]</code> | The indexes to use when resolving dependencies. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.indexStrategy">indexStrategy</a></code> | <code>projen.python.uvConfig.IndexStrategy</code> | The strategy to use when resolving against multiple index URLs. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.indexUrl">indexUrl</a></code> | <code>string</code> | The URL of the Python package index (by default: <https://pypi.org/simple>). |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.keyringProvider">keyringProvider</a></code> | <code>projen.python.uvConfig.KeyringProviderType</code> | Attempt to use `keyring` for authentication for index URLs. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.linkMode">linkMode</a></code> | <code>projen.python.uvConfig.LinkMode</code> | The method to use when installing packages from the global cache. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.managed">managed</a></code> | <code>boolean</code> | Whether the project is managed by uv. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.minimumLibcVersion">minimumLibcVersion</a></code> | <code>projen.python.uvConfig.MinimumLibcVersion</code> | The minimum libc versions to support when resolving for Linux. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.nativeTls">nativeTls</a></code> | <code>boolean</code> | Whether to load TLS certificates from the platform's native certificate store. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noBinary">noBinary</a></code> | <code>boolean</code> | Don't install pre-built wheels. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noBinaryPackage">noBinaryPackage</a></code> | <code>string[]</code> | Don't install pre-built wheels for a specific package. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noBuild">noBuild</a></code> | <code>boolean</code> | Don't build source distributions. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noBuildIsolation">noBuildIsolation</a></code> | <code>boolean</code> | Disable isolation when building source distributions. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noBuildIsolationPackage">noBuildIsolationPackage</a></code> | <code>string[]</code> | Disable isolation when building source distributions for a specific package. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noBuildPackage">noBuildPackage</a></code> | <code>string[]</code> | Don't build source distributions for a specific package. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noCache">noCache</a></code> | <code>boolean</code> | Avoid reading from or writing to the cache, instead using a temporary directory for the duration of the operation. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noIndex">noIndex</a></code> | <code>boolean</code> | Ignore all registry indexes (e.g., PyPI), instead relying on direct URL dependencies and those provided via `--find-links`. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noProxy">noProxy</a></code> | <code>string[]</code> | A list of hosts to exclude from proxying. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noSources">noSources</a></code> | <code>boolean</code> | Ignore the `tool.uv.sources` table when resolving dependencies. Used to lock against the standards-compliant, publishable package metadata, as opposed to using any local or Git sources. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.noSourcesPackage">noSourcesPackage</a></code> | <code>string[]</code> | Ignore `tool.uv.sources` for the specified packages. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.offline">offline</a></code> | <code>boolean</code> | Disable network access, relying only on locally cached data and locally available files. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.overrideDependencies">overrideDependencies</a></code> | <code>any[]</code> | Overrides to apply when resolving the project's dependencies. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.package">package</a></code> | <code>boolean</code> | Whether the project should be considered a Python package, or a non-package ("virtual") project. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pip">pip</a></code> | <code>projen.python.uvConfig.PipOptions</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.prerelease">prerelease</a></code> | <code>projen.python.uvConfig.PrereleaseMode</code> | The strategy to use when considering pre-release versions. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.prereleasePackage">prereleasePackage</a></code> | <code>{[ key: string ]: projen.python.uvConfig.PrereleaseMode}</code> | The strategy to use when considering pre-release versions for specific packages. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.preview">preview</a></code> | <code>boolean</code> | Whether to enable all experimental, preview features. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.previewFeatures">previewFeatures</a></code> | <code>any</code> | Whether to enable specific or all experimental preview features. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.proxyIndex">proxyIndex</a></code> | <code>projen.python.uvConfig.ProxyIndex[]</code> | The proxy indexes to use when resolving and downloading packages. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.publishUrl">publishUrl</a></code> | <code>string</code> | The URL for publishing packages to the Python package index (by default: <https://upload.pypi.org/legacy/>). |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pyodideInstallMirror">pyodideInstallMirror</a></code> | <code>string</code> | Mirror URL to use for downloading managed Pyodide installations. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pypyInstallMirror">pypyInstallMirror</a></code> | <code>string</code> | Mirror URL to use for downloading managed PyPy installations. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pythonDownloads">pythonDownloads</a></code> | <code>projen.python.uvConfig.PythonDownloads</code> | Whether to allow Python downloads. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pythonDownloadsJsonUrl">pythonDownloadsJsonUrl</a></code> | <code>string</code> | URL pointing to JSON of custom Python installations. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pythonInstallMirror">pythonInstallMirror</a></code> | <code>string</code> | Mirror URL for downloading managed Python installations. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.pythonPreference">pythonPreference</a></code> | <code>projen.python.uvConfig.PythonPreference</code> | Whether to prefer using Python installations that are already present on the system, or those that are downloaded and installed by uv. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.reinstall">reinstall</a></code> | <code>boolean</code> | Reinstall all packages, regardless of whether they're already installed. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.reinstallPackage">reinstallPackage</a></code> | <code>string[]</code> | Reinstall a specific package, regardless of whether it's already installed. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.requireBuildHashes">requireBuildHashes</a></code> | <code>boolean</code> | Require hashes for all build dependencies. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.requiredEnvironments">requiredEnvironments</a></code> | <code>string[]</code> | A list of environment markers, e.g., `sys_platform == 'darwin'. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.requiredVersion">requiredVersion</a></code> | <code>string</code> | Enforce a requirement on the version of uv. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.resolution">resolution</a></code> | <code>projen.python.uvConfig.ResolutionMode</code> | The strategy to use when selecting between the different compatible versions for a given package requirement. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.sources">sources</a></code> | <code>{[ key: string ]: any[]}</code> | The sources to use when resolving dependencies. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.systemCerts">systemCerts</a></code> | <code>boolean</code> | Whether to load TLS certificates from the platform's native certificate store. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.tlsCaStore">tlsCaStore</a></code> | <code>projen.python.uvConfig.TlsCaStore[]</code> | The certificate authority (CA) stores to trust when verifying TLS certificates. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.torchBackend">torchBackend</a></code> | <code>projen.python.uvConfig.TorchMode</code> | The backend to use when fetching packages in the PyTorch ecosystem. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.trustedPublishing">trustedPublishing</a></code> | <code>projen.python.uvConfig.TrustedPublishing</code> | Configure trusted publishing. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.upgrade">upgrade</a></code> | <code>boolean</code> | Allow package upgrades, ignoring pinned versions in any existing output file. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.upgradePackage">upgradePackage</a></code> | <code>string[]</code> | Allow upgrades for a specific package, ignoring pinned versions in any existing output file. |
| <code><a href="#projen.python.uvConfig.UvConfiguration.property.workspace">workspace</a></code> | <code>projen.python.uvConfig.ToolUvWorkspace</code> | The workspace definition for the project, if any. |

---

##### `addBounds`<sup>Optional</sup> <a name="addBounds" id="projen.python.uvConfig.UvConfiguration.property.addBounds"></a>

```typescript
public readonly addBounds: AddBoundsKind;
```

- *Type:* projen.python.uvConfig.AddBoundsKind

The default version specifier when adding a dependency.

When adding a dependency to the project, if no constraint or URL is provided, a constraint
is added based on the latest compatible version of the package. By default, a lower bound
constraint is used, e.g., `>=1.2.3`.

When `--frozen` is provided, no resolution is performed, and dependencies are always added
without constraints.

This option is in preview and may change in any future release.

---

##### `allowInsecureHost`<sup>Optional</sup> <a name="allowInsecureHost" id="projen.python.uvConfig.UvConfiguration.property.allowInsecureHost"></a>

```typescript
public readonly allowInsecureHost: string[];
```

- *Type:* string[]

Allow insecure connections to host.

Expects to receive either a hostname (e.g., `localhost`), a host-port pair (e.g.,
`localhost:8080`), or a URL (e.g., `https://localhost`).

WARNING: Hosts included in this list will not be verified against the system's certificate
store. Only use `--allow-insecure-host` in a secure network with verified sources, as it
bypasses SSL verification and could expose you to MITM attacks.

---

##### `attestations`<sup>Optional</sup> <a name="attestations" id="projen.python.uvConfig.UvConfiguration.property.attestations"></a>

```typescript
public readonly attestations: Attestations;
```

- *Type:* projen.python.uvConfig.Attestations

Control when to generate PEP 740 publish attestations.

With the `pypi-attestations` preview feature enabled, uv signs distributions by default
when using trusted publishing on PyPI or TestPyPI. Use `always` to require signing, even
on other indexes, or `never` to upload only attestations that already exist.

Signing sends the filename and digest to Sigstore's public instance and records the
signing identity and signature in its public transparency log.

---

##### `audit`<sup>Optional</sup> <a name="audit" id="projen.python.uvConfig.UvConfiguration.property.audit"></a>

```typescript
public readonly audit: AuditOptions;
```

- *Type:* projen.python.uvConfig.AuditOptions

---

##### `buildBackend`<sup>Optional</sup> <a name="buildBackend" id="projen.python.uvConfig.UvConfiguration.property.buildBackend"></a>

```typescript
public readonly buildBackend: BuildBackendSettings;
```

- *Type:* projen.python.uvConfig.BuildBackendSettings

Configuration for the uv build backend.

Note that those settings only apply when using the `uv_build` backend, other build backends
(such as hatchling) have their own configuration.

---

##### `buildConstraintDependencies`<sup>Optional</sup> <a name="buildConstraintDependencies" id="projen.python.uvConfig.UvConfiguration.property.buildConstraintDependencies"></a>

```typescript
public readonly buildConstraintDependencies: any[];
```

- *Type:* any[]

Constraints to apply when solving build dependencies.

Build constraints are used to restrict the versions of build dependencies that are selected
when building a package during resolution or installation.

Including a package as a constraint will _not_ trigger installation of the package during
a build; instead, the package must be requested elsewhere in the project's build dependency
graph.

!!! note
In `uv lock`, `uv sync`, and `uv run`, uv will only read `build-constraint-dependencies` from
the `pyproject.toml` at the workspace root, and will ignore any declarations in other
workspace members or `uv.toml` files.

Hashes can be included to verify downloaded build dependency archives. To provide hashes,
use a table with `requirement` and `hashes`. uv records these hashes in `uv.lock`.

---

##### `cacheDir`<sup>Optional</sup> <a name="cacheDir" id="projen.python.uvConfig.UvConfiguration.property.cacheDir"></a>

```typescript
public readonly cacheDir: string;
```

- *Type:* string

Path to the cache directory.

---

##### `cacheKeys`<sup>Optional</sup> <a name="cacheKeys" id="projen.python.uvConfig.UvConfiguration.property.cacheKeys"></a>

```typescript
public readonly cacheKeys: any[];
```

- *Type:* any[]

The keys to consider when caching builds for the project.

Cache keys enable you to specify the files or directories that should trigger a rebuild when
modified. By default, uv will rebuild a project whenever the `pyproject.toml`, `setup.py`,
or `setup.cfg` files in the project directory are modified, or if a `src` directory is
added or removed, i.e.:

```toml
cache-keys = [{ file = "pyproject.toml" }, { file = "setup.py" }, { file = "setup.cfg" }, { dir = "src" }]
```

As an example: if a project uses dynamic metadata to read its dependencies from a
`requirements.txt` file, you can specify `cache-keys = [{ file = "requirements.txt" }, { file = "pyproject.toml" }]`
to ensure that the project is rebuilt whenever the `requirements.txt` file is modified (in
addition to watching the `pyproject.toml`).

Globs are supported, following the syntax of the [`glob`](https://docs.rs/glob/0.3.1/glob/struct.Pattern.html)
crate. For example, to invalidate the cache whenever a `.toml` file in the project directory
or any of its subdirectories is modified, you can specify `cache-keys = [{ file = "*_/*.toml" }]`.
Note that the use of globs can be expensive, as uv may need to walk the filesystem to
determine whether any files have changed.

Cache keys can also include version control information. For example, if a project uses
`setuptools_scm` to read its version from a Git commit, you can specify `cache-keys = [{ git = { commit = true } }, { file = "pyproject.toml" }]`
to include the current Git commit hash in the cache key (in addition to the
`pyproject.toml`). Git tags are also supported via `cache-keys = [{ git = { commit = true, tags = true } }]`.

Cache keys can also include environment variables. For example, if a project relies on
`MACOSX_DEPLOYMENT_TARGET` or other environment variables to determine its behavior, you can
specify `cache-keys = [{ env = "MACOSX_DEPLOYMENT_TARGET" }]` to invalidate the cache
whenever the environment variable changes.

Cache keys only affect the project defined by the `pyproject.toml` in which they're
specified (as opposed to, e.g., affecting all members in a workspace), and all paths and
globs are interpreted as relative to the project directory.

---

##### `checkUrl`<sup>Optional</sup> <a name="checkUrl" id="projen.python.uvConfig.UvConfiguration.property.checkUrl"></a>

```typescript
public readonly checkUrl: string;
```

- *Type:* string

Check an index URL for existing files to skip duplicate uploads.

This option allows retrying publishing that failed after only some, but not all files have
been uploaded, and handles error due to parallel uploads of the same file.

Before uploading, the index is checked. If the exact same file already exists in the index,
the file will not be uploaded. If an error occurred during the upload, the index is checked
again, to handle cases where the identical file was uploaded twice in parallel.

The exact behavior will vary based on the index. When uploading to PyPI, uploading the same
file succeeds even without `--check-url`, while most other indexes error.

The index must provide one of the supported hashes (SHA-256, SHA-384, or SHA-512).

---

##### `compileBytecode`<sup>Optional</sup> <a name="compileBytecode" id="projen.python.uvConfig.UvConfiguration.property.compileBytecode"></a>

```typescript
public readonly compileBytecode: boolean;
```

- *Type:* boolean

Compile Python files to bytecode after installation.

By default, uv does not compile Python (`.py`) files to bytecode (`__pycache__/*.pyc`);
instead, compilation is performed lazily the first time a module is imported. For use-cases
in which start time is critical, such as CLI applications and Docker containers, this option
can be enabled to trade longer installation times for faster start times.

When enabled, uv will process the entire site-packages directory (including packages that
are not being modified by the current operation) for consistency. Like pip, it will also
ignore errors.

---

##### `concurrentBuilds`<sup>Optional</sup> <a name="concurrentBuilds" id="projen.python.uvConfig.UvConfiguration.property.concurrentBuilds"></a>

```typescript
public readonly concurrentBuilds: number;
```

- *Type:* number
- *Default:* the number of available CPU cores.

The maximum number of source distributions that uv will build concurrently at any given time.

Defaults to the number of available CPU cores.

---

##### `concurrentDownloads`<sup>Optional</sup> <a name="concurrentDownloads" id="projen.python.uvConfig.UvConfiguration.property.concurrentDownloads"></a>

```typescript
public readonly concurrentDownloads: number;
```

- *Type:* number

The maximum number of in-flight concurrent downloads that uv will perform at any given time.

---

##### `concurrentInstalls`<sup>Optional</sup> <a name="concurrentInstalls" id="projen.python.uvConfig.UvConfiguration.property.concurrentInstalls"></a>

```typescript
public readonly concurrentInstalls: number;
```

- *Type:* number
- *Default:* the number of available CPU cores.

The number of threads used when installing and unzipping packages.

Defaults to the number of available CPU cores.

---

##### `configSettings`<sup>Optional</sup> <a name="configSettings" id="projen.python.uvConfig.UvConfiguration.property.configSettings"></a>

```typescript
public readonly configSettings: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend, specified as `KEY=VALUE` pairs.

---

##### `configSettingsPackage`<sup>Optional</sup> <a name="configSettingsPackage" id="projen.python.uvConfig.UvConfiguration.property.configSettingsPackage"></a>

```typescript
public readonly configSettingsPackage: {[ key: string ]: {[ key: string ]: any}};
```

- *Type:* {[ key: string ]: {[ key: string ]: any}}

Settings to pass to the [PEP 517](https://peps.python.org/pep-0517/) build backend for specific packages, specified as `KEY=VALUE` pairs.

Accepts a map from package names to string key-value pairs.

---

##### `conflicts`<sup>Optional</sup> <a name="conflicts" id="projen.python.uvConfig.UvConfiguration.property.conflicts"></a>

```typescript
public readonly conflicts: SchemaConflictItem[][];
```

- *Type:* projen.python.uvConfig.SchemaConflictItem[][]

A list of sets of conflicting groups or extras.

---

##### `constraintDependencies`<sup>Optional</sup> <a name="constraintDependencies" id="projen.python.uvConfig.UvConfiguration.property.constraintDependencies"></a>

```typescript
public readonly constraintDependencies: string[];
```

- *Type:* string[]

PEP 508-style requirements, e.g., `ruff==0.5.0`, or `ruff @ https://...`.

---

##### `defaultGroups`<sup>Optional</sup> <a name="defaultGroups" id="projen.python.uvConfig.UvConfiguration.property.defaultGroups"></a>

```typescript
public readonly defaultGroups: any;
```

- *Type:* any

The list of `dependency-groups` to install by default.

Can also be the literal `"all"` to default enable all groups.

---

##### `dependencyGroups`<sup>Optional</sup> <a name="dependencyGroups" id="projen.python.uvConfig.UvConfiguration.property.dependencyGroups"></a>

```typescript
public readonly dependencyGroups: {[ key: string ]: DependencyGroupSettings};
```

- *Type:* {[ key: string ]: projen.python.uvConfig.DependencyGroupSettings}

Additional settings for `dependency-groups`.

Currently this can only be used to add `requires-python` constraints
to dependency groups (typically to inform uv that your dev tooling
has a higher python requirement than your actual project).

This cannot be used to define dependency groups, use the top-level
`[dependency-groups]` table for that.

---

##### `dependencyMetadata`<sup>Optional</sup> <a name="dependencyMetadata" id="projen.python.uvConfig.UvConfiguration.property.dependencyMetadata"></a>

```typescript
public readonly dependencyMetadata: StaticMetadata[];
```

- *Type:* projen.python.uvConfig.StaticMetadata[]

Pre-defined static metadata for dependencies of the project (direct or transitive).

When
provided, enables the resolver to use the specified metadata instead of querying the
registry or building the relevant package from source.

Metadata should be provided in adherence with the [Metadata 2.3](https://packaging.python.org/en/latest/specifications/core-metadata/)
standard, though only the following fields are respected:

- `name`: The name of the package.
- (Optional) `version`: The version of the package. If omitted, the metadata will be applied
to all versions of the package.
- (Optional) `requires-dist`: The dependencies of the package (e.g., `werkzeug>=0.14`).
- (Optional) `requires-python`: The Python version required by the package (e.g., `>=3.10`).
- (Optional) `provides-extra`: The extras provided by the package.

---

##### `devDependencies`<sup>Optional</sup> <a name="devDependencies" id="projen.python.uvConfig.UvConfiguration.property.devDependencies"></a>

```typescript
public readonly devDependencies: string[];
```

- *Type:* string[]

PEP 508-style requirements, e.g., `ruff==0.5.0`, or `ruff @ https://...`.

---

##### `environments`<sup>Optional</sup> <a name="environments" id="projen.python.uvConfig.UvConfiguration.property.environments"></a>

```typescript
public readonly environments: string[];
```

- *Type:* string[]

A list of environment markers, e.g., `python_version >= '3.6'`.

---

##### `excludeDependencies`<sup>Optional</sup> <a name="excludeDependencies" id="projen.python.uvConfig.UvConfiguration.property.excludeDependencies"></a>

```typescript
public readonly excludeDependencies: any[];
```

- *Type:* any[]

Dependencies to exclude when resolving the project's dependencies.

Excludes are used to prevent a package from being selected during resolution,
regardless of whether it's requested by any other package. When a package is excluded,
it will be omitted from the dependency list entirely.

Including a package as an exclusion will prevent it from being installed, even if
it's requested by transitive dependencies. This can be useful for removing optional
dependencies or working around packages with broken dependencies.

Exclusions can be limited to the dependencies declared by a specific package version by
using a table with `package` and `dependencies`. The `package` table identifies the package
whose dependencies will be excluded by `name` and, optionally, `version`. If `version` is
omitted, the exclusions apply to all versions of that package. A version-specific entry
takes precedence over an all-versions entry.

!!! note
In `uv lock`, `uv sync`, and `uv run`, uv will only read `exclude-dependencies` from
the `pyproject.toml` at the workspace root, and will ignore any declarations in other
workspace members or `uv.toml` files.

---

##### `excludeNewer`<sup>Optional</sup> <a name="excludeNewer" id="projen.python.uvConfig.UvConfiguration.property.excludeNewer"></a>

```typescript
public readonly excludeNewer: ExcludeNewerOverride;
```

- *Type:* projen.python.uvConfig.ExcludeNewerOverride

Limit candidate packages to those that were uploaded prior to the given date.

The date is compared against the upload time of each individual distribution artifact
(i.e., when each file was uploaded to the package index), not the release date of the
package version.

Accepts RFC 3339 timestamps (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g.,
`24 hours`, `1 week`, `30 days`), or an ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).

Durations do not respect semantics of the local time zone and are always resolved to a fixed
number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
Calendar units such as months and years are not allowed.

Set to `false` to disable `exclude-newer`.

---

##### `excludeNewerPackage`<sup>Optional</sup> <a name="excludeNewerPackage" id="projen.python.uvConfig.UvConfiguration.property.excludeNewerPackage"></a>

```typescript
public readonly excludeNewerPackage: {[ key: string ]: ExcludeNewerOverride};
```

- *Type:* {[ key: string ]: projen.python.uvConfig.ExcludeNewerOverride}

Limit candidate packages for specific packages to those that were uploaded prior to the given date.

Accepts a dictionary format of `PACKAGE = "DATE"` pairs, where `DATE` is an RFC 3339
timestamp (e.g., `2006-12-02T02:07:43Z`), a "friendly" duration (e.g., `24 hours`, `1 week`,
`30 days`), or a ISO 8601 duration (e.g., `PT24H`, `P7D`, `P30D`).

Durations do not respect semantics of the local time zone and are always resolved to a fixed
number of seconds assuming that a day is 24 hours (e.g., DST transitions are ignored).
Calendar units such as months and years are not allowed.

Set a package to `false` to exempt it from the global [`exclude-newer`](#exclude-newer)
constraint entirely.

---

##### `extraBuildDependencies`<sup>Optional</sup> <a name="extraBuildDependencies" id="projen.python.uvConfig.UvConfiguration.property.extraBuildDependencies"></a>

```typescript
public readonly extraBuildDependencies: {[ key: string ]: any[]};
```

- *Type:* {[ key: string ]: any[]}

Additional build dependencies for packages.

This allows extending the PEP 517 build environment for the project's dependencies with
additional packages. This is useful for packages that assume the presence of packages like
`pip`, and do not declare them as build dependencies.

---

##### `extraBuildVariables`<sup>Optional</sup> <a name="extraBuildVariables" id="projen.python.uvConfig.UvConfiguration.property.extraBuildVariables"></a>

```typescript
public readonly extraBuildVariables: {[ key: string ]: {[ key: string ]: string}};
```

- *Type:* {[ key: string ]: {[ key: string ]: string}}

Extra environment variables to set when building certain packages.

Environment variables will be added to the environment when building the
specified packages.

---

##### `extraIndexUrl`<sup>Optional</sup> <a name="extraIndexUrl" id="projen.python.uvConfig.UvConfiguration.property.extraIndexUrl"></a>

```typescript
public readonly extraIndexUrl: string[];
```

- *Type:* string[]

Extra URLs of package indexes to use, in addition to `--index-url`.

Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
(the simple repository API), or a local directory laid out in the same format.

All indexes provided via this flag take priority over the index specified by
[`index_url`](#index-url) or [`index`](#index) with `default = true`. When multiple indexes
are provided, earlier values take priority.

To control uv's resolution strategy when multiple indexes are present, see
[`index_strategy`](#index-strategy).

(Deprecated: use `index` instead.)

---

##### `findLinks`<sup>Optional</sup> <a name="findLinks" id="projen.python.uvConfig.UvConfiguration.property.findLinks"></a>

```typescript
public readonly findLinks: string[];
```

- *Type:* string[]

Locations to search for candidate distributions, in addition to those found in the registry indexes.

If a path, the target must be a directory that contains packages as wheel files (`.whl`) or
source distributions (e.g., `.tar.gz` or `.zip`) at the top level.

If a URL, the page must contain a flat list of links to package files adhering to the
formats described above.

---

##### `forkStrategy`<sup>Optional</sup> <a name="forkStrategy" id="projen.python.uvConfig.UvConfiguration.property.forkStrategy"></a>

```typescript
public readonly forkStrategy: ForkStrategy;
```

- *Type:* projen.python.uvConfig.ForkStrategy

The strategy to use when selecting multiple versions of a given package across Python versions and platforms.

By default, uv will optimize for selecting the latest version of each package for each
supported Python version (`requires-python`), while minimizing the number of selected
versions across platforms.

Under `fewest`, uv will minimize the number of selected versions for each package,
preferring older versions that are compatible with a wider range of supported Python
versions or platforms.

---

##### `graalpyInstallMirror`<sup>Optional</sup> <a name="graalpyInstallMirror" id="projen.python.uvConfig.UvConfiguration.property.graalpyInstallMirror"></a>

```typescript
public readonly graalpyInstallMirror: string;
```

- *Type:* string

Mirror URL to use for downloading managed GraalPy installations.

By default, managed GraalPy installations are downloaded from [GitHub](https://github.com/oracle/graalpython/releases).
This variable can be set to a mirror URL to use a different source for GraalPy installations.
The provided URL will replace `https://github.com/oracle/graalpython/releases/download` in, e.g., `https://github.com/oracle/graalpython/releases/download/graal-24.2.2/graalpy-24.2.2-macos-aarch64.tar.gz`.

Distributions can be read from a local directory by using the `file://` URL scheme.

---

##### `httpProxy`<sup>Optional</sup> <a name="httpProxy" id="projen.python.uvConfig.UvConfiguration.property.httpProxy"></a>

```typescript
public readonly httpProxy: string;
```

- *Type:* string

The URL of the HTTP proxy to use.

---

##### `httpsProxy`<sup>Optional</sup> <a name="httpsProxy" id="projen.python.uvConfig.UvConfiguration.property.httpsProxy"></a>

```typescript
public readonly httpsProxy: string;
```

- *Type:* string

The URL of the HTTPS proxy to use.

---

##### `index`<sup>Optional</sup> <a name="index" id="projen.python.uvConfig.UvConfiguration.property.index"></a>

```typescript
public readonly index: Index[];
```

- *Type:* projen.python.uvConfig.Index[]

The indexes to use when resolving dependencies.

Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
(the simple repository API), or a local directory laid out in the same format.

Indexes are considered in the order in which they're defined, such that the first-defined
index has the highest priority. Further, the indexes provided by this setting are given
higher priority than any indexes specified via [`index_url`](#index-url) or
[`extra_index_url`](#extra-index-url). uv will only consider the first index that contains
a given package, unless an alternative [index strategy](#index-strategy) is specified.

If an index is marked as `explicit = true`, it will be used exclusively for the
dependencies that select it explicitly via `[tool.uv.sources]`, as in:

```toml
[[tool.uv.index]]
name = "pytorch"
url = "https://download.pytorch.org/whl/cu130"
explicit = true

[tool.uv.sources]
torch = { index = "pytorch" }
```

If an index is marked as `default = true`, it will be moved to the end of the prioritized list, such that it is
given the lowest priority when resolving packages. Additionally, marking an index as default will disable the
PyPI default index.

---

##### `indexStrategy`<sup>Optional</sup> <a name="indexStrategy" id="projen.python.uvConfig.UvConfiguration.property.indexStrategy"></a>

```typescript
public readonly indexStrategy: IndexStrategy;
```

- *Type:* projen.python.uvConfig.IndexStrategy

The strategy to use when resolving against multiple index URLs.

By default, uv will stop at the first index on which a given package is available, and
limit resolutions to those present on that first index (`first-index`). This prevents
"dependency confusion" attacks, whereby an attacker can upload a malicious package under the
same name to an alternate index.

---

##### `indexUrl`<sup>Optional</sup> <a name="indexUrl" id="projen.python.uvConfig.UvConfiguration.property.indexUrl"></a>

```typescript
public readonly indexUrl: string;
```

- *Type:* string

The URL of the Python package index (by default: <https://pypi.org/simple>).

Accepts either a repository compliant with [PEP 503](https://peps.python.org/pep-0503/)
(the simple repository API), or a local directory laid out in the same format.

The index provided by this setting is given lower priority than any indexes specified via
[`extra_index_url`](#extra-index-url) or [`index`](#index).

(Deprecated: use `index` instead.)

---

##### `keyringProvider`<sup>Optional</sup> <a name="keyringProvider" id="projen.python.uvConfig.UvConfiguration.property.keyringProvider"></a>

```typescript
public readonly keyringProvider: KeyringProviderType;
```

- *Type:* projen.python.uvConfig.KeyringProviderType

Attempt to use `keyring` for authentication for index URLs.

At present, only `--keyring-provider subprocess` is supported, which configures uv to
use the `keyring` CLI to handle authentication.

---

##### `linkMode`<sup>Optional</sup> <a name="linkMode" id="projen.python.uvConfig.UvConfiguration.property.linkMode"></a>

```typescript
public readonly linkMode: LinkMode;
```

- *Type:* projen.python.uvConfig.LinkMode
- *Default:* clone` (also known as Copy-on-Write) on macOS and Linux, and `hardlink` on

The method to use when installing packages from the global cache.

Defaults to `clone` (also known as Copy-on-Write) on macOS and Linux, and `hardlink` on
Windows.

WARNING: The use of symlink link mode is discouraged, as they create tight coupling between
the cache and the target environment. For example, clearing the cache (`uv cache clean`)
will break all installed packages by way of removing the underlying source files. Use
symlinks with caution.

---

##### `managed`<sup>Optional</sup> <a name="managed" id="projen.python.uvConfig.UvConfiguration.property.managed"></a>

```typescript
public readonly managed: boolean;
```

- *Type:* boolean

Whether the project is managed by uv.

If `false`, uv will ignore the project when
`uv run` is invoked.

---

##### `minimumLibcVersion`<sup>Optional</sup> <a name="minimumLibcVersion" id="projen.python.uvConfig.UvConfiguration.property.minimumLibcVersion"></a>

```typescript
public readonly minimumLibcVersion: MinimumLibcVersion;
```

- *Type:* projen.python.uvConfig.MinimumLibcVersion

The minimum libc versions to support when resolving for Linux.

During universal resolution, wheels must support the configured libc versions to satisfy
`required-environments`. For example, `{ glibc = "2.31" }` accepts `manylinux_2_17` wheels
as coverage, but not `manylinux_2_34` wheels. Both are retained in the lockfile so installation
can select the best wheel for the current machine. An omitted libc is not required.

Use `required-environments` to specify the Linux architectures to support. Each configured
libc version needs compatible wheels for those environments. Generic Linux wheels do not
constrain libc and can satisfy either implementation. Packages with a usable source
distribution can still be selected.

This setting is respected by `uv lock` and `uv pip compile --universal`.

This option is in preview and may change in any future release. Use
`--preview-features minimum-libc-version` or configure
`preview-features = ["minimum-libc-version"]` to disable the warning.

---

##### `nativeTls`<sup>Optional</sup> <a name="nativeTls" id="projen.python.uvConfig.UvConfiguration.property.nativeTls"></a>

```typescript
public readonly nativeTls: boolean;
```

- *Type:* boolean

Whether to load TLS certificates from the platform's native certificate store.

Set [`tls-ca-store`](#tls-ca-store) to `"system"` in place of `native-tls = true`
or `"bundled"` in place of `native-tls = false`.

---

##### `noBinary`<sup>Optional</sup> <a name="noBinary" id="projen.python.uvConfig.UvConfiguration.property.noBinary"></a>

```typescript
public readonly noBinary: boolean;
```

- *Type:* boolean

Don't install pre-built wheels.

The given packages will be built and installed from source. The resolver will still use
pre-built wheels to extract package metadata, if available.

---

##### `noBinaryPackage`<sup>Optional</sup> <a name="noBinaryPackage" id="projen.python.uvConfig.UvConfiguration.property.noBinaryPackage"></a>

```typescript
public readonly noBinaryPackage: string[];
```

- *Type:* string[]

Don't install pre-built wheels for a specific package.

---

##### `noBuild`<sup>Optional</sup> <a name="noBuild" id="projen.python.uvConfig.UvConfiguration.property.noBuild"></a>

```typescript
public readonly noBuild: boolean;
```

- *Type:* boolean

Don't build source distributions.

When enabled, uv will reuse cached wheels from previously built source distributions, but
operations that require building a source distribution will exit with an error. First-party
packages, such as projects in the workspace, will still be built. uv will also still build
editable requirements, and their build backends may run arbitrary Python code.

---

##### `noBuildIsolation`<sup>Optional</sup> <a name="noBuildIsolation" id="projen.python.uvConfig.UvConfiguration.property.noBuildIsolation"></a>

```typescript
public readonly noBuildIsolation: boolean;
```

- *Type:* boolean

Disable isolation when building source distributions.

Assumes that build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
are already installed.

---

##### `noBuildIsolationPackage`<sup>Optional</sup> <a name="noBuildIsolationPackage" id="projen.python.uvConfig.UvConfiguration.property.noBuildIsolationPackage"></a>

```typescript
public readonly noBuildIsolationPackage: string[];
```

- *Type:* string[]

Disable isolation when building source distributions for a specific package.

Assumes that the packages' build dependencies specified by [PEP 518](https://peps.python.org/pep-0518/)
are already installed.

---

##### `noBuildPackage`<sup>Optional</sup> <a name="noBuildPackage" id="projen.python.uvConfig.UvConfiguration.property.noBuildPackage"></a>

```typescript
public readonly noBuildPackage: string[];
```

- *Type:* string[]

Don't build source distributions for a specific package.

First-party packages, such as projects in the workspace, will still be built.

---

##### `noCache`<sup>Optional</sup> <a name="noCache" id="projen.python.uvConfig.UvConfiguration.property.noCache"></a>

```typescript
public readonly noCache: boolean;
```

- *Type:* boolean

Avoid reading from or writing to the cache, instead using a temporary directory for the duration of the operation.

---

##### `noIndex`<sup>Optional</sup> <a name="noIndex" id="projen.python.uvConfig.UvConfiguration.property.noIndex"></a>

```typescript
public readonly noIndex: boolean;
```

- *Type:* boolean

Ignore all registry indexes (e.g., PyPI), instead relying on direct URL dependencies and those provided via `--find-links`.

---

##### `noProxy`<sup>Optional</sup> <a name="noProxy" id="projen.python.uvConfig.UvConfiguration.property.noProxy"></a>

```typescript
public readonly noProxy: string[];
```

- *Type:* string[]

A list of hosts to exclude from proxying.

---

##### `noSources`<sup>Optional</sup> <a name="noSources" id="projen.python.uvConfig.UvConfiguration.property.noSources"></a>

```typescript
public readonly noSources: boolean;
```

- *Type:* boolean

Ignore the `tool.uv.sources` table when resolving dependencies. Used to lock against the standards-compliant, publishable package metadata, as opposed to using any local or Git sources.

---

##### `noSourcesPackage`<sup>Optional</sup> <a name="noSourcesPackage" id="projen.python.uvConfig.UvConfiguration.property.noSourcesPackage"></a>

```typescript
public readonly noSourcesPackage: string[];
```

- *Type:* string[]

Ignore `tool.uv.sources` for the specified packages.

---

##### `offline`<sup>Optional</sup> <a name="offline" id="projen.python.uvConfig.UvConfiguration.property.offline"></a>

```typescript
public readonly offline: boolean;
```

- *Type:* boolean

Disable network access, relying only on locally cached data and locally available files.

---

##### `overrideDependencies`<sup>Optional</sup> <a name="overrideDependencies" id="projen.python.uvConfig.UvConfiguration.property.overrideDependencies"></a>

```typescript
public readonly overrideDependencies: any[];
```

- *Type:* any[]

Overrides to apply when resolving the project's dependencies.

Overrides are used to force selection of a specific version of a package, regardless of the
version requested by any other package, and regardless of whether choosing that version
would typically constitute an invalid resolution.

While constraints are _additive_, in that they're combined with the requirements of the
constituent packages, overrides are _absolute_, in that they completely replace the
requirements of any constituent packages.

Including a package as an override will _not_ trigger installation of the package on its
own; instead, the package must be requested elsewhere in the project's first-party or
transitive dependencies.

Overrides can be limited to the dependencies declared by a specific package version by
using a table with `package` and `dependencies`. The `package` table identifies the package
whose dependencies will be overridden by `name` and, optionally, `version`. If `version` is
omitted, the overrides apply to all versions of that package. Requirements in `dependencies`
replace dependencies with the same name and add dependencies that are not declared by the
package. Dependencies not listed in `dependencies` are left unchanged.

Scoped overrides currently support registry version specifiers only. Direct URL and path
sources, including Git sources, and explicit indexes are not supported.

!!! note
In `uv lock`, `uv sync`, and `uv run`, uv will only read `override-dependencies` from
the `pyproject.toml` at the workspace root, and will ignore any declarations in other
workspace members or `uv.toml` files.

---

##### `package`<sup>Optional</sup> <a name="package" id="projen.python.uvConfig.UvConfiguration.property.package"></a>

```typescript
public readonly package: boolean;
```

- *Type:* boolean

Whether the project should be considered a Python package, or a non-package ("virtual") project.

Packages are built and installed into the virtual environment in editable mode and thus
require a build backend, while virtual projects are _not_ built or installed; instead, only
their dependencies are included in the virtual environment.

Creating a package requires that a `build-system` is present in the `pyproject.toml`, and
that the project adheres to a structure that adheres to the build backend's expectations
(e.g., a `src` layout).

---

##### `pip`<sup>Optional</sup> <a name="pip" id="projen.python.uvConfig.UvConfiguration.property.pip"></a>

```typescript
public readonly pip: PipOptions;
```

- *Type:* projen.python.uvConfig.PipOptions

---

##### `prerelease`<sup>Optional</sup> <a name="prerelease" id="projen.python.uvConfig.UvConfiguration.property.prerelease"></a>

```typescript
public readonly prerelease: PrereleaseMode;
```

- *Type:* projen.python.uvConfig.PrereleaseMode

The strategy to use when considering pre-release versions.

By default, uv will prefer stable candidates, falling back to pre-releases only after every
stable candidate that satisfies the active constraints is rejected
(`if-necessary`).

---

##### `prereleasePackage`<sup>Optional</sup> <a name="prereleasePackage" id="projen.python.uvConfig.UvConfiguration.property.prereleasePackage"></a>

```typescript
public readonly prereleasePackage: {[ key: string ]: PrereleaseMode};
```

- *Type:* {[ key: string ]: projen.python.uvConfig.PrereleaseMode}

The strategy to use when considering pre-release versions for specific packages.

Package-specific modes take precedence over the global [`prerelease`](#prerelease) mode.
Accepts a dictionary mapping package names to any supported pre-release mode.

---

##### `preview`<sup>Optional</sup> <a name="preview" id="projen.python.uvConfig.UvConfiguration.property.preview"></a>

```typescript
public readonly preview: boolean;
```

- *Type:* boolean

Whether to enable all experimental, preview features.

Use `preview-features` instead.

---

##### `previewFeatures`<sup>Optional</sup> <a name="previewFeatures" id="projen.python.uvConfig.UvConfiguration.property.previewFeatures"></a>

```typescript
public readonly previewFeatures: any;
```

- *Type:* any

Whether to enable specific or all experimental preview features.

Unknown feature names are ignored with a warning.

---

##### `proxyIndex`<sup>Optional</sup> <a name="proxyIndex" id="projen.python.uvConfig.UvConfiguration.property.proxyIndex"></a>

```typescript
public readonly proxyIndex: ProxyIndex[];
```

- *Type:* projen.python.uvConfig.ProxyIndex[]

The proxy indexes to use when resolving and downloading packages.

`proxy-for` selects the upstream index by name or Simple API URL. uv looks up packages
at the proxy's `url` and downloads files under the proxy's `artifact-base-url`.

In lockfiles, uv records the upstream index URL. For package file URLs, uv replaces
the proxy's `artifact-base-url` with the upstream index's `artifact-base-url`.

---

##### `publishUrl`<sup>Optional</sup> <a name="publishUrl" id="projen.python.uvConfig.UvConfiguration.property.publishUrl"></a>

```typescript
public readonly publishUrl: string;
```

- *Type:* string

The URL for publishing packages to the Python package index (by default: <https://upload.pypi.org/legacy/>).

---

##### `pyodideInstallMirror`<sup>Optional</sup> <a name="pyodideInstallMirror" id="projen.python.uvConfig.UvConfiguration.property.pyodideInstallMirror"></a>

```typescript
public readonly pyodideInstallMirror: string;
```

- *Type:* string

Mirror URL to use for downloading managed Pyodide installations.

By default, managed Pyodide installations are downloaded from [GitHub](https://github.com/pyodide/pyodide/releases).
This variable can be set to a mirror URL to use a different source for Pyodide installations.
The provided URL will replace `https://github.com/pyodide/pyodide/releases/download` in, e.g., `https://github.com/pyodide/pyodide/releases/download/0.29.5/xbuildenv-0.29.5.tar.gz`.

Distributions can be read from a local directory by using the `file://` URL scheme.

---

##### `pypyInstallMirror`<sup>Optional</sup> <a name="pypyInstallMirror" id="projen.python.uvConfig.UvConfiguration.property.pypyInstallMirror"></a>

```typescript
public readonly pypyInstallMirror: string;
```

- *Type:* string

Mirror URL to use for downloading managed PyPy installations.

By default, managed PyPy installations are downloaded from [downloads.python.org](https://downloads.python.org/).
This variable can be set to a mirror URL to use a different source for PyPy installations.
The provided URL will replace `https://downloads.python.org/pypy` in, e.g., `https://downloads.python.org/pypy/pypy3.8-v7.3.7-osx64.tar.bz2`.

Distributions can be read from a
local directory by using the `file://` URL scheme.

---

##### `pythonDownloads`<sup>Optional</sup> <a name="pythonDownloads" id="projen.python.uvConfig.UvConfiguration.property.pythonDownloads"></a>

```typescript
public readonly pythonDownloads: PythonDownloads;
```

- *Type:* projen.python.uvConfig.PythonDownloads

Whether to allow Python downloads.

---

##### `pythonDownloadsJsonUrl`<sup>Optional</sup> <a name="pythonDownloadsJsonUrl" id="projen.python.uvConfig.UvConfiguration.property.pythonDownloadsJsonUrl"></a>

```typescript
public readonly pythonDownloadsJsonUrl: string;
```

- *Type:* string

URL pointing to JSON of custom Python installations.

---

##### `pythonInstallMirror`<sup>Optional</sup> <a name="pythonInstallMirror" id="projen.python.uvConfig.UvConfiguration.property.pythonInstallMirror"></a>

```typescript
public readonly pythonInstallMirror: string;
```

- *Type:* string

Mirror URL for downloading managed Python installations.

By default, managed Python installations are downloaded from [`python-build-standalone`](https://github.com/astral-sh/python-build-standalone).
This variable can be set to a mirror URL to use a different source for Python installations.
The provided URL will replace `https://github.com/astral-sh/python-build-standalone/releases/download` in, e.g., `https://github.com/astral-sh/python-build-standalone/releases/download/20240713/cpython-3.12.4%2B20240713-aarch64-apple-darwin-install_only.tar.gz`.

Distributions can be read from a local directory by using the `file://` URL scheme.

---

##### `pythonPreference`<sup>Optional</sup> <a name="pythonPreference" id="projen.python.uvConfig.UvConfiguration.property.pythonPreference"></a>

```typescript
public readonly pythonPreference: PythonPreference;
```

- *Type:* projen.python.uvConfig.PythonPreference

Whether to prefer using Python installations that are already present on the system, or those that are downloaded and installed by uv.

---

##### `reinstall`<sup>Optional</sup> <a name="reinstall" id="projen.python.uvConfig.UvConfiguration.property.reinstall"></a>

```typescript
public readonly reinstall: boolean;
```

- *Type:* boolean

Reinstall all packages, regardless of whether they're already installed.

Implies `refresh`.

---

##### `reinstallPackage`<sup>Optional</sup> <a name="reinstallPackage" id="projen.python.uvConfig.UvConfiguration.property.reinstallPackage"></a>

```typescript
public readonly reinstallPackage: string[];
```

- *Type:* string[]

Reinstall a specific package, regardless of whether it's already installed.

Implies
`refresh-package`.

---

##### `requireBuildHashes`<sup>Optional</sup> <a name="requireBuildHashes" id="projen.python.uvConfig.UvConfiguration.property.requireBuildHashes"></a>

```typescript
public readonly requireBuildHashes: boolean;
```

- *Type:* boolean

Require hashes for all build dependencies.

uv checks hashes provided in `build-constraint-dependencies` when downloading build
dependencies. Enable this setting to require a hash for every build dependency, including
transitive dependencies. You can also provide hashes as URL fragments in
`build-system.requires`. Hashes returned by a build backend do not count.

Hashes are not required for the `uv_build` backend bundled in uv. When build isolation is
disabled, build dependencies must already be installed and their hashes are not checked.
Already-installed packages and previously built wheels are not checked.

This setting also applies to `uv pip` commands, where it can be overridden in `[tool.uv.pip]`.

---

##### `requiredEnvironments`<sup>Optional</sup> <a name="requiredEnvironments" id="projen.python.uvConfig.UvConfiguration.property.requiredEnvironments"></a>

```typescript
public readonly requiredEnvironments: string[];
```

- *Type:* string[]

A list of environment markers, e.g., `sys_platform == 'darwin'.

---

##### `requiredVersion`<sup>Optional</sup> <a name="requiredVersion" id="projen.python.uvConfig.UvConfiguration.property.requiredVersion"></a>

```typescript
public readonly requiredVersion: string;
```

- *Type:* string

Enforce a requirement on the version of uv.

If the version of uv does not meet the requirement at runtime, uv will exit
with an error.

Accepts a [PEP 440](https://peps.python.org/pep-0440/) specifier, like `==0.5.0` or `>=0.5.0`.

---

##### `resolution`<sup>Optional</sup> <a name="resolution" id="projen.python.uvConfig.UvConfiguration.property.resolution"></a>

```typescript
public readonly resolution: ResolutionMode;
```

- *Type:* projen.python.uvConfig.ResolutionMode

The strategy to use when selecting between the different compatible versions for a given package requirement.

By default, uv will use the latest compatible version of each package (`highest`).

---

##### `sources`<sup>Optional</sup> <a name="sources" id="projen.python.uvConfig.UvConfiguration.property.sources"></a>

```typescript
public readonly sources: {[ key: string ]: any[]};
```

- *Type:* {[ key: string ]: any[]}

The sources to use when resolving dependencies.

`tool.uv.sources` enriches the dependency metadata with additional sources, incorporated
during development. A dependency source can be a Git repository, a URL, a local path, or an
alternative registry.

See [Dependencies](https://docs.astral.sh/uv/concepts/projects/dependencies/) for more.

---

##### `systemCerts`<sup>Optional</sup> <a name="systemCerts" id="projen.python.uvConfig.UvConfiguration.property.systemCerts"></a>

```typescript
public readonly systemCerts: boolean;
```

- *Type:* boolean

Whether to load TLS certificates from the platform's native certificate store.

Enabling this setting selects the same roots as setting [`tls-ca-store`](#tls-ca-store)
to `"system"`. When disabled, uv uses the bundled Mozilla roots (`"bundled"`).

---

##### `tlsCaStore`<sup>Optional</sup> <a name="tlsCaStore" id="projen.python.uvConfig.UvConfiguration.property.tlsCaStore"></a>

```typescript
public readonly tlsCaStore: TlsCaStore[];
```

- *Type:* projen.python.uvConfig.TlsCaStore[]

The certificate authority (CA) stores to trust when verifying TLS certificates.

Use `"system"` for the operating system's certificate store or `"bundled"` for
the Mozilla roots bundled with uv. To trust both, specify a list. Including
`"bundled"` can restore trust in roots removed from the system store.

Within a single file, uv prefers `tls-ca-store` over [`system-certs`](#system-certs)
and `system-certs` over the deprecated [`native-tls`](#native-tls).

If any file sets `tls-ca-store`, the highest-priority file that sets any of these
three options determines the entire selection. For example, `system-certs = true`
or `native-tls = true` in the project's `uv.toml` overrides `tls-ca-store = "bundled"`
in the user's `uv.toml`.

If no file sets `tls-ca-store`, `system-certs` takes precedence over `native-tls`
even when `system-certs` comes from a lower-priority file.

---

##### `torchBackend`<sup>Optional</sup> <a name="torchBackend" id="projen.python.uvConfig.UvConfiguration.property.torchBackend"></a>

```typescript
public readonly torchBackend: TorchMode;
```

- *Type:* projen.python.uvConfig.TorchMode

The backend to use when fetching packages in the PyTorch ecosystem.

When set, uv will ignore the configured index URLs for packages in the PyTorch ecosystem,
and will instead use the defined backend.

For example, when set to `cpu`, uv will use the CPU-only PyTorch index; when set to `cu126`,
uv will use the PyTorch index for CUDA 12.6.

The `auto` mode will attempt to detect the appropriate PyTorch index based on the currently
installed CUDA drivers.

This setting is only respected by `uv pip` commands.

This option is in preview and may change in any future release.

---

##### `trustedPublishing`<sup>Optional</sup> <a name="trustedPublishing" id="projen.python.uvConfig.UvConfiguration.property.trustedPublishing"></a>

```typescript
public readonly trustedPublishing: TrustedPublishing;
```

- *Type:* projen.python.uvConfig.TrustedPublishing

Configure trusted publishing.

By default, uv checks for trusted publishing when running in a supported environment, but
ignores it if it isn't configured.

uv's supported environments for trusted publishing include GitHub Actions and GitLab CI/CD.

---

##### `upgrade`<sup>Optional</sup> <a name="upgrade" id="projen.python.uvConfig.UvConfiguration.property.upgrade"></a>

```typescript
public readonly upgrade: boolean;
```

- *Type:* boolean

Allow package upgrades, ignoring pinned versions in any existing output file.

---

##### `upgradePackage`<sup>Optional</sup> <a name="upgradePackage" id="projen.python.uvConfig.UvConfiguration.property.upgradePackage"></a>

```typescript
public readonly upgradePackage: string[];
```

- *Type:* string[]

Allow upgrades for a specific package, ignoring pinned versions in any existing output file.

Accepts both standalone package names (`ruff`) and version specifiers (`ruff<0.5.0`).

---

##### `workspace`<sup>Optional</sup> <a name="workspace" id="projen.python.uvConfig.UvConfiguration.property.workspace"></a>

```typescript
public readonly workspace: ToolUvWorkspace;
```

- *Type:* projen.python.uvConfig.ToolUvWorkspace

The workspace definition for the project, if any.

---

### WheelDataIncludes <a name="WheelDataIncludes" id="projen.python.uvConfig.WheelDataIncludes"></a>

Data includes for wheels.

See `BuildBackendSettings::data`.

#### Initializer <a name="Initializer" id="projen.python.uvConfig.WheelDataIncludes.Initializer"></a>

```typescript
import { python } from 'projen'

const wheelDataIncludes: python.uvConfig.WheelDataIncludes = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.WheelDataIncludes.property.data">data</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.WheelDataIncludes.property.headers">headers</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.WheelDataIncludes.property.platlib">platlib</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.WheelDataIncludes.property.purelib">purelib</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.uvConfig.WheelDataIncludes.property.scripts">scripts</a></code> | <code>string</code> | *No description.* |

---

##### `data`<sup>Optional</sup> <a name="data" id="projen.python.uvConfig.WheelDataIncludes.property.data"></a>

```typescript
public readonly data: string;
```

- *Type:* string

---

##### `headers`<sup>Optional</sup> <a name="headers" id="projen.python.uvConfig.WheelDataIncludes.property.headers"></a>

```typescript
public readonly headers: string;
```

- *Type:* string

---

##### `platlib`<sup>Optional</sup> <a name="platlib" id="projen.python.uvConfig.WheelDataIncludes.property.platlib"></a>

```typescript
public readonly platlib: string;
```

- *Type:* string

---

##### `purelib`<sup>Optional</sup> <a name="purelib" id="projen.python.uvConfig.WheelDataIncludes.property.purelib"></a>

```typescript
public readonly purelib: string;
```

- *Type:* string

---

##### `scripts`<sup>Optional</sup> <a name="scripts" id="projen.python.uvConfig.WheelDataIncludes.property.scripts"></a>

```typescript
public readonly scripts: string;
```

- *Type:* string

---

## Classes <a name="Classes" id="Classes"></a>

### ExcludeNewerOverride <a name="ExcludeNewerOverride" id="projen.python.uvConfig.ExcludeNewerOverride"></a>


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.ExcludeNewerOverride.fromBoolean">fromBoolean</a></code> | *No description.* |
| <code><a href="#projen.python.uvConfig.ExcludeNewerOverride.fromString">fromString</a></code> | *No description.* |

---

##### `fromBoolean` <a name="fromBoolean" id="projen.python.uvConfig.ExcludeNewerOverride.fromBoolean"></a>

```typescript
import { python } from 'projen'

python.uvConfig.ExcludeNewerOverride.fromBoolean(value: boolean)
```

###### `value`<sup>Required</sup> <a name="value" id="projen.python.uvConfig.ExcludeNewerOverride.fromBoolean.parameter.value"></a>

- *Type:* boolean

---

##### `fromString` <a name="fromString" id="projen.python.uvConfig.ExcludeNewerOverride.fromString"></a>

```typescript
import { python } from 'projen'

python.uvConfig.ExcludeNewerOverride.fromString(value: string)
```

###### `value`<sup>Required</sup> <a name="value" id="projen.python.uvConfig.ExcludeNewerOverride.fromString.parameter.value"></a>

- *Type:* string

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.uvConfig.ExcludeNewerOverride.property.value">value</a></code> | <code>boolean \| string</code> | *No description.* |

---

##### `value`<sup>Required</sup> <a name="value" id="projen.python.uvConfig.ExcludeNewerOverride.property.value"></a>

```typescript
public readonly value: boolean | string;
```

- *Type:* boolean | string

---



## Enums <a name="Enums" id="Enums"></a>

### AddBoundsKind <a name="AddBoundsKind" id="projen.python.uvConfig.AddBoundsKind"></a>

The default version specifier when adding a dependency.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.AddBoundsKind.LOWER">LOWER</a></code> | Only a lower bound, e.g., `>=1.2.3`. (lower). |
| <code><a href="#projen.python.uvConfig.AddBoundsKind.MAJOR">MAJOR</a></code> | Allow the same major version, similar to the semver caret, e.g., `>=1.2.3, <2.0.0`. |
| <code><a href="#projen.python.uvConfig.AddBoundsKind.MINOR">MINOR</a></code> | Allow the same minor version, similar to the semver tilde, e.g., `>=1.2.3, <1.3.0`. |
| <code><a href="#projen.python.uvConfig.AddBoundsKind.EXACT">EXACT</a></code> | Pin the exact version, e.g., `==1.2.3`. |

---

##### `LOWER` <a name="LOWER" id="projen.python.uvConfig.AddBoundsKind.LOWER"></a>

Only a lower bound, e.g., `>=1.2.3`. (lower).

---


##### `MAJOR` <a name="MAJOR" id="projen.python.uvConfig.AddBoundsKind.MAJOR"></a>

Allow the same major version, similar to the semver caret, e.g., `>=1.2.3, <2.0.0`.

Leading zeroes are skipped, e.g. `>=0.1.2, <0.2.0`. (major)

---


##### `MINOR` <a name="MINOR" id="projen.python.uvConfig.AddBoundsKind.MINOR"></a>

Allow the same minor version, similar to the semver tilde, e.g., `>=1.2.3, <1.3.0`.

Leading zeroes are skipped, e.g. `>=0.1.2, <0.1.3`. (minor)

---


##### `EXACT` <a name="EXACT" id="projen.python.uvConfig.AddBoundsKind.EXACT"></a>

Pin the exact version, e.g., `==1.2.3`.

This option is not recommended, as versions are already pinned in the uv lockfile. (exact)

---


### AnnotationStyle <a name="AnnotationStyle" id="projen.python.uvConfig.AnnotationStyle"></a>

Indicate the style of annotation comments, used to indicate the dependencies that requested each package.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.AnnotationStyle.LINE">LINE</a></code> | Render the annotations on a single, comma-separated line. |
| <code><a href="#projen.python.uvConfig.AnnotationStyle.SPLIT">SPLIT</a></code> | Render each annotation on its own line. |

---

##### `LINE` <a name="LINE" id="projen.python.uvConfig.AnnotationStyle.LINE"></a>

Render the annotations on a single, comma-separated line.

(line)

---


##### `SPLIT` <a name="SPLIT" id="projen.python.uvConfig.AnnotationStyle.SPLIT"></a>

Render each annotation on its own line.

(split)

---


### Attestations <a name="Attestations" id="projen.python.uvConfig.Attestations"></a>

When to generate a PEP 740 publish attestation for each distribution.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.Attestations.AUTOMATIC">AUTOMATIC</a></code> | Sign when using trusted publishing on PyPI or TestPyPI. |
| <code><a href="#projen.python.uvConfig.Attestations.ALWAYS">ALWAYS</a></code> | Require signing, including on other indexes. |
| <code><a href="#projen.python.uvConfig.Attestations.NEVER">NEVER</a></code> | Do not generate attestations. |

---

##### `AUTOMATIC` <a name="AUTOMATIC" id="projen.python.uvConfig.Attestations.AUTOMATIC"></a>

Sign when using trusted publishing on PyPI or TestPyPI.

(automatic)

---


##### `ALWAYS` <a name="ALWAYS" id="projen.python.uvConfig.Attestations.ALWAYS"></a>

Require signing, including on other indexes.

Fails without trusted publishing. (always)

---


##### `NEVER` <a name="NEVER" id="projen.python.uvConfig.Attestations.NEVER"></a>

Do not generate attestations.

Matching attestation files are still uploaded. (never)

---


### AuthPolicy <a name="AuthPolicy" id="projen.python.uvConfig.AuthPolicy"></a>

When to use authentication.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.AuthPolicy.AUTO">AUTO</a></code> | Authenticate when necessary. |
| <code><a href="#projen.python.uvConfig.AuthPolicy.ALWAYS">ALWAYS</a></code> | Always authenticate. |
| <code><a href="#projen.python.uvConfig.AuthPolicy.NEVER">NEVER</a></code> | Never authenticate. |

---

##### `AUTO` <a name="AUTO" id="projen.python.uvConfig.AuthPolicy.AUTO"></a>

Authenticate when necessary.

If credentials are provided, they will be used. Otherwise, an unauthenticated request will
be attempted first. If the request fails, uv will search for credentials. If credentials are
found, an authenticated request will be attempted. (auto)

---


##### `ALWAYS` <a name="ALWAYS" id="projen.python.uvConfig.AuthPolicy.ALWAYS"></a>

Always authenticate.

If credentials are not provided, uv will eagerly search for credentials. If credentials
cannot be found, uv will error instead of attempting an unauthenticated request. (always)

---


##### `NEVER` <a name="NEVER" id="projen.python.uvConfig.AuthPolicy.NEVER"></a>

Never authenticate.

If credentials are provided, uv will error. uv will not search for credentials. (never)

---


### ForkStrategy <a name="ForkStrategy" id="projen.python.uvConfig.ForkStrategy"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.ForkStrategy.FEWEST">FEWEST</a></code> | Optimize for selecting the fewest number of versions for each package. |
| <code><a href="#projen.python.uvConfig.ForkStrategy.REQUIRES_HYPHEN_PYTHON">REQUIRES_HYPHEN_PYTHON</a></code> | Optimize for selecting latest supported version of each package, for each supported Python version. |

---

##### `FEWEST` <a name="FEWEST" id="projen.python.uvConfig.ForkStrategy.FEWEST"></a>

Optimize for selecting the fewest number of versions for each package.

Older versions may
be preferred if they are compatible with a wider range of supported Python versions or
platforms. (fewest)

---


##### `REQUIRES_HYPHEN_PYTHON` <a name="REQUIRES_HYPHEN_PYTHON" id="projen.python.uvConfig.ForkStrategy.REQUIRES_HYPHEN_PYTHON"></a>

Optimize for selecting latest supported version of each package, for each supported Python version.

(requires-python)

---


### IndexFormat <a name="IndexFormat" id="projen.python.uvConfig.IndexFormat"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.IndexFormat.SIMPLE">SIMPLE</a></code> | A PyPI-style index implementing the Simple Repository API. |
| <code><a href="#projen.python.uvConfig.IndexFormat.FLAT">FLAT</a></code> | A `--find-links`-style index containing a flat list of wheels and source distributions. |

---

##### `SIMPLE` <a name="SIMPLE" id="projen.python.uvConfig.IndexFormat.SIMPLE"></a>

A PyPI-style index implementing the Simple Repository API.

(simple)

---


##### `FLAT` <a name="FLAT" id="projen.python.uvConfig.IndexFormat.FLAT"></a>

A `--find-links`-style index containing a flat list of wheels and source distributions.

(flat)

---


### IndexHashAlgorithm <a name="IndexHashAlgorithm" id="projen.python.uvConfig.IndexHashAlgorithm"></a>

A hash algorithm that can be required for distributions resolved from an index.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.IndexHashAlgorithm.MD5">MD5</a></code> | md5. |
| <code><a href="#projen.python.uvConfig.IndexHashAlgorithm.SHA256">SHA256</a></code> | sha256. |
| <code><a href="#projen.python.uvConfig.IndexHashAlgorithm.SHA384">SHA384</a></code> | sha384. |
| <code><a href="#projen.python.uvConfig.IndexHashAlgorithm.SHA512">SHA512</a></code> | sha512. |
| <code><a href="#projen.python.uvConfig.IndexHashAlgorithm.BLAKE2B">BLAKE2B</a></code> | blake2b. |

---

##### `MD5` <a name="MD5" id="projen.python.uvConfig.IndexHashAlgorithm.MD5"></a>

md5.

---


##### `SHA256` <a name="SHA256" id="projen.python.uvConfig.IndexHashAlgorithm.SHA256"></a>

sha256.

---


##### `SHA384` <a name="SHA384" id="projen.python.uvConfig.IndexHashAlgorithm.SHA384"></a>

sha384.

---


##### `SHA512` <a name="SHA512" id="projen.python.uvConfig.IndexHashAlgorithm.SHA512"></a>

sha512.

---


##### `BLAKE2B` <a name="BLAKE2B" id="projen.python.uvConfig.IndexHashAlgorithm.BLAKE2B"></a>

blake2b.

---


### IndexStrategy <a name="IndexStrategy" id="projen.python.uvConfig.IndexStrategy"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.IndexStrategy.FIRST_HYPHEN_INDEX">FIRST_HYPHEN_INDEX</a></code> | Only use results from the first index that returns a match for a given package name. |
| <code><a href="#projen.python.uvConfig.IndexStrategy.UNSAFE_HYPHEN_FIRST_HYPHEN_MATCH">UNSAFE_HYPHEN_FIRST_HYPHEN_MATCH</a></code> | Search for every package name across all indexes, exhausting the versions from the first index before moving on to the next. |
| <code><a href="#projen.python.uvConfig.IndexStrategy.UNSAFE_HYPHEN_BEST_HYPHEN_MATCH">UNSAFE_HYPHEN_BEST_HYPHEN_MATCH</a></code> | Search for every package name across all indexes, preferring the "best" version found. |

---

##### `FIRST_HYPHEN_INDEX` <a name="FIRST_HYPHEN_INDEX" id="projen.python.uvConfig.IndexStrategy.FIRST_HYPHEN_INDEX"></a>

Only use results from the first index that returns a match for a given package name.

While this differs from pip's behavior, it's the default index strategy as it's the most
secure. (first-index)

---


##### `UNSAFE_HYPHEN_FIRST_HYPHEN_MATCH` <a name="UNSAFE_HYPHEN_FIRST_HYPHEN_MATCH" id="projen.python.uvConfig.IndexStrategy.UNSAFE_HYPHEN_FIRST_HYPHEN_MATCH"></a>

Search for every package name across all indexes, exhausting the versions from the first index before moving on to the next.

In this strategy, we look for every package across all indexes. When resolving, we attempt
to use versions from the indexes in order, such that we exhaust all available versions from
the first index before moving on to the next. Further, if a version is found to be
incompatible in the first index, we do not reconsider that version in subsequent indexes,
even if the secondary index might contain compatible versions (e.g., variants of the same
versions with different ABI tags or Python version constraints).

See: <https://peps.python.org/pep-0708/> (unsafe-first-match)

---


##### `UNSAFE_HYPHEN_BEST_HYPHEN_MATCH` <a name="UNSAFE_HYPHEN_BEST_HYPHEN_MATCH" id="projen.python.uvConfig.IndexStrategy.UNSAFE_HYPHEN_BEST_HYPHEN_MATCH"></a>

Search for every package name across all indexes, preferring the "best" version found.

If a
package version is in multiple indexes, only look at the entry for the first index.

In this strategy, we look for every package across all indexes. When resolving, we consider
all versions from all indexes, choosing the "best" version found (typically, the highest
compatible version).

This most closely matches pip's behavior, but exposes the resolver to "dependency confusion"
attacks whereby malicious actors can publish packages to public indexes with the same name
as internal packages, causing the resolver to install the malicious package in lieu of
the intended internal package.

See: <https://peps.python.org/pep-0708/> (unsafe-best-match)

---


### KeyringProviderType <a name="KeyringProviderType" id="projen.python.uvConfig.KeyringProviderType"></a>

Keyring provider type to use for credential lookup.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.KeyringProviderType.DISABLED">DISABLED</a></code> | Do not use keyring for credential lookup. |
| <code><a href="#projen.python.uvConfig.KeyringProviderType.SUBPROCESS">SUBPROCESS</a></code> | Use the `keyring` command for credential lookup. |

---

##### `DISABLED` <a name="DISABLED" id="projen.python.uvConfig.KeyringProviderType.DISABLED"></a>

Do not use keyring for credential lookup.

(disabled)

---


##### `SUBPROCESS` <a name="SUBPROCESS" id="projen.python.uvConfig.KeyringProviderType.SUBPROCESS"></a>

Use the `keyring` command for credential lookup.

(subprocess)

---


### LinkMode <a name="LinkMode" id="projen.python.uvConfig.LinkMode"></a>

The method to use when linking.

Defaults to [`LinkMode::Clone`] on macOS and Linux (which support copy-on-write on
APFS and btrfs/xfs/bcachefs respectively), and [`LinkMode::Hardlink`] on other
platforms.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.LinkMode.CLONE">CLONE</a></code> | Clone (i.e., copy-on-write) packages from the source into the destination. (clone). |
| <code><a href="#projen.python.uvConfig.LinkMode.COPY">COPY</a></code> | Copy packages from the source into the destination. |
| <code><a href="#projen.python.uvConfig.LinkMode.HARDLINK">HARDLINK</a></code> | Hard link packages from the source into the destination. |
| <code><a href="#projen.python.uvConfig.LinkMode.SYMLINK">SYMLINK</a></code> | Symbolically link packages from the source into the destination. |

---

##### `CLONE` <a name="CLONE" id="projen.python.uvConfig.LinkMode.CLONE"></a>

Clone (i.e., copy-on-write) packages from the source into the destination. (clone).

---


##### `COPY` <a name="COPY" id="projen.python.uvConfig.LinkMode.COPY"></a>

Copy packages from the source into the destination.

(copy)

---


##### `HARDLINK` <a name="HARDLINK" id="projen.python.uvConfig.LinkMode.HARDLINK"></a>

Hard link packages from the source into the destination.

(hardlink)

---


##### `SYMLINK` <a name="SYMLINK" id="projen.python.uvConfig.LinkMode.SYMLINK"></a>

Symbolically link packages from the source into the destination.

(symlink)

---


### PrereleaseMode <a name="PrereleaseMode" id="projen.python.uvConfig.PrereleaseMode"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.PrereleaseMode.DISALLOW">DISALLOW</a></code> | Disallow all pre-release versions. |
| <code><a href="#projen.python.uvConfig.PrereleaseMode.ALLOW">ALLOW</a></code> | Allow all pre-release versions. |
| <code><a href="#projen.python.uvConfig.PrereleaseMode.IF_HYPHEN_NECESSARY">IF_HYPHEN_NECESSARY</a></code> | Prefer stable versions, falling back to pre-release versions when necessary. |
| <code><a href="#projen.python.uvConfig.PrereleaseMode.EXPLICIT">EXPLICIT</a></code> | Prefer stable versions for first-party packages with explicit pre-release specifiers, falling back to pre-release versions when necessary. |
| <code><a href="#projen.python.uvConfig.PrereleaseMode.IF_HYPHEN_NECESSARY_HYPHEN_OR_HYPHEN_EXPLICIT">IF_HYPHEN_NECESSARY_HYPHEN_OR_HYPHEN_EXPLICIT</a></code> | Deprecated alias for `if-necessary`. |

---

##### `DISALLOW` <a name="DISALLOW" id="projen.python.uvConfig.PrereleaseMode.DISALLOW"></a>

Disallow all pre-release versions.

(disallow)

---


##### `ALLOW` <a name="ALLOW" id="projen.python.uvConfig.PrereleaseMode.ALLOW"></a>

Allow all pre-release versions.

(allow)

---


##### `IF_HYPHEN_NECESSARY` <a name="IF_HYPHEN_NECESSARY" id="projen.python.uvConfig.PrereleaseMode.IF_HYPHEN_NECESSARY"></a>

Prefer stable versions, falling back to pre-release versions when necessary.

(if-necessary)

---


##### `EXPLICIT` <a name="EXPLICIT" id="projen.python.uvConfig.PrereleaseMode.EXPLICIT"></a>

Prefer stable versions for first-party packages with explicit pre-release specifiers, falling back to pre-release versions when necessary.

Disallow pre-release versions for all
other packages. (explicit)

---


##### `IF_HYPHEN_NECESSARY_HYPHEN_OR_HYPHEN_EXPLICIT` <a name="IF_HYPHEN_NECESSARY_HYPHEN_OR_HYPHEN_EXPLICIT" id="projen.python.uvConfig.PrereleaseMode.IF_HYPHEN_NECESSARY_HYPHEN_OR_HYPHEN_EXPLICIT"></a>

Deprecated alias for `if-necessary`.

(if-necessary-or-explicit)

---


### PythonDownloads <a name="PythonDownloads" id="projen.python.uvConfig.PythonDownloads"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.PythonDownloads.AUTOMATIC">AUTOMATIC</a></code> | Automatically download managed Python installations when needed. |
| <code><a href="#projen.python.uvConfig.PythonDownloads.MANUAL">MANUAL</a></code> | Do not automatically download managed Python installations; |
| <code><a href="#projen.python.uvConfig.PythonDownloads.NEVER">NEVER</a></code> | Do not ever allow Python downloads. |

---

##### `AUTOMATIC` <a name="AUTOMATIC" id="projen.python.uvConfig.PythonDownloads.AUTOMATIC"></a>

Automatically download managed Python installations when needed.

(automatic)

---


##### `MANUAL` <a name="MANUAL" id="projen.python.uvConfig.PythonDownloads.MANUAL"></a>

Do not automatically download managed Python installations;

require explicit installation. (manual)

---


##### `NEVER` <a name="NEVER" id="projen.python.uvConfig.PythonDownloads.NEVER"></a>

Do not ever allow Python downloads.

(never)

---


### PythonPreference <a name="PythonPreference" id="projen.python.uvConfig.PythonPreference"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.PythonPreference.ONLY_HYPHEN_MANAGED">ONLY_HYPHEN_MANAGED</a></code> | Only use managed Python installations; |
| <code><a href="#projen.python.uvConfig.PythonPreference.MANAGED">MANAGED</a></code> | Prefer managed Python installations over system Python installations. |
| <code><a href="#projen.python.uvConfig.PythonPreference.SYSTEM">SYSTEM</a></code> | Prefer system Python installations over managed Python installations. |
| <code><a href="#projen.python.uvConfig.PythonPreference.ONLY_HYPHEN_SYSTEM">ONLY_HYPHEN_SYSTEM</a></code> | Only use system Python installations; |

---

##### `ONLY_HYPHEN_MANAGED` <a name="ONLY_HYPHEN_MANAGED" id="projen.python.uvConfig.PythonPreference.ONLY_HYPHEN_MANAGED"></a>

Only use managed Python installations;

never use system Python installations. (only-managed)

---


##### `MANAGED` <a name="MANAGED" id="projen.python.uvConfig.PythonPreference.MANAGED"></a>

Prefer managed Python installations over system Python installations.

System Python installations are still preferred over downloading managed Python versions.
Use `only-managed` to always fetch a managed Python version. (managed)

---


##### `SYSTEM` <a name="SYSTEM" id="projen.python.uvConfig.PythonPreference.SYSTEM"></a>

Prefer system Python installations over managed Python installations.

If a system Python installation cannot be found, a managed Python installation can be used. (system)

---


##### `ONLY_HYPHEN_SYSTEM` <a name="ONLY_HYPHEN_SYSTEM" id="projen.python.uvConfig.PythonPreference.ONLY_HYPHEN_SYSTEM"></a>

Only use system Python installations;

never use managed Python installations. (only-system)

---


### ResolutionMode <a name="ResolutionMode" id="projen.python.uvConfig.ResolutionMode"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.ResolutionMode.HIGHEST">HIGHEST</a></code> | Resolve the highest compatible version of each package. |
| <code><a href="#projen.python.uvConfig.ResolutionMode.LOWEST">LOWEST</a></code> | Resolve the lowest compatible version of each package. |
| <code><a href="#projen.python.uvConfig.ResolutionMode.LOWEST_HYPHEN_DIRECT">LOWEST_HYPHEN_DIRECT</a></code> | Resolve the lowest compatible version of any direct dependencies, and the highest compatible version of any transitive dependencies. |

---

##### `HIGHEST` <a name="HIGHEST" id="projen.python.uvConfig.ResolutionMode.HIGHEST"></a>

Resolve the highest compatible version of each package.

(highest)

---


##### `LOWEST` <a name="LOWEST" id="projen.python.uvConfig.ResolutionMode.LOWEST"></a>

Resolve the lowest compatible version of each package.

(lowest)

---


##### `LOWEST_HYPHEN_DIRECT` <a name="LOWEST_HYPHEN_DIRECT" id="projen.python.uvConfig.ResolutionMode.LOWEST_HYPHEN_DIRECT"></a>

Resolve the lowest compatible version of any direct dependencies, and the highest compatible version of any transitive dependencies.

(lowest-direct)

---


### TargetTriple <a name="TargetTriple" id="projen.python.uvConfig.TargetTriple"></a>

The supported target triples. Each triple consists of an architecture, vendor, and operating system.

See: <https://doc.rust-lang.org/nightly/rustc/platform-support.html>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.TargetTriple.WINDOWS">WINDOWS</a></code> | An alias for `x86_64-pc-windows-msvc`, the default target for Windows. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LINUX">LINUX</a></code> | An alias for `x86_64-unknown-linux-gnu`, the default target for Linux. |
| <code><a href="#projen.python.uvConfig.TargetTriple.MACOS">MACOS</a></code> | An alias for `aarch64-apple-darwin`, the default target for macOS. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC">X86_UNDERSCORE_64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC</a></code> | A 64-bit x86 Windows target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC">AARCH64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC</a></code> | An ARM64 Windows target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.I686_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC">I686_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC</a></code> | A 32-bit x86 Windows target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU">X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU</a></code> | An x86 Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_APPLE_HYPHEN_DARWIN">AARCH64_HYPHEN_APPLE_HYPHEN_DARWIN</a></code> | An ARM-based macOS target, as seen on Apple Silicon devices. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_DARWIN">X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_DARWIN</a></code> | An x86 macOS target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU">AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU</a></code> | An ARM64 Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL">AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL</a></code> | An ARM64 Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL">X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL</a></code> | An `x86_64` Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU">S390X_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU</a></code> | An s390x Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.POWERPC64LE_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU">POWERPC64LE_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU</a></code> | A little-endian `PowerPC64` Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU">LOONGARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU</a></code> | A `LoongArch64` Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.RISCV64_HYPHEN_UNKNOWN_HYPHEN_LINUX">RISCV64_HYPHEN_UNKNOWN_HYPHEN_LINUX</a></code> | A RISCV64 Linux target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX2014">X86_UNDERSCORE_64_HYPHEN_MANYLINUX2014</a></code> | An `x86_64` target for the `manylinux2014` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17</a></code> | An `x86_64` target for the `manylinux_2_17` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28</a></code> | An `x86_64` target for the `manylinux_2_28` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31</a></code> | An `x86_64` target for the `manylinux_2_31` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32</a></code> | An `x86_64` target for the `manylinux_2_32` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33</a></code> | An `x86_64` target for the `manylinux_2_33` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34</a></code> | An `x86_64` target for the `manylinux_2_34` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35</a></code> | An `x86_64` target for the `manylinux_2_35` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36</a></code> | An `x86_64` target for the `manylinux_2_36` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37</a></code> | An `x86_64` target for the `manylinux_2_37` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38</a></code> | An `x86_64` target for the `manylinux_2_38` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39</a></code> | An `x86_64` target for the `manylinux_2_39` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40">X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40</a></code> | An `x86_64` target for the `manylinux_2_40` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX2014">AARCH64_HYPHEN_MANYLINUX2014</a></code> | An ARM64 target for the `manylinux2014` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17</a></code> | An ARM64 target for the `manylinux_2_17` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28</a></code> | An ARM64 target for the `manylinux_2_28` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31</a></code> | An ARM64 target for the `manylinux_2_31` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32</a></code> | An ARM64 target for the `manylinux_2_32` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33</a></code> | An ARM64 target for the `manylinux_2_33` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34</a></code> | An ARM64 target for the `manylinux_2_34` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35</a></code> | An ARM64 target for the `manylinux_2_35` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36</a></code> | An ARM64 target for the `manylinux_2_36` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37</a></code> | An ARM64 target for the `manylinux_2_37` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38</a></code> | An ARM64 target for the `manylinux_2_38` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39</a></code> | An ARM64 target for the `manylinux_2_39` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40">AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40</a></code> | An ARM64 target for the `manylinux_2_40` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX2014">S390X_HYPHEN_MANYLINUX2014</a></code> | An s390x target for the `manylinux2014` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17</a></code> | An s390x target for the `manylinux_2_17` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28</a></code> | An s390x target for the `manylinux_2_28` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31</a></code> | An s390x target for the `manylinux_2_31` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32</a></code> | An s390x target for the `manylinux_2_32` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33</a></code> | An s390x target for the `manylinux_2_33` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34</a></code> | An s390x target for the `manylinux_2_34` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35</a></code> | An s390x target for the `manylinux_2_35` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36</a></code> | An s390x target for the `manylinux_2_36` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37</a></code> | An s390x target for the `manylinux_2_37` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38</a></code> | An s390x target for the `manylinux_2_38` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39</a></code> | An s390x target for the `manylinux_2_39` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40">S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40</a></code> | An s390x target for the `manylinux_2_40` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX2014">PPC64LE_HYPHEN_MANYLINUX2014</a></code> | A little-endian `PowerPC64` target for the `manylinux2014` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_17` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_28` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_31` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_32` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_33` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_34` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_35` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_36` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_37` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_38` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_39` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40">PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40</a></code> | A little-endian `PowerPC64` target for the `manylinux_2_40` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36">LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36</a></code> | A `LoongArch64` target for the `manylinux_2_36` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37">LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37</a></code> | A `LoongArch64` target for the `manylinux_2_37` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38">LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38</a></code> | A `LoongArch64` target for the `manylinux_2_38` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39">LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39</a></code> | A `LoongArch64` target for the `manylinux_2_39` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40">LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40</a></code> | A `LoongArch64` target for the `manylinux_2_40` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_LINUX_HYPHEN_ANDROID">AARCH64_HYPHEN_LINUX_HYPHEN_ANDROID</a></code> | An ARM64 Android target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_LINUX_HYPHEN_ANDROID">X86_UNDERSCORE_64_HYPHEN_LINUX_HYPHEN_ANDROID</a></code> | An `x86_64` Android target. |
| <code><a href="#projen.python.uvConfig.TargetTriple.WASM32_HYPHEN_PYODIDE2024">WASM32_HYPHEN_PYODIDE2024</a></code> | A wasm32 target using the Pyodide 2024 platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.WASM32_HYPHEN_PYODIDE2025">WASM32_HYPHEN_PYODIDE2025</a></code> | A wasm32 target using the Pyodide 2025 platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.WASM32_HYPHEN_PYEMSCRIPTEN_UNDERSCORE_2026_UNDERSCORE_0">WASM32_HYPHEN_PYEMSCRIPTEN_UNDERSCORE_2026_UNDERSCORE_0</a></code> | A wasm32 target using the `pyemscripten_2026_0` platform. |
| <code><a href="#projen.python.uvConfig.TargetTriple.ARM64_HYPHEN_APPLE_HYPHEN_IOS">ARM64_HYPHEN_APPLE_HYPHEN_IOS</a></code> | An ARM64 target for iOS device. |
| <code><a href="#projen.python.uvConfig.TargetTriple.ARM64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR">ARM64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR</a></code> | An ARM64 target for iOS simulator. |
| <code><a href="#projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR">X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR</a></code> | An `x86_64` target for iOS simulator. |

---

##### `WINDOWS` <a name="WINDOWS" id="projen.python.uvConfig.TargetTriple.WINDOWS"></a>

An alias for `x86_64-pc-windows-msvc`, the default target for Windows.

(windows)

---


##### `LINUX` <a name="LINUX" id="projen.python.uvConfig.TargetTriple.LINUX"></a>

An alias for `x86_64-unknown-linux-gnu`, the default target for Linux.

(linux)

---


##### `MACOS` <a name="MACOS" id="projen.python.uvConfig.TargetTriple.MACOS"></a>

An alias for `aarch64-apple-darwin`, the default target for macOS.

(macos)

---


##### `X86_UNDERSCORE_64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC` <a name="X86_UNDERSCORE_64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC"></a>

A 64-bit x86 Windows target.

(x86_64-pc-windows-msvc)

---


##### `AARCH64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC` <a name="AARCH64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC"></a>

An ARM64 Windows target.

(aarch64-pc-windows-msvc)

---


##### `I686_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC` <a name="I686_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC" id="projen.python.uvConfig.TargetTriple.I686_HYPHEN_PC_HYPHEN_WINDOWS_HYPHEN_MSVC"></a>

A 32-bit x86 Windows target.

(i686-pc-windows-msvc)

---


##### `X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU` <a name="X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU"></a>

An x86 Linux target.

Equivalent to `x86_64-manylinux_2_28`. (x86_64-unknown-linux-gnu)

---


##### `AARCH64_HYPHEN_APPLE_HYPHEN_DARWIN` <a name="AARCH64_HYPHEN_APPLE_HYPHEN_DARWIN" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_APPLE_HYPHEN_DARWIN"></a>

An ARM-based macOS target, as seen on Apple Silicon devices.

By default, assumes the least-recent, non-EOL macOS version (13.0), but respects
the `MACOSX_DEPLOYMENT_TARGET` environment variable if set. (aarch64-apple-darwin)

---


##### `X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_DARWIN` <a name="X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_DARWIN" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_DARWIN"></a>

An x86 macOS target.

By default, assumes the least-recent, non-EOL macOS version (13.0), but respects
the `MACOSX_DEPLOYMENT_TARGET` environment variable if set. (x86_64-apple-darwin)

---


##### `AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU` <a name="AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU"></a>

An ARM64 Linux target.

Equivalent to `aarch64-manylinux_2_28`. (aarch64-unknown-linux-gnu)

---


##### `AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL` <a name="AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL"></a>

An ARM64 Linux target.

(aarch64-unknown-linux-musl)

---


##### `X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL` <a name="X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_MUSL"></a>

An `x86_64` Linux target.

(x86_64-unknown-linux-musl)

---


##### `S390X_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU` <a name="S390X_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU"></a>

An s390x Linux target.

Equivalent to `s390x-manylinux_2_28`. (s390x-unknown-linux-gnu)

---


##### `POWERPC64LE_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU` <a name="POWERPC64LE_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU" id="projen.python.uvConfig.TargetTriple.POWERPC64LE_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU"></a>

A little-endian `PowerPC64` Linux target.

Equivalent to `ppc64le-manylinux_2_28`. (powerpc64le-unknown-linux-gnu)

---


##### `LOONGARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU` <a name="LOONGARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU" id="projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_UNKNOWN_HYPHEN_LINUX_HYPHEN_GNU"></a>

A `LoongArch64` Linux target.

Equivalent to `loongarch64-manylinux_2_36`. (loongarch64-unknown-linux-gnu)

---


##### `RISCV64_HYPHEN_UNKNOWN_HYPHEN_LINUX` <a name="RISCV64_HYPHEN_UNKNOWN_HYPHEN_LINUX" id="projen.python.uvConfig.TargetTriple.RISCV64_HYPHEN_UNKNOWN_HYPHEN_LINUX"></a>

A RISCV64 Linux target.

(riscv64-unknown-linux)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX2014` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX2014" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX2014"></a>

An `x86_64` target for the `manylinux2014` platform.

Equivalent to `x86_64-manylinux_2_17`. (x86_64-manylinux2014)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17"></a>

An `x86_64` target for the `manylinux_2_17` platform.

(x86_64-manylinux_2_17)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28"></a>

An `x86_64` target for the `manylinux_2_28` platform.

(x86_64-manylinux_2_28)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31"></a>

An `x86_64` target for the `manylinux_2_31` platform.

(x86_64-manylinux_2_31)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32"></a>

An `x86_64` target for the `manylinux_2_32` platform.

(x86_64-manylinux_2_32)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33"></a>

An `x86_64` target for the `manylinux_2_33` platform.

(x86_64-manylinux_2_33)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34"></a>

An `x86_64` target for the `manylinux_2_34` platform.

(x86_64-manylinux_2_34)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35"></a>

An `x86_64` target for the `manylinux_2_35` platform.

(x86_64-manylinux_2_35)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36"></a>

An `x86_64` target for the `manylinux_2_36` platform.

(x86_64-manylinux_2_36)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37"></a>

An `x86_64` target for the `manylinux_2_37` platform.

(x86_64-manylinux_2_37)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38"></a>

An `x86_64` target for the `manylinux_2_38` platform.

(x86_64-manylinux_2_38)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39"></a>

An `x86_64` target for the `manylinux_2_39` platform.

(x86_64-manylinux_2_39)

---


##### `X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40` <a name="X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40"></a>

An `x86_64` target for the `manylinux_2_40` platform.

(x86_64-manylinux_2_40)

---


##### `AARCH64_HYPHEN_MANYLINUX2014` <a name="AARCH64_HYPHEN_MANYLINUX2014" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX2014"></a>

An ARM64 target for the `manylinux2014` platform.

Equivalent to `aarch64-manylinux_2_17`. (aarch64-manylinux2014)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17"></a>

An ARM64 target for the `manylinux_2_17` platform.

(aarch64-manylinux_2_17)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28"></a>

An ARM64 target for the `manylinux_2_28` platform.

(aarch64-manylinux_2_28)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31"></a>

An ARM64 target for the `manylinux_2_31` platform.

(aarch64-manylinux_2_31)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32"></a>

An ARM64 target for the `manylinux_2_32` platform.

(aarch64-manylinux_2_32)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33"></a>

An ARM64 target for the `manylinux_2_33` platform.

(aarch64-manylinux_2_33)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34"></a>

An ARM64 target for the `manylinux_2_34` platform.

(aarch64-manylinux_2_34)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35"></a>

An ARM64 target for the `manylinux_2_35` platform.

(aarch64-manylinux_2_35)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36"></a>

An ARM64 target for the `manylinux_2_36` platform.

(aarch64-manylinux_2_36)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37"></a>

An ARM64 target for the `manylinux_2_37` platform.

(aarch64-manylinux_2_37)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38"></a>

An ARM64 target for the `manylinux_2_38` platform.

(aarch64-manylinux_2_38)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39"></a>

An ARM64 target for the `manylinux_2_39` platform.

(aarch64-manylinux_2_39)

---


##### `AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40` <a name="AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40"></a>

An ARM64 target for the `manylinux_2_40` platform.

(aarch64-manylinux_2_40)

---


##### `S390X_HYPHEN_MANYLINUX2014` <a name="S390X_HYPHEN_MANYLINUX2014" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX2014"></a>

An s390x target for the `manylinux2014` platform.

Equivalent to `s390x-manylinux_2_17`. (s390x-manylinux2014)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17"></a>

An s390x target for the `manylinux_2_17` platform.

(s390x-manylinux_2_17)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28"></a>

An s390x target for the `manylinux_2_28` platform.

(s390x-manylinux_2_28)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31"></a>

An s390x target for the `manylinux_2_31` platform.

(s390x-manylinux_2_31)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32"></a>

An s390x target for the `manylinux_2_32` platform.

(s390x-manylinux_2_32)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33"></a>

An s390x target for the `manylinux_2_33` platform.

(s390x-manylinux_2_33)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34"></a>

An s390x target for the `manylinux_2_34` platform.

(s390x-manylinux_2_34)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35"></a>

An s390x target for the `manylinux_2_35` platform.

(s390x-manylinux_2_35)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36"></a>

An s390x target for the `manylinux_2_36` platform.

(s390x-manylinux_2_36)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37"></a>

An s390x target for the `manylinux_2_37` platform.

(s390x-manylinux_2_37)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38"></a>

An s390x target for the `manylinux_2_38` platform.

(s390x-manylinux_2_38)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39"></a>

An s390x target for the `manylinux_2_39` platform.

(s390x-manylinux_2_39)

---


##### `S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40` <a name="S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40" id="projen.python.uvConfig.TargetTriple.S390X_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40"></a>

An s390x target for the `manylinux_2_40` platform.

(s390x-manylinux_2_40)

---


##### `PPC64LE_HYPHEN_MANYLINUX2014` <a name="PPC64LE_HYPHEN_MANYLINUX2014" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX2014"></a>

A little-endian `PowerPC64` target for the `manylinux2014` platform.

Equivalent to `ppc64le-manylinux_2_17`. (ppc64le-manylinux2014)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_17"></a>

A little-endian `PowerPC64` target for the `manylinux_2_17` platform.

(ppc64le-manylinux_2_17)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_28"></a>

A little-endian `PowerPC64` target for the `manylinux_2_28` platform.

(ppc64le-manylinux_2_28)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_31"></a>

A little-endian `PowerPC64` target for the `manylinux_2_31` platform.

(ppc64le-manylinux_2_31)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_32"></a>

A little-endian `PowerPC64` target for the `manylinux_2_32` platform.

(ppc64le-manylinux_2_32)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_33"></a>

A little-endian `PowerPC64` target for the `manylinux_2_33` platform.

(ppc64le-manylinux_2_33)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_34"></a>

A little-endian `PowerPC64` target for the `manylinux_2_34` platform.

(ppc64le-manylinux_2_34)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_35"></a>

A little-endian `PowerPC64` target for the `manylinux_2_35` platform.

(ppc64le-manylinux_2_35)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36"></a>

A little-endian `PowerPC64` target for the `manylinux_2_36` platform.

(ppc64le-manylinux_2_36)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37"></a>

A little-endian `PowerPC64` target for the `manylinux_2_37` platform.

(ppc64le-manylinux_2_37)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38"></a>

A little-endian `PowerPC64` target for the `manylinux_2_38` platform.

(ppc64le-manylinux_2_38)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39"></a>

A little-endian `PowerPC64` target for the `manylinux_2_39` platform.

(ppc64le-manylinux_2_39)

---


##### `PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40` <a name="PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40" id="projen.python.uvConfig.TargetTriple.PPC64LE_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40"></a>

A little-endian `PowerPC64` target for the `manylinux_2_40` platform.

(ppc64le-manylinux_2_40)

---


##### `LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36` <a name="LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36" id="projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_36"></a>

A `LoongArch64` target for the `manylinux_2_36` platform.

(loongarch64-manylinux_2_36)

---


##### `LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37` <a name="LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37" id="projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_37"></a>

A `LoongArch64` target for the `manylinux_2_37` platform.

(loongarch64-manylinux_2_37)

---


##### `LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38` <a name="LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38" id="projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_38"></a>

A `LoongArch64` target for the `manylinux_2_38` platform.

(loongarch64-manylinux_2_38)

---


##### `LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39` <a name="LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39" id="projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_39"></a>

A `LoongArch64` target for the `manylinux_2_39` platform.

(loongarch64-manylinux_2_39)

---


##### `LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40` <a name="LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40" id="projen.python.uvConfig.TargetTriple.LOONGARCH64_HYPHEN_MANYLINUX_UNDERSCORE_2_UNDERSCORE_40"></a>

A `LoongArch64` target for the `manylinux_2_40` platform.

(loongarch64-manylinux_2_40)

---


##### `AARCH64_HYPHEN_LINUX_HYPHEN_ANDROID` <a name="AARCH64_HYPHEN_LINUX_HYPHEN_ANDROID" id="projen.python.uvConfig.TargetTriple.AARCH64_HYPHEN_LINUX_HYPHEN_ANDROID"></a>

An ARM64 Android target.

By default uses Android API level 24, but respects
the `ANDROID_API_LEVEL` environment variable if set. (aarch64-linux-android)

---


##### `X86_UNDERSCORE_64_HYPHEN_LINUX_HYPHEN_ANDROID` <a name="X86_UNDERSCORE_64_HYPHEN_LINUX_HYPHEN_ANDROID" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_LINUX_HYPHEN_ANDROID"></a>

An `x86_64` Android target.

By default uses Android API level 24, but respects
the `ANDROID_API_LEVEL` environment variable if set. (x86_64-linux-android)

---


##### `WASM32_HYPHEN_PYODIDE2024` <a name="WASM32_HYPHEN_PYODIDE2024" id="projen.python.uvConfig.TargetTriple.WASM32_HYPHEN_PYODIDE2024"></a>

A wasm32 target using the Pyodide 2024 platform.

Meant for use with Python 3.12.
See <https://pyodide.org/en/stable/development/abi/312.html> (wasm32-pyodide2024)

---


##### `WASM32_HYPHEN_PYODIDE2025` <a name="WASM32_HYPHEN_PYODIDE2025" id="projen.python.uvConfig.TargetTriple.WASM32_HYPHEN_PYODIDE2025"></a>

A wasm32 target using the Pyodide 2025 platform.

Meant for use with Python 3.13.
See <https://pyodide.org/en/stable/development/abi/313.html> (wasm32-pyodide2025)

---


##### `WASM32_HYPHEN_PYEMSCRIPTEN_UNDERSCORE_2026_UNDERSCORE_0` <a name="WASM32_HYPHEN_PYEMSCRIPTEN_UNDERSCORE_2026_UNDERSCORE_0" id="projen.python.uvConfig.TargetTriple.WASM32_HYPHEN_PYEMSCRIPTEN_UNDERSCORE_2026_UNDERSCORE_0"></a>

A wasm32 target using the `pyemscripten_2026_0` platform.

Meant for use with Python 3.14.
See <https://pyodide.org/en/stable/development/abi/314.html> (wasm32-pyemscripten_2026_0)

---


##### `ARM64_HYPHEN_APPLE_HYPHEN_IOS` <a name="ARM64_HYPHEN_APPLE_HYPHEN_IOS" id="projen.python.uvConfig.TargetTriple.ARM64_HYPHEN_APPLE_HYPHEN_IOS"></a>

An ARM64 target for iOS device.

By default, iOS 13.0 is used, but respects the `IPHONEOS_DEPLOYMENT_TARGET`
environment variable if set. (arm64-apple-ios)

---


##### `ARM64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR` <a name="ARM64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR" id="projen.python.uvConfig.TargetTriple.ARM64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR"></a>

An ARM64 target for iOS simulator.

By default, iOS 13.0 is used, but respects the `IPHONEOS_DEPLOYMENT_TARGET`
environment variable if set. (arm64-apple-ios-simulator)

---


##### `X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR` <a name="X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR" id="projen.python.uvConfig.TargetTriple.X86_UNDERSCORE_64_HYPHEN_APPLE_HYPHEN_IOS_HYPHEN_SIMULATOR"></a>

An `x86_64` target for iOS simulator.

By default, iOS 13.0 is used, but respects the `IPHONEOS_DEPLOYMENT_TARGET`
environment variable if set. (x86_64-apple-ios-simulator)

---


### TlsCaStore <a name="TlsCaStore" id="projen.python.uvConfig.TlsCaStore"></a>

A CA store used to verify TLS certificates.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.TlsCaStore.SYSTEM">SYSTEM</a></code> | The operating system's certificate store. |
| <code><a href="#projen.python.uvConfig.TlsCaStore.BUNDLED">BUNDLED</a></code> | Mozilla roots bundled with uv. |

---

##### `SYSTEM` <a name="SYSTEM" id="projen.python.uvConfig.TlsCaStore.SYSTEM"></a>

The operating system's certificate store.

(system)

---


##### `BUNDLED` <a name="BUNDLED" id="projen.python.uvConfig.TlsCaStore.BUNDLED"></a>

Mozilla roots bundled with uv.

(bundled)

---


### TorchMode <a name="TorchMode" id="projen.python.uvConfig.TorchMode"></a>

The strategy to use when determining the appropriate PyTorch index.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.TorchMode.AUTO">AUTO</a></code> | Select the appropriate PyTorch index based on the operating system and CUDA driver version. |
| <code><a href="#projen.python.uvConfig.TorchMode.CPU">CPU</a></code> | Use the CPU-only PyTorch index. |
| <code><a href="#projen.python.uvConfig.TorchMode.CU132">CU132</a></code> | Use the PyTorch index for CUDA 13.2. (cu132). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU130">CU130</a></code> | Use the PyTorch index for CUDA 13.0. (cu130). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU129">CU129</a></code> | Use the PyTorch index for CUDA 12.9. (cu129). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU128">CU128</a></code> | Use the PyTorch index for CUDA 12.8. (cu128). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU126">CU126</a></code> | Use the PyTorch index for CUDA 12.6. (cu126). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU125">CU125</a></code> | Use the PyTorch index for CUDA 12.5. (cu125). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU124">CU124</a></code> | Use the PyTorch index for CUDA 12.4. (cu124). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU123">CU123</a></code> | Use the PyTorch index for CUDA 12.3. (cu123). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU122">CU122</a></code> | Use the PyTorch index for CUDA 12.2. (cu122). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU121">CU121</a></code> | Use the PyTorch index for CUDA 12.1. (cu121). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU120">CU120</a></code> | Use the PyTorch index for CUDA 12.0. (cu120). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU118">CU118</a></code> | Use the PyTorch index for CUDA 11.8. (cu118). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU117">CU117</a></code> | Use the PyTorch index for CUDA 11.7. (cu117). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU116">CU116</a></code> | Use the PyTorch index for CUDA 11.6. (cu116). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU115">CU115</a></code> | Use the PyTorch index for CUDA 11.5. (cu115). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU114">CU114</a></code> | Use the PyTorch index for CUDA 11.4. (cu114). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU113">CU113</a></code> | Use the PyTorch index for CUDA 11.3. (cu113). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU112">CU112</a></code> | Use the PyTorch index for CUDA 11.2. (cu112). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU111">CU111</a></code> | Use the PyTorch index for CUDA 11.1. (cu111). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU110">CU110</a></code> | Use the PyTorch index for CUDA 11.0. (cu110). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU102">CU102</a></code> | Use the PyTorch index for CUDA 10.2. (cu102). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU101">CU101</a></code> | Use the PyTorch index for CUDA 10.1. (cu101). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU100">CU100</a></code> | Use the PyTorch index for CUDA 10.0. (cu100). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU92">CU92</a></code> | Use the PyTorch index for CUDA 9.2. (cu92). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU91">CU91</a></code> | Use the PyTorch index for CUDA 9.1. (cu91). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU90">CU90</a></code> | Use the PyTorch index for CUDA 9.0. (cu90). |
| <code><a href="#projen.python.uvConfig.TorchMode.CU80">CU80</a></code> | Use the PyTorch index for CUDA 8.0. (cu80). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM7_2">ROCM7_2</a></code> | Use the PyTorch index for ROCm 7.2. (rocm7.2). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM7_1">ROCM7_1</a></code> | Use the PyTorch index for ROCm 7.1. (rocm7.1). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM7_0">ROCM7_0</a></code> | Use the PyTorch index for ROCm 7.0. (rocm7.0). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM6_4">ROCM6_4</a></code> | Use the PyTorch index for ROCm 6.4. (rocm6.4). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM6_3">ROCM6_3</a></code> | Use the PyTorch index for ROCm 6.3. (rocm6.3). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM6_2_4">ROCM6_2_4</a></code> | Use the PyTorch index for ROCm 6.2.4. (rocm6.2.4). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM6_2">ROCM6_2</a></code> | Use the PyTorch index for ROCm 6.2. (rocm6.2). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM6_1">ROCM6_1</a></code> | Use the PyTorch index for ROCm 6.1. (rocm6.1). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM6_0">ROCM6_0</a></code> | Use the PyTorch index for ROCm 6.0. (rocm6.0). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_7">ROCM5_7</a></code> | Use the PyTorch index for ROCm 5.7. (rocm5.7). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_6">ROCM5_6</a></code> | Use the PyTorch index for ROCm 5.6. (rocm5.6). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_5">ROCM5_5</a></code> | Use the PyTorch index for ROCm 5.5. (rocm5.5). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_4_2">ROCM5_4_2</a></code> | Use the PyTorch index for ROCm 5.4.2. (rocm5.4.2). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_4">ROCM5_4</a></code> | Use the PyTorch index for ROCm 5.4. (rocm5.4). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_3">ROCM5_3</a></code> | Use the PyTorch index for ROCm 5.3. (rocm5.3). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_2">ROCM5_2</a></code> | Use the PyTorch index for ROCm 5.2. (rocm5.2). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM5_1_1">ROCM5_1_1</a></code> | Use the PyTorch index for ROCm 5.1.1. (rocm5.1.1). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM4_2">ROCM4_2</a></code> | Use the PyTorch index for ROCm 4.2. (rocm4.2). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM4_1">ROCM4_1</a></code> | Use the PyTorch index for ROCm 4.1. (rocm4.1). |
| <code><a href="#projen.python.uvConfig.TorchMode.ROCM4_0_1">ROCM4_0_1</a></code> | Use the PyTorch index for ROCm 4.0.1. (rocm4.0.1). |
| <code><a href="#projen.python.uvConfig.TorchMode.XPU">XPU</a></code> | Use the PyTorch index for Intel XPU. |

---

##### `AUTO` <a name="AUTO" id="projen.python.uvConfig.TorchMode.AUTO"></a>

Select the appropriate PyTorch index based on the operating system and CUDA driver version.

(auto)

---


##### `CPU` <a name="CPU" id="projen.python.uvConfig.TorchMode.CPU"></a>

Use the CPU-only PyTorch index.

(cpu)

---


##### `CU132` <a name="CU132" id="projen.python.uvConfig.TorchMode.CU132"></a>

Use the PyTorch index for CUDA 13.2. (cu132).

---


##### `CU130` <a name="CU130" id="projen.python.uvConfig.TorchMode.CU130"></a>

Use the PyTorch index for CUDA 13.0. (cu130).

---


##### `CU129` <a name="CU129" id="projen.python.uvConfig.TorchMode.CU129"></a>

Use the PyTorch index for CUDA 12.9. (cu129).

---


##### `CU128` <a name="CU128" id="projen.python.uvConfig.TorchMode.CU128"></a>

Use the PyTorch index for CUDA 12.8. (cu128).

---


##### `CU126` <a name="CU126" id="projen.python.uvConfig.TorchMode.CU126"></a>

Use the PyTorch index for CUDA 12.6. (cu126).

---


##### `CU125` <a name="CU125" id="projen.python.uvConfig.TorchMode.CU125"></a>

Use the PyTorch index for CUDA 12.5. (cu125).

---


##### `CU124` <a name="CU124" id="projen.python.uvConfig.TorchMode.CU124"></a>

Use the PyTorch index for CUDA 12.4. (cu124).

---


##### `CU123` <a name="CU123" id="projen.python.uvConfig.TorchMode.CU123"></a>

Use the PyTorch index for CUDA 12.3. (cu123).

---


##### `CU122` <a name="CU122" id="projen.python.uvConfig.TorchMode.CU122"></a>

Use the PyTorch index for CUDA 12.2. (cu122).

---


##### `CU121` <a name="CU121" id="projen.python.uvConfig.TorchMode.CU121"></a>

Use the PyTorch index for CUDA 12.1. (cu121).

---


##### `CU120` <a name="CU120" id="projen.python.uvConfig.TorchMode.CU120"></a>

Use the PyTorch index for CUDA 12.0. (cu120).

---


##### `CU118` <a name="CU118" id="projen.python.uvConfig.TorchMode.CU118"></a>

Use the PyTorch index for CUDA 11.8. (cu118).

---


##### `CU117` <a name="CU117" id="projen.python.uvConfig.TorchMode.CU117"></a>

Use the PyTorch index for CUDA 11.7. (cu117).

---


##### `CU116` <a name="CU116" id="projen.python.uvConfig.TorchMode.CU116"></a>

Use the PyTorch index for CUDA 11.6. (cu116).

---


##### `CU115` <a name="CU115" id="projen.python.uvConfig.TorchMode.CU115"></a>

Use the PyTorch index for CUDA 11.5. (cu115).

---


##### `CU114` <a name="CU114" id="projen.python.uvConfig.TorchMode.CU114"></a>

Use the PyTorch index for CUDA 11.4. (cu114).

---


##### `CU113` <a name="CU113" id="projen.python.uvConfig.TorchMode.CU113"></a>

Use the PyTorch index for CUDA 11.3. (cu113).

---


##### `CU112` <a name="CU112" id="projen.python.uvConfig.TorchMode.CU112"></a>

Use the PyTorch index for CUDA 11.2. (cu112).

---


##### `CU111` <a name="CU111" id="projen.python.uvConfig.TorchMode.CU111"></a>

Use the PyTorch index for CUDA 11.1. (cu111).

---


##### `CU110` <a name="CU110" id="projen.python.uvConfig.TorchMode.CU110"></a>

Use the PyTorch index for CUDA 11.0. (cu110).

---


##### `CU102` <a name="CU102" id="projen.python.uvConfig.TorchMode.CU102"></a>

Use the PyTorch index for CUDA 10.2. (cu102).

---


##### `CU101` <a name="CU101" id="projen.python.uvConfig.TorchMode.CU101"></a>

Use the PyTorch index for CUDA 10.1. (cu101).

---


##### `CU100` <a name="CU100" id="projen.python.uvConfig.TorchMode.CU100"></a>

Use the PyTorch index for CUDA 10.0. (cu100).

---


##### `CU92` <a name="CU92" id="projen.python.uvConfig.TorchMode.CU92"></a>

Use the PyTorch index for CUDA 9.2. (cu92).

---


##### `CU91` <a name="CU91" id="projen.python.uvConfig.TorchMode.CU91"></a>

Use the PyTorch index for CUDA 9.1. (cu91).

---


##### `CU90` <a name="CU90" id="projen.python.uvConfig.TorchMode.CU90"></a>

Use the PyTorch index for CUDA 9.0. (cu90).

---


##### `CU80` <a name="CU80" id="projen.python.uvConfig.TorchMode.CU80"></a>

Use the PyTorch index for CUDA 8.0. (cu80).

---


##### `ROCM7_2` <a name="ROCM7_2" id="projen.python.uvConfig.TorchMode.ROCM7_2"></a>

Use the PyTorch index for ROCm 7.2. (rocm7.2).

---


##### `ROCM7_1` <a name="ROCM7_1" id="projen.python.uvConfig.TorchMode.ROCM7_1"></a>

Use the PyTorch index for ROCm 7.1. (rocm7.1).

---


##### `ROCM7_0` <a name="ROCM7_0" id="projen.python.uvConfig.TorchMode.ROCM7_0"></a>

Use the PyTorch index for ROCm 7.0. (rocm7.0).

---


##### `ROCM6_4` <a name="ROCM6_4" id="projen.python.uvConfig.TorchMode.ROCM6_4"></a>

Use the PyTorch index for ROCm 6.4. (rocm6.4).

---


##### `ROCM6_3` <a name="ROCM6_3" id="projen.python.uvConfig.TorchMode.ROCM6_3"></a>

Use the PyTorch index for ROCm 6.3. (rocm6.3).

---


##### `ROCM6_2_4` <a name="ROCM6_2_4" id="projen.python.uvConfig.TorchMode.ROCM6_2_4"></a>

Use the PyTorch index for ROCm 6.2.4. (rocm6.2.4).

---


##### `ROCM6_2` <a name="ROCM6_2" id="projen.python.uvConfig.TorchMode.ROCM6_2"></a>

Use the PyTorch index for ROCm 6.2. (rocm6.2).

---


##### `ROCM6_1` <a name="ROCM6_1" id="projen.python.uvConfig.TorchMode.ROCM6_1"></a>

Use the PyTorch index for ROCm 6.1. (rocm6.1).

---


##### `ROCM6_0` <a name="ROCM6_0" id="projen.python.uvConfig.TorchMode.ROCM6_0"></a>

Use the PyTorch index for ROCm 6.0. (rocm6.0).

---


##### `ROCM5_7` <a name="ROCM5_7" id="projen.python.uvConfig.TorchMode.ROCM5_7"></a>

Use the PyTorch index for ROCm 5.7. (rocm5.7).

---


##### `ROCM5_6` <a name="ROCM5_6" id="projen.python.uvConfig.TorchMode.ROCM5_6"></a>

Use the PyTorch index for ROCm 5.6. (rocm5.6).

---


##### `ROCM5_5` <a name="ROCM5_5" id="projen.python.uvConfig.TorchMode.ROCM5_5"></a>

Use the PyTorch index for ROCm 5.5. (rocm5.5).

---


##### `ROCM5_4_2` <a name="ROCM5_4_2" id="projen.python.uvConfig.TorchMode.ROCM5_4_2"></a>

Use the PyTorch index for ROCm 5.4.2. (rocm5.4.2).

---


##### `ROCM5_4` <a name="ROCM5_4" id="projen.python.uvConfig.TorchMode.ROCM5_4"></a>

Use the PyTorch index for ROCm 5.4. (rocm5.4).

---


##### `ROCM5_3` <a name="ROCM5_3" id="projen.python.uvConfig.TorchMode.ROCM5_3"></a>

Use the PyTorch index for ROCm 5.3. (rocm5.3).

---


##### `ROCM5_2` <a name="ROCM5_2" id="projen.python.uvConfig.TorchMode.ROCM5_2"></a>

Use the PyTorch index for ROCm 5.2. (rocm5.2).

---


##### `ROCM5_1_1` <a name="ROCM5_1_1" id="projen.python.uvConfig.TorchMode.ROCM5_1_1"></a>

Use the PyTorch index for ROCm 5.1.1. (rocm5.1.1).

---


##### `ROCM4_2` <a name="ROCM4_2" id="projen.python.uvConfig.TorchMode.ROCM4_2"></a>

Use the PyTorch index for ROCm 4.2. (rocm4.2).

---


##### `ROCM4_1` <a name="ROCM4_1" id="projen.python.uvConfig.TorchMode.ROCM4_1"></a>

Use the PyTorch index for ROCm 4.1. (rocm4.1).

---


##### `ROCM4_0_1` <a name="ROCM4_0_1" id="projen.python.uvConfig.TorchMode.ROCM4_0_1"></a>

Use the PyTorch index for ROCm 4.0.1. (rocm4.0.1).

---


##### `XPU` <a name="XPU" id="projen.python.uvConfig.TorchMode.XPU"></a>

Use the PyTorch index for Intel XPU.

(xpu)

---


### TrustedPublishing <a name="TrustedPublishing" id="projen.python.uvConfig.TrustedPublishing"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.uvConfig.TrustedPublishing.ALWAYS">ALWAYS</a></code> | always. |
| <code><a href="#projen.python.uvConfig.TrustedPublishing.NEVER">NEVER</a></code> | never. |
| <code><a href="#projen.python.uvConfig.TrustedPublishing.AUTOMATIC">AUTOMATIC</a></code> | Attempt trusted publishing when we're in a supported environment, continue if that fails. |

---

##### `ALWAYS` <a name="ALWAYS" id="projen.python.uvConfig.TrustedPublishing.ALWAYS"></a>

always.

---


##### `NEVER` <a name="NEVER" id="projen.python.uvConfig.TrustedPublishing.NEVER"></a>

never.

---


##### `AUTOMATIC` <a name="AUTOMATIC" id="projen.python.uvConfig.TrustedPublishing.AUTOMATIC"></a>

Attempt trusted publishing when we're in a supported environment, continue if that fails.

Supported environments include GitHub Actions and GitLab CI/CD. (automatic)

---

