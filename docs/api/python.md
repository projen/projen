# `python` Submodule <a name="`python` Submodule" id="projen.python"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Pip <a name="Pip" id="projen.python.Pip"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, <a href="#projen.python.IPythonDeps">IPythonDeps</a>

Manages dependencies using a requirements.txt file and the pip CLI tool.

#### Initializers <a name="Initializers" id="projen.python.Pip.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Pip(project: Project, _options?: PipOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Pip.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Pip.Initializer.parameter._options">_options</a></code> | <code><a href="#projen.python.PipOptions">PipOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Pip.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `_options`<sup>Optional</sup> <a name="_options" id="projen.python.Pip.Initializer.parameter._options"></a>

- *Type:* <a href="#projen.python.PipOptions">PipOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Pip.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Pip.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Pip.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Pip.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Pip.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Pip.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Pip.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.python.Pip.addDependency">addDependency</a></code> | Adds a runtime dependency. |
| <code><a href="#projen.python.Pip.addDevDependency">addDevDependency</a></code> | Adds a dev dependency. |
| <code><a href="#projen.python.Pip.installDependencies">installDependencies</a></code> | Installs dependencies (called during post-synthesis). |

---

##### `toString` <a name="toString" id="projen.python.Pip.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Pip.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Pip.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Pip.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Pip.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Pip.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Pip.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Pip.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Pip.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.Pip.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addDependency` <a name="addDependency" id="projen.python.Pip.addDependency"></a>

```typescript
public addDependency(spec: string): void
```

Adds a runtime dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.Pip.addDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `addDevDependency` <a name="addDevDependency" id="projen.python.Pip.addDevDependency"></a>

```typescript
public addDevDependency(spec: string): void
```

Adds a dev dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.Pip.addDevDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `installDependencies` <a name="installDependencies" id="projen.python.Pip.installDependencies"></a>

```typescript
public installDependencies(): void
```

Installs dependencies (called during post-synthesis).

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Pip.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Pip.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Pip.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Pip.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Pip.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Pip.isComponent"></a>

```typescript
import { python } from 'projen'

python.Pip.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Pip.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Pip.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Pip.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Pip.property.installCiTask">installCiTask</a></code> | <code>projen.Task</code> | A task that installs and updates dependencies. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Pip.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Pip.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `installCiTask`<sup>Required</sup> <a name="installCiTask" id="projen.python.Pip.property.installCiTask"></a>

```typescript
public readonly installCiTask: Task;
```

- *Type:* projen.Task

A task that installs and updates dependencies.

---


### Poetry <a name="Poetry" id="projen.python.Poetry"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, <a href="#projen.python.IPythonDeps">IPythonDeps</a>, <a href="#projen.python.IPythonEnv">IPythonEnv</a>, <a href="#projen.python.IPythonPackaging">IPythonPackaging</a>

Manage project dependencies, virtual environments, and packaging through the poetry CLI tool.

#### Initializers <a name="Initializers" id="projen.python.Poetry.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Poetry(project: Project, options: PoetryOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Poetry.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Poetry.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.PoetryOptions">PoetryOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Poetry.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.Poetry.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.PoetryOptions">PoetryOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Poetry.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Poetry.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Poetry.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Poetry.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Poetry.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Poetry.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Poetry.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.python.Poetry.addDependency">addDependency</a></code> | Adds a runtime dependency. |
| <code><a href="#projen.python.Poetry.addDevDependency">addDevDependency</a></code> | Adds a dev dependency. |
| <code><a href="#projen.python.Poetry.installDependencies">installDependencies</a></code> | Installs dependencies (called during post-synthesis). |
| <code><a href="#projen.python.Poetry.setupEnvironment">setupEnvironment</a></code> | Initializes the virtual environment if it doesn't exist (called during post-synthesis). |

---

##### `toString` <a name="toString" id="projen.python.Poetry.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Poetry.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Poetry.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Poetry.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Poetry.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Poetry.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Poetry.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Poetry.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Poetry.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.Poetry.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addDependency` <a name="addDependency" id="projen.python.Poetry.addDependency"></a>

```typescript
public addDependency(spec: string): void
```

Adds a runtime dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.Poetry.addDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `addDevDependency` <a name="addDevDependency" id="projen.python.Poetry.addDevDependency"></a>

```typescript
public addDevDependency(spec: string): void
```

Adds a dev dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.Poetry.addDevDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `installDependencies` <a name="installDependencies" id="projen.python.Poetry.installDependencies"></a>

```typescript
public installDependencies(): void
```

Installs dependencies (called during post-synthesis).

##### `setupEnvironment` <a name="setupEnvironment" id="projen.python.Poetry.setupEnvironment"></a>

```typescript
public setupEnvironment(): void
```

Initializes the virtual environment if it doesn't exist (called during post-synthesis).

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Poetry.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Poetry.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Poetry.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Poetry.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Poetry.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Poetry.isComponent"></a>

```typescript
import { python } from 'projen'

python.Poetry.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Poetry.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Poetry.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Poetry.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Poetry.property.installCiTask">installCiTask</a></code> | <code>projen.Task</code> | Task for installing dependencies according to the existing lockfile. |
| <code><a href="#projen.python.Poetry.property.installTask">installTask</a></code> | <code>projen.Task</code> | Task for updating the lockfile and installing project dependencies. |
| <code><a href="#projen.python.Poetry.property.publishTask">publishTask</a></code> | <code>projen.Task</code> | Task for publishing the package to a package repository. |
| <code><a href="#projen.python.Poetry.property.publishTestTask">publishTestTask</a></code> | <code>projen.Task</code> | Task for publishing the package to the Test PyPI repository for testing purposes. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Poetry.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Poetry.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `installCiTask`<sup>Required</sup> <a name="installCiTask" id="projen.python.Poetry.property.installCiTask"></a>

```typescript
public readonly installCiTask: Task;
```

- *Type:* projen.Task

Task for installing dependencies according to the existing lockfile.

---

##### `installTask`<sup>Required</sup> <a name="installTask" id="projen.python.Poetry.property.installTask"></a>

```typescript
public readonly installTask: Task;
```

- *Type:* projen.Task

Task for updating the lockfile and installing project dependencies.

---

##### `publishTask`<sup>Required</sup> <a name="publishTask" id="projen.python.Poetry.property.publishTask"></a>

```typescript
public readonly publishTask: Task;
```

- *Type:* projen.Task

Task for publishing the package to a package repository.

---

##### `publishTestTask`<sup>Required</sup> <a name="publishTestTask" id="projen.python.Poetry.property.publishTestTask"></a>

```typescript
public readonly publishTestTask: Task;
```

- *Type:* projen.Task

Task for publishing the package to the Test PyPI repository for testing purposes.

---


### PoetryPyproject <a name="PoetryPyproject" id="projen.python.PoetryPyproject"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Represents configuration of a pyproject.toml file for a Poetry project.

> [https://python-poetry.org/docs/pyproject/](https://python-poetry.org/docs/pyproject/)

#### Initializers <a name="Initializers" id="projen.python.PoetryPyproject.Initializer"></a>

```typescript
import { python } from 'projen'

new python.PoetryPyproject(scope: IConstruct, options: PoetryPyprojectOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PoetryPyproject.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | *No description.* |
| <code><a href="#projen.python.PoetryPyproject.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.PoetryPyprojectOptions">PoetryPyprojectOptions</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.python.PoetryPyproject.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.PoetryPyproject.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.PoetryPyprojectOptions">PoetryPyprojectOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PoetryPyproject.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.PoetryPyproject.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.PoetryPyproject.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PoetryPyproject.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.PoetryPyproject.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.PoetryPyproject.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PoetryPyproject.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.python.PoetryPyproject.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.PoetryPyproject.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.PoetryPyproject.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.PoetryPyproject.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PoetryPyproject.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.PoetryPyproject.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.PoetryPyproject.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.PoetryPyproject.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PoetryPyproject.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.PoetryPyproject.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PoetryPyproject.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.PoetryPyproject.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.PoetryPyproject.isConstruct"></a>

```typescript
import { python } from 'projen'

python.PoetryPyproject.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PoetryPyproject.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.PoetryPyproject.isComponent"></a>

```typescript
import { python } from 'projen'

python.PoetryPyproject.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PoetryPyproject.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PoetryPyproject.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.PoetryPyproject.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.PoetryPyproject.property.file">file</a></code> | <code><a href="#projen.python.PyprojectTomlFile">PyprojectTomlFile</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.PoetryPyproject.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.PoetryPyproject.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `file`<sup>Required</sup> <a name="file" id="projen.python.PoetryPyproject.property.file"></a>

```typescript
public readonly file: PyprojectTomlFile;
```

- *Type:* <a href="#projen.python.PyprojectTomlFile">PyprojectTomlFile</a>

---


### Projenrc <a name="Projenrc" id="projen.python.Projenrc"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Allows writing projenrc files in python.

This will install `projen` as a Python dependency and will add a
`synth` task which will run `.projenrc.py`.

#### Initializers <a name="Initializers" id="projen.python.Projenrc.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Projenrc(project: Project, options?: ProjenrcOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Projenrc.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Projenrc.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.ProjenrcOptions">ProjenrcOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Projenrc.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.python.Projenrc.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.ProjenrcOptions">ProjenrcOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Projenrc.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Projenrc.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Projenrc.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Projenrc.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Projenrc.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Projenrc.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Projenrc.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.python.Projenrc.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Projenrc.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Projenrc.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Projenrc.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Projenrc.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Projenrc.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Projenrc.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Projenrc.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Projenrc.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

---

##### `synthesize` <a name="synthesize" id="projen.python.Projenrc.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Projenrc.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Projenrc.isComponent">isComponent</a></code> | Test whether the given construct is a component. |
| <code><a href="#projen.python.Projenrc.of">of</a></code> | Returns the `Projenrc` instance associated with a project or `undefined` if there is no Projenrc. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Projenrc.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Projenrc.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Projenrc.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Projenrc.isComponent"></a>

```typescript
import { python } from 'projen'

python.Projenrc.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Projenrc.isComponent.parameter.x"></a>

- *Type:* any

---

##### `of` <a name="of" id="projen.python.Projenrc.of"></a>

```typescript
import { python } from 'projen'

python.Projenrc.of(project: Project)
```

Returns the `Projenrc` instance associated with a project or `undefined` if there is no Projenrc.

###### `project`<sup>Required</sup> <a name="project" id="projen.python.Projenrc.of.parameter.project"></a>

- *Type:* projen.Project

The project.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Projenrc.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Projenrc.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Projenrc.property.filePath">filePath</a></code> | <code>string</code> | The name of the projenrc file. |
| <code><a href="#projen.python.Projenrc.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Projenrc.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Projenrc.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `filePath`<sup>Required</sup> <a name="filePath" id="projen.python.Projenrc.property.filePath"></a>

```typescript
public readonly filePath: string;
```

- *Type:* string

The name of the projenrc file.

---

##### `pythonExec`<sup>Required</sup> <a name="pythonExec" id="projen.python.Projenrc.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string

Path to the python executable to use.

---


### PyprojectTomlFile <a name="PyprojectTomlFile" id="projen.python.PyprojectTomlFile"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Represents configuration of a pyproject.toml file.

> [https://packaging.python.org/en/latest/guides/writing-pyproject-toml/](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/)

#### Initializers <a name="Initializers" id="projen.python.PyprojectTomlFile.Initializer"></a>

```typescript
import { python } from 'projen'

new python.PyprojectTomlFile(scope: IConstruct, config: PyprojectToml)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PyprojectTomlFile.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | *No description.* |
| <code><a href="#projen.python.PyprojectTomlFile.Initializer.parameter.config">config</a></code> | <code><a href="#projen.python.PyprojectToml">PyprojectToml</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.python.PyprojectTomlFile.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

---

##### `config`<sup>Required</sup> <a name="config" id="projen.python.PyprojectTomlFile.Initializer.parameter.config"></a>

- *Type:* <a href="#projen.python.PyprojectToml">PyprojectToml</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PyprojectTomlFile.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.PyprojectTomlFile.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.PyprojectTomlFile.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PyprojectTomlFile.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.PyprojectTomlFile.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.PyprojectTomlFile.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PyprojectTomlFile.synthesize">synthesize</a></code> | Writes the file to the project's output directory. |
| <code><a href="#projen.python.PyprojectTomlFile.diff">diff</a></code> | Returns a unified diff of the old and new file contents with context lines and hunk headers. |
| <code><a href="#projen.python.PyprojectTomlFile.addDeletionOverride">addDeletionOverride</a></code> | Syntactic sugar for `addOverride(path, undefined)`. |
| <code><a href="#projen.python.PyprojectTomlFile.addOverride">addOverride</a></code> | Adds an override to the synthesized object file. |
| <code><a href="#projen.python.PyprojectTomlFile.addToArray">addToArray</a></code> | Adds to an array in the synthesized object file. |
| <code><a href="#projen.python.PyprojectTomlFile.patch">patch</a></code> | Applies an RFC 6902 JSON-patch to the synthesized object file. See https://datatracker.ietf.org/doc/html/rfc6902 for more information. |

---

##### `toString` <a name="toString" id="projen.python.PyprojectTomlFile.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.PyprojectTomlFile.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.PyprojectTomlFile.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.PyprojectTomlFile.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PyprojectTomlFile.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.PyprojectTomlFile.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.PyprojectTomlFile.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.PyprojectTomlFile.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PyprojectTomlFile.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.PyprojectTomlFile.synthesize"></a>

```typescript
public synthesize(): void
```

Writes the file to the project's output directory.

##### `diff` <a name="diff" id="projen.python.PyprojectTomlFile.diff"></a>

```typescript
public diff(colorize?: boolean, contextLines?: number): string[]
```

Returns a unified diff of the old and new file contents with context lines and hunk headers.

Only available after synthesis.

This is an expensive operation and should only be used on non time-critical
code paths, like debug output.

###### `colorize`<sup>Optional</sup> <a name="colorize" id="projen.python.PyprojectTomlFile.diff.parameter.colorize"></a>

- *Type:* boolean

Whether to colorize the diff output.

---

###### `contextLines`<sup>Optional</sup> <a name="contextLines" id="projen.python.PyprojectTomlFile.diff.parameter.contextLines"></a>

- *Type:* number

Number of context lines around changes.

---

##### `addDeletionOverride` <a name="addDeletionOverride" id="projen.python.PyprojectTomlFile.addDeletionOverride"></a>

```typescript
public addDeletionOverride(path: string): void
```

Syntactic sugar for `addOverride(path, undefined)`.

###### `path`<sup>Required</sup> <a name="path" id="projen.python.PyprojectTomlFile.addDeletionOverride.parameter.path"></a>

- *Type:* string

The path of the value to delete.

---

##### `addOverride` <a name="addOverride" id="projen.python.PyprojectTomlFile.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

Adds an override to the synthesized object file.

If the override is nested, separate each nested level using a dot (.) in the path parameter.
If there is an array as part of the nesting, specify the index in the path.

To include a literal `.` in the property name, prefix with a `\`. In most
programming languages you will need to write this as `"\\."` because the
`\` itself will need to be escaped.

For example,
```typescript
project.tsconfig.file.addOverride('compilerOptions.alwaysStrict', true);
project.tsconfig.file.addOverride('compilerOptions.lib', ['dom', 'dom.iterable', 'esnext']);
```
would add the overrides
```json
"compilerOptions": {
  "alwaysStrict": true,
  "lib": [
    "dom",
    "dom.iterable",
    "esnext"
  ]
  ...
}
...
```

###### `path`<sup>Required</sup> <a name="path" id="projen.python.PyprojectTomlFile.addOverride.parameter.path"></a>

- *Type:* string

The path of the property, you can use dot notation to override values in complex types.

Any intermediate keys
will be created as needed.

---

###### `value`<sup>Required</sup> <a name="value" id="projen.python.PyprojectTomlFile.addOverride.parameter.value"></a>

- *Type:* any

The value.

Could be primitive or complex.

---

##### `addToArray` <a name="addToArray" id="projen.python.PyprojectTomlFile.addToArray"></a>

```typescript
public addToArray(path: string, values: ...any[]): void
```

Adds to an array in the synthesized object file.

If the array is nested, separate each nested level using a dot (.) in the path parameter.
If there is an array as part of the nesting, specify the index in the path.

To include a literal `.` in the property name, prefix with a `\`. In most
programming languages you will need to write this as `"\\."` because the
`\` itself will need to be escaped.

For example, with the following object file
```json
"compilerOptions": {
  "exclude": ["node_modules"],
  "lib": ["es2020"]
  ...
}
...
```

```typescript
project.tsconfig.file.addToArray('compilerOptions.exclude', 'coverage');
project.tsconfig.file.addToArray('compilerOptions.lib', 'dom', 'dom.iterable', 'esnext');
```
would result in the following object file
```json
"compilerOptions": {
  "exclude": ["node_modules", "coverage"],
  "lib": ["es2020", "dom", "dom.iterable", "esnext"]
  ...
}
...
```

###### `path`<sup>Required</sup> <a name="path" id="projen.python.PyprojectTomlFile.addToArray.parameter.path"></a>

- *Type:* string

The path of the property, you can use dot notation to att to arrays in complex types.

Any intermediate keys
will be created as needed.

---

###### `values`<sup>Required</sup> <a name="values" id="projen.python.PyprojectTomlFile.addToArray.parameter.values"></a>

- *Type:* ...any[]

The values to add.

Could be primitive or complex.

---

##### `patch` <a name="patch" id="projen.python.PyprojectTomlFile.patch"></a>

```typescript
public patch(patches: ...JsonPatch[]): void
```

Applies an RFC 6902 JSON-patch to the synthesized object file. See https://datatracker.ietf.org/doc/html/rfc6902 for more information.

For example, with the following object file
```json
"compilerOptions": {
  "exclude": ["node_modules"],
  "lib": ["es2020"]
  ...
}
...
```

```typescript
project.tsconfig.file.patch(JsonPatch.add("/compilerOptions/exclude/-", "coverage"));
project.tsconfig.file.patch(JsonPatch.replace("/compilerOptions/lib", ["dom", "dom.iterable", "esnext"]));
```
would result in the following object file
```json
"compilerOptions": {
  "exclude": ["node_modules", "coverage"],
  "lib": ["dom", "dom.iterable", "esnext"]
  ...
}
...
```

###### `patches`<sup>Required</sup> <a name="patches" id="projen.python.PyprojectTomlFile.patch.parameter.patches"></a>

- *Type:* ...projen.JsonPatch[]

The patch operations to apply.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PyprojectTomlFile.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.PyprojectTomlFile.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.PyprojectTomlFile.isConstruct"></a>

```typescript
import { python } from 'projen'

python.PyprojectTomlFile.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PyprojectTomlFile.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.PyprojectTomlFile.isComponent"></a>

```typescript
import { python } from 'projen'

python.PyprojectTomlFile.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PyprojectTomlFile.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PyprojectTomlFile.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.PyprojectTomlFile.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.PyprojectTomlFile.property.absolutePath">absolutePath</a></code> | <code>string</code> | The absolute path of this file. |
| <code><a href="#projen.python.PyprojectTomlFile.property.committed">committed</a></code> | <code>boolean</code> | Indicates if the file will be committed. |
| <code><a href="#projen.python.PyprojectTomlFile.property.path">path</a></code> | <code>string</code> | The file path, relative to the project's outdir. |
| <code><a href="#projen.python.PyprojectTomlFile.property.changed">changed</a></code> | <code>boolean</code> | Indicates if the file has been changed during synthesis. |
| <code><a href="#projen.python.PyprojectTomlFile.property.marker">marker</a></code> | <code>string</code> | The projen marker, used to identify files as projen-generated. |
| <code><a href="#projen.python.PyprojectTomlFile.property.executable">executable</a></code> | <code>boolean</code> | Indicates if the file should be marked as executable. |
| <code><a href="#projen.python.PyprojectTomlFile.property.readonly">readonly</a></code> | <code>boolean</code> | Indicates if the file should be read-only or read-write. |
| <code><a href="#projen.python.PyprojectTomlFile.property.omitEmpty">omitEmpty</a></code> | <code>boolean</code> | Indicates if empty objects and arrays are omitted from the output object. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.PyprojectTomlFile.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.PyprojectTomlFile.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `absolutePath`<sup>Required</sup> <a name="absolutePath" id="projen.python.PyprojectTomlFile.property.absolutePath"></a>

```typescript
public readonly absolutePath: string;
```

- *Type:* string

The absolute path of this file.

---

##### `committed`<sup>Required</sup> <a name="committed" id="projen.python.PyprojectTomlFile.property.committed"></a>

```typescript
public readonly committed: boolean;
```

- *Type:* boolean

Indicates if the file will be committed.

---

##### `path`<sup>Required</sup> <a name="path" id="projen.python.PyprojectTomlFile.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

The file path, relative to the project's outdir.

---

##### `changed`<sup>Optional</sup> <a name="changed" id="projen.python.PyprojectTomlFile.property.changed"></a>

```typescript
public readonly changed: boolean;
```

- *Type:* boolean

Indicates if the file has been changed during synthesis.

This property is
only available in `postSynthesize()` hooks. If this is `undefined`, the
file has not been synthesized yet.

---

##### `marker`<sup>Optional</sup> <a name="marker" id="projen.python.PyprojectTomlFile.property.marker"></a>

```typescript
public readonly marker: string;
```

- *Type:* string

The projen marker, used to identify files as projen-generated.

Value is undefined if the project is being ejected.

---

##### `executable`<sup>Required</sup> <a name="executable" id="projen.python.PyprojectTomlFile.property.executable"></a>

```typescript
public readonly executable: boolean;
```

- *Type:* boolean

Indicates if the file should be marked as executable.

---

##### `readonly`<sup>Required</sup> <a name="readonly" id="projen.python.PyprojectTomlFile.property.readonly"></a>

```typescript
public readonly readonly: boolean;
```

- *Type:* boolean

Indicates if the file should be read-only or read-write.

---

##### `omitEmpty`<sup>Required</sup> <a name="omitEmpty" id="projen.python.PyprojectTomlFile.property.omitEmpty"></a>

```typescript
public readonly omitEmpty: boolean;
```

- *Type:* boolean

Indicates if empty objects and arrays are omitted from the output object.

---


### Pytest <a name="Pytest" id="projen.python.Pytest"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

#### Initializers <a name="Initializers" id="projen.python.Pytest.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Pytest(project: Project, options?: PytestOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Pytest.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Pytest.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.PytestOptions">PytestOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Pytest.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.python.Pytest.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.PytestOptions">PytestOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Pytest.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Pytest.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Pytest.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Pytest.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Pytest.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Pytest.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Pytest.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.python.Pytest.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Pytest.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Pytest.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Pytest.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Pytest.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Pytest.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Pytest.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Pytest.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Pytest.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.Pytest.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Pytest.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Pytest.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Pytest.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Pytest.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Pytest.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Pytest.isComponent"></a>

```typescript
import { python } from 'projen'

python.Pytest.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Pytest.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Pytest.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Pytest.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Pytest.property.testMatch">testMatch</a></code> | <code>string[]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Pytest.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Pytest.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `testMatch`<sup>Required</sup> <a name="testMatch" id="projen.python.Pytest.property.testMatch"></a>

```typescript
public readonly testMatch: string[];
```

- *Type:* string[]

---


### PytestSample <a name="PytestSample" id="projen.python.PytestSample"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Python test code sample.

#### Initializers <a name="Initializers" id="projen.python.PytestSample.Initializer"></a>

```typescript
import { python } from 'projen'

new python.PytestSample(project: Project, options: PytestSampleOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PytestSample.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.PytestSample.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.PytestSampleOptions">PytestSampleOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.PytestSample.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.PytestSample.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.PytestSampleOptions">PytestSampleOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PytestSample.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.PytestSample.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.PytestSample.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PytestSample.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.PytestSample.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.PytestSample.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PytestSample.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.python.PytestSample.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.PytestSample.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.PytestSample.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.PytestSample.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PytestSample.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.PytestSample.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.PytestSample.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.PytestSample.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PytestSample.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.PytestSample.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PytestSample.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.PytestSample.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.PytestSample.isConstruct"></a>

```typescript
import { python } from 'projen'

python.PytestSample.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PytestSample.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.PytestSample.isComponent"></a>

```typescript
import { python } from 'projen'

python.PytestSample.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PytestSample.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PytestSample.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.PytestSample.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.PytestSample.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.PytestSample.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### PythonProject <a name="PythonProject" id="projen.python.PythonProject"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Python project.

#### Initializers <a name="Initializers" id="projen.python.PythonProject.Initializer"></a>

```typescript
import { python } from 'projen'

new python.PythonProject(options: PythonProjectOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonProject.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.PythonProjectOptions">PythonProjectOptions</a></code> | *No description.* |

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.PythonProject.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.PythonProjectOptions">PythonProjectOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PythonProject.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.PythonProject.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.PythonProject.addExcludeFromCleanup">addExcludeFromCleanup</a></code> | Exclude the matching files from pre-synth cleanup. |
| <code><a href="#projen.python.PythonProject.addGitIgnore">addGitIgnore</a></code> | Adds a .gitignore pattern. |
| <code><a href="#projen.python.PythonProject.addPackageIgnore">addPackageIgnore</a></code> | Exclude these files from the bundled package. |
| <code><a href="#projen.python.PythonProject.addTask">addTask</a></code> | Adds a new task to this project. |
| <code><a href="#projen.python.PythonProject.annotateGenerated">annotateGenerated</a></code> | Marks the provided file(s) as being generated. |
| <code><a href="#projen.python.PythonProject.postSynthesize">postSynthesize</a></code> | Called after all components are synthesized. |
| <code><a href="#projen.python.PythonProject.preSynthesize">preSynthesize</a></code> | Called before all components are synthesized. |
| <code><a href="#projen.python.PythonProject.removeTask">removeTask</a></code> | Removes a task from a project. |
| <code><a href="#projen.python.PythonProject.runTaskCommand">runTaskCommand</a></code> | Returns the shell command to execute in order to run a task. |
| <code><a href="#projen.python.PythonProject.synth">synth</a></code> | Synthesize all project files into `outdir`. |
| <code><a href="#projen.python.PythonProject.tryFindFile">tryFindFile</a></code> | Finds a file at the specified relative path within this project and all its subprojects. |
| <code><a href="#projen.python.PythonProject.tryFindObjectFile">tryFindObjectFile</a></code> | Finds an object file (like JsonFile, YamlFile, etc.) by name. |
| <code><a href="#projen.python.PythonProject.tryRemoveFile">tryRemoveFile</a></code> | Finds a file at the specified relative path within this project and removes it. |
| <code><a href="#projen.python.PythonProject.addDependency">addDependency</a></code> | Adds a runtime dependency. |
| <code><a href="#projen.python.PythonProject.addDevDependency">addDevDependency</a></code> | Adds a dev dependency. |

---

##### `toString` <a name="toString" id="projen.python.PythonProject.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.PythonProject.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.PythonProject.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addExcludeFromCleanup` <a name="addExcludeFromCleanup" id="projen.python.PythonProject.addExcludeFromCleanup"></a>

```typescript
public addExcludeFromCleanup(globs: ...string[]): void
```

Exclude the matching files from pre-synth cleanup.

Can be used when, for example, some
source files include the projen marker and we don't want them to be erased during synth.

###### `globs`<sup>Required</sup> <a name="globs" id="projen.python.PythonProject.addExcludeFromCleanup.parameter.globs"></a>

- *Type:* ...string[]

The glob patterns to match.

---

##### `addGitIgnore` <a name="addGitIgnore" id="projen.python.PythonProject.addGitIgnore"></a>

```typescript
public addGitIgnore(pattern: string): void
```

Adds a .gitignore pattern.

###### `pattern`<sup>Required</sup> <a name="pattern" id="projen.python.PythonProject.addGitIgnore.parameter.pattern"></a>

- *Type:* string

The glob pattern to ignore.

---

##### `addPackageIgnore` <a name="addPackageIgnore" id="projen.python.PythonProject.addPackageIgnore"></a>

```typescript
public addPackageIgnore(_pattern: string): void
```

Exclude these files from the bundled package.

Implemented by project types based on the
packaging mechanism. For example, `NodeProject` delegates this to `.npmignore`.

###### `_pattern`<sup>Required</sup> <a name="_pattern" id="projen.python.PythonProject.addPackageIgnore.parameter._pattern"></a>

- *Type:* string

The glob pattern to exclude.

---

##### `addTask` <a name="addTask" id="projen.python.PythonProject.addTask"></a>

```typescript
public addTask(name: string, props?: TaskOptions): Task
```

Adds a new task to this project.

This will fail if the project already has
a task with this name.

###### `name`<sup>Required</sup> <a name="name" id="projen.python.PythonProject.addTask.parameter.name"></a>

- *Type:* string

The task name to add.

---

###### `props`<sup>Optional</sup> <a name="props" id="projen.python.PythonProject.addTask.parameter.props"></a>

- *Type:* projen.TaskOptions

Task properties.

---

##### `annotateGenerated` <a name="annotateGenerated" id="projen.python.PythonProject.annotateGenerated"></a>

```typescript
public annotateGenerated(glob: string): void
```

Marks the provided file(s) as being generated.

This is achieved using the
github-linguist attributes. Generated files do not count against the
repository statistics and language breakdown.

> [https://github.com/github/linguist/blob/master/docs/overrides.md](https://github.com/github/linguist/blob/master/docs/overrides.md)

###### `glob`<sup>Required</sup> <a name="glob" id="projen.python.PythonProject.annotateGenerated.parameter.glob"></a>

- *Type:* string

the glob pattern to match (could be a file path).

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.PythonProject.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after all components are synthesized.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.PythonProject.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before all components are synthesized.

##### `removeTask` <a name="removeTask" id="projen.python.PythonProject.removeTask"></a>

```typescript
public removeTask(name: string): Task
```

Removes a task from a project.

###### `name`<sup>Required</sup> <a name="name" id="projen.python.PythonProject.removeTask.parameter.name"></a>

- *Type:* string

The name of the task to remove.

---

##### `runTaskCommand` <a name="runTaskCommand" id="projen.python.PythonProject.runTaskCommand"></a>

```typescript
public runTaskCommand(task: Task): string
```

Returns the shell command to execute in order to run a task.

By default, this is `npx projen@<version> <task>`

###### `task`<sup>Required</sup> <a name="task" id="projen.python.PythonProject.runTaskCommand.parameter.task"></a>

- *Type:* projen.Task

The task for which the command is required.

---

##### `synth` <a name="synth" id="projen.python.PythonProject.synth"></a>

```typescript
public synth(): void
```

Synthesize all project files into `outdir`.

1. Call "this.preSynthesize()"
2. Delete all generated files
3. Synthesize all subprojects
4. Synthesize all components of this project
5. Call "projectCreation()" for all components, only if the project is being created for the first time
6. Call "postSynthesize()" for all components of this project
7. Call "this.postSynthesize()"
8. Call "postProjectCreation()" for all components, only if the project is being created for the first time

##### `tryFindFile` <a name="tryFindFile" id="projen.python.PythonProject.tryFindFile"></a>

```typescript
public tryFindFile(filePath: string): FileBase
```

Finds a file at the specified relative path within this project and all its subprojects.

###### `filePath`<sup>Required</sup> <a name="filePath" id="projen.python.PythonProject.tryFindFile.parameter.filePath"></a>

- *Type:* string

The file path.

If this path is relative, it will be resolved
from the root of _this_ project.

---

##### `tryFindObjectFile` <a name="tryFindObjectFile" id="projen.python.PythonProject.tryFindObjectFile"></a>

```typescript
public tryFindObjectFile(filePath: string): ObjectFile
```

Finds an object file (like JsonFile, YamlFile, etc.) by name.

###### `filePath`<sup>Required</sup> <a name="filePath" id="projen.python.PythonProject.tryFindObjectFile.parameter.filePath"></a>

- *Type:* string

The file path.

---

##### `tryRemoveFile` <a name="tryRemoveFile" id="projen.python.PythonProject.tryRemoveFile"></a>

```typescript
public tryRemoveFile(filePath: string): FileBase
```

Finds a file at the specified relative path within this project and removes it.

###### `filePath`<sup>Required</sup> <a name="filePath" id="projen.python.PythonProject.tryRemoveFile.parameter.filePath"></a>

- *Type:* string

The file path.

If this path is relative, it will be
resolved from the root of _this_ project.

---

##### `addDependency` <a name="addDependency" id="projen.python.PythonProject.addDependency"></a>

```typescript
public addDependency(spec: string): void
```

Adds a runtime dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.PythonProject.addDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `addDevDependency` <a name="addDevDependency" id="projen.python.PythonProject.addDevDependency"></a>

```typescript
public addDevDependency(spec: string): void
```

Adds a dev dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.PythonProject.addDevDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PythonProject.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.PythonProject.isProject">isProject</a></code> | Test whether the given construct is a project. |
| <code><a href="#projen.python.PythonProject.of">of</a></code> | Find the closest ancestor project for given construct. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.PythonProject.isConstruct"></a>

```typescript
import { python } from 'projen'

python.PythonProject.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PythonProject.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isProject` <a name="isProject" id="projen.python.PythonProject.isProject"></a>

```typescript
import { python } from 'projen'

python.PythonProject.isProject(x: any)
```

Test whether the given construct is a project.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PythonProject.isProject.parameter.x"></a>

- *Type:* any

---

##### `of` <a name="of" id="projen.python.PythonProject.of"></a>

```typescript
import { python } from 'projen'

python.PythonProject.of(construct: IConstruct)
```

Find the closest ancestor project for given construct.

When given a project, this it the project itself.

###### `construct`<sup>Required</sup> <a name="construct" id="projen.python.PythonProject.of.parameter.construct"></a>

- *Type:* constructs.IConstruct

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonProject.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.PythonProject.property.buildTask">buildTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.PythonProject.property.commitGenerated">commitGenerated</a></code> | <code>boolean</code> | Whether to commit the managed files by default. |
| <code><a href="#projen.python.PythonProject.property.compileTask">compileTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.PythonProject.property.components">components</a></code> | <code>projen.Component[]</code> | Returns all the components within this project. |
| <code><a href="#projen.python.PythonProject.property.deps">deps</a></code> | <code>projen.Dependencies</code> | Project dependencies. |
| <code><a href="#projen.python.PythonProject.property.ejected">ejected</a></code> | <code>boolean</code> | Whether or not the project is being ejected. |
| <code><a href="#projen.python.PythonProject.property.files">files</a></code> | <code>projen.FileBase[]</code> | All files in this project. |
| <code><a href="#projen.python.PythonProject.property.gitattributes">gitattributes</a></code> | <code>projen.GitAttributesFile</code> | The .gitattributes file for this repository. |
| <code><a href="#projen.python.PythonProject.property.gitignore">gitignore</a></code> | <code>projen.IgnoreFile</code> | .gitignore. |
| <code><a href="#projen.python.PythonProject.property.logger">logger</a></code> | <code>projen.Logger</code> | Logging utilities. |
| <code><a href="#projen.python.PythonProject.property.name">name</a></code> | <code>string</code> | Project name. |
| <code><a href="#projen.python.PythonProject.property.outdir">outdir</a></code> | <code>string</code> | Absolute output directory of this project. |
| <code><a href="#projen.python.PythonProject.property.packageTask">packageTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.PythonProject.property.postCompileTask">postCompileTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.PythonProject.property.preCompileTask">preCompileTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.PythonProject.property.projectBuild">projectBuild</a></code> | <code>projen.ProjectBuild</code> | Manages the build process of the project. |
| <code><a href="#projen.python.PythonProject.property.projenCommand">projenCommand</a></code> | <code>string</code> | The command to use in order to run the projen CLI. |
| <code><a href="#projen.python.PythonProject.property.root">root</a></code> | <code>projen.Project</code> | The root project. |
| <code><a href="#projen.python.PythonProject.property.subprojects">subprojects</a></code> | <code>projen.Project[]</code> | Returns all the subprojects within this project. |
| <code><a href="#projen.python.PythonProject.property.tasks">tasks</a></code> | <code>projen.Tasks</code> | Project tasks. |
| <code><a href="#projen.python.PythonProject.property.testTask">testTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.PythonProject.property.defaultTask">defaultTask</a></code> | <code>projen.Task</code> | This is the "default" task, the one that executes "projen". |
| <code><a href="#projen.python.PythonProject.property.initProject">initProject</a></code> | <code>projen.InitProject</code> | The options used when this project is bootstrapped via `projen new`. |
| <code><a href="#projen.python.PythonProject.property.parent">parent</a></code> | <code>projen.Project</code> | A parent project. |
| <code><a href="#projen.python.PythonProject.property.autoApprove">autoApprove</a></code> | <code>projen.github.AutoApprove</code> | Auto approve set up for this project. |
| <code><a href="#projen.python.PythonProject.property.devContainer">devContainer</a></code> | <code>projen.vscode.DevContainer</code> | Access for .devcontainer.json (used for GitHub Codespaces). |
| <code><a href="#projen.python.PythonProject.property.github">github</a></code> | <code>projen.github.GitHub</code> | Access all github components. |
| <code><a href="#projen.python.PythonProject.property.gitpod">gitpod</a></code> | <code>projen.Gitpod</code> | Access for Gitpod. |
| <code><a href="#projen.python.PythonProject.property.vscode">vscode</a></code> | <code>projen.vscode.VsCode</code> | Access all VSCode components. |
| <code><a href="#projen.python.PythonProject.property.depsManager">depsManager</a></code> | <code><a href="#projen.python.IPythonDeps">IPythonDeps</a></code> | API for managing dependencies. |
| <code><a href="#projen.python.PythonProject.property.envManager">envManager</a></code> | <code><a href="#projen.python.IPythonEnv">IPythonEnv</a></code> | API for managing the Python runtime environment. |
| <code><a href="#projen.python.PythonProject.property.moduleName">moduleName</a></code> | <code>string</code> | Python module name (the project name, with any hyphens or periods replaced with underscores). |
| <code><a href="#projen.python.PythonProject.property.sampleTestdir">sampleTestdir</a></code> | <code>string</code> | Directory where sample tests are located. |
| <code><a href="#projen.python.PythonProject.property.version">version</a></code> | <code>string</code> | Version of the package for distribution (should follow semver). |
| <code><a href="#projen.python.PythonProject.property.packagingManager">packagingManager</a></code> | <code><a href="#projen.python.IPythonPackaging">IPythonPackaging</a></code> | API for managing packaging the project as a library. |
| <code><a href="#projen.python.PythonProject.property.pytest">pytest</a></code> | <code><a href="#projen.python.Pytest">Pytest</a></code> | Pytest component. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.PythonProject.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `buildTask`<sup>Required</sup> <a name="buildTask" id="projen.python.PythonProject.property.buildTask"></a>

```typescript
public readonly buildTask: Task;
```

- *Type:* projen.Task

---

##### `commitGenerated`<sup>Required</sup> <a name="commitGenerated" id="projen.python.PythonProject.property.commitGenerated"></a>

```typescript
public readonly commitGenerated: boolean;
```

- *Type:* boolean

Whether to commit the managed files by default.

---

##### `compileTask`<sup>Required</sup> <a name="compileTask" id="projen.python.PythonProject.property.compileTask"></a>

```typescript
public readonly compileTask: Task;
```

- *Type:* projen.Task

---

##### `components`<sup>Required</sup> <a name="components" id="projen.python.PythonProject.property.components"></a>

```typescript
public readonly components: Component[];
```

- *Type:* projen.Component[]

Returns all the components within this project.

---

##### `deps`<sup>Required</sup> <a name="deps" id="projen.python.PythonProject.property.deps"></a>

```typescript
public readonly deps: Dependencies;
```

- *Type:* projen.Dependencies

Project dependencies.

---

##### `ejected`<sup>Required</sup> <a name="ejected" id="projen.python.PythonProject.property.ejected"></a>

```typescript
public readonly ejected: boolean;
```

- *Type:* boolean

Whether or not the project is being ejected.

---

##### `files`<sup>Required</sup> <a name="files" id="projen.python.PythonProject.property.files"></a>

```typescript
public readonly files: FileBase[];
```

- *Type:* projen.FileBase[]

All files in this project.

---

##### `gitattributes`<sup>Required</sup> <a name="gitattributes" id="projen.python.PythonProject.property.gitattributes"></a>

```typescript
public readonly gitattributes: GitAttributesFile;
```

- *Type:* projen.GitAttributesFile

The .gitattributes file for this repository.

---

##### `gitignore`<sup>Required</sup> <a name="gitignore" id="projen.python.PythonProject.property.gitignore"></a>

```typescript
public readonly gitignore: IgnoreFile;
```

- *Type:* projen.IgnoreFile

.gitignore.

---

##### `logger`<sup>Required</sup> <a name="logger" id="projen.python.PythonProject.property.logger"></a>

```typescript
public readonly logger: Logger;
```

- *Type:* projen.Logger

Logging utilities.

---

##### `name`<sup>Required</sup> <a name="name" id="projen.python.PythonProject.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Project name.

---

##### `outdir`<sup>Required</sup> <a name="outdir" id="projen.python.PythonProject.property.outdir"></a>

```typescript
public readonly outdir: string;
```

- *Type:* string

Absolute output directory of this project.

---

##### `packageTask`<sup>Required</sup> <a name="packageTask" id="projen.python.PythonProject.property.packageTask"></a>

```typescript
public readonly packageTask: Task;
```

- *Type:* projen.Task

---

##### `postCompileTask`<sup>Required</sup> <a name="postCompileTask" id="projen.python.PythonProject.property.postCompileTask"></a>

```typescript
public readonly postCompileTask: Task;
```

- *Type:* projen.Task

---

##### `preCompileTask`<sup>Required</sup> <a name="preCompileTask" id="projen.python.PythonProject.property.preCompileTask"></a>

```typescript
public readonly preCompileTask: Task;
```

- *Type:* projen.Task

---

##### `projectBuild`<sup>Required</sup> <a name="projectBuild" id="projen.python.PythonProject.property.projectBuild"></a>

```typescript
public readonly projectBuild: ProjectBuild;
```

- *Type:* projen.ProjectBuild

Manages the build process of the project.

---

##### `projenCommand`<sup>Required</sup> <a name="projenCommand" id="projen.python.PythonProject.property.projenCommand"></a>

```typescript
public readonly projenCommand: string;
```

- *Type:* string

The command to use in order to run the projen CLI.

---

##### `root`<sup>Required</sup> <a name="root" id="projen.python.PythonProject.property.root"></a>

```typescript
public readonly root: Project;
```

- *Type:* projen.Project

The root project.

---

##### `subprojects`<sup>Required</sup> <a name="subprojects" id="projen.python.PythonProject.property.subprojects"></a>

```typescript
public readonly subprojects: Project[];
```

- *Type:* projen.Project[]

Returns all the subprojects within this project.

---

##### `tasks`<sup>Required</sup> <a name="tasks" id="projen.python.PythonProject.property.tasks"></a>

```typescript
public readonly tasks: Tasks;
```

- *Type:* projen.Tasks

Project tasks.

---

##### `testTask`<sup>Required</sup> <a name="testTask" id="projen.python.PythonProject.property.testTask"></a>

```typescript
public readonly testTask: Task;
```

- *Type:* projen.Task

---

##### `defaultTask`<sup>Optional</sup> <a name="defaultTask" id="projen.python.PythonProject.property.defaultTask"></a>

```typescript
public readonly defaultTask: Task;
```

- *Type:* projen.Task

This is the "default" task, the one that executes "projen".

Undefined if
the project is being ejected.

---

##### ~~`initProject`~~<sup>Optional</sup> <a name="initProject" id="projen.python.PythonProject.property.initProject"></a>

- *Deprecated:* use the `initProject` argument passed to `Component.projectCreation()` instead.

```typescript
public readonly initProject: InitProject;
```

- *Type:* projen.InitProject

The options used when this project is bootstrapped via `projen new`.

It
includes the original set of options passed to the CLI and also the JSII
FQN of the project type.

---

##### `parent`<sup>Optional</sup> <a name="parent" id="projen.python.PythonProject.property.parent"></a>

```typescript
public readonly parent: Project;
```

- *Type:* projen.Project

A parent project.

If undefined, this is the root project.

---

##### `autoApprove`<sup>Optional</sup> <a name="autoApprove" id="projen.python.PythonProject.property.autoApprove"></a>

```typescript
public readonly autoApprove: AutoApprove;
```

- *Type:* projen.github.AutoApprove

Auto approve set up for this project.

---

##### `devContainer`<sup>Optional</sup> <a name="devContainer" id="projen.python.PythonProject.property.devContainer"></a>

```typescript
public readonly devContainer: DevContainer;
```

- *Type:* projen.vscode.DevContainer

Access for .devcontainer.json (used for GitHub Codespaces).

This will be `undefined` if devContainer boolean is false

---

##### `github`<sup>Optional</sup> <a name="github" id="projen.python.PythonProject.property.github"></a>

```typescript
public readonly github: GitHub;
```

- *Type:* projen.github.GitHub

Access all github components.

This will be `undefined` for subprojects.

---

##### `gitpod`<sup>Optional</sup> <a name="gitpod" id="projen.python.PythonProject.property.gitpod"></a>

```typescript
public readonly gitpod: Gitpod;
```

- *Type:* projen.Gitpod

Access for Gitpod.

This will be `undefined` if gitpod boolean is false

---

##### `vscode`<sup>Optional</sup> <a name="vscode" id="projen.python.PythonProject.property.vscode"></a>

```typescript
public readonly vscode: VsCode;
```

- *Type:* projen.vscode.VsCode

Access all VSCode components.

This will be `undefined` for subprojects.

---

##### `depsManager`<sup>Required</sup> <a name="depsManager" id="projen.python.PythonProject.property.depsManager"></a>

```typescript
public readonly depsManager: IPythonDeps;
```

- *Type:* <a href="#projen.python.IPythonDeps">IPythonDeps</a>

API for managing dependencies.

---

##### `envManager`<sup>Required</sup> <a name="envManager" id="projen.python.PythonProject.property.envManager"></a>

```typescript
public readonly envManager: IPythonEnv;
```

- *Type:* <a href="#projen.python.IPythonEnv">IPythonEnv</a>

API for managing the Python runtime environment.

---

##### `moduleName`<sup>Required</sup> <a name="moduleName" id="projen.python.PythonProject.property.moduleName"></a>

```typescript
public readonly moduleName: string;
```

- *Type:* string

Python module name (the project name, with any hyphens or periods replaced with underscores).

---

##### `sampleTestdir`<sup>Required</sup> <a name="sampleTestdir" id="projen.python.PythonProject.property.sampleTestdir"></a>

```typescript
public readonly sampleTestdir: string;
```

- *Type:* string
- *Default:* "tests"

Directory where sample tests are located.

---

##### `version`<sup>Required</sup> <a name="version" id="projen.python.PythonProject.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Version of the package for distribution (should follow semver).

---

##### `packagingManager`<sup>Optional</sup> <a name="packagingManager" id="projen.python.PythonProject.property.packagingManager"></a>

```typescript
public readonly packagingManager: IPythonPackaging;
```

- *Type:* <a href="#projen.python.IPythonPackaging">IPythonPackaging</a>

API for managing packaging the project as a library.

Only applies when the `projectType` is LIB.

---

##### `pytest`<sup>Optional</sup> <a name="pytest" id="projen.python.PythonProject.property.pytest"></a>

```typescript
public readonly pytest: Pytest;
```

- *Type:* <a href="#projen.python.Pytest">Pytest</a>

Pytest component.

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonProject.property.DEFAULT_TASK">DEFAULT_TASK</a></code> | <code>string</code> | The name of the default task (the task executed when `projen` is run without arguments). |

---

##### `DEFAULT_TASK`<sup>Required</sup> <a name="DEFAULT_TASK" id="projen.python.PythonProject.property.DEFAULT_TASK"></a>

```typescript
public readonly DEFAULT_TASK: string;
```

- *Type:* string

The name of the default task (the task executed when `projen` is run without arguments).

Normally
this task should synthesize the project files.

---

### PythonSample <a name="PythonSample" id="projen.python.PythonSample"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Python code sample.

#### Initializers <a name="Initializers" id="projen.python.PythonSample.Initializer"></a>

```typescript
import { python } from 'projen'

new python.PythonSample(project: Project, options: PythonSampleOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonSample.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.PythonSample.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.PythonSampleOptions">PythonSampleOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.PythonSample.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.PythonSample.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.PythonSampleOptions">PythonSampleOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PythonSample.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.PythonSample.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.PythonSample.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PythonSample.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.PythonSample.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.PythonSample.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.PythonSample.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.python.PythonSample.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.PythonSample.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.PythonSample.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.PythonSample.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PythonSample.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.PythonSample.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.PythonSample.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.PythonSample.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.PythonSample.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.PythonSample.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PythonSample.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.PythonSample.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.PythonSample.isConstruct"></a>

```typescript
import { python } from 'projen'

python.PythonSample.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PythonSample.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.PythonSample.isComponent"></a>

```typescript
import { python } from 'projen'

python.PythonSample.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.PythonSample.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonSample.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.PythonSample.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.PythonSample.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.PythonSample.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### RequirementsFile <a name="RequirementsFile" id="projen.python.RequirementsFile"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Specifies a list of packages to be installed using pip.

> [https://pip.pypa.io/en/stable/reference/pip_install/#requirements-file-format](https://pip.pypa.io/en/stable/reference/pip_install/#requirements-file-format)

#### Initializers <a name="Initializers" id="projen.python.RequirementsFile.Initializer"></a>

```typescript
import { python } from 'projen'

new python.RequirementsFile(project: Project, filePath: string, options: RequirementsFileOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.RequirementsFile.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.RequirementsFile.Initializer.parameter.filePath">filePath</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.RequirementsFile.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.RequirementsFileOptions">RequirementsFileOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.RequirementsFile.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `filePath`<sup>Required</sup> <a name="filePath" id="projen.python.RequirementsFile.Initializer.parameter.filePath"></a>

- *Type:* string

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.RequirementsFile.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.RequirementsFileOptions">RequirementsFileOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.RequirementsFile.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.RequirementsFile.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.RequirementsFile.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.RequirementsFile.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.RequirementsFile.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.RequirementsFile.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.RequirementsFile.synthesize">synthesize</a></code> | Writes the file to the project's output directory. |
| <code><a href="#projen.python.RequirementsFile.diff">diff</a></code> | Returns a unified diff of the old and new file contents with context lines and hunk headers. |
| <code><a href="#projen.python.RequirementsFile.addPackages">addPackages</a></code> | Adds the specified packages provided in semver format. |

---

##### `toString` <a name="toString" id="projen.python.RequirementsFile.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.RequirementsFile.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.RequirementsFile.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.RequirementsFile.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.RequirementsFile.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.RequirementsFile.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.RequirementsFile.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.RequirementsFile.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.RequirementsFile.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.RequirementsFile.synthesize"></a>

```typescript
public synthesize(): void
```

Writes the file to the project's output directory.

##### `diff` <a name="diff" id="projen.python.RequirementsFile.diff"></a>

```typescript
public diff(colorize?: boolean, contextLines?: number): string[]
```

Returns a unified diff of the old and new file contents with context lines and hunk headers.

Only available after synthesis.

This is an expensive operation and should only be used on non time-critical
code paths, like debug output.

###### `colorize`<sup>Optional</sup> <a name="colorize" id="projen.python.RequirementsFile.diff.parameter.colorize"></a>

- *Type:* boolean

Whether to colorize the diff output.

---

###### `contextLines`<sup>Optional</sup> <a name="contextLines" id="projen.python.RequirementsFile.diff.parameter.contextLines"></a>

- *Type:* number

Number of context lines around changes.

---

##### `addPackages` <a name="addPackages" id="projen.python.RequirementsFile.addPackages"></a>

```typescript
public addPackages(packages: ...string[]): void
```

Adds the specified packages provided in semver format.

Comment lines (start with `#`) are ignored.

###### `packages`<sup>Required</sup> <a name="packages" id="projen.python.RequirementsFile.addPackages.parameter.packages"></a>

- *Type:* ...string[]

Package version in format `<module>@<semver>`.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.RequirementsFile.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.RequirementsFile.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.RequirementsFile.isConstruct"></a>

```typescript
import { python } from 'projen'

python.RequirementsFile.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.RequirementsFile.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.RequirementsFile.isComponent"></a>

```typescript
import { python } from 'projen'

python.RequirementsFile.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.RequirementsFile.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.RequirementsFile.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.RequirementsFile.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.RequirementsFile.property.absolutePath">absolutePath</a></code> | <code>string</code> | The absolute path of this file. |
| <code><a href="#projen.python.RequirementsFile.property.committed">committed</a></code> | <code>boolean</code> | Indicates if the file will be committed. |
| <code><a href="#projen.python.RequirementsFile.property.path">path</a></code> | <code>string</code> | The file path, relative to the project's outdir. |
| <code><a href="#projen.python.RequirementsFile.property.changed">changed</a></code> | <code>boolean</code> | Indicates if the file has been changed during synthesis. |
| <code><a href="#projen.python.RequirementsFile.property.marker">marker</a></code> | <code>string</code> | The projen marker, used to identify files as projen-generated. |
| <code><a href="#projen.python.RequirementsFile.property.executable">executable</a></code> | <code>boolean</code> | Indicates if the file should be marked as executable. |
| <code><a href="#projen.python.RequirementsFile.property.readonly">readonly</a></code> | <code>boolean</code> | Indicates if the file should be read-only or read-write. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.RequirementsFile.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.RequirementsFile.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `absolutePath`<sup>Required</sup> <a name="absolutePath" id="projen.python.RequirementsFile.property.absolutePath"></a>

```typescript
public readonly absolutePath: string;
```

- *Type:* string

The absolute path of this file.

---

##### `committed`<sup>Required</sup> <a name="committed" id="projen.python.RequirementsFile.property.committed"></a>

```typescript
public readonly committed: boolean;
```

- *Type:* boolean

Indicates if the file will be committed.

---

##### `path`<sup>Required</sup> <a name="path" id="projen.python.RequirementsFile.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

The file path, relative to the project's outdir.

---

##### `changed`<sup>Optional</sup> <a name="changed" id="projen.python.RequirementsFile.property.changed"></a>

```typescript
public readonly changed: boolean;
```

- *Type:* boolean

Indicates if the file has been changed during synthesis.

This property is
only available in `postSynthesize()` hooks. If this is `undefined`, the
file has not been synthesized yet.

---

##### `marker`<sup>Optional</sup> <a name="marker" id="projen.python.RequirementsFile.property.marker"></a>

```typescript
public readonly marker: string;
```

- *Type:* string

The projen marker, used to identify files as projen-generated.

Value is undefined if the project is being ejected.

---

##### `executable`<sup>Required</sup> <a name="executable" id="projen.python.RequirementsFile.property.executable"></a>

```typescript
public readonly executable: boolean;
```

- *Type:* boolean

Indicates if the file should be marked as executable.

---

##### `readonly`<sup>Required</sup> <a name="readonly" id="projen.python.RequirementsFile.property.readonly"></a>

```typescript
public readonly readonly: boolean;
```

- *Type:* boolean

Indicates if the file should be read-only or read-write.

---


### SetupPy <a name="SetupPy" id="projen.python.SetupPy"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Python packaging script where package metadata can be placed.

#### Initializers <a name="Initializers" id="projen.python.SetupPy.Initializer"></a>

```typescript
import { python } from 'projen'

new python.SetupPy(project: Project, options: SetupPyOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.SetupPy.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.SetupPy.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.SetupPyOptions">SetupPyOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.SetupPy.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.SetupPy.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.SetupPyOptions">SetupPyOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.SetupPy.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.SetupPy.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.SetupPy.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.SetupPy.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.SetupPy.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.SetupPy.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.SetupPy.synthesize">synthesize</a></code> | Writes the file to the project's output directory. |
| <code><a href="#projen.python.SetupPy.diff">diff</a></code> | Returns a unified diff of the old and new file contents with context lines and hunk headers. |

---

##### `toString` <a name="toString" id="projen.python.SetupPy.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.SetupPy.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.SetupPy.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.SetupPy.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.SetupPy.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.SetupPy.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.SetupPy.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.SetupPy.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.SetupPy.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.SetupPy.synthesize"></a>

```typescript
public synthesize(): void
```

Writes the file to the project's output directory.

##### `diff` <a name="diff" id="projen.python.SetupPy.diff"></a>

```typescript
public diff(colorize?: boolean, contextLines?: number): string[]
```

Returns a unified diff of the old and new file contents with context lines and hunk headers.

Only available after synthesis.

This is an expensive operation and should only be used on non time-critical
code paths, like debug output.

###### `colorize`<sup>Optional</sup> <a name="colorize" id="projen.python.SetupPy.diff.parameter.colorize"></a>

- *Type:* boolean

Whether to colorize the diff output.

---

###### `contextLines`<sup>Optional</sup> <a name="contextLines" id="projen.python.SetupPy.diff.parameter.contextLines"></a>

- *Type:* number

Number of context lines around changes.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.SetupPy.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.SetupPy.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.SetupPy.isConstruct"></a>

```typescript
import { python } from 'projen'

python.SetupPy.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.SetupPy.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.SetupPy.isComponent"></a>

```typescript
import { python } from 'projen'

python.SetupPy.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.SetupPy.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.SetupPy.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.SetupPy.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.SetupPy.property.absolutePath">absolutePath</a></code> | <code>string</code> | The absolute path of this file. |
| <code><a href="#projen.python.SetupPy.property.committed">committed</a></code> | <code>boolean</code> | Indicates if the file will be committed. |
| <code><a href="#projen.python.SetupPy.property.path">path</a></code> | <code>string</code> | The file path, relative to the project's outdir. |
| <code><a href="#projen.python.SetupPy.property.changed">changed</a></code> | <code>boolean</code> | Indicates if the file has been changed during synthesis. |
| <code><a href="#projen.python.SetupPy.property.marker">marker</a></code> | <code>string</code> | The projen marker, used to identify files as projen-generated. |
| <code><a href="#projen.python.SetupPy.property.executable">executable</a></code> | <code>boolean</code> | Indicates if the file should be marked as executable. |
| <code><a href="#projen.python.SetupPy.property.readonly">readonly</a></code> | <code>boolean</code> | Indicates if the file should be read-only or read-write. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.SetupPy.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.SetupPy.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `absolutePath`<sup>Required</sup> <a name="absolutePath" id="projen.python.SetupPy.property.absolutePath"></a>

```typescript
public readonly absolutePath: string;
```

- *Type:* string

The absolute path of this file.

---

##### `committed`<sup>Required</sup> <a name="committed" id="projen.python.SetupPy.property.committed"></a>

```typescript
public readonly committed: boolean;
```

- *Type:* boolean

Indicates if the file will be committed.

---

##### `path`<sup>Required</sup> <a name="path" id="projen.python.SetupPy.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

The file path, relative to the project's outdir.

---

##### `changed`<sup>Optional</sup> <a name="changed" id="projen.python.SetupPy.property.changed"></a>

```typescript
public readonly changed: boolean;
```

- *Type:* boolean

Indicates if the file has been changed during synthesis.

This property is
only available in `postSynthesize()` hooks. If this is `undefined`, the
file has not been synthesized yet.

---

##### `marker`<sup>Optional</sup> <a name="marker" id="projen.python.SetupPy.property.marker"></a>

```typescript
public readonly marker: string;
```

- *Type:* string

The projen marker, used to identify files as projen-generated.

Value is undefined if the project is being ejected.

---

##### `executable`<sup>Required</sup> <a name="executable" id="projen.python.SetupPy.property.executable"></a>

```typescript
public readonly executable: boolean;
```

- *Type:* boolean

Indicates if the file should be marked as executable.

---

##### `readonly`<sup>Required</sup> <a name="readonly" id="projen.python.SetupPy.property.readonly"></a>

```typescript
public readonly readonly: boolean;
```

- *Type:* boolean

Indicates if the file should be read-only or read-write.

---


### Setuptools <a name="Setuptools" id="projen.python.Setuptools"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, <a href="#projen.python.IPythonPackaging">IPythonPackaging</a>

Manages packaging through setuptools with a setup.py script.

#### Initializers <a name="Initializers" id="projen.python.Setuptools.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Setuptools(project: Project, options: SetuptoolsOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Setuptools.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Setuptools.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.SetuptoolsOptions">SetuptoolsOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Setuptools.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.Setuptools.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.SetuptoolsOptions">SetuptoolsOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Setuptools.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Setuptools.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Setuptools.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Setuptools.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Setuptools.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Setuptools.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Setuptools.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.python.Setuptools.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Setuptools.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Setuptools.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Setuptools.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Setuptools.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Setuptools.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Setuptools.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Setuptools.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Setuptools.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.Setuptools.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Setuptools.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Setuptools.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Setuptools.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Setuptools.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Setuptools.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Setuptools.isComponent"></a>

```typescript
import { python } from 'projen'

python.Setuptools.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Setuptools.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Setuptools.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Setuptools.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Setuptools.property.publishTask">publishTask</a></code> | <code>projen.Task</code> | A task that uploads the package to a package repository. |
| <code><a href="#projen.python.Setuptools.property.publishTestTask">publishTestTask</a></code> | <code>projen.Task</code> | A task that uploads the package to the Test PyPI repository. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Setuptools.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Setuptools.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `publishTask`<sup>Required</sup> <a name="publishTask" id="projen.python.Setuptools.property.publishTask"></a>

```typescript
public readonly publishTask: Task;
```

- *Type:* projen.Task

A task that uploads the package to a package repository.

---

##### `publishTestTask`<sup>Required</sup> <a name="publishTestTask" id="projen.python.Setuptools.property.publishTestTask"></a>

```typescript
public readonly publishTestTask: Task;
```

- *Type:* projen.Task

A task that uploads the package to the Test PyPI repository.

---


### Uv <a name="Uv" id="projen.python.Uv"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, <a href="#projen.python.IPythonDeps">IPythonDeps</a>, <a href="#projen.python.IPythonEnv">IPythonEnv</a>, <a href="#projen.python.IPythonPackaging">IPythonPackaging</a>

Manage project dependencies, virtual environments, and packaging through uv.

#### Initializers <a name="Initializers" id="projen.python.Uv.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Uv(scope: IConstruct, options: UvOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Uv.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | *No description.* |
| <code><a href="#projen.python.Uv.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.UvOptions">UvOptions</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.python.Uv.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

---

##### `options`<sup>Required</sup> <a name="options" id="projen.python.Uv.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.UvOptions">UvOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Uv.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Uv.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Uv.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Uv.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Uv.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Uv.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Uv.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.python.Uv.addDependency">addDependency</a></code> | Adds a runtime dependency. |
| <code><a href="#projen.python.Uv.addDevDependency">addDevDependency</a></code> | Adds a dev dependency. |
| <code><a href="#projen.python.Uv.installDependencies">installDependencies</a></code> | Installs dependencies (called during post-synthesis). |
| <code><a href="#projen.python.Uv.setupEnvironment">setupEnvironment</a></code> | Initializes the virtual environment if it doesn't exist (called during post-synthesis). |

---

##### `toString` <a name="toString" id="projen.python.Uv.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Uv.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Uv.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Uv.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Uv.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Uv.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Uv.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Uv.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Uv.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.Uv.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addDependency` <a name="addDependency" id="projen.python.Uv.addDependency"></a>

```typescript
public addDependency(spec: string): void
```

Adds a runtime dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.Uv.addDependency.parameter.spec"></a>

- *Type:* string

---

##### `addDevDependency` <a name="addDevDependency" id="projen.python.Uv.addDevDependency"></a>

```typescript
public addDevDependency(spec: string): void
```

Adds a dev dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.Uv.addDevDependency.parameter.spec"></a>

- *Type:* string

---

##### `installDependencies` <a name="installDependencies" id="projen.python.Uv.installDependencies"></a>

```typescript
public installDependencies(): void
```

Installs dependencies (called during post-synthesis).

##### `setupEnvironment` <a name="setupEnvironment" id="projen.python.Uv.setupEnvironment"></a>

```typescript
public setupEnvironment(): void
```

Initializes the virtual environment if it doesn't exist (called during post-synthesis).

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Uv.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Uv.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Uv.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Uv.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Uv.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Uv.isComponent"></a>

```typescript
import { python } from 'projen'

python.Uv.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Uv.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Uv.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Uv.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Uv.property.file">file</a></code> | <code><a href="#projen.python.PyprojectTomlFile">PyprojectTomlFile</a></code> | The `pyproject.toml` file. |
| <code><a href="#projen.python.Uv.property.installCiTask">installCiTask</a></code> | <code>projen.Task</code> | A task that installs and updates dependencies. |
| <code><a href="#projen.python.Uv.property.installTask">installTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.python.Uv.property.publishTask">publishTask</a></code> | <code>projen.Task</code> | A task that uploads the package to a package repository. |
| <code><a href="#projen.python.Uv.property.publishTestTask">publishTestTask</a></code> | <code>projen.Task</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Uv.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Uv.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `file`<sup>Required</sup> <a name="file" id="projen.python.Uv.property.file"></a>

```typescript
public readonly file: PyprojectTomlFile;
```

- *Type:* <a href="#projen.python.PyprojectTomlFile">PyprojectTomlFile</a>

The `pyproject.toml` file.

---

##### `installCiTask`<sup>Required</sup> <a name="installCiTask" id="projen.python.Uv.property.installCiTask"></a>

```typescript
public readonly installCiTask: Task;
```

- *Type:* projen.Task

A task that installs and updates dependencies.

---

##### `installTask`<sup>Required</sup> <a name="installTask" id="projen.python.Uv.property.installTask"></a>

```typescript
public readonly installTask: Task;
```

- *Type:* projen.Task

---

##### `publishTask`<sup>Required</sup> <a name="publishTask" id="projen.python.Uv.property.publishTask"></a>

```typescript
public readonly publishTask: Task;
```

- *Type:* projen.Task

A task that uploads the package to a package repository.

---

##### `publishTestTask`<sup>Required</sup> <a name="publishTestTask" id="projen.python.Uv.property.publishTestTask"></a>

```typescript
public readonly publishTestTask: Task;
```

- *Type:* projen.Task

---


### Venv <a name="Venv" id="projen.python.Venv"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, <a href="#projen.python.IPythonEnv">IPythonEnv</a>

Manages a virtual environment through the Python venv module.

#### Initializers <a name="Initializers" id="projen.python.Venv.Initializer"></a>

```typescript
import { python } from 'projen'

new python.Venv(project: Project, options?: VenvOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Venv.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.python.Venv.Initializer.parameter.options">options</a></code> | <code><a href="#projen.python.VenvOptions">VenvOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Venv.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.python.Venv.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.python.VenvOptions">VenvOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Venv.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.python.Venv.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.python.Venv.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Venv.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.python.Venv.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.python.Venv.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.python.Venv.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.python.Venv.setupEnvironment">setupEnvironment</a></code> | Initializes the virtual environment if it doesn't exist (called during post-synthesis). |

---

##### `toString` <a name="toString" id="projen.python.Venv.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.python.Venv.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.python.Venv.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.python.Venv.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Venv.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.python.Venv.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.python.Venv.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.python.Venv.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.python.Venv.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.python.Venv.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `setupEnvironment` <a name="setupEnvironment" id="projen.python.Venv.setupEnvironment"></a>

```typescript
public setupEnvironment(): void
```

Initializes the virtual environment if it doesn't exist (called during post-synthesis).

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.Venv.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.python.Venv.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.python.Venv.isConstruct"></a>

```typescript
import { python } from 'projen'

python.Venv.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Venv.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.python.Venv.isComponent"></a>

```typescript
import { python } from 'projen'

python.Venv.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.python.Venv.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.Venv.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.python.Venv.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.python.Venv.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.python.Venv.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


## Structs <a name="Structs" id="Structs"></a>

### BuildSystem <a name="BuildSystem" id="projen.python.BuildSystem"></a>

Declares any Python level dependencies that must be installed in order to run the project’s build system successfully.

#### Initializer <a name="Initializer" id="projen.python.BuildSystem.Initializer"></a>

```typescript
import { python } from 'projen'

const buildSystem: python.BuildSystem = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.BuildSystem.property.requires">requires</a></code> | <code>string[]</code> | List of strings following the version specifier specification, representing dependencies required to execute the build system. |
| <code><a href="#projen.python.BuildSystem.property.backendPath">backendPath</a></code> | <code>string[]</code> | list of directories to prepend to `sys.path` when loading the build backend, relative to project root. |
| <code><a href="#projen.python.BuildSystem.property.buildBackend">buildBackend</a></code> | <code>string</code> | String is formatted following the same `module:object` syntax as a `setuptools` entry point. |

---

##### `requires`<sup>Required</sup> <a name="requires" id="projen.python.BuildSystem.property.requires"></a>

```typescript
public readonly requires: string[];
```

- *Type:* string[]

List of strings following the version specifier specification, representing dependencies required to execute the build system.

---

##### `backendPath`<sup>Optional</sup> <a name="backendPath" id="projen.python.BuildSystem.property.backendPath"></a>

```typescript
public readonly backendPath: string[];
```

- *Type:* string[]

list of directories to prepend to `sys.path` when loading the build backend, relative to project root.

---

##### `buildBackend`<sup>Optional</sup> <a name="buildBackend" id="projen.python.BuildSystem.property.buildBackend"></a>

```typescript
public readonly buildBackend: string;
```

- *Type:* string

String is formatted following the same `module:object` syntax as a `setuptools` entry point.

It’s also legal to leave out the `:object` part.

---

### PipOptions <a name="PipOptions" id="projen.python.PipOptions"></a>

Options for pip.

#### Initializer <a name="Initializer" id="projen.python.PipOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pipOptions: python.PipOptions = { ... }
```


### PoetryOptions <a name="PoetryOptions" id="projen.python.PoetryOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.PoetryOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const poetryOptions: python.PoetryOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PoetryOptions.property.authorEmail">authorEmail</a></code> | <code>string</code> | Author's e-mail. |
| <code><a href="#projen.python.PoetryOptions.property.authorName">authorName</a></code> | <code>string</code> | Author's name. |
| <code><a href="#projen.python.PoetryOptions.property.version">version</a></code> | <code>string</code> | Version of the package. |
| <code><a href="#projen.python.PoetryOptions.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.PoetryOptions.property.description">description</a></code> | <code>string</code> | A short description of the package. |
| <code><a href="#projen.python.PoetryOptions.property.homepage">homepage</a></code> | <code>string</code> | A URL to the website of the project. |
| <code><a href="#projen.python.PoetryOptions.property.license">license</a></code> | <code>string</code> | License of this package as an SPDX identifier. |
| <code><a href="#projen.python.PoetryOptions.property.packageName">packageName</a></code> | <code>string</code> | Package name. |
| <code><a href="#projen.python.PoetryOptions.property.poetryOptions">poetryOptions</a></code> | <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a></code> | Additional options to set for poetry if using poetry. |
| <code><a href="#projen.python.PoetryOptions.property.setupConfig">setupConfig</a></code> | <code>{[ key: string ]: any}</code> | Additional fields to pass in the setup() function if using setuptools. |
| <code><a href="#projen.python.PoetryOptions.property.uvOptions">uvOptions</a></code> | <code><a href="#projen.python.UvOptions">UvOptions</a></code> | Additional options to set for uv if using uv. |
| <code><a href="#projen.python.PoetryOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |

---

##### `authorEmail`<sup>Required</sup> <a name="authorEmail" id="projen.python.PoetryOptions.property.authorEmail"></a>

```typescript
public readonly authorEmail: string;
```

- *Type:* string
- *Default:* $GIT_USER_EMAIL

Author's e-mail.

---

##### `authorName`<sup>Required</sup> <a name="authorName" id="projen.python.PoetryOptions.property.authorName"></a>

```typescript
public readonly authorName: string;
```

- *Type:* string
- *Default:* $GIT_USER_NAME

Author's name.

---

##### `version`<sup>Required</sup> <a name="version" id="projen.python.PoetryOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string
- *Default:* "0.1.0"

Version of the package.

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.PoetryOptions.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.PoetryOptions.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short description of the package.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.PoetryOptions.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

A URL to the website of the project.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.PoetryOptions.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

License of this package as an SPDX identifier.

---

##### `packageName`<sup>Optional</sup> <a name="packageName" id="projen.python.PoetryOptions.property.packageName"></a>

```typescript
public readonly packageName: string;
```

- *Type:* string

Package name.

---

##### `poetryOptions`<sup>Optional</sup> <a name="poetryOptions" id="projen.python.PoetryOptions.property.poetryOptions"></a>

```typescript
public readonly poetryOptions: PoetryPyprojectOptionsWithoutDeps;
```

- *Type:* <a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a>

Additional options to set for poetry if using poetry.

---

##### `setupConfig`<sup>Optional</sup> <a name="setupConfig" id="projen.python.PoetryOptions.property.setupConfig"></a>

```typescript
public readonly setupConfig: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Additional fields to pass in the setup() function if using setuptools.

---

##### `uvOptions`<sup>Optional</sup> <a name="uvOptions" id="projen.python.PoetryOptions.property.uvOptions"></a>

```typescript
public readonly uvOptions: UvOptions;
```

- *Type:* <a href="#projen.python.UvOptions">UvOptions</a>

Additional options to set for uv if using uv.

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.PoetryOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---

### PoetryPyprojectOptions <a name="PoetryPyprojectOptions" id="projen.python.PoetryPyprojectOptions"></a>

Poetry-specific options.

> [https://python-poetry.org/docs/pyproject/](https://python-poetry.org/docs/pyproject/)

#### Initializer <a name="Initializer" id="projen.python.PoetryPyprojectOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const poetryPyprojectOptions: python.PoetryPyprojectOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.authors">authors</a></code> | <code>string[]</code> | The authors of the package. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.description">description</a></code> | <code>string</code> | A short description of the package (required). |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.documentation">documentation</a></code> | <code>string</code> | A URL to the documentation of the project. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.exclude">exclude</a></code> | <code>string[]</code> | A list of patterns that will be excluded in the final package. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.extras">extras</a></code> | <code>{[ key: string ]: string[]}</code> | Package extras. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.homepage">homepage</a></code> | <code>string</code> | A URL to the website of the project. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.include">include</a></code> | <code>string[]</code> | A list of patterns that will be included in the final package. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.keywords">keywords</a></code> | <code>string[]</code> | A list of keywords (max: 5) that the package is related to. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.license">license</a></code> | <code>string</code> | License of this package as an SPDX identifier. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.maintainers">maintainers</a></code> | <code>string[]</code> | the maintainers of the package. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.name">name</a></code> | <code>string</code> | Name of the package (required). |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.packageMode">packageMode</a></code> | <code>boolean</code> | Package mode (optional). |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.packages">packages</a></code> | <code>any[]</code> | A list of packages and modules to include in the final distribution. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.plugins">plugins</a></code> | <code>any</code> | Plugins. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.readme">readme</a></code> | <code>string</code> | The name of the readme file of the package. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.repository">repository</a></code> | <code>string</code> | A URL to the repository of the project. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.scripts">scripts</a></code> | <code>{[ key: string ]: any}</code> | The scripts or executables that will be installed when installing the package. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.source">source</a></code> | <code>any[]</code> | Source registries from which packages are retrieved. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.urls">urls</a></code> | <code>{[ key: string ]: string}</code> | Project custom URLs, in addition to homepage, repository and documentation. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.version">version</a></code> | <code>string</code> | Version of the package (required). |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.dependencies">dependencies</a></code> | <code>{[ key: string ]: any}</code> | A list of dependencies for the project. |
| <code><a href="#projen.python.PoetryPyprojectOptions.property.devDependencies">devDependencies</a></code> | <code>{[ key: string ]: any}</code> | A list of development dependencies for the project. |

---

##### `authors`<sup>Optional</sup> <a name="authors" id="projen.python.PoetryPyprojectOptions.property.authors"></a>

```typescript
public readonly authors: string[];
```

- *Type:* string[]

The authors of the package.

Must be in the form "name <email>"

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.PoetryPyprojectOptions.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.PoetryPyprojectOptions.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short description of the package (required).

---

##### `documentation`<sup>Optional</sup> <a name="documentation" id="projen.python.PoetryPyprojectOptions.property.documentation"></a>

```typescript
public readonly documentation: string;
```

- *Type:* string

A URL to the documentation of the project.

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="projen.python.PoetryPyprojectOptions.property.exclude"></a>

```typescript
public readonly exclude: string[];
```

- *Type:* string[]

A list of patterns that will be excluded in the final package.

If a VCS is being used for a package, the exclude field will be seeded with
the VCS’ ignore settings (.gitignore for git for example).

---

##### `extras`<sup>Optional</sup> <a name="extras" id="projen.python.PoetryPyprojectOptions.property.extras"></a>

```typescript
public readonly extras: {[ key: string ]: string[]};
```

- *Type:* {[ key: string ]: string[]}

Package extras.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.PoetryPyprojectOptions.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

A URL to the website of the project.

---

##### `include`<sup>Optional</sup> <a name="include" id="projen.python.PoetryPyprojectOptions.property.include"></a>

```typescript
public readonly include: string[];
```

- *Type:* string[]

A list of patterns that will be included in the final package.

---

##### `keywords`<sup>Optional</sup> <a name="keywords" id="projen.python.PoetryPyprojectOptions.property.keywords"></a>

```typescript
public readonly keywords: string[];
```

- *Type:* string[]

A list of keywords (max: 5) that the package is related to.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.PoetryPyprojectOptions.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

License of this package as an SPDX identifier.

If the project is proprietary and does not use a specific license, you
can set this value as "Proprietary".

---

##### `maintainers`<sup>Optional</sup> <a name="maintainers" id="projen.python.PoetryPyprojectOptions.property.maintainers"></a>

```typescript
public readonly maintainers: string[];
```

- *Type:* string[]

the maintainers of the package.

Must be in the form "name <email>"

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.python.PoetryPyprojectOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the package (required).

---

##### `packageMode`<sup>Optional</sup> <a name="packageMode" id="projen.python.PoetryPyprojectOptions.property.packageMode"></a>

```typescript
public readonly packageMode: boolean;
```

- *Type:* boolean
- *Default:* true

Package mode (optional).

> [https://python-poetry.org/docs/pyproject/#package-mode](https://python-poetry.org/docs/pyproject/#package-mode)

---

*Example*

```typescript
false
```


##### `packages`<sup>Optional</sup> <a name="packages" id="projen.python.PoetryPyprojectOptions.property.packages"></a>

```typescript
public readonly packages: any[];
```

- *Type:* any[]

A list of packages and modules to include in the final distribution.

---

##### `plugins`<sup>Optional</sup> <a name="plugins" id="projen.python.PoetryPyprojectOptions.property.plugins"></a>

```typescript
public readonly plugins: any;
```

- *Type:* any

Plugins.

Must be specified as a table.

> [https://toml.io/en/v1.0.0#table](https://toml.io/en/v1.0.0#table)

---

##### `readme`<sup>Optional</sup> <a name="readme" id="projen.python.PoetryPyprojectOptions.property.readme"></a>

```typescript
public readonly readme: string;
```

- *Type:* string

The name of the readme file of the package.

---

##### `repository`<sup>Optional</sup> <a name="repository" id="projen.python.PoetryPyprojectOptions.property.repository"></a>

```typescript
public readonly repository: string;
```

- *Type:* string

A URL to the repository of the project.

---

##### `scripts`<sup>Optional</sup> <a name="scripts" id="projen.python.PoetryPyprojectOptions.property.scripts"></a>

```typescript
public readonly scripts: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

The scripts or executables that will be installed when installing the package.

---

##### `source`<sup>Optional</sup> <a name="source" id="projen.python.PoetryPyprojectOptions.property.source"></a>

```typescript
public readonly source: any[];
```

- *Type:* any[]

Source registries from which packages are retrieved.

---

##### `urls`<sup>Optional</sup> <a name="urls" id="projen.python.PoetryPyprojectOptions.property.urls"></a>

```typescript
public readonly urls: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Project custom URLs, in addition to homepage, repository and documentation.

E.g. "Bug Tracker"

---

##### `version`<sup>Optional</sup> <a name="version" id="projen.python.PoetryPyprojectOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Version of the package (required).

---

##### `dependencies`<sup>Optional</sup> <a name="dependencies" id="projen.python.PoetryPyprojectOptions.property.dependencies"></a>

```typescript
public readonly dependencies: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

A list of dependencies for the project.

The python version for which your package is compatible is also required.

---

*Example*

```typescript
{ requests: "^2.13.0" }
```


##### `devDependencies`<sup>Optional</sup> <a name="devDependencies" id="projen.python.PoetryPyprojectOptions.property.devDependencies"></a>

```typescript
public readonly devDependencies: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

A list of development dependencies for the project.

---

*Example*

```typescript
{ requests: "^2.13.0" }
```


### PoetryPyprojectOptionsWithoutDeps <a name="PoetryPyprojectOptionsWithoutDeps" id="projen.python.PoetryPyprojectOptionsWithoutDeps"></a>

Poetry-specific options.

> [https://python-poetry.org/docs/pyproject/](https://python-poetry.org/docs/pyproject/)

#### Initializer <a name="Initializer" id="projen.python.PoetryPyprojectOptionsWithoutDeps.Initializer"></a>

```typescript
import { python } from 'projen'

const poetryPyprojectOptionsWithoutDeps: python.PoetryPyprojectOptionsWithoutDeps = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.authors">authors</a></code> | <code>string[]</code> | The authors of the package. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.description">description</a></code> | <code>string</code> | A short description of the package (required). |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.documentation">documentation</a></code> | <code>string</code> | A URL to the documentation of the project. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.exclude">exclude</a></code> | <code>string[]</code> | A list of patterns that will be excluded in the final package. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.extras">extras</a></code> | <code>{[ key: string ]: string[]}</code> | Package extras. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.homepage">homepage</a></code> | <code>string</code> | A URL to the website of the project. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.include">include</a></code> | <code>string[]</code> | A list of patterns that will be included in the final package. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.keywords">keywords</a></code> | <code>string[]</code> | A list of keywords (max: 5) that the package is related to. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.license">license</a></code> | <code>string</code> | License of this package as an SPDX identifier. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.maintainers">maintainers</a></code> | <code>string[]</code> | the maintainers of the package. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.name">name</a></code> | <code>string</code> | Name of the package (required). |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.packageMode">packageMode</a></code> | <code>boolean</code> | Package mode (optional). |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.packages">packages</a></code> | <code>any[]</code> | A list of packages and modules to include in the final distribution. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.plugins">plugins</a></code> | <code>any</code> | Plugins. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.readme">readme</a></code> | <code>string</code> | The name of the readme file of the package. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.repository">repository</a></code> | <code>string</code> | A URL to the repository of the project. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.scripts">scripts</a></code> | <code>{[ key: string ]: any}</code> | The scripts or executables that will be installed when installing the package. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.source">source</a></code> | <code>any[]</code> | Source registries from which packages are retrieved. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.urls">urls</a></code> | <code>{[ key: string ]: string}</code> | Project custom URLs, in addition to homepage, repository and documentation. |
| <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps.property.version">version</a></code> | <code>string</code> | Version of the package (required). |

---

##### `authors`<sup>Optional</sup> <a name="authors" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.authors"></a>

```typescript
public readonly authors: string[];
```

- *Type:* string[]

The authors of the package.

Must be in the form "name <email>"

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short description of the package (required).

---

##### `documentation`<sup>Optional</sup> <a name="documentation" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.documentation"></a>

```typescript
public readonly documentation: string;
```

- *Type:* string

A URL to the documentation of the project.

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.exclude"></a>

```typescript
public readonly exclude: string[];
```

- *Type:* string[]

A list of patterns that will be excluded in the final package.

If a VCS is being used for a package, the exclude field will be seeded with
the VCS’ ignore settings (.gitignore for git for example).

---

##### `extras`<sup>Optional</sup> <a name="extras" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.extras"></a>

```typescript
public readonly extras: {[ key: string ]: string[]};
```

- *Type:* {[ key: string ]: string[]}

Package extras.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

A URL to the website of the project.

---

##### `include`<sup>Optional</sup> <a name="include" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.include"></a>

```typescript
public readonly include: string[];
```

- *Type:* string[]

A list of patterns that will be included in the final package.

---

##### `keywords`<sup>Optional</sup> <a name="keywords" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.keywords"></a>

```typescript
public readonly keywords: string[];
```

- *Type:* string[]

A list of keywords (max: 5) that the package is related to.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

License of this package as an SPDX identifier.

If the project is proprietary and does not use a specific license, you
can set this value as "Proprietary".

---

##### `maintainers`<sup>Optional</sup> <a name="maintainers" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.maintainers"></a>

```typescript
public readonly maintainers: string[];
```

- *Type:* string[]

the maintainers of the package.

Must be in the form "name <email>"

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the package (required).

---

##### `packageMode`<sup>Optional</sup> <a name="packageMode" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.packageMode"></a>

```typescript
public readonly packageMode: boolean;
```

- *Type:* boolean
- *Default:* true

Package mode (optional).

> [https://python-poetry.org/docs/pyproject/#package-mode](https://python-poetry.org/docs/pyproject/#package-mode)

---

*Example*

```typescript
false
```


##### `packages`<sup>Optional</sup> <a name="packages" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.packages"></a>

```typescript
public readonly packages: any[];
```

- *Type:* any[]

A list of packages and modules to include in the final distribution.

---

##### `plugins`<sup>Optional</sup> <a name="plugins" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.plugins"></a>

```typescript
public readonly plugins: any;
```

- *Type:* any

Plugins.

Must be specified as a table.

> [https://toml.io/en/v1.0.0#table](https://toml.io/en/v1.0.0#table)

---

##### `readme`<sup>Optional</sup> <a name="readme" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.readme"></a>

```typescript
public readonly readme: string;
```

- *Type:* string

The name of the readme file of the package.

---

##### `repository`<sup>Optional</sup> <a name="repository" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.repository"></a>

```typescript
public readonly repository: string;
```

- *Type:* string

A URL to the repository of the project.

---

##### `scripts`<sup>Optional</sup> <a name="scripts" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.scripts"></a>

```typescript
public readonly scripts: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

The scripts or executables that will be installed when installing the package.

---

##### `source`<sup>Optional</sup> <a name="source" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.source"></a>

```typescript
public readonly source: any[];
```

- *Type:* any[]

Source registries from which packages are retrieved.

---

##### `urls`<sup>Optional</sup> <a name="urls" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.urls"></a>

```typescript
public readonly urls: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Project custom URLs, in addition to homepage, repository and documentation.

E.g. "Bug Tracker"

---

##### `version`<sup>Optional</sup> <a name="version" id="projen.python.PoetryPyprojectOptionsWithoutDeps.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Version of the package (required).

---

### ProjectAuthor <a name="ProjectAuthor" id="projen.python.ProjectAuthor"></a>

#### Initializer <a name="Initializer" id="projen.python.ProjectAuthor.Initializer"></a>

```typescript
import { python } from 'projen'

const projectAuthor: python.ProjectAuthor = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.ProjectAuthor.property.email">email</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.python.ProjectAuthor.property.name">name</a></code> | <code>string</code> | *No description.* |

---

##### `email`<sup>Optional</sup> <a name="email" id="projen.python.ProjectAuthor.property.email"></a>

```typescript
public readonly email: string;
```

- *Type:* string

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.python.ProjectAuthor.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

### ProjenrcOptions <a name="ProjenrcOptions" id="projen.python.ProjenrcOptions"></a>

Options for `Projenrc`.

#### Initializer <a name="Initializer" id="projen.python.ProjenrcOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const projenrcOptions: python.ProjenrcOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.ProjenrcOptions.property.filename">filename</a></code> | <code>string</code> | The name of the projenrc file. |
| <code><a href="#projen.python.ProjenrcOptions.property.projenVersion">projenVersion</a></code> | <code>string</code> | The projen version to use. |
| <code><a href="#projen.python.ProjenrcOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |

---

##### `filename`<sup>Optional</sup> <a name="filename" id="projen.python.ProjenrcOptions.property.filename"></a>

```typescript
public readonly filename: string;
```

- *Type:* string
- *Default:* ".projenrc.py"

The name of the projenrc file.

---

##### `projenVersion`<sup>Optional</sup> <a name="projenVersion" id="projen.python.ProjenrcOptions.property.projenVersion"></a>

```typescript
public readonly projenVersion: string;
```

- *Type:* string
- *Default:* current version

The projen version to use.

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.ProjenrcOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---

### PyprojectToml <a name="PyprojectToml" id="projen.python.PyprojectToml"></a>

#### Initializer <a name="Initializer" id="projen.python.PyprojectToml.Initializer"></a>

```typescript
import { python } from 'projen'

const pyprojectToml: python.PyprojectToml = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PyprojectToml.property.buildSystem">buildSystem</a></code> | <code><a href="#projen.python.BuildSystem">BuildSystem</a></code> | *No description.* |
| <code><a href="#projen.python.PyprojectToml.property.dependencyGroups">dependencyGroups</a></code> | <code>any</code> | Named groups of dependencies, similar to `requirements.txt` files, which launchers, IDEs, and other tools can find and identify by name. Each item in `[dependency-groups]` is defined as mapping of group name to list of [dependency specifiers](https://packaging.python.org/en/latest/specifications/dependency-specifiers/). |
| <code><a href="#projen.python.PyprojectToml.property.project">project</a></code> | <code><a href="#projen.python.PyprojectTomlProject">PyprojectTomlProject</a></code> | There are three kinds of metadata: _static_, _dynamic_, and _partially dynamic_. |
| <code><a href="#projen.python.PyprojectToml.property.tool">tool</a></code> | <code><a href="#projen.python.PyprojectTomlTool">PyprojectTomlTool</a></code> | Every tool that is used by the project can have users specify configuration data as long as they use a sub-table within `[tool]`. |

---

##### `buildSystem`<sup>Optional</sup> <a name="buildSystem" id="projen.python.PyprojectToml.property.buildSystem"></a>

```typescript
public readonly buildSystem: BuildSystem;
```

- *Type:* <a href="#projen.python.BuildSystem">BuildSystem</a>

---

##### `dependencyGroups`<sup>Optional</sup> <a name="dependencyGroups" id="projen.python.PyprojectToml.property.dependencyGroups"></a>

```typescript
public readonly dependencyGroups: any;
```

- *Type:* any

Named groups of dependencies, similar to `requirements.txt` files, which launchers, IDEs, and other tools can find and identify by name. Each item in `[dependency-groups]` is defined as mapping of group name to list of [dependency specifiers](https://packaging.python.org/en/latest/specifications/dependency-specifiers/).

---

##### `project`<sup>Optional</sup> <a name="project" id="projen.python.PyprojectToml.property.project"></a>

```typescript
public readonly project: PyprojectTomlProject;
```

- *Type:* <a href="#projen.python.PyprojectTomlProject">PyprojectTomlProject</a>

There are three kinds of metadata: _static_, _dynamic_, and _partially dynamic_.

Static metadata is listed in the `[project]` table directly and cannot be specified or changed by a tool.
- Dynamic metadata key names are listed inside the `dynamic` key and represents metadata that a tool will later provide.
- Partially dynamic metadata is specified in the `[project]` table as a list or table, and also listed in `dynamic`, allowing the build backend to add entries but not modify or remove existing ones.

---

##### `tool`<sup>Optional</sup> <a name="tool" id="projen.python.PyprojectToml.property.tool"></a>

```typescript
public readonly tool: PyprojectTomlTool;
```

- *Type:* <a href="#projen.python.PyprojectTomlTool">PyprojectTomlTool</a>

Every tool that is used by the project can have users specify configuration data as long as they use a sub-table within `[tool]`.

Generally a project can use the subtable `tool.$NAME` if, and only if, they own the entry for `$NAME` in the Cheeseshop/PyPI.

---

### PyprojectTomlProject <a name="PyprojectTomlProject" id="projen.python.PyprojectTomlProject"></a>

There are three kinds of metadata: _static_, _dynamic_, and _partially dynamic_.

Static metadata is listed in the `[project]` table directly and cannot be specified or changed by a tool.
- Dynamic metadata key names are listed inside the `dynamic` key and represents metadata that a tool will later provide.
- Partially dynamic metadata is specified in the `[project]` table as a list or table, and also listed in `dynamic`, allowing the build backend to add entries but not modify or remove existing ones.

#### Initializer <a name="Initializer" id="projen.python.PyprojectTomlProject.Initializer"></a>

```typescript
import { python } from 'projen'

const pyprojectTomlProject: python.PyprojectTomlProject = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PyprojectTomlProject.property.name">name</a></code> | <code>string</code> | Valid name consists only of ASCII letters and numbers, period, underscore and hyphen. |
| <code><a href="#projen.python.PyprojectTomlProject.property.authors">authors</a></code> | <code><a href="#projen.python.ProjectAuthor">ProjectAuthor</a>[]</code> | People or organizations considered as 'authors' of the project. |
| <code><a href="#projen.python.PyprojectTomlProject.property.classifiers">classifiers</a></code> | <code>string[]</code> | List of [Trove classifiers](https://pypi.org/classifiers/) that describe the project. PyPI use the classifiers to categorize projects. |
| <code><a href="#projen.python.PyprojectTomlProject.property.dependencies">dependencies</a></code> | <code>string[]</code> | An array of [dependency specifier](https://packaging.python.org/en/latest/specifications/dependency-specifiers/) strings, each representing a mandatory dependent package of the project. |
| <code><a href="#projen.python.PyprojectTomlProject.property.description">description</a></code> | <code>string</code> | Summary description of the project in one line. |
| <code><a href="#projen.python.PyprojectTomlProject.property.dynamic">dynamic</a></code> | <code><a href="#projen.python.PyprojectTomlProjectDynamic">PyprojectTomlProjectDynamic</a>[]</code> | Specifies which keys are intentionally unspecified under `[project]` table so build backend can/will provide such metadata dynamically. |
| <code><a href="#projen.python.PyprojectTomlProject.property.entryPoints">entryPoints</a></code> | <code>any</code> | Extra [entry point groups](https://packaging.python.org/en/latest/specifications/entry-points/) that allow applications to load plugins. For example, Pygments (a syntax highlighting tool) can use additional styles from separately installed packages through `[project.entry-points."pygments.styles"]`. Each key is the name of the entry-point group, and each value is a table of entry points. |
| <code><a href="#projen.python.PyprojectTomlProject.property.guiScripts">guiScripts</a></code> | <code>{[ key: string ]: string}</code> | Table of [entry points](https://packaging.python.org/en/latest/specifications/entry-points/) that allows package installers to create a GUI wrapper for. Each key is the name of the script to be created, and each value is the function or object to all, in form of either `importable.module` or `importable.module:object.attr`. Windows platform treats `gui_scripts` specially in that they are wrapped in a GUI executable, so they can be started without a console, but cannot use standard streams unless application code redirects them. |
| <code><a href="#projen.python.PyprojectTomlProject.property.importNames">importNames</a></code> | <code>string[]</code> | An array of strings specifying the import names that the project exclusively provides when installed. |
| <code><a href="#projen.python.PyprojectTomlProject.property.importNamespaces">importNamespaces</a></code> | <code>string[]</code> | An array of strings specifying the import names that the project provides when installed, but not exclusively. |
| <code><a href="#projen.python.PyprojectTomlProject.property.keywords">keywords</a></code> | <code>string[]</code> | List of keywords or tags that describe the project. |
| <code><a href="#projen.python.PyprojectTomlProject.property.license">license</a></code> | <code>any</code> | A string containing a valid [SPDX license expression](https://spdx.github.io/spdx-spec/v2.2.2/SPDX-license-expressions/) (recommended), or a table with either: - `file` key specifying a relative path to a license file (deprecated per PEP 639), or - `text` key containing full license content (deprecated per PEP 639). |
| <code><a href="#projen.python.PyprojectTomlProject.property.licenseFiles">licenseFiles</a></code> | <code>string[]</code> | Relative paths or globs to paths of license files. |
| <code><a href="#projen.python.PyprojectTomlProject.property.maintainers">maintainers</a></code> | <code><a href="#projen.python.ProjectAuthor">ProjectAuthor</a>[]</code> | People or organizations considered as 'maintainers' of the project. |
| <code><a href="#projen.python.PyprojectTomlProject.property.optionalDependencies">optionalDependencies</a></code> | <code>any</code> | Each entry is a key/value pair, with the key specifying [extra feature name](https://packaging.python.org/en/latest/specifications/core-metadata/#provides-extra-multiple-use) (such as `socks` in `requests[socks]`), and value is an array of [dependency specifier](https://packaging.python.org/en/latest/specifications/dependency-specifiers/) strings. |
| <code><a href="#projen.python.PyprojectTomlProject.property.readme">readme</a></code> | <code>any</code> | Value can be a relative path to text / markdown (`.md` suffix) / reStructuredText (`.rst` suffix) readme file, or a table with either: - `file` key containing path of aforementioned readme file, or - `text` key containing the full readme text embedded inside `pyproject.toml`. |
| <code><a href="#projen.python.PyprojectTomlProject.property.requiresPython">requiresPython</a></code> | <code>string</code> | Specifies the Python version(s) that the distribution is compatible with. |
| <code><a href="#projen.python.PyprojectTomlProject.property.scripts">scripts</a></code> | <code>{[ key: string ]: string}</code> | Table of [entry points](https://packaging.python.org/en/latest/specifications/entry-points/) that allows package installers to create a command-line wrapper for. Each key is the name of the script to be created, and each value is the function or object to all, in form of either `importable.module` or `importable.module:object.attr`. Windows platform treats `console_scripts` specially in that they are wrapped in a console executable, so they are attached to a console and can use `sys.stdin`, `sys.stdout` and `sys.stderr` for I/O. |
| <code><a href="#projen.python.PyprojectTomlProject.property.urls">urls</a></code> | <code>{[ key: string ]: string}</code> | Table consisting one or multiple `label: URL` pairs. |
| <code><a href="#projen.python.PyprojectTomlProject.property.version">version</a></code> | <code>string</code> | Version of the project, as defined in the [Version specifier specification](https://packaging.python.org/en/latest/specifications/version-specifiers/), and preferably [already normalized](https://packaging.python.org/en/latest/specifications/version-specifiers/#normalization). |

---

##### `name`<sup>Required</sup> <a name="name" id="projen.python.PyprojectTomlProject.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Valid name consists only of ASCII letters and numbers, period, underscore and hyphen.

It must start and end with a letter or number.

---

##### `authors`<sup>Optional</sup> <a name="authors" id="projen.python.PyprojectTomlProject.property.authors"></a>

```typescript
public readonly authors: ProjectAuthor[];
```

- *Type:* <a href="#projen.python.ProjectAuthor">ProjectAuthor</a>[]

People or organizations considered as 'authors' of the project.

Each author is a table with `name` key, `email` key, or both.

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.PyprojectTomlProject.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

List of [Trove classifiers](https://pypi.org/classifiers/) that describe the project. PyPI use the classifiers to categorize projects.

---

##### `dependencies`<sup>Optional</sup> <a name="dependencies" id="projen.python.PyprojectTomlProject.property.dependencies"></a>

```typescript
public readonly dependencies: string[];
```

- *Type:* string[]

An array of [dependency specifier](https://packaging.python.org/en/latest/specifications/dependency-specifiers/) strings, each representing a mandatory dependent package of the project.

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.PyprojectTomlProject.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

Summary description of the project in one line.

Tools may not accept multiple lines.

---

##### `dynamic`<sup>Optional</sup> <a name="dynamic" id="projen.python.PyprojectTomlProject.property.dynamic"></a>

```typescript
public readonly dynamic: PyprojectTomlProjectDynamic[];
```

- *Type:* <a href="#projen.python.PyprojectTomlProjectDynamic">PyprojectTomlProjectDynamic</a>[]

Specifies which keys are intentionally unspecified under `[project]` table so build backend can/will provide such metadata dynamically.

Each key must be listed only once. It is an error to both list a key in `dynamic` and use the key directly in `[project]` unless the key is a list or table with arbitrary entries (PEP 808), in which case the build backend may extend it.
One of the most common usage is `version`, which allows build backend to retrieve project version from source code or version control system instead of hardcoding it in `pyproject.toml`.

---

##### `entryPoints`<sup>Optional</sup> <a name="entryPoints" id="projen.python.PyprojectTomlProject.property.entryPoints"></a>

```typescript
public readonly entryPoints: any;
```

- *Type:* any

Extra [entry point groups](https://packaging.python.org/en/latest/specifications/entry-points/) that allow applications to load plugins. For example, Pygments (a syntax highlighting tool) can use additional styles from separately installed packages through `[project.entry-points."pygments.styles"]`. Each key is the name of the entry-point group, and each value is a table of entry points.

---

##### `guiScripts`<sup>Optional</sup> <a name="guiScripts" id="projen.python.PyprojectTomlProject.property.guiScripts"></a>

```typescript
public readonly guiScripts: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Table of [entry points](https://packaging.python.org/en/latest/specifications/entry-points/) that allows package installers to create a GUI wrapper for. Each key is the name of the script to be created, and each value is the function or object to all, in form of either `importable.module` or `importable.module:object.attr`. Windows platform treats `gui_scripts` specially in that they are wrapped in a GUI executable, so they can be started without a console, but cannot use standard streams unless application code redirects them.

---

##### `importNames`<sup>Optional</sup> <a name="importNames" id="projen.python.PyprojectTomlProject.property.importNames"></a>

```typescript
public readonly importNames: string[];
```

- *Type:* string[]

An array of strings specifying the import names that the project exclusively provides when installed.

---

##### `importNamespaces`<sup>Optional</sup> <a name="importNamespaces" id="projen.python.PyprojectTomlProject.property.importNamespaces"></a>

```typescript
public readonly importNamespaces: string[];
```

- *Type:* string[]

An array of strings specifying the import names that the project provides when installed, but not exclusively.

---

##### `keywords`<sup>Optional</sup> <a name="keywords" id="projen.python.PyprojectTomlProject.property.keywords"></a>

```typescript
public readonly keywords: string[];
```

- *Type:* string[]

List of keywords or tags that describe the project.

They could be used by search engines to categorize the project.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.PyprojectTomlProject.property.license"></a>

```typescript
public readonly license: any;
```

- *Type:* any

A string containing a valid [SPDX license expression](https://spdx.github.io/spdx-spec/v2.2.2/SPDX-license-expressions/) (recommended), or a table with either: - `file` key specifying a relative path to a license file (deprecated per PEP 639), or - `text` key containing full license content (deprecated per PEP 639).

---

##### `licenseFiles`<sup>Optional</sup> <a name="licenseFiles" id="projen.python.PyprojectTomlProject.property.licenseFiles"></a>

```typescript
public readonly licenseFiles: string[];
```

- *Type:* string[]

Relative paths or globs to paths of license files.

Can be an empty list.

---

##### `maintainers`<sup>Optional</sup> <a name="maintainers" id="projen.python.PyprojectTomlProject.property.maintainers"></a>

```typescript
public readonly maintainers: ProjectAuthor[];
```

- *Type:* <a href="#projen.python.ProjectAuthor">ProjectAuthor</a>[]

People or organizations considered as 'maintainers' of the project.

Each maintainer is a table with `name` key, `email` key, or both.

---

##### `optionalDependencies`<sup>Optional</sup> <a name="optionalDependencies" id="projen.python.PyprojectTomlProject.property.optionalDependencies"></a>

```typescript
public readonly optionalDependencies: any;
```

- *Type:* any

Each entry is a key/value pair, with the key specifying [extra feature name](https://packaging.python.org/en/latest/specifications/core-metadata/#provides-extra-multiple-use) (such as `socks` in `requests[socks]`), and value is an array of [dependency specifier](https://packaging.python.org/en/latest/specifications/dependency-specifiers/) strings.

---

##### `readme`<sup>Optional</sup> <a name="readme" id="projen.python.PyprojectTomlProject.property.readme"></a>

```typescript
public readonly readme: any;
```

- *Type:* any

Value can be a relative path to text / markdown (`.md` suffix) / reStructuredText (`.rst` suffix) readme file, or a table with either: - `file` key containing path of aforementioned readme file, or - `text` key containing the full readme text embedded inside `pyproject.toml`.

---

##### `requiresPython`<sup>Optional</sup> <a name="requiresPython" id="projen.python.PyprojectTomlProject.property.requiresPython"></a>

```typescript
public readonly requiresPython: string;
```

- *Type:* string

Specifies the Python version(s) that the distribution is compatible with.

Must be in the format specified in [Version specifiers](https://packaging.python.org/en/latest/specifications/version-specifiers/).

---

##### `scripts`<sup>Optional</sup> <a name="scripts" id="projen.python.PyprojectTomlProject.property.scripts"></a>

```typescript
public readonly scripts: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Table of [entry points](https://packaging.python.org/en/latest/specifications/entry-points/) that allows package installers to create a command-line wrapper for. Each key is the name of the script to be created, and each value is the function or object to all, in form of either `importable.module` or `importable.module:object.attr`. Windows platform treats `console_scripts` specially in that they are wrapped in a console executable, so they are attached to a console and can use `sys.stdin`, `sys.stdout` and `sys.stderr` for I/O.

---

##### `urls`<sup>Optional</sup> <a name="urls" id="projen.python.PyprojectTomlProject.property.urls"></a>

```typescript
public readonly urls: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Table consisting one or multiple `label: URL` pairs.

Common indexes like PyPI uses [well-known Project URLs](https://packaging.python.org/en/latest/specifications/well-known-project-urls/#well-known-labels) when presenting project pages.

---

##### `version`<sup>Optional</sup> <a name="version" id="projen.python.PyprojectTomlProject.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Version of the project, as defined in the [Version specifier specification](https://packaging.python.org/en/latest/specifications/version-specifiers/), and preferably [already normalized](https://packaging.python.org/en/latest/specifications/version-specifiers/#normalization).

---

### PyprojectTomlTool <a name="PyprojectTomlTool" id="projen.python.PyprojectTomlTool"></a>

Every tool that is used by the project can have users specify configuration data as long as they use a sub-table within `[tool]`.

Generally a project can use the subtable `tool.$NAME` if, and only if, they own the entry for `$NAME` in the Cheeseshop/PyPI.

#### Initializer <a name="Initializer" id="projen.python.PyprojectTomlTool.Initializer"></a>

```typescript
import { python } from 'projen'

const pyprojectTomlTool: python.PyprojectTomlTool = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PyprojectTomlTool.property.black">black</a></code> | <code>any</code> | The uncompromising Python code formatter. |
| <code><a href="#projen.python.PyprojectTomlTool.property.cibuildwheel">cibuildwheel</a></code> | <code>any</code> | Build Python wheels for all platforms. |
| <code><a href="#projen.python.PyprojectTomlTool.property.complexipy">complexipy</a></code> | <code>any</code> | Measures how hard Python code is for humans to understand. |
| <code><a href="#projen.python.PyprojectTomlTool.property.coverage">coverage</a></code> | <code>any</code> | *No description.* |
| <code><a href="#projen.python.PyprojectTomlTool.property.dfc">dfc</a></code> | <code>any</code> | A CLI tool to check and validate Python docstring formatting and completeness. |
| <code><a href="#projen.python.PyprojectTomlTool.property.docstringFormatChecker">docstringFormatChecker</a></code> | <code>any</code> | A CLI tool to check and validate Python docstring formatting and completeness. |
| <code><a href="#projen.python.PyprojectTomlTool.property.fastapi">fastapi</a></code> | <code>any</code> | FastAPI web framework configuration. |
| <code><a href="#projen.python.PyprojectTomlTool.property.flake8">flake8</a></code> | <code>any</code> | *No description.* |
| <code><a href="#projen.python.PyprojectTomlTool.property.flit">flit</a></code> | <code>any</code> | Simple packaging tool for pure Python modules and packages. |
| <code><a href="#projen.python.PyprojectTomlTool.property.hatch">hatch</a></code> | <code>any</code> | Modern, extensible Python project management. |
| <code><a href="#projen.python.PyprojectTomlTool.property.inwards">inwards</a></code> | <code>any</code> | Architecture linter for Python: layers, bounded contexts and package shapes. |
| <code><a href="#projen.python.PyprojectTomlTool.property.isort">isort</a></code> | <code>any</code> | A Python utility to sort imports. |
| <code><a href="#projen.python.PyprojectTomlTool.property.maturin">maturin</a></code> | <code>any</code> | Build and publish crates with pyo3, cffi and uniffi bindings as well as rust binaries as python packages. |
| <code><a href="#projen.python.PyprojectTomlTool.property.mypy">mypy</a></code> | <code>any</code> | Optional static typing for Python. |
| <code><a href="#projen.python.PyprojectTomlTool.property.pdm">pdm</a></code> | <code>any</code> | A modern Python package manager with PEP 621 support. |
| <code><a href="#projen.python.PyprojectTomlTool.property.pixi">pixi</a></code> | <code>any</code> | A package manager and task runner. |
| <code><a href="#projen.python.PyprojectTomlTool.property.poe">poe</a></code> | <code>any</code> | A task runner that works well with `pyproject.toml` files. |
| <code><a href="#projen.python.PyprojectTomlTool.property.poetry">poetry</a></code> | <code>any</code> | Python dependency management and packaging made easy. |
| <code><a href="#projen.python.PyprojectTomlTool.property.poetryDynamicVersioning">poetryDynamicVersioning</a></code> | <code>any</code> | Dynamic versioning plugin for Poetry, based on VCS tags. |
| <code><a href="#projen.python.PyprojectTomlTool.property.pylint">pylint</a></code> | <code>any</code> | *No description.* |
| <code><a href="#projen.python.PyprojectTomlTool.property.pyright">pyright</a></code> | <code>any</code> | Static type checker for Python. |
| <code><a href="#projen.python.PyprojectTomlTool.property.pytest">pytest</a></code> | <code>any</code> | Standardized automated testing of Python packages. |
| <code><a href="#projen.python.PyprojectTomlTool.property.quikrun">quikrun</a></code> | <code>any</code> | A CLI tool to run code files instantly without typing complex commands in terminal. |
| <code><a href="#projen.python.PyprojectTomlTool.property.repoReview">repoReview</a></code> | <code>any</code> | Review a repository for best practices. |
| <code><a href="#projen.python.PyprojectTomlTool.property.ruff">ruff</a></code> | <code>any</code> | An extremely fast Python linter and formatter, written in Rust. |
| <code><a href="#projen.python.PyprojectTomlTool.property.scheduled">scheduled</a></code> | <code>any</code> | Scheduled jobs in Python's `pyproject.toml`. |
| <code><a href="#projen.python.PyprojectTomlTool.property.scikitBuild">scikitBuild</a></code> | <code>any</code> | Improved build system generator for Python C/C++/Fortran extensions. |
| <code><a href="#projen.python.PyprojectTomlTool.property.semanticRelease">semanticRelease</a></code> | <code>any</code> | Automatic semantic versioning, changelog generation and publishing for Python projects. |
| <code><a href="#projen.python.PyprojectTomlTool.property.setuptools">setuptools</a></code> | <code>any</code> | Easily download, build, install, upgrade, and uninstall Python packages. |
| <code><a href="#projen.python.PyprojectTomlTool.property.setuptoolsScm">setuptoolsScm</a></code> | <code>any</code> | Manage Python package versions using SCM (e.g. Git). |
| <code><a href="#projen.python.PyprojectTomlTool.property.simplint">simplint</a></code> | <code>any</code> | Ruff companion linter with extra checks that make Python easier to read and review. |
| <code><a href="#projen.python.PyprojectTomlTool.property.taskipy">taskipy</a></code> | <code>any</code> | The complementary task runner for python. |
| <code><a href="#projen.python.PyprojectTomlTool.property.tombi">tombi</a></code> | <code>any</code> | Tombi is a toolkit for TOML; |
| <code><a href="#projen.python.PyprojectTomlTool.property.tox">tox</a></code> | <code>any</code> | Standardized automated testing of Python packages. |
| <code><a href="#projen.python.PyprojectTomlTool.property.ty">ty</a></code> | <code>any</code> | An extremely fast Python type checker, written in Rust. |
| <code><a href="#projen.python.PyprojectTomlTool.property.uv">uv</a></code> | <code>any</code> | An extremely fast Python package installer and resolver, written in Rust. |
| <code><a href="#projen.python.PyprojectTomlTool.property.workers">workers</a></code> | <code>any</code> | **Workers** lets you define your project's background programs in one place: the `pyproject.toml` file. |

---

##### `black`<sup>Optional</sup> <a name="black" id="projen.python.PyprojectTomlTool.property.black"></a>

```typescript
public readonly black: any;
```

- *Type:* any

The uncompromising Python code formatter.

---

##### `cibuildwheel`<sup>Optional</sup> <a name="cibuildwheel" id="projen.python.PyprojectTomlTool.property.cibuildwheel"></a>

```typescript
public readonly cibuildwheel: any;
```

- *Type:* any

Build Python wheels for all platforms.

---

##### `complexipy`<sup>Optional</sup> <a name="complexipy" id="projen.python.PyprojectTomlTool.property.complexipy"></a>

```typescript
public readonly complexipy: any;
```

- *Type:* any

Measures how hard Python code is for humans to understand.

---

##### `coverage`<sup>Optional</sup> <a name="coverage" id="projen.python.PyprojectTomlTool.property.coverage"></a>

```typescript
public readonly coverage: any;
```

- *Type:* any

---

##### `dfc`<sup>Optional</sup> <a name="dfc" id="projen.python.PyprojectTomlTool.property.dfc"></a>

```typescript
public readonly dfc: any;
```

- *Type:* any

A CLI tool to check and validate Python docstring formatting and completeness.

---

##### `docstringFormatChecker`<sup>Optional</sup> <a name="docstringFormatChecker" id="projen.python.PyprojectTomlTool.property.docstringFormatChecker"></a>

```typescript
public readonly docstringFormatChecker: any;
```

- *Type:* any

A CLI tool to check and validate Python docstring formatting and completeness.

---

##### `fastapi`<sup>Optional</sup> <a name="fastapi" id="projen.python.PyprojectTomlTool.property.fastapi"></a>

```typescript
public readonly fastapi: any;
```

- *Type:* any

FastAPI web framework configuration.

---

##### `flake8`<sup>Optional</sup> <a name="flake8" id="projen.python.PyprojectTomlTool.property.flake8"></a>

```typescript
public readonly flake8: any;
```

- *Type:* any

---

##### `flit`<sup>Optional</sup> <a name="flit" id="projen.python.PyprojectTomlTool.property.flit"></a>

```typescript
public readonly flit: any;
```

- *Type:* any

Simple packaging tool for pure Python modules and packages.

---

##### `hatch`<sup>Optional</sup> <a name="hatch" id="projen.python.PyprojectTomlTool.property.hatch"></a>

```typescript
public readonly hatch: any;
```

- *Type:* any

Modern, extensible Python project management.

---

##### `inwards`<sup>Optional</sup> <a name="inwards" id="projen.python.PyprojectTomlTool.property.inwards"></a>

```typescript
public readonly inwards: any;
```

- *Type:* any

Architecture linter for Python: layers, bounded contexts and package shapes.

https://sircypkowskyy.github.io/inwards/guides/configuration/

---

##### `isort`<sup>Optional</sup> <a name="isort" id="projen.python.PyprojectTomlTool.property.isort"></a>

```typescript
public readonly isort: any;
```

- *Type:* any

A Python utility to sort imports.

---

##### `maturin`<sup>Optional</sup> <a name="maturin" id="projen.python.PyprojectTomlTool.property.maturin"></a>

```typescript
public readonly maturin: any;
```

- *Type:* any

Build and publish crates with pyo3, cffi and uniffi bindings as well as rust binaries as python packages.

---

##### `mypy`<sup>Optional</sup> <a name="mypy" id="projen.python.PyprojectTomlTool.property.mypy"></a>

```typescript
public readonly mypy: any;
```

- *Type:* any

Optional static typing for Python.

---

##### `pdm`<sup>Optional</sup> <a name="pdm" id="projen.python.PyprojectTomlTool.property.pdm"></a>

```typescript
public readonly pdm: any;
```

- *Type:* any

A modern Python package manager with PEP 621 support.

---

##### `pixi`<sup>Optional</sup> <a name="pixi" id="projen.python.PyprojectTomlTool.property.pixi"></a>

```typescript
public readonly pixi: any;
```

- *Type:* any

A package manager and task runner.

---

##### `poe`<sup>Optional</sup> <a name="poe" id="projen.python.PyprojectTomlTool.property.poe"></a>

```typescript
public readonly poe: any;
```

- *Type:* any

A task runner that works well with `pyproject.toml` files.

---

##### `poetry`<sup>Optional</sup> <a name="poetry" id="projen.python.PyprojectTomlTool.property.poetry"></a>

```typescript
public readonly poetry: any;
```

- *Type:* any

Python dependency management and packaging made easy.

---

##### `poetryDynamicVersioning`<sup>Optional</sup> <a name="poetryDynamicVersioning" id="projen.python.PyprojectTomlTool.property.poetryDynamicVersioning"></a>

```typescript
public readonly poetryDynamicVersioning: any;
```

- *Type:* any

Dynamic versioning plugin for Poetry, based on VCS tags.

---

##### `pylint`<sup>Optional</sup> <a name="pylint" id="projen.python.PyprojectTomlTool.property.pylint"></a>

```typescript
public readonly pylint: any;
```

- *Type:* any

---

##### `pyright`<sup>Optional</sup> <a name="pyright" id="projen.python.PyprojectTomlTool.property.pyright"></a>

```typescript
public readonly pyright: any;
```

- *Type:* any

Static type checker for Python.

---

##### `pytest`<sup>Optional</sup> <a name="pytest" id="projen.python.PyprojectTomlTool.property.pytest"></a>

```typescript
public readonly pytest: any;
```

- *Type:* any

Standardized automated testing of Python packages.

---

##### `quikrun`<sup>Optional</sup> <a name="quikrun" id="projen.python.PyprojectTomlTool.property.quikrun"></a>

```typescript
public readonly quikrun: any;
```

- *Type:* any

A CLI tool to run code files instantly without typing complex commands in terminal.

---

##### `repoReview`<sup>Optional</sup> <a name="repoReview" id="projen.python.PyprojectTomlTool.property.repoReview"></a>

```typescript
public readonly repoReview: any;
```

- *Type:* any

Review a repository for best practices.

---

##### `ruff`<sup>Optional</sup> <a name="ruff" id="projen.python.PyprojectTomlTool.property.ruff"></a>

```typescript
public readonly ruff: any;
```

- *Type:* any

An extremely fast Python linter and formatter, written in Rust.

---

##### `scheduled`<sup>Optional</sup> <a name="scheduled" id="projen.python.PyprojectTomlTool.property.scheduled"></a>

```typescript
public readonly scheduled: any;
```

- *Type:* any

Scheduled jobs in Python's `pyproject.toml`.

This is a specification for declaring recurring scheduled jobs in Python projects, in `pyproject.toml`.

It defines how jobs are declared and how providers would run them.

It does not provide a specific implementation for running scheduled jobs, because that is provider specific.

For example, a file at `app/jobs.py` could define:

```python
def clean_files():
print("Running cleanup...")
```

You could define a scheduled job to run that function once per day with:

```toml
[tool.scheduled.clean-files]
every = "day"
entrypoint = "app.jobs:clean_files"
```

---

##### `scikitBuild`<sup>Optional</sup> <a name="scikitBuild" id="projen.python.PyprojectTomlTool.property.scikitBuild"></a>

```typescript
public readonly scikitBuild: any;
```

- *Type:* any

Improved build system generator for Python C/C++/Fortran extensions.

---

##### `semanticRelease`<sup>Optional</sup> <a name="semanticRelease" id="projen.python.PyprojectTomlTool.property.semanticRelease"></a>

```typescript
public readonly semanticRelease: any;
```

- *Type:* any

Automatic semantic versioning, changelog generation and publishing for Python projects.

---

##### `setuptools`<sup>Optional</sup> <a name="setuptools" id="projen.python.PyprojectTomlTool.property.setuptools"></a>

```typescript
public readonly setuptools: any;
```

- *Type:* any

Easily download, build, install, upgrade, and uninstall Python packages.

---

##### `setuptoolsScm`<sup>Optional</sup> <a name="setuptoolsScm" id="projen.python.PyprojectTomlTool.property.setuptoolsScm"></a>

```typescript
public readonly setuptoolsScm: any;
```

- *Type:* any

Manage Python package versions using SCM (e.g. Git).

---

##### `simplint`<sup>Optional</sup> <a name="simplint" id="projen.python.PyprojectTomlTool.property.simplint"></a>

```typescript
public readonly simplint: any;
```

- *Type:* any

Ruff companion linter with extra checks that make Python easier to read and review.

---

##### `taskipy`<sup>Optional</sup> <a name="taskipy" id="projen.python.PyprojectTomlTool.property.taskipy"></a>

```typescript
public readonly taskipy: any;
```

- *Type:* any

The complementary task runner for python.

---

##### `tombi`<sup>Optional</sup> <a name="tombi" id="projen.python.PyprojectTomlTool.property.tombi"></a>

```typescript
public readonly tombi: any;
```

- *Type:* any

Tombi is a toolkit for TOML;

providing a formatter/linter and language server

---

##### `tox`<sup>Optional</sup> <a name="tox" id="projen.python.PyprojectTomlTool.property.tox"></a>

```typescript
public readonly tox: any;
```

- *Type:* any

Standardized automated testing of Python packages.

---

##### `ty`<sup>Optional</sup> <a name="ty" id="projen.python.PyprojectTomlTool.property.ty"></a>

```typescript
public readonly ty: any;
```

- *Type:* any

An extremely fast Python type checker, written in Rust.

---

##### `uv`<sup>Optional</sup> <a name="uv" id="projen.python.PyprojectTomlTool.property.uv"></a>

```typescript
public readonly uv: any;
```

- *Type:* any

An extremely fast Python package installer and resolver, written in Rust.

---

##### `workers`<sup>Optional</sup> <a name="workers" id="projen.python.PyprojectTomlTool.property.workers"></a>

```typescript
public readonly workers: any;
```

- *Type:* any

**Workers** lets you define your project's background programs in one place: the `pyproject.toml` file.

These programs are called **workers**. They keep running to do work, like sending emails or processing files.

A **provider** is a service or tool that runs your application. Providers can support this format to read your configuration and start your workers.

Each worker needs a name and a **command** to run.

```toml
[tool.workers.my-background-worker]
command = "python -m app.worker"

[tool.workers.my-tasks-worker]
command = "celery -A app.celery worker"

[tool.workers.some-important-reports]
command = "sheppy work"
```

You choose the worker names: `my-background-worker`, `my-tasks-worker`, and `some-important-reports` in this example.

The provider runs each worker's command in a separate process.

---

### PytestOptions <a name="PytestOptions" id="projen.python.PytestOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.PytestOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pytestOptions: python.PytestOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PytestOptions.property.maxFailures">maxFailures</a></code> | <code>number</code> | Stop the testing process after the first N failures. |
| <code><a href="#projen.python.PytestOptions.property.testMatch">testMatch</a></code> | <code>string[]</code> | List of paths to test files or directories. |
| <code><a href="#projen.python.PytestOptions.property.version">version</a></code> | <code>string</code> | Pytest version. |

---

##### `maxFailures`<sup>Optional</sup> <a name="maxFailures" id="projen.python.PytestOptions.property.maxFailures"></a>

```typescript
public readonly maxFailures: number;
```

- *Type:* number

Stop the testing process after the first N failures.

---

##### `testMatch`<sup>Optional</sup> <a name="testMatch" id="projen.python.PytestOptions.property.testMatch"></a>

```typescript
public readonly testMatch: string[];
```

- *Type:* string[]
- *Default:* []

List of paths to test files or directories.

Useful when all project tests are in a known location to speed up
test collection and to avoid picking up undesired tests by accident.

Leave empty to discover all test_*.py or *_test.py files, per Pytest default.
Glob patterns are supported, including `**` for recursive matching.

The entries form pytest's `testpaths` setting, which is parsed like a shell
word list, so a path containing spaces has to be quoted: `["'my tests'"]`.

---

*Example*

```typescript
["tests/unit", "tests/qa"]
```


##### `version`<sup>Optional</sup> <a name="version" id="projen.python.PytestOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string
- *Default:* "8.3.5"

Pytest version.

---

### PytestSampleOptions <a name="PytestSampleOptions" id="projen.python.PytestSampleOptions"></a>

Options for python test code sample.

#### Initializer <a name="Initializer" id="projen.python.PytestSampleOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pytestSampleOptions: python.PytestSampleOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PytestSampleOptions.property.moduleName">moduleName</a></code> | <code>string</code> | Name of the python package as used in imports and filenames. |
| <code><a href="#projen.python.PytestSampleOptions.property.testdir">testdir</a></code> | <code>string</code> | Test directory. |

---

##### `moduleName`<sup>Required</sup> <a name="moduleName" id="projen.python.PytestSampleOptions.property.moduleName"></a>

```typescript
public readonly moduleName: string;
```

- *Type:* string

Name of the python package as used in imports and filenames.

---

##### `testdir`<sup>Required</sup> <a name="testdir" id="projen.python.PytestSampleOptions.property.testdir"></a>

```typescript
public readonly testdir: string;
```

- *Type:* string

Test directory.

---

### PythonExecutableOptions <a name="PythonExecutableOptions" id="projen.python.PythonExecutableOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.PythonExecutableOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pythonExecutableOptions: python.PythonExecutableOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonExecutableOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.PythonExecutableOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---

### PythonPackagingOptions <a name="PythonPackagingOptions" id="projen.python.PythonPackagingOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.PythonPackagingOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pythonPackagingOptions: python.PythonPackagingOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonPackagingOptions.property.authorEmail">authorEmail</a></code> | <code>string</code> | Author's e-mail. |
| <code><a href="#projen.python.PythonPackagingOptions.property.authorName">authorName</a></code> | <code>string</code> | Author's name. |
| <code><a href="#projen.python.PythonPackagingOptions.property.version">version</a></code> | <code>string</code> | Version of the package. |
| <code><a href="#projen.python.PythonPackagingOptions.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.PythonPackagingOptions.property.description">description</a></code> | <code>string</code> | A short description of the package. |
| <code><a href="#projen.python.PythonPackagingOptions.property.homepage">homepage</a></code> | <code>string</code> | A URL to the website of the project. |
| <code><a href="#projen.python.PythonPackagingOptions.property.license">license</a></code> | <code>string</code> | License of this package as an SPDX identifier. |
| <code><a href="#projen.python.PythonPackagingOptions.property.packageName">packageName</a></code> | <code>string</code> | Package name. |
| <code><a href="#projen.python.PythonPackagingOptions.property.poetryOptions">poetryOptions</a></code> | <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a></code> | Additional options to set for poetry if using poetry. |
| <code><a href="#projen.python.PythonPackagingOptions.property.setupConfig">setupConfig</a></code> | <code>{[ key: string ]: any}</code> | Additional fields to pass in the setup() function if using setuptools. |
| <code><a href="#projen.python.PythonPackagingOptions.property.uvOptions">uvOptions</a></code> | <code><a href="#projen.python.UvOptions">UvOptions</a></code> | Additional options to set for uv if using uv. |

---

##### `authorEmail`<sup>Required</sup> <a name="authorEmail" id="projen.python.PythonPackagingOptions.property.authorEmail"></a>

```typescript
public readonly authorEmail: string;
```

- *Type:* string
- *Default:* $GIT_USER_EMAIL

Author's e-mail.

---

##### `authorName`<sup>Required</sup> <a name="authorName" id="projen.python.PythonPackagingOptions.property.authorName"></a>

```typescript
public readonly authorName: string;
```

- *Type:* string
- *Default:* $GIT_USER_NAME

Author's name.

---

##### `version`<sup>Required</sup> <a name="version" id="projen.python.PythonPackagingOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string
- *Default:* "0.1.0"

Version of the package.

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.PythonPackagingOptions.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.PythonPackagingOptions.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short description of the package.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.PythonPackagingOptions.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

A URL to the website of the project.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.PythonPackagingOptions.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

License of this package as an SPDX identifier.

---

##### `packageName`<sup>Optional</sup> <a name="packageName" id="projen.python.PythonPackagingOptions.property.packageName"></a>

```typescript
public readonly packageName: string;
```

- *Type:* string

Package name.

---

##### `poetryOptions`<sup>Optional</sup> <a name="poetryOptions" id="projen.python.PythonPackagingOptions.property.poetryOptions"></a>

```typescript
public readonly poetryOptions: PoetryPyprojectOptionsWithoutDeps;
```

- *Type:* <a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a>

Additional options to set for poetry if using poetry.

---

##### `setupConfig`<sup>Optional</sup> <a name="setupConfig" id="projen.python.PythonPackagingOptions.property.setupConfig"></a>

```typescript
public readonly setupConfig: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Additional fields to pass in the setup() function if using setuptools.

---

##### `uvOptions`<sup>Optional</sup> <a name="uvOptions" id="projen.python.PythonPackagingOptions.property.uvOptions"></a>

```typescript
public readonly uvOptions: UvOptions;
```

- *Type:* <a href="#projen.python.UvOptions">UvOptions</a>

Additional options to set for uv if using uv.

---

### PythonProjectOptions <a name="PythonProjectOptions" id="projen.python.PythonProjectOptions"></a>

Options for `PythonProject`.

#### Initializer <a name="Initializer" id="projen.python.PythonProjectOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pythonProjectOptions: python.PythonProjectOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonProjectOptions.property.name">name</a></code> | <code>string</code> | This is the name of your project. |
| <code><a href="#projen.python.PythonProjectOptions.property.commitGenerated">commitGenerated</a></code> | <code>boolean</code> | Whether to commit the managed files by default. |
| <code><a href="#projen.python.PythonProjectOptions.property.gitIgnoreOptions">gitIgnoreOptions</a></code> | <code>projen.IgnoreFileOptions</code> | Configuration options for .gitignore file. |
| <code><a href="#projen.python.PythonProjectOptions.property.gitOptions">gitOptions</a></code> | <code>projen.GitOptions</code> | Configuration options for git. |
| <code><a href="#projen.python.PythonProjectOptions.property.logging">logging</a></code> | <code>projen.LoggerOptions</code> | Configure logging options such as verbosity. |
| <code><a href="#projen.python.PythonProjectOptions.property.outdir">outdir</a></code> | <code>string</code> | The root directory of the project. |
| <code><a href="#projen.python.PythonProjectOptions.property.parent">parent</a></code> | <code>projen.Project</code> | The parent project, if this project is part of a bigger project. |
| <code><a href="#projen.python.PythonProjectOptions.property.projectTree">projectTree</a></code> | <code>boolean</code> | Generate a project tree file (`.projen/tree.json`) that shows all components and their relationships. Useful for understanding your project structure and debugging. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenCommand">projenCommand</a></code> | <code>string</code> | The shell command to use in order to run the projen CLI. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcJson">projenrcJson</a></code> | <code>boolean</code> | Generate (once) .projenrc.json (in JSON). Set to `false` in order to disable .projenrc.json generation. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcJsonOptions">projenrcJsonOptions</a></code> | <code>projen.ProjenrcJsonOptions</code> | Options for .projenrc.json. |
| <code><a href="#projen.python.PythonProjectOptions.property.renovatebot">renovatebot</a></code> | <code>boolean</code> | Use renovatebot to handle dependency upgrades. |
| <code><a href="#projen.python.PythonProjectOptions.property.renovatebotOptions">renovatebotOptions</a></code> | <code>projen.RenovatebotOptions</code> | Options for renovatebot. |
| <code><a href="#projen.python.PythonProjectOptions.property.autoApproveOptions">autoApproveOptions</a></code> | <code>projen.github.AutoApproveOptions</code> | Enable and configure the 'auto approve' workflow. |
| <code><a href="#projen.python.PythonProjectOptions.property.autoMerge">autoMerge</a></code> | <code>boolean</code> | Enable automatic merging on GitHub. |
| <code><a href="#projen.python.PythonProjectOptions.property.autoMergeOptions">autoMergeOptions</a></code> | <code>projen.github.AutoMergeOptions</code> | Configure options for automatic merging on GitHub. |
| <code><a href="#projen.python.PythonProjectOptions.property.clobber">clobber</a></code> | <code>boolean</code> | Add a `clobber` task which resets the repo to origin. |
| <code><a href="#projen.python.PythonProjectOptions.property.devContainer">devContainer</a></code> | <code>boolean</code> | Add a VSCode development environment (used for GitHub Codespaces). |
| <code><a href="#projen.python.PythonProjectOptions.property.github">github</a></code> | <code>boolean</code> | Enable GitHub integration. |
| <code><a href="#projen.python.PythonProjectOptions.property.githubOptions">githubOptions</a></code> | <code>projen.github.GitHubOptions</code> | Options for GitHub integration. |
| <code><a href="#projen.python.PythonProjectOptions.property.gitpod">gitpod</a></code> | <code>boolean</code> | Add a Gitpod development environment. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenCredentials">projenCredentials</a></code> | <code>projen.github.GithubCredentials</code> | Choose a method of providing GitHub API access for projen workflows. |
| <code><a href="#projen.python.PythonProjectOptions.property.readme">readme</a></code> | <code>projen.SampleReadmeProps</code> | The README setup. |
| <code><a href="#projen.python.PythonProjectOptions.property.stale">stale</a></code> | <code>boolean</code> | Auto-close of stale issues and pull request. |
| <code><a href="#projen.python.PythonProjectOptions.property.staleOptions">staleOptions</a></code> | <code>projen.github.StaleOptions</code> | Auto-close stale issues and pull requests. |
| <code><a href="#projen.python.PythonProjectOptions.property.vscode">vscode</a></code> | <code>boolean</code> | Enable VSCode integration. |
| <code><a href="#projen.python.PythonProjectOptions.property.authorEmail">authorEmail</a></code> | <code>string</code> | Author's e-mail. |
| <code><a href="#projen.python.PythonProjectOptions.property.authorName">authorName</a></code> | <code>string</code> | Author's name. |
| <code><a href="#projen.python.PythonProjectOptions.property.version">version</a></code> | <code>string</code> | Version of the package. |
| <code><a href="#projen.python.PythonProjectOptions.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.PythonProjectOptions.property.description">description</a></code> | <code>string</code> | A short description of the package. |
| <code><a href="#projen.python.PythonProjectOptions.property.homepage">homepage</a></code> | <code>string</code> | A URL to the website of the project. |
| <code><a href="#projen.python.PythonProjectOptions.property.license">license</a></code> | <code>string</code> | License of this package as an SPDX identifier. |
| <code><a href="#projen.python.PythonProjectOptions.property.packageName">packageName</a></code> | <code>string</code> | Package name. |
| <code><a href="#projen.python.PythonProjectOptions.property.poetryOptions">poetryOptions</a></code> | <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a></code> | Additional options to set for poetry if using poetry. |
| <code><a href="#projen.python.PythonProjectOptions.property.setupConfig">setupConfig</a></code> | <code>{[ key: string ]: any}</code> | Additional fields to pass in the setup() function if using setuptools. |
| <code><a href="#projen.python.PythonProjectOptions.property.uvOptions">uvOptions</a></code> | <code><a href="#projen.python.UvOptions">UvOptions</a></code> | Additional options to set for uv if using uv. |
| <code><a href="#projen.python.PythonProjectOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |
| <code><a href="#projen.python.PythonProjectOptions.property.moduleName">moduleName</a></code> | <code>string</code> | Name of the python package as used in imports and filenames. |
| <code><a href="#projen.python.PythonProjectOptions.property.deps">deps</a></code> | <code>string[]</code> | List of runtime dependencies for this project. |
| <code><a href="#projen.python.PythonProjectOptions.property.devDeps">devDeps</a></code> | <code>string[]</code> | List of dev dependencies for this project. |
| <code><a href="#projen.python.PythonProjectOptions.property.pip">pip</a></code> | <code>boolean</code> | Use pip with a requirements.txt file to track project dependencies. |
| <code><a href="#projen.python.PythonProjectOptions.property.poetry">poetry</a></code> | <code>boolean</code> | Use poetry to manage your project dependencies, virtual environment, and (optional) packaging/publishing. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcJs">projenrcJs</a></code> | <code>boolean</code> | Use projenrc in javascript. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcJsOptions">projenrcJsOptions</a></code> | <code>projen.javascript.ProjenrcOptions</code> | Options related to projenrc in JavaScript. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcPython">projenrcPython</a></code> | <code>boolean</code> | Use projenrc in Python. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcPythonOptions">projenrcPythonOptions</a></code> | <code><a href="#projen.python.ProjenrcOptions">ProjenrcOptions</a></code> | Options related to projenrc in python. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcTs">projenrcTs</a></code> | <code>boolean</code> | Use projenrc in TypeScript. |
| <code><a href="#projen.python.PythonProjectOptions.property.projenrcTsOptions">projenrcTsOptions</a></code> | <code>projen.typescript.ProjenrcTsOptions</code> | Options related to projenrc in TypeScript. |
| <code><a href="#projen.python.PythonProjectOptions.property.pytest">pytest</a></code> | <code>boolean</code> | Include pytest tests. |
| <code><a href="#projen.python.PythonProjectOptions.property.pytestOptions">pytestOptions</a></code> | <code><a href="#projen.python.PytestOptions">PytestOptions</a></code> | pytest options. |
| <code><a href="#projen.python.PythonProjectOptions.property.sample">sample</a></code> | <code>boolean</code> | Include sample code and test if the relevant directories don't exist. |
| <code><a href="#projen.python.PythonProjectOptions.property.sampleTestdir">sampleTestdir</a></code> | <code>string</code> | Location of sample tests. |
| <code><a href="#projen.python.PythonProjectOptions.property.setuptools">setuptools</a></code> | <code>boolean</code> | Use setuptools with a setup.py script for packaging and publishing. |
| <code><a href="#projen.python.PythonProjectOptions.property.uv">uv</a></code> | <code>boolean</code> | Use uv to manage your project dependencies, virtual environment, and (optional) packaging/publishing. |
| <code><a href="#projen.python.PythonProjectOptions.property.venv">venv</a></code> | <code>boolean</code> | Use venv to manage a virtual environment for installing dependencies inside. |
| <code><a href="#projen.python.PythonProjectOptions.property.venvOptions">venvOptions</a></code> | <code><a href="#projen.python.VenvOptions">VenvOptions</a></code> | Venv options. |

---

##### `name`<sup>Required</sup> <a name="name" id="projen.python.PythonProjectOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string
- *Default:* $BASEDIR

This is the name of your project.

---

##### `commitGenerated`<sup>Optional</sup> <a name="commitGenerated" id="projen.python.PythonProjectOptions.property.commitGenerated"></a>

```typescript
public readonly commitGenerated: boolean;
```

- *Type:* boolean
- *Default:* true

Whether to commit the managed files by default.

---

##### `gitIgnoreOptions`<sup>Optional</sup> <a name="gitIgnoreOptions" id="projen.python.PythonProjectOptions.property.gitIgnoreOptions"></a>

```typescript
public readonly gitIgnoreOptions: IgnoreFileOptions;
```

- *Type:* projen.IgnoreFileOptions

Configuration options for .gitignore file.

---

##### `gitOptions`<sup>Optional</sup> <a name="gitOptions" id="projen.python.PythonProjectOptions.property.gitOptions"></a>

```typescript
public readonly gitOptions: GitOptions;
```

- *Type:* projen.GitOptions

Configuration options for git.

---

##### `logging`<sup>Optional</sup> <a name="logging" id="projen.python.PythonProjectOptions.property.logging"></a>

```typescript
public readonly logging: LoggerOptions;
```

- *Type:* projen.LoggerOptions
- *Default:* {}

Configure logging options such as verbosity.

---

##### `outdir`<sup>Optional</sup> <a name="outdir" id="projen.python.PythonProjectOptions.property.outdir"></a>

```typescript
public readonly outdir: string;
```

- *Type:* string
- *Default:* "."

The root directory of the project.

Relative to this directory, all files are synthesized.

If this project has a parent, this directory is relative to the parent
directory and it cannot be the same as the parent or any of it's other
subprojects.

---

##### `parent`<sup>Optional</sup> <a name="parent" id="projen.python.PythonProjectOptions.property.parent"></a>

```typescript
public readonly parent: Project;
```

- *Type:* projen.Project

The parent project, if this project is part of a bigger project.

---

##### `projectTree`<sup>Optional</sup> <a name="projectTree" id="projen.python.PythonProjectOptions.property.projectTree"></a>

```typescript
public readonly projectTree: boolean;
```

- *Type:* boolean
- *Default:* false

Generate a project tree file (`.projen/tree.json`) that shows all components and their relationships. Useful for understanding your project structure and debugging.

---

##### `projenCommand`<sup>Optional</sup> <a name="projenCommand" id="projen.python.PythonProjectOptions.property.projenCommand"></a>

```typescript
public readonly projenCommand: string;
```

- *Type:* string
- *Default:* "npx projen"

The shell command to use in order to run the projen CLI.

Inserted verbatim into task steps, workflows and IDE configuration, and run
by each of their shells - locally, in CI and in dev containers. Keep it a
plain unquoted command, since shell syntax in it executes in all of them.

Can be used to customize in special environments.

---

##### `projenrcJson`<sup>Optional</sup> <a name="projenrcJson" id="projen.python.PythonProjectOptions.property.projenrcJson"></a>

```typescript
public readonly projenrcJson: boolean;
```

- *Type:* boolean
- *Default:* false

Generate (once) .projenrc.json (in JSON). Set to `false` in order to disable .projenrc.json generation.

---

##### `projenrcJsonOptions`<sup>Optional</sup> <a name="projenrcJsonOptions" id="projen.python.PythonProjectOptions.property.projenrcJsonOptions"></a>

```typescript
public readonly projenrcJsonOptions: ProjenrcJsonOptions;
```

- *Type:* projen.ProjenrcJsonOptions
- *Default:* default options

Options for .projenrc.json.

---

##### `renovatebot`<sup>Optional</sup> <a name="renovatebot" id="projen.python.PythonProjectOptions.property.renovatebot"></a>

```typescript
public readonly renovatebot: boolean;
```

- *Type:* boolean
- *Default:* false

Use renovatebot to handle dependency upgrades.

---

##### `renovatebotOptions`<sup>Optional</sup> <a name="renovatebotOptions" id="projen.python.PythonProjectOptions.property.renovatebotOptions"></a>

```typescript
public readonly renovatebotOptions: RenovatebotOptions;
```

- *Type:* projen.RenovatebotOptions
- *Default:* default options

Options for renovatebot.

---

##### `autoApproveOptions`<sup>Optional</sup> <a name="autoApproveOptions" id="projen.python.PythonProjectOptions.property.autoApproveOptions"></a>

```typescript
public readonly autoApproveOptions: AutoApproveOptions;
```

- *Type:* projen.github.AutoApproveOptions
- *Default:* auto approve is disabled

Enable and configure the 'auto approve' workflow.

---

##### `autoMerge`<sup>Optional</sup> <a name="autoMerge" id="projen.python.PythonProjectOptions.property.autoMerge"></a>

```typescript
public readonly autoMerge: boolean;
```

- *Type:* boolean
- *Default:* true

Enable automatic merging on GitHub.

Has no effect if `github.mergify`
is set to false.

---

##### `autoMergeOptions`<sup>Optional</sup> <a name="autoMergeOptions" id="projen.python.PythonProjectOptions.property.autoMergeOptions"></a>

```typescript
public readonly autoMergeOptions: AutoMergeOptions;
```

- *Type:* projen.github.AutoMergeOptions
- *Default:* see defaults in `AutoMergeOptions`

Configure options for automatic merging on GitHub.

Has no effect if
`github.mergify` or `autoMerge` is set to false.

---

##### `clobber`<sup>Optional</sup> <a name="clobber" id="projen.python.PythonProjectOptions.property.clobber"></a>

```typescript
public readonly clobber: boolean;
```

- *Type:* boolean
- *Default:* true, but false for subprojects

Add a `clobber` task which resets the repo to origin.

---

##### `devContainer`<sup>Optional</sup> <a name="devContainer" id="projen.python.PythonProjectOptions.property.devContainer"></a>

```typescript
public readonly devContainer: boolean;
```

- *Type:* boolean
- *Default:* false

Add a VSCode development environment (used for GitHub Codespaces).

---

##### `github`<sup>Optional</sup> <a name="github" id="projen.python.PythonProjectOptions.property.github"></a>

```typescript
public readonly github: boolean;
```

- *Type:* boolean
- *Default:* true

Enable GitHub integration.

Enabled by default for root projects. Disabled for non-root projects.

---

##### `githubOptions`<sup>Optional</sup> <a name="githubOptions" id="projen.python.PythonProjectOptions.property.githubOptions"></a>

```typescript
public readonly githubOptions: GitHubOptions;
```

- *Type:* projen.github.GitHubOptions
- *Default:* see GitHubOptions

Options for GitHub integration.

---

##### `gitpod`<sup>Optional</sup> <a name="gitpod" id="projen.python.PythonProjectOptions.property.gitpod"></a>

```typescript
public readonly gitpod: boolean;
```

- *Type:* boolean
- *Default:* false

Add a Gitpod development environment.

---

##### `projenCredentials`<sup>Optional</sup> <a name="projenCredentials" id="projen.python.PythonProjectOptions.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* projen.github.GithubCredentials
- *Default:* use a personal access token named PROJEN_GITHUB_TOKEN

Choose a method of providing GitHub API access for projen workflows.

---

##### `readme`<sup>Optional</sup> <a name="readme" id="projen.python.PythonProjectOptions.property.readme"></a>

```typescript
public readonly readme: SampleReadmeProps;
```

- *Type:* projen.SampleReadmeProps
- *Default:* { filename: 'README.md', contents: '# replace this' }

The README setup.

---

*Example*

```typescript
"{ filename: 'readme.md', contents: '# title' }"
```


##### `stale`<sup>Optional</sup> <a name="stale" id="projen.python.PythonProjectOptions.property.stale"></a>

```typescript
public readonly stale: boolean;
```

- *Type:* boolean
- *Default:* false

Auto-close of stale issues and pull request.

See `staleOptions` for options.

---

##### `staleOptions`<sup>Optional</sup> <a name="staleOptions" id="projen.python.PythonProjectOptions.property.staleOptions"></a>

```typescript
public readonly staleOptions: StaleOptions;
```

- *Type:* projen.github.StaleOptions
- *Default:* see defaults in `StaleOptions`

Auto-close stale issues and pull requests.

To disable set `stale` to `false`.

---

##### `vscode`<sup>Optional</sup> <a name="vscode" id="projen.python.PythonProjectOptions.property.vscode"></a>

```typescript
public readonly vscode: boolean;
```

- *Type:* boolean
- *Default:* true

Enable VSCode integration.

Enabled by default for root projects. Disabled for non-root projects.

---

##### `authorEmail`<sup>Required</sup> <a name="authorEmail" id="projen.python.PythonProjectOptions.property.authorEmail"></a>

```typescript
public readonly authorEmail: string;
```

- *Type:* string
- *Default:* $GIT_USER_EMAIL

Author's e-mail.

---

##### `authorName`<sup>Required</sup> <a name="authorName" id="projen.python.PythonProjectOptions.property.authorName"></a>

```typescript
public readonly authorName: string;
```

- *Type:* string
- *Default:* $GIT_USER_NAME

Author's name.

---

##### `version`<sup>Required</sup> <a name="version" id="projen.python.PythonProjectOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string
- *Default:* "0.1.0"

Version of the package.

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.PythonProjectOptions.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.PythonProjectOptions.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short description of the package.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.PythonProjectOptions.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

A URL to the website of the project.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.PythonProjectOptions.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

License of this package as an SPDX identifier.

---

##### `packageName`<sup>Optional</sup> <a name="packageName" id="projen.python.PythonProjectOptions.property.packageName"></a>

```typescript
public readonly packageName: string;
```

- *Type:* string

Package name.

---

##### `poetryOptions`<sup>Optional</sup> <a name="poetryOptions" id="projen.python.PythonProjectOptions.property.poetryOptions"></a>

```typescript
public readonly poetryOptions: PoetryPyprojectOptionsWithoutDeps;
```

- *Type:* <a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a>

Additional options to set for poetry if using poetry.

---

##### `setupConfig`<sup>Optional</sup> <a name="setupConfig" id="projen.python.PythonProjectOptions.property.setupConfig"></a>

```typescript
public readonly setupConfig: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Additional fields to pass in the setup() function if using setuptools.

---

##### `uvOptions`<sup>Optional</sup> <a name="uvOptions" id="projen.python.PythonProjectOptions.property.uvOptions"></a>

```typescript
public readonly uvOptions: UvOptions;
```

- *Type:* <a href="#projen.python.UvOptions">UvOptions</a>

Additional options to set for uv if using uv.

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.PythonProjectOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---

##### `moduleName`<sup>Required</sup> <a name="moduleName" id="projen.python.PythonProjectOptions.property.moduleName"></a>

```typescript
public readonly moduleName: string;
```

- *Type:* string
- *Default:* $PYTHON_MODULE_NAME

Name of the python package as used in imports and filenames.

Must only consist of alphanumeric characters and underscores.

---

##### `deps`<sup>Optional</sup> <a name="deps" id="projen.python.PythonProjectOptions.property.deps"></a>

```typescript
public readonly deps: string[];
```

- *Type:* string[]
- *Default:* []

List of runtime dependencies for this project.

Dependencies use the format: `<module>@<semver>`

Additional dependencies can be added via `project.addDependency()`.

---

##### `devDeps`<sup>Optional</sup> <a name="devDeps" id="projen.python.PythonProjectOptions.property.devDeps"></a>

```typescript
public readonly devDeps: string[];
```

- *Type:* string[]
- *Default:* []

List of dev dependencies for this project.

Dependencies use the format: `<module>@<semver>`

Additional dependencies can be added via `project.addDevDependency()`.

---

##### `pip`<sup>Optional</sup> <a name="pip" id="projen.python.PythonProjectOptions.property.pip"></a>

```typescript
public readonly pip: boolean;
```

- *Type:* boolean
- *Default:* true, unless poetry is true, then false

Use pip with a requirements.txt file to track project dependencies.

---

##### `poetry`<sup>Optional</sup> <a name="poetry" id="projen.python.PythonProjectOptions.property.poetry"></a>

```typescript
public readonly poetry: boolean;
```

- *Type:* boolean
- *Default:* false

Use poetry to manage your project dependencies, virtual environment, and (optional) packaging/publishing.

This feature is incompatible with pip, setuptools, or venv.
If you set this option to `true`, then pip, setuptools, and venv must be set to `false`.

---

##### `projenrcJs`<sup>Optional</sup> <a name="projenrcJs" id="projen.python.PythonProjectOptions.property.projenrcJs"></a>

```typescript
public readonly projenrcJs: boolean;
```

- *Type:* boolean
- *Default:* false

Use projenrc in javascript.

This will install `projen` as a JavaScript dependency and add a `synth`
task which will run `.projenrc.js`.

---

##### `projenrcJsOptions`<sup>Optional</sup> <a name="projenrcJsOptions" id="projen.python.PythonProjectOptions.property.projenrcJsOptions"></a>

```typescript
public readonly projenrcJsOptions: ProjenrcOptions;
```

- *Type:* projen.javascript.ProjenrcOptions
- *Default:* default options

Options related to projenrc in JavaScript.

---

##### `projenrcPython`<sup>Optional</sup> <a name="projenrcPython" id="projen.python.PythonProjectOptions.property.projenrcPython"></a>

```typescript
public readonly projenrcPython: boolean;
```

- *Type:* boolean
- *Default:* true

Use projenrc in Python.

This will install `projen` as a Python dependency and add a `synth`
task which will run `.projenrc.py`.

---

##### `projenrcPythonOptions`<sup>Optional</sup> <a name="projenrcPythonOptions" id="projen.python.PythonProjectOptions.property.projenrcPythonOptions"></a>

```typescript
public readonly projenrcPythonOptions: ProjenrcOptions;
```

- *Type:* <a href="#projen.python.ProjenrcOptions">ProjenrcOptions</a>
- *Default:* default options

Options related to projenrc in python.

---

##### `projenrcTs`<sup>Optional</sup> <a name="projenrcTs" id="projen.python.PythonProjectOptions.property.projenrcTs"></a>

```typescript
public readonly projenrcTs: boolean;
```

- *Type:* boolean
- *Default:* false

Use projenrc in TypeScript.

This will create a tsconfig file (default: `tsconfig.projen.json`)
and use a typescript runner in the default task to parse the project source files.

---

##### `projenrcTsOptions`<sup>Optional</sup> <a name="projenrcTsOptions" id="projen.python.PythonProjectOptions.property.projenrcTsOptions"></a>

```typescript
public readonly projenrcTsOptions: ProjenrcTsOptions;
```

- *Type:* projen.typescript.ProjenrcTsOptions
- *Default:* default options

Options related to projenrc in TypeScript.

---

##### `pytest`<sup>Optional</sup> <a name="pytest" id="projen.python.PythonProjectOptions.property.pytest"></a>

```typescript
public readonly pytest: boolean;
```

- *Type:* boolean
- *Default:* true

Include pytest tests.

---

##### `pytestOptions`<sup>Optional</sup> <a name="pytestOptions" id="projen.python.PythonProjectOptions.property.pytestOptions"></a>

```typescript
public readonly pytestOptions: PytestOptions;
```

- *Type:* <a href="#projen.python.PytestOptions">PytestOptions</a>
- *Default:* defaults

pytest options.

---

##### `sample`<sup>Optional</sup> <a name="sample" id="projen.python.PythonProjectOptions.property.sample"></a>

```typescript
public readonly sample: boolean;
```

- *Type:* boolean
- *Default:* true

Include sample code and test if the relevant directories don't exist.

---

##### `sampleTestdir`<sup>Optional</sup> <a name="sampleTestdir" id="projen.python.PythonProjectOptions.property.sampleTestdir"></a>

```typescript
public readonly sampleTestdir: string;
```

- *Type:* string
- *Default:* "tests"

Location of sample tests.

Typically the same directory where project tests will be located.

---

##### `setuptools`<sup>Optional</sup> <a name="setuptools" id="projen.python.PythonProjectOptions.property.setuptools"></a>

```typescript
public readonly setuptools: boolean;
```

- *Type:* boolean
- *Default:* true, unless poetry is true, then false

Use setuptools with a setup.py script for packaging and publishing.

---

##### `uv`<sup>Optional</sup> <a name="uv" id="projen.python.PythonProjectOptions.property.uv"></a>

```typescript
public readonly uv: boolean;
```

- *Type:* boolean
- *Default:* false

Use uv to manage your project dependencies, virtual environment, and (optional) packaging/publishing.

---

##### `venv`<sup>Optional</sup> <a name="venv" id="projen.python.PythonProjectOptions.property.venv"></a>

```typescript
public readonly venv: boolean;
```

- *Type:* boolean
- *Default:* true, unless poetry is true, then false

Use venv to manage a virtual environment for installing dependencies inside.

---

##### `venvOptions`<sup>Optional</sup> <a name="venvOptions" id="projen.python.PythonProjectOptions.property.venvOptions"></a>

```typescript
public readonly venvOptions: VenvOptions;
```

- *Type:* <a href="#projen.python.VenvOptions">VenvOptions</a>
- *Default:* defaults

Venv options.

---

### PythonSampleOptions <a name="PythonSampleOptions" id="projen.python.PythonSampleOptions"></a>

Options for python sample code.

#### Initializer <a name="Initializer" id="projen.python.PythonSampleOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const pythonSampleOptions: python.PythonSampleOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.PythonSampleOptions.property.dir">dir</a></code> | <code>string</code> | Sample code directory. |

---

##### `dir`<sup>Required</sup> <a name="dir" id="projen.python.PythonSampleOptions.property.dir"></a>

```typescript
public readonly dir: string;
```

- *Type:* string

Sample code directory.

---

### RequirementsFileOptions <a name="RequirementsFileOptions" id="projen.python.RequirementsFileOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.RequirementsFileOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const requirementsFileOptions: python.RequirementsFileOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.RequirementsFileOptions.property.packageProvider">packageProvider</a></code> | <code><a href="#projen.python.IPackageProvider">IPackageProvider</a></code> | Provide a list of packages that can be dynamically updated. |

---

##### `packageProvider`<sup>Optional</sup> <a name="packageProvider" id="projen.python.RequirementsFileOptions.property.packageProvider"></a>

```typescript
public readonly packageProvider: IPackageProvider;
```

- *Type:* <a href="#projen.python.IPackageProvider">IPackageProvider</a>

Provide a list of packages that can be dynamically updated.

---

### SetupPyOptions <a name="SetupPyOptions" id="projen.python.SetupPyOptions"></a>

Fields to pass in the setup() function of setup.py.

> [https://docs.python.org/3/distutils/setupscript.html](https://docs.python.org/3/distutils/setupscript.html)

#### Initializer <a name="Initializer" id="projen.python.SetupPyOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const setupPyOptions: python.SetupPyOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.SetupPyOptions.property.additionalOptions">additionalOptions</a></code> | <code>{[ key: string ]: any}</code> | Escape hatch to allow any value. |
| <code><a href="#projen.python.SetupPyOptions.property.authorEmail">authorEmail</a></code> | <code>string</code> | Author's e-mail. |
| <code><a href="#projen.python.SetupPyOptions.property.authorName">authorName</a></code> | <code>string</code> | Author's name. |
| <code><a href="#projen.python.SetupPyOptions.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.SetupPyOptions.property.description">description</a></code> | <code>string</code> | A short project description. |
| <code><a href="#projen.python.SetupPyOptions.property.homepage">homepage</a></code> | <code>string</code> | Package's Homepage / Website. |
| <code><a href="#projen.python.SetupPyOptions.property.license">license</a></code> | <code>string</code> | The project license. |
| <code><a href="#projen.python.SetupPyOptions.property.name">name</a></code> | <code>string</code> | Name of the package. |
| <code><a href="#projen.python.SetupPyOptions.property.packages">packages</a></code> | <code>string[]</code> | List of submodules to be packaged. |
| <code><a href="#projen.python.SetupPyOptions.property.version">version</a></code> | <code>string</code> | Manually specify package version. |

---

##### `additionalOptions`<sup>Optional</sup> <a name="additionalOptions" id="projen.python.SetupPyOptions.property.additionalOptions"></a>

```typescript
public readonly additionalOptions: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Escape hatch to allow any value.

---

##### `authorEmail`<sup>Optional</sup> <a name="authorEmail" id="projen.python.SetupPyOptions.property.authorEmail"></a>

```typescript
public readonly authorEmail: string;
```

- *Type:* string

Author's e-mail.

---

##### `authorName`<sup>Optional</sup> <a name="authorName" id="projen.python.SetupPyOptions.property.authorName"></a>

```typescript
public readonly authorName: string;
```

- *Type:* string

Author's name.

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.SetupPyOptions.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.SetupPyOptions.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short project description.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.SetupPyOptions.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

Package's Homepage / Website.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.SetupPyOptions.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

The project license.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.python.SetupPyOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Name of the package.

---

##### `packages`<sup>Optional</sup> <a name="packages" id="projen.python.SetupPyOptions.property.packages"></a>

```typescript
public readonly packages: string[];
```

- *Type:* string[]

List of submodules to be packaged.

---

##### `version`<sup>Optional</sup> <a name="version" id="projen.python.SetupPyOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string

Manually specify package version.

---

### SetuptoolsOptions <a name="SetuptoolsOptions" id="projen.python.SetuptoolsOptions"></a>

#### Initializer <a name="Initializer" id="projen.python.SetuptoolsOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const setuptoolsOptions: python.SetuptoolsOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.SetuptoolsOptions.property.authorEmail">authorEmail</a></code> | <code>string</code> | Author's e-mail. |
| <code><a href="#projen.python.SetuptoolsOptions.property.authorName">authorName</a></code> | <code>string</code> | Author's name. |
| <code><a href="#projen.python.SetuptoolsOptions.property.version">version</a></code> | <code>string</code> | Version of the package. |
| <code><a href="#projen.python.SetuptoolsOptions.property.classifiers">classifiers</a></code> | <code>string[]</code> | A list of PyPI trove classifiers that describe the project. |
| <code><a href="#projen.python.SetuptoolsOptions.property.description">description</a></code> | <code>string</code> | A short description of the package. |
| <code><a href="#projen.python.SetuptoolsOptions.property.homepage">homepage</a></code> | <code>string</code> | A URL to the website of the project. |
| <code><a href="#projen.python.SetuptoolsOptions.property.license">license</a></code> | <code>string</code> | License of this package as an SPDX identifier. |
| <code><a href="#projen.python.SetuptoolsOptions.property.packageName">packageName</a></code> | <code>string</code> | Package name. |
| <code><a href="#projen.python.SetuptoolsOptions.property.poetryOptions">poetryOptions</a></code> | <code><a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a></code> | Additional options to set for poetry if using poetry. |
| <code><a href="#projen.python.SetuptoolsOptions.property.setupConfig">setupConfig</a></code> | <code>{[ key: string ]: any}</code> | Additional fields to pass in the setup() function if using setuptools. |
| <code><a href="#projen.python.SetuptoolsOptions.property.uvOptions">uvOptions</a></code> | <code><a href="#projen.python.UvOptions">UvOptions</a></code> | Additional options to set for uv if using uv. |
| <code><a href="#projen.python.SetuptoolsOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |

---

##### `authorEmail`<sup>Required</sup> <a name="authorEmail" id="projen.python.SetuptoolsOptions.property.authorEmail"></a>

```typescript
public readonly authorEmail: string;
```

- *Type:* string
- *Default:* $GIT_USER_EMAIL

Author's e-mail.

---

##### `authorName`<sup>Required</sup> <a name="authorName" id="projen.python.SetuptoolsOptions.property.authorName"></a>

```typescript
public readonly authorName: string;
```

- *Type:* string
- *Default:* $GIT_USER_NAME

Author's name.

---

##### `version`<sup>Required</sup> <a name="version" id="projen.python.SetuptoolsOptions.property.version"></a>

```typescript
public readonly version: string;
```

- *Type:* string
- *Default:* "0.1.0"

Version of the package.

---

##### `classifiers`<sup>Optional</sup> <a name="classifiers" id="projen.python.SetuptoolsOptions.property.classifiers"></a>

```typescript
public readonly classifiers: string[];
```

- *Type:* string[]

A list of PyPI trove classifiers that describe the project.

> [https://pypi.org/classifiers/](https://pypi.org/classifiers/)

---

##### `description`<sup>Optional</sup> <a name="description" id="projen.python.SetuptoolsOptions.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

A short description of the package.

---

##### `homepage`<sup>Optional</sup> <a name="homepage" id="projen.python.SetuptoolsOptions.property.homepage"></a>

```typescript
public readonly homepage: string;
```

- *Type:* string

A URL to the website of the project.

---

##### `license`<sup>Optional</sup> <a name="license" id="projen.python.SetuptoolsOptions.property.license"></a>

```typescript
public readonly license: string;
```

- *Type:* string

License of this package as an SPDX identifier.

---

##### `packageName`<sup>Optional</sup> <a name="packageName" id="projen.python.SetuptoolsOptions.property.packageName"></a>

```typescript
public readonly packageName: string;
```

- *Type:* string

Package name.

---

##### `poetryOptions`<sup>Optional</sup> <a name="poetryOptions" id="projen.python.SetuptoolsOptions.property.poetryOptions"></a>

```typescript
public readonly poetryOptions: PoetryPyprojectOptionsWithoutDeps;
```

- *Type:* <a href="#projen.python.PoetryPyprojectOptionsWithoutDeps">PoetryPyprojectOptionsWithoutDeps</a>

Additional options to set for poetry if using poetry.

---

##### `setupConfig`<sup>Optional</sup> <a name="setupConfig" id="projen.python.SetuptoolsOptions.property.setupConfig"></a>

```typescript
public readonly setupConfig: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

Additional fields to pass in the setup() function if using setuptools.

---

##### `uvOptions`<sup>Optional</sup> <a name="uvOptions" id="projen.python.SetuptoolsOptions.property.uvOptions"></a>

```typescript
public readonly uvOptions: UvOptions;
```

- *Type:* <a href="#projen.python.UvOptions">UvOptions</a>

Additional options to set for uv if using uv.

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.SetuptoolsOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---

### UvOptions <a name="UvOptions" id="projen.python.UvOptions"></a>

Options for UV project.

#### Initializer <a name="Initializer" id="projen.python.UvOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const uvOptions: python.UvOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.UvOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |
| <code><a href="#projen.python.UvOptions.property.buildSystem">buildSystem</a></code> | <code><a href="#projen.python.BuildSystem">BuildSystem</a></code> | Declares any Python level dependencies that must be installed in order to run the project’s build system successfully. |
| <code><a href="#projen.python.UvOptions.property.project">project</a></code> | <code><a href="#projen.python.PyprojectTomlProject">PyprojectTomlProject</a></code> | The project's basic metadata configuration. |
| <code><a href="#projen.python.UvOptions.property.uv">uv</a></code> | <code><a href="#projen.python.uvConfig.UvConfiguration">UvConfiguration</a></code> | The configuration and metadata for uv. |

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.UvOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---

##### `buildSystem`<sup>Optional</sup> <a name="buildSystem" id="projen.python.UvOptions.property.buildSystem"></a>

```typescript
public readonly buildSystem: BuildSystem;
```

- *Type:* <a href="#projen.python.BuildSystem">BuildSystem</a>
- *Default:* no build system

Declares any Python level dependencies that must be installed in order to run the project’s build system successfully.

---

##### `project`<sup>Optional</sup> <a name="project" id="projen.python.UvOptions.property.project"></a>

```typescript
public readonly project: PyprojectTomlProject;
```

- *Type:* <a href="#projen.python.PyprojectTomlProject">PyprojectTomlProject</a>

The project's basic metadata configuration.

---

##### `uv`<sup>Optional</sup> <a name="uv" id="projen.python.UvOptions.property.uv"></a>

```typescript
public readonly uv: UvConfiguration;
```

- *Type:* <a href="#projen.python.uvConfig.UvConfiguration">UvConfiguration</a>

The configuration and metadata for uv.

---

### VenvOptions <a name="VenvOptions" id="projen.python.VenvOptions"></a>

Options for venv.

#### Initializer <a name="Initializer" id="projen.python.VenvOptions.Initializer"></a>

```typescript
import { python } from 'projen'

const venvOptions: python.VenvOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.VenvOptions.property.envdir">envdir</a></code> | <code>string</code> | Name of directory to store the environment in. |
| <code><a href="#projen.python.VenvOptions.property.pythonExec">pythonExec</a></code> | <code>string</code> | Path to the python executable to use. |

---

##### `envdir`<sup>Optional</sup> <a name="envdir" id="projen.python.VenvOptions.property.envdir"></a>

```typescript
public readonly envdir: string;
```

- *Type:* string
- *Default:* ".env"

Name of directory to store the environment in.

---

##### `pythonExec`<sup>Optional</sup> <a name="pythonExec" id="projen.python.VenvOptions.property.pythonExec"></a>

```typescript
public readonly pythonExec: string;
```

- *Type:* string
- *Default:* "python"

Path to the python executable to use.

---


## Protocols <a name="Protocols" id="Protocols"></a>

### IPackageProvider <a name="IPackageProvider" id="projen.python.IPackageProvider"></a>

- *Implemented By:* <a href="#projen.python.IPackageProvider">IPackageProvider</a>


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.IPackageProvider.property.packages">packages</a></code> | <code>projen.Dependency[]</code> | An array of packages (may be dynamically generated). |

---

##### `packages`<sup>Required</sup> <a name="packages" id="projen.python.IPackageProvider.property.packages"></a>

```typescript
public readonly packages: Dependency[];
```

- *Type:* projen.Dependency[]

An array of packages (may be dynamically generated).

---

### IPythonDeps <a name="IPythonDeps" id="projen.python.IPythonDeps"></a>

- *Implemented By:* <a href="#projen.python.Pip">Pip</a>, <a href="#projen.python.Poetry">Poetry</a>, <a href="#projen.python.Uv">Uv</a>, <a href="#projen.python.IPythonDeps">IPythonDeps</a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.IPythonDeps.addDependency">addDependency</a></code> | Adds a runtime dependency. |
| <code><a href="#projen.python.IPythonDeps.addDevDependency">addDevDependency</a></code> | Adds a dev dependency. |
| <code><a href="#projen.python.IPythonDeps.installDependencies">installDependencies</a></code> | Installs dependencies (called during post-synthesis). |

---

##### `addDependency` <a name="addDependency" id="projen.python.IPythonDeps.addDependency"></a>

```typescript
public addDependency(spec: string): void
```

Adds a runtime dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.IPythonDeps.addDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `addDevDependency` <a name="addDevDependency" id="projen.python.IPythonDeps.addDevDependency"></a>

```typescript
public addDevDependency(spec: string): void
```

Adds a dev dependency.

###### `spec`<sup>Required</sup> <a name="spec" id="projen.python.IPythonDeps.addDevDependency.parameter.spec"></a>

- *Type:* string

Format `<module>@<semver>`.

---

##### `installDependencies` <a name="installDependencies" id="projen.python.IPythonDeps.installDependencies"></a>

```typescript
public installDependencies(): void
```

Installs dependencies (called during post-synthesis).

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.IPythonDeps.property.installCiTask">installCiTask</a></code> | <code>projen.Task</code> | A task that installs and updates dependencies. |

---

##### `installCiTask`<sup>Required</sup> <a name="installCiTask" id="projen.python.IPythonDeps.property.installCiTask"></a>

```typescript
public readonly installCiTask: Task;
```

- *Type:* projen.Task

A task that installs and updates dependencies.

---

### IPythonEnv <a name="IPythonEnv" id="projen.python.IPythonEnv"></a>

- *Implemented By:* <a href="#projen.python.Poetry">Poetry</a>, <a href="#projen.python.Uv">Uv</a>, <a href="#projen.python.Venv">Venv</a>, <a href="#projen.python.IPythonEnv">IPythonEnv</a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.IPythonEnv.setupEnvironment">setupEnvironment</a></code> | Initializes the virtual environment if it doesn't exist (called during post-synthesis). |

---

##### `setupEnvironment` <a name="setupEnvironment" id="projen.python.IPythonEnv.setupEnvironment"></a>

```typescript
public setupEnvironment(): void
```

Initializes the virtual environment if it doesn't exist (called during post-synthesis).


### IPythonPackaging <a name="IPythonPackaging" id="projen.python.IPythonPackaging"></a>

- *Implemented By:* <a href="#projen.python.Poetry">Poetry</a>, <a href="#projen.python.Setuptools">Setuptools</a>, <a href="#projen.python.Uv">Uv</a>, <a href="#projen.python.IPythonPackaging">IPythonPackaging</a>


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.python.IPythonPackaging.property.publishTask">publishTask</a></code> | <code>projen.Task</code> | A task that uploads the package to a package repository. |

---

##### `publishTask`<sup>Required</sup> <a name="publishTask" id="projen.python.IPythonPackaging.property.publishTask"></a>

```typescript
public readonly publishTask: Task;
```

- *Type:* projen.Task

A task that uploads the package to a package repository.

---

## Enums <a name="Enums" id="Enums"></a>

### PyprojectTomlProjectDynamic <a name="PyprojectTomlProjectDynamic" id="projen.python.PyprojectTomlProjectDynamic"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.VERSION">VERSION</a></code> | version. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.DESCRIPTION">DESCRIPTION</a></code> | description. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.README">README</a></code> | readme. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.REQUIRES_HYPHEN_PYTHON">REQUIRES_HYPHEN_PYTHON</a></code> | requires-python. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.LICENSE">LICENSE</a></code> | license. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.LICENSE_HYPHEN_FILES">LICENSE_HYPHEN_FILES</a></code> | license-files. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.AUTHORS">AUTHORS</a></code> | authors. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.MAINTAINERS">MAINTAINERS</a></code> | maintainers. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.KEYWORDS">KEYWORDS</a></code> | keywords. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.CLASSIFIERS">CLASSIFIERS</a></code> | classifiers. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.URLS">URLS</a></code> | urls. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.SCRIPTS">SCRIPTS</a></code> | scripts. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.GUI_HYPHEN_SCRIPTS">GUI_HYPHEN_SCRIPTS</a></code> | gui-scripts. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.ENTRY_HYPHEN_POINTS">ENTRY_HYPHEN_POINTS</a></code> | entry-points. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.DEPENDENCIES">DEPENDENCIES</a></code> | dependencies. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.OPTIONAL_HYPHEN_DEPENDENCIES">OPTIONAL_HYPHEN_DEPENDENCIES</a></code> | optional-dependencies. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.IMPORT_HYPHEN_NAMES">IMPORT_HYPHEN_NAMES</a></code> | import-names. |
| <code><a href="#projen.python.PyprojectTomlProjectDynamic.IMPORT_HYPHEN_NAMESPACES">IMPORT_HYPHEN_NAMESPACES</a></code> | import-namespaces. |

---

##### `VERSION` <a name="VERSION" id="projen.python.PyprojectTomlProjectDynamic.VERSION"></a>

version.

---


##### `DESCRIPTION` <a name="DESCRIPTION" id="projen.python.PyprojectTomlProjectDynamic.DESCRIPTION"></a>

description.

---


##### `README` <a name="README" id="projen.python.PyprojectTomlProjectDynamic.README"></a>

readme.

---


##### `REQUIRES_HYPHEN_PYTHON` <a name="REQUIRES_HYPHEN_PYTHON" id="projen.python.PyprojectTomlProjectDynamic.REQUIRES_HYPHEN_PYTHON"></a>

requires-python.

---


##### `LICENSE` <a name="LICENSE" id="projen.python.PyprojectTomlProjectDynamic.LICENSE"></a>

license.

---


##### `LICENSE_HYPHEN_FILES` <a name="LICENSE_HYPHEN_FILES" id="projen.python.PyprojectTomlProjectDynamic.LICENSE_HYPHEN_FILES"></a>

license-files.

---


##### `AUTHORS` <a name="AUTHORS" id="projen.python.PyprojectTomlProjectDynamic.AUTHORS"></a>

authors.

---


##### `MAINTAINERS` <a name="MAINTAINERS" id="projen.python.PyprojectTomlProjectDynamic.MAINTAINERS"></a>

maintainers.

---


##### `KEYWORDS` <a name="KEYWORDS" id="projen.python.PyprojectTomlProjectDynamic.KEYWORDS"></a>

keywords.

---


##### `CLASSIFIERS` <a name="CLASSIFIERS" id="projen.python.PyprojectTomlProjectDynamic.CLASSIFIERS"></a>

classifiers.

---


##### `URLS` <a name="URLS" id="projen.python.PyprojectTomlProjectDynamic.URLS"></a>

urls.

---


##### `SCRIPTS` <a name="SCRIPTS" id="projen.python.PyprojectTomlProjectDynamic.SCRIPTS"></a>

scripts.

---


##### `GUI_HYPHEN_SCRIPTS` <a name="GUI_HYPHEN_SCRIPTS" id="projen.python.PyprojectTomlProjectDynamic.GUI_HYPHEN_SCRIPTS"></a>

gui-scripts.

---


##### `ENTRY_HYPHEN_POINTS` <a name="ENTRY_HYPHEN_POINTS" id="projen.python.PyprojectTomlProjectDynamic.ENTRY_HYPHEN_POINTS"></a>

entry-points.

---


##### `DEPENDENCIES` <a name="DEPENDENCIES" id="projen.python.PyprojectTomlProjectDynamic.DEPENDENCIES"></a>

dependencies.

---


##### `OPTIONAL_HYPHEN_DEPENDENCIES` <a name="OPTIONAL_HYPHEN_DEPENDENCIES" id="projen.python.PyprojectTomlProjectDynamic.OPTIONAL_HYPHEN_DEPENDENCIES"></a>

optional-dependencies.

---


##### `IMPORT_HYPHEN_NAMES` <a name="IMPORT_HYPHEN_NAMES" id="projen.python.PyprojectTomlProjectDynamic.IMPORT_HYPHEN_NAMES"></a>

import-names.

---


##### `IMPORT_HYPHEN_NAMESPACES` <a name="IMPORT_HYPHEN_NAMESPACES" id="projen.python.PyprojectTomlProjectDynamic.IMPORT_HYPHEN_NAMESPACES"></a>

import-namespaces.

---

