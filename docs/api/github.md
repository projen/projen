# `github` Submodule <a name="`github` Submodule" id="projen.github"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AutoApprove <a name="AutoApprove" id="projen.github.AutoApprove"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Auto approve pull requests that meet a criteria.

#### Initializers <a name="Initializers" id="projen.github.AutoApprove.Initializer"></a>

```typescript
import { github } from 'projen'

new github.AutoApprove(github: GitHub, options?: AutoApproveOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoApprove.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.AutoApprove.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.AutoApproveOptions">AutoApproveOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.AutoApprove.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.AutoApprove.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.AutoApproveOptions">AutoApproveOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.AutoApprove.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.AutoApprove.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.AutoApprove.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.AutoApprove.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.AutoApprove.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.AutoApprove.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.AutoApprove.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.AutoApprove.addSource">addSource</a></code> | Auto-approve pull requests from this source, in addition to the configured sources. |

---

##### `toString` <a name="toString" id="projen.github.AutoApprove.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.AutoApprove.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.AutoApprove.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.AutoApprove.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.AutoApprove.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.AutoApprove.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.AutoApprove.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.AutoApprove.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.AutoApprove.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.AutoApprove.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addSource` <a name="addSource" id="projen.github.AutoApprove.addSource"></a>

```typescript
public addSource(source: PullRequestSource): void
```

Auto-approve pull requests from this source, in addition to the configured sources.

Adding a source replaces the default source.

###### `source`<sup>Required</sup> <a name="source" id="projen.github.AutoApprove.addSource.parameter.source"></a>

- *Type:* <a href="#projen.github.PullRequestSource">PullRequestSource</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.AutoApprove.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.AutoApprove.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.AutoApprove.isConstruct"></a>

```typescript
import { github } from 'projen'

github.AutoApprove.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.AutoApprove.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.AutoApprove.isComponent"></a>

```typescript
import { github } from 'projen'

github.AutoApprove.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.AutoApprove.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoApprove.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.AutoApprove.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.AutoApprove.property.label">label</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.AutoApprove.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.AutoApprove.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `label`<sup>Required</sup> <a name="label" id="projen.github.AutoApprove.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string

---


### AutoMerge <a name="AutoMerge" id="projen.github.AutoMerge"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Automatically merge Pull Requests using Mergify.

> [!NOTE]
> GitHub now natively provides the same features, so you don't need Mergify
> anymore. See `GitHubOptions.mergeQueue` and `MergeQueueOptions.autoQueue`.

If `buildJob` is specified, the specified GitHub workflow job ID is required
to succeed in order for the PR to be merged.

`approvedReviews` specified the number of code review approvals required for
the PR to be merged.

> [https://mergify.com/](https://mergify.com/)

#### Initializers <a name="Initializers" id="projen.github.AutoMerge.Initializer"></a>

```typescript
import { github } from 'projen'

new github.AutoMerge(github: GitHub, options?: AutoMergeOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoMerge.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.AutoMerge.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.AutoMergeOptions">AutoMergeOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.AutoMerge.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.AutoMerge.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.AutoMergeOptions">AutoMergeOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.AutoMerge.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.AutoMerge.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.AutoMerge.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.AutoMerge.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.AutoMerge.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.AutoMerge.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.AutoMerge.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.AutoMerge.addConditions">addConditions</a></code> | Adds conditions to the auto merge rule. |
| <code><a href="#projen.github.AutoMerge.addConditionsLater">addConditionsLater</a></code> | Adds conditions that will be rendered only during synthesis. |

---

##### `toString` <a name="toString" id="projen.github.AutoMerge.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.AutoMerge.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.AutoMerge.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.AutoMerge.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.AutoMerge.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.AutoMerge.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.AutoMerge.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.AutoMerge.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.AutoMerge.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.AutoMerge.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addConditions` <a name="addConditions" id="projen.github.AutoMerge.addConditions"></a>

```typescript
public addConditions(conditions: ...string[]): void
```

Adds conditions to the auto merge rule.

###### `conditions`<sup>Required</sup> <a name="conditions" id="projen.github.AutoMerge.addConditions.parameter.conditions"></a>

- *Type:* ...string[]

The conditions to add (mergify syntax).

---

##### `addConditionsLater` <a name="addConditionsLater" id="projen.github.AutoMerge.addConditionsLater"></a>

```typescript
public addConditionsLater(later: IAddConditionsLater): void
```

Adds conditions that will be rendered only during synthesis.

###### `later`<sup>Required</sup> <a name="later" id="projen.github.AutoMerge.addConditionsLater.parameter.later"></a>

- *Type:* <a href="#projen.github.IAddConditionsLater">IAddConditionsLater</a>

The later.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.AutoMerge.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.AutoMerge.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.AutoMerge.isConstruct"></a>

```typescript
import { github } from 'projen'

github.AutoMerge.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.AutoMerge.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.AutoMerge.isComponent"></a>

```typescript
import { github } from 'projen'

github.AutoMerge.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.AutoMerge.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoMerge.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.AutoMerge.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.AutoMerge.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.AutoMerge.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### AutoQueue <a name="AutoQueue" id="projen.github.AutoQueue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Automatically add pull requests to the merge queue PRs will be merged once they pass required checks.

#### Initializers <a name="Initializers" id="projen.github.AutoQueue.Initializer"></a>

```typescript
import { github } from 'projen'

new github.AutoQueue(scope: IConstruct, options?: AutoQueueOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoQueue.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | *No description.* |
| <code><a href="#projen.github.AutoQueue.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.AutoQueueOptions">AutoQueueOptions</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.github.AutoQueue.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.AutoQueue.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.AutoQueueOptions">AutoQueueOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.AutoQueue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.AutoQueue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.AutoQueue.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.AutoQueue.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.AutoQueue.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.AutoQueue.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.AutoQueue.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.AutoQueue.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.AutoQueue.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.AutoQueue.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.AutoQueue.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.AutoQueue.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.AutoQueue.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.AutoQueue.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.AutoQueue.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.AutoQueue.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.AutoQueue.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.AutoQueue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.AutoQueue.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.AutoQueue.isConstruct"></a>

```typescript
import { github } from 'projen'

github.AutoQueue.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.AutoQueue.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.AutoQueue.isComponent"></a>

```typescript
import { github } from 'projen'

github.AutoQueue.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.AutoQueue.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoQueue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.AutoQueue.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.AutoQueue.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.AutoQueue.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### Dependabot <a name="Dependabot" id="projen.github.Dependabot"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Defines dependabot configuration for node projects.

Since module versions are managed in projen, the versioning strategy will be
configured to "lockfile-only" which means that only updates that can be done
on the lockfile itself will be proposed.

#### Initializers <a name="Initializers" id="projen.github.Dependabot.Initializer"></a>

```typescript
import { github } from 'projen'

new github.Dependabot(github: GitHub, options?: DependabotOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Dependabot.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.Dependabot.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.DependabotOptions">DependabotOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.Dependabot.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.Dependabot.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.DependabotOptions">DependabotOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Dependabot.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.Dependabot.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.Dependabot.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Dependabot.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.Dependabot.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.Dependabot.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Dependabot.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.Dependabot.addAllow">addAllow</a></code> | Allows a dependency from automatic updates. |
| <code><a href="#projen.github.Dependabot.addIgnore">addIgnore</a></code> | Ignores a dependency from automatic updates. |

---

##### `toString` <a name="toString" id="projen.github.Dependabot.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.Dependabot.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.Dependabot.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.Dependabot.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Dependabot.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.Dependabot.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.Dependabot.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.Dependabot.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Dependabot.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.Dependabot.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addAllow` <a name="addAllow" id="projen.github.Dependabot.addAllow"></a>

```typescript
public addAllow(dependencyName: string): void
```

Allows a dependency from automatic updates.

###### `dependencyName`<sup>Required</sup> <a name="dependencyName" id="projen.github.Dependabot.addAllow.parameter.dependencyName"></a>

- *Type:* string

Use to allow updates for dependencies with matching names, optionally using `*` to match zero or more characters.

---

##### `addIgnore` <a name="addIgnore" id="projen.github.Dependabot.addIgnore"></a>

```typescript
public addIgnore(dependencyName: string, versions: ...string[]): void
```

Ignores a dependency from automatic updates.

###### `dependencyName`<sup>Required</sup> <a name="dependencyName" id="projen.github.Dependabot.addIgnore.parameter.dependencyName"></a>

- *Type:* string

Use to ignore updates for dependencies with matching names, optionally using `*` to match zero or more characters.

---

###### `versions`<sup>Required</sup> <a name="versions" id="projen.github.Dependabot.addIgnore.parameter.versions"></a>

- *Type:* ...string[]

Use to ignore specific versions or ranges of versions.

If
you want to define a range, use the standard pattern for the package
manager (for example: `^1.0.0` for npm, or `~> 2.0` for Bundler).

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Dependabot.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.Dependabot.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.Dependabot.isConstruct"></a>

```typescript
import { github } from 'projen'

github.Dependabot.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Dependabot.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.Dependabot.isComponent"></a>

```typescript
import { github } from 'projen'

github.Dependabot.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Dependabot.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Dependabot.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.Dependabot.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.Dependabot.property.config">config</a></code> | <code>any</code> | The raw dependabot configuration. |
| <code><a href="#projen.github.Dependabot.property.ignoresProjen">ignoresProjen</a></code> | <code>boolean</code> | Whether or not projen is also upgraded in this config,. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.Dependabot.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.Dependabot.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `config`<sup>Required</sup> <a name="config" id="projen.github.Dependabot.property.config"></a>

```typescript
public readonly config: any;
```

- *Type:* any

The raw dependabot configuration.

> [https://docs.github.com/en/github/administering-a-repository/configuration-options-for-dependency-updates](https://docs.github.com/en/github/administering-a-repository/configuration-options-for-dependency-updates)

---

##### `ignoresProjen`<sup>Required</sup> <a name="ignoresProjen" id="projen.github.Dependabot.property.ignoresProjen"></a>

```typescript
public readonly ignoresProjen: boolean;
```

- *Type:* boolean

Whether or not projen is also upgraded in this config,.

---


### DependencyReview <a name="DependencyReview" id="projen.github.DependencyReview"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Adds a GitHub workflow that runs the dependency-review-action on pull requests.

This action scans pull requests for dependency changes and raises an error
if any vulnerabilities or invalid licenses are introduced.

> [https://github.com/actions/dependency-review-action](https://github.com/actions/dependency-review-action)

#### Initializers <a name="Initializers" id="projen.github.DependencyReview.Initializer"></a>

```typescript
import { github } from 'projen'

new github.DependencyReview(github: GitHub, options?: DependencyReviewOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependencyReview.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.DependencyReview.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.DependencyReviewOptions">DependencyReviewOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.DependencyReview.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.DependencyReview.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.DependencyReviewOptions">DependencyReviewOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependencyReview.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.DependencyReview.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.DependencyReview.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.DependencyReview.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.DependencyReview.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.DependencyReview.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.DependencyReview.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.DependencyReview.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.DependencyReview.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.DependencyReview.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.DependencyReview.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.DependencyReview.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.DependencyReview.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.DependencyReview.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.DependencyReview.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.DependencyReview.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.DependencyReview.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependencyReview.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.DependencyReview.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.DependencyReview.isConstruct"></a>

```typescript
import { github } from 'projen'

github.DependencyReview.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.DependencyReview.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.DependencyReview.isComponent"></a>

```typescript
import { github } from 'projen'

github.DependencyReview.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.DependencyReview.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependencyReview.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.DependencyReview.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.DependencyReview.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.DependencyReview.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### GitHub <a name="GitHub" id="projen.github.GitHub"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

#### Initializers <a name="Initializers" id="projen.github.GitHub.Initializer"></a>

```typescript
import { github } from 'projen'

new github.GitHub(project: Project, options?: GitHubOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHub.Initializer.parameter.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.GitHub.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.GitHubOptions">GitHubOptions</a></code> | *No description.* |

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.GitHub.Initializer.parameter.project"></a>

- *Type:* projen.Project

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.GitHub.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.GitHubOptions">GitHubOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GitHub.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.GitHub.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.GitHub.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.GitHub.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.GitHub.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.GitHub.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.GitHub.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.GitHub.addDependabot">addDependabot</a></code> | *No description.* |
| <code><a href="#projen.github.GitHub.addPullRequestTemplate">addPullRequestTemplate</a></code> | *No description.* |
| <code><a href="#projen.github.GitHub.addWorkflow">addWorkflow</a></code> | Adds a workflow to the project. |
| <code><a href="#projen.github.GitHub.runsOnConfig">runsOnConfig</a></code> | Resolves the `runsOn`/`runsOnGroup` config for a job, falling back to the project's global runner selection (`workflowRunsOn`/`workflowRunsOnGroup`) when `options` does not specify one. |
| <code><a href="#projen.github.GitHub.tryFindWorkflow">tryFindWorkflow</a></code> | Finds a GitHub workflow by name. |

---

##### `toString` <a name="toString" id="projen.github.GitHub.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.GitHub.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.GitHub.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.GitHub.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.GitHub.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.GitHub.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.GitHub.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.GitHub.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.GitHub.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.GitHub.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addDependabot` <a name="addDependabot" id="projen.github.GitHub.addDependabot"></a>

```typescript
public addDependabot(options?: DependabotOptions): Dependabot
```

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.GitHub.addDependabot.parameter.options"></a>

- *Type:* <a href="#projen.github.DependabotOptions">DependabotOptions</a>

---

##### `addPullRequestTemplate` <a name="addPullRequestTemplate" id="projen.github.GitHub.addPullRequestTemplate"></a>

```typescript
public addPullRequestTemplate(content: ...string[]): PullRequestTemplate
```

###### `content`<sup>Required</sup> <a name="content" id="projen.github.GitHub.addPullRequestTemplate.parameter.content"></a>

- *Type:* ...string[]

---

##### `addWorkflow` <a name="addWorkflow" id="projen.github.GitHub.addWorkflow"></a>

```typescript
public addWorkflow(name: string): GithubWorkflow
```

Adds a workflow to the project.

###### `name`<sup>Required</sup> <a name="name" id="projen.github.GitHub.addWorkflow.parameter.name"></a>

- *Type:* string

Name of the workflow.

---

##### `runsOnConfig` <a name="runsOnConfig" id="projen.github.GitHub.runsOnConfig"></a>

```typescript
public runsOnConfig(options?: RunsOnOptions): RunsOnConfig
```

Resolves the `runsOn`/`runsOnGroup` config for a job, falling back to the project's global runner selection (`workflowRunsOn`/`workflowRunsOnGroup`) when `options` does not specify one.

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.GitHub.runsOnConfig.parameter.options"></a>

- *Type:* projen.RunsOnOptions

per-job runner selection that takes precedence over the project's global default.

---

##### `tryFindWorkflow` <a name="tryFindWorkflow" id="projen.github.GitHub.tryFindWorkflow"></a>

```typescript
public tryFindWorkflow(name: string): GithubWorkflow
```

Finds a GitHub workflow by name.

Returns `undefined` if the workflow cannot be found.

###### `name`<sup>Required</sup> <a name="name" id="projen.github.GitHub.tryFindWorkflow.parameter.name"></a>

- *Type:* string

The name of the GitHub workflow.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GitHub.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.GitHub.isComponent">isComponent</a></code> | Test whether the given construct is a component. |
| <code><a href="#projen.github.GitHub.of">of</a></code> | Returns the `GitHub` component of a project or `undefined` if the project does not have a GitHub component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.GitHub.isConstruct"></a>

```typescript
import { github } from 'projen'

github.GitHub.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.GitHub.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.GitHub.isComponent"></a>

```typescript
import { github } from 'projen'

github.GitHub.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.GitHub.isComponent.parameter.x"></a>

- *Type:* any

---

##### `of` <a name="of" id="projen.github.GitHub.of"></a>

```typescript
import { github } from 'projen'

github.GitHub.of(project: Project)
```

Returns the `GitHub` component of a project or `undefined` if the project does not have a GitHub component.

###### `project`<sup>Required</sup> <a name="project" id="projen.github.GitHub.of.parameter.project"></a>

- *Type:* projen.Project

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHub.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.GitHub.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.GitHub.property.actions">actions</a></code> | <code><a href="#projen.github.GitHubActionsProvider">GitHubActionsProvider</a></code> | The GitHub Actions provider used to manage the versions of actions used in steps. |
| <code><a href="#projen.github.GitHub.property.checkoutSubmodules">checkoutSubmodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether checking out Git submodules is enabled for this GitHub project. |
| <code><a href="#projen.github.GitHub.property.downloadLfs">downloadLfs</a></code> | <code>boolean</code> | Whether downloading from LFS is enabled for this GitHub project. |
| <code><a href="#projen.github.GitHub.property.projenCredentials">projenCredentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | GitHub API authentication method used by projen workflows. |
| <code><a href="#projen.github.GitHub.property.workflows">workflows</a></code> | <code><a href="#projen.github.GithubWorkflow">GithubWorkflow</a>[]</code> | All workflows. |
| <code><a href="#projen.github.GitHub.property.workflowsEnabled">workflowsEnabled</a></code> | <code>boolean</code> | Are workflows enabled? |
| <code><a href="#projen.github.GitHub.property.kodiak">kodiak</a></code> | <code><a href="#projen.github.Kodiak">Kodiak</a></code> | The `Kodiak` component configured on this repository This is `undefined` if Kodiak is not enabled for this repository. |
| <code><a href="#projen.github.GitHub.property.mergeQueue">mergeQueue</a></code> | <code><a href="#projen.github.MergeQueue">MergeQueue</a></code> | The `MergeQueue` component configured on this repository This is `undefined` if merge queues are not enabled for this repository. |
| <code><a href="#projen.github.GitHub.property.mergify">mergify</a></code> | <code><a href="#projen.github.Mergify">Mergify</a></code> | The `Mergify` component configured on this repository This is `undefined` if Mergify is not enabled for this repository. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.GitHub.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.GitHub.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `actions`<sup>Required</sup> <a name="actions" id="projen.github.GitHub.property.actions"></a>

```typescript
public readonly actions: GitHubActionsProvider;
```

- *Type:* <a href="#projen.github.GitHubActionsProvider">GitHubActionsProvider</a>

The GitHub Actions provider used to manage the versions of actions used in steps.

---

##### `checkoutSubmodules`<sup>Required</sup> <a name="checkoutSubmodules" id="projen.github.GitHub.property.checkoutSubmodules"></a>

```typescript
public readonly checkoutSubmodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>

Whether checking out Git submodules is enabled for this GitHub project.

---

##### `downloadLfs`<sup>Required</sup> <a name="downloadLfs" id="projen.github.GitHub.property.downloadLfs"></a>

```typescript
public readonly downloadLfs: boolean;
```

- *Type:* boolean

Whether downloading from LFS is enabled for this GitHub project.

---

##### `projenCredentials`<sup>Required</sup> <a name="projenCredentials" id="projen.github.GitHub.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>

GitHub API authentication method used by projen workflows.

---

##### `workflows`<sup>Required</sup> <a name="workflows" id="projen.github.GitHub.property.workflows"></a>

```typescript
public readonly workflows: GithubWorkflow[];
```

- *Type:* <a href="#projen.github.GithubWorkflow">GithubWorkflow</a>[]

All workflows.

---

##### `workflowsEnabled`<sup>Required</sup> <a name="workflowsEnabled" id="projen.github.GitHub.property.workflowsEnabled"></a>

```typescript
public readonly workflowsEnabled: boolean;
```

- *Type:* boolean

Are workflows enabled?

---

##### `kodiak`<sup>Optional</sup> <a name="kodiak" id="projen.github.GitHub.property.kodiak"></a>

```typescript
public readonly kodiak: Kodiak;
```

- *Type:* <a href="#projen.github.Kodiak">Kodiak</a>

The `Kodiak` component configured on this repository This is `undefined` if Kodiak is not enabled for this repository.

---

##### `mergeQueue`<sup>Optional</sup> <a name="mergeQueue" id="projen.github.GitHub.property.mergeQueue"></a>

```typescript
public readonly mergeQueue: MergeQueue;
```

- *Type:* <a href="#projen.github.MergeQueue">MergeQueue</a>

The `MergeQueue` component configured on this repository This is `undefined` if merge queues are not enabled for this repository.

---

##### `mergify`<sup>Optional</sup> <a name="mergify" id="projen.github.GitHub.property.mergify"></a>

```typescript
public readonly mergify: Mergify;
```

- *Type:* <a href="#projen.github.Mergify">Mergify</a>

The `Mergify` component configured on this repository This is `undefined` if Mergify is not enabled for this repository.

---


### GitHubProject <a name="GitHubProject" id="projen.github.GitHubProject"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

GitHub-based project.

#### Initializers <a name="Initializers" id="projen.github.GitHubProject.Initializer"></a>

```typescript
import { github } from 'projen'

new github.GitHubProject(options: GitHubProjectOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHubProject.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.GitHubProjectOptions">GitHubProjectOptions</a></code> | *No description.* |

---

##### `options`<sup>Required</sup> <a name="options" id="projen.github.GitHubProject.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.GitHubProjectOptions">GitHubProjectOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GitHubProject.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.GitHubProject.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.GitHubProject.addExcludeFromCleanup">addExcludeFromCleanup</a></code> | Exclude the matching files from pre-synth cleanup. |
| <code><a href="#projen.github.GitHubProject.addGitIgnore">addGitIgnore</a></code> | Adds a .gitignore pattern. |
| <code><a href="#projen.github.GitHubProject.addPackageIgnore">addPackageIgnore</a></code> | Exclude these files from the bundled package. |
| <code><a href="#projen.github.GitHubProject.addTask">addTask</a></code> | Adds a new task to this project. |
| <code><a href="#projen.github.GitHubProject.annotateGenerated">annotateGenerated</a></code> | Marks the provided file(s) as being generated. |
| <code><a href="#projen.github.GitHubProject.postSynthesize">postSynthesize</a></code> | Called after all components are synthesized. |
| <code><a href="#projen.github.GitHubProject.preSynthesize">preSynthesize</a></code> | Called before all components are synthesized. |
| <code><a href="#projen.github.GitHubProject.removeTask">removeTask</a></code> | Removes a task from a project. |
| <code><a href="#projen.github.GitHubProject.runTaskCommand">runTaskCommand</a></code> | Returns the shell command to execute in order to run a task. |
| <code><a href="#projen.github.GitHubProject.synth">synth</a></code> | Synthesize all project files into `outdir`. |
| <code><a href="#projen.github.GitHubProject.tryFindFile">tryFindFile</a></code> | Finds a file at the specified relative path within this project and all its subprojects. |
| <code><a href="#projen.github.GitHubProject.tryFindObjectFile">tryFindObjectFile</a></code> | Finds an object file (like JsonFile, YamlFile, etc.) by name. |
| <code><a href="#projen.github.GitHubProject.tryRemoveFile">tryRemoveFile</a></code> | Finds a file at the specified relative path within this project and removes it. |

---

##### ~~`toString`~~ <a name="toString" id="projen.github.GitHubProject.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### ~~`with`~~ <a name="with" id="projen.github.GitHubProject.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.GitHubProject.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### ~~`addExcludeFromCleanup`~~ <a name="addExcludeFromCleanup" id="projen.github.GitHubProject.addExcludeFromCleanup"></a>

```typescript
public addExcludeFromCleanup(globs: ...string[]): void
```

Exclude the matching files from pre-synth cleanup.

Can be used when, for example, some
source files include the projen marker and we don't want them to be erased during synth.

###### `globs`<sup>Required</sup> <a name="globs" id="projen.github.GitHubProject.addExcludeFromCleanup.parameter.globs"></a>

- *Type:* ...string[]

The glob patterns to match.

---

##### ~~`addGitIgnore`~~ <a name="addGitIgnore" id="projen.github.GitHubProject.addGitIgnore"></a>

```typescript
public addGitIgnore(pattern: string): void
```

Adds a .gitignore pattern.

###### `pattern`<sup>Required</sup> <a name="pattern" id="projen.github.GitHubProject.addGitIgnore.parameter.pattern"></a>

- *Type:* string

The glob pattern to ignore.

---

##### ~~`addPackageIgnore`~~ <a name="addPackageIgnore" id="projen.github.GitHubProject.addPackageIgnore"></a>

```typescript
public addPackageIgnore(_pattern: string): void
```

Exclude these files from the bundled package.

Implemented by project types based on the
packaging mechanism. For example, `NodeProject` delegates this to `.npmignore`.

###### `_pattern`<sup>Required</sup> <a name="_pattern" id="projen.github.GitHubProject.addPackageIgnore.parameter._pattern"></a>

- *Type:* string

The glob pattern to exclude.

---

##### ~~`addTask`~~ <a name="addTask" id="projen.github.GitHubProject.addTask"></a>

```typescript
public addTask(name: string, props?: TaskOptions): Task
```

Adds a new task to this project.

This will fail if the project already has
a task with this name.

###### `name`<sup>Required</sup> <a name="name" id="projen.github.GitHubProject.addTask.parameter.name"></a>

- *Type:* string

The task name to add.

---

###### `props`<sup>Optional</sup> <a name="props" id="projen.github.GitHubProject.addTask.parameter.props"></a>

- *Type:* projen.TaskOptions

Task properties.

---

##### ~~`annotateGenerated`~~ <a name="annotateGenerated" id="projen.github.GitHubProject.annotateGenerated"></a>

```typescript
public annotateGenerated(glob: string): void
```

Marks the provided file(s) as being generated.

This is achieved using the
github-linguist attributes. Generated files do not count against the
repository statistics and language breakdown.

> [https://github.com/github/linguist/blob/master/docs/overrides.md](https://github.com/github/linguist/blob/master/docs/overrides.md)

###### `glob`<sup>Required</sup> <a name="glob" id="projen.github.GitHubProject.annotateGenerated.parameter.glob"></a>

- *Type:* string

the glob pattern to match (could be a file path).

---

##### ~~`postSynthesize`~~ <a name="postSynthesize" id="projen.github.GitHubProject.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after all components are synthesized.

Order is *not* guaranteed.

##### ~~`preSynthesize`~~ <a name="preSynthesize" id="projen.github.GitHubProject.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before all components are synthesized.

##### ~~`removeTask`~~ <a name="removeTask" id="projen.github.GitHubProject.removeTask"></a>

```typescript
public removeTask(name: string): Task
```

Removes a task from a project.

###### `name`<sup>Required</sup> <a name="name" id="projen.github.GitHubProject.removeTask.parameter.name"></a>

- *Type:* string

The name of the task to remove.

---

##### ~~`runTaskCommand`~~ <a name="runTaskCommand" id="projen.github.GitHubProject.runTaskCommand"></a>

```typescript
public runTaskCommand(task: Task): string
```

Returns the shell command to execute in order to run a task.

By default, this is `npx projen@<version> <task>`

###### `task`<sup>Required</sup> <a name="task" id="projen.github.GitHubProject.runTaskCommand.parameter.task"></a>

- *Type:* projen.Task

The task for which the command is required.

---

##### ~~`synth`~~ <a name="synth" id="projen.github.GitHubProject.synth"></a>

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

##### ~~`tryFindFile`~~ <a name="tryFindFile" id="projen.github.GitHubProject.tryFindFile"></a>

```typescript
public tryFindFile(filePath: string): FileBase
```

Finds a file at the specified relative path within this project and all its subprojects.

###### `filePath`<sup>Required</sup> <a name="filePath" id="projen.github.GitHubProject.tryFindFile.parameter.filePath"></a>

- *Type:* string

The file path.

If this path is relative, it will be resolved
from the root of _this_ project.

---

##### ~~`tryFindObjectFile`~~ <a name="tryFindObjectFile" id="projen.github.GitHubProject.tryFindObjectFile"></a>

```typescript
public tryFindObjectFile(filePath: string): ObjectFile
```

Finds an object file (like JsonFile, YamlFile, etc.) by name.

###### `filePath`<sup>Required</sup> <a name="filePath" id="projen.github.GitHubProject.tryFindObjectFile.parameter.filePath"></a>

- *Type:* string

The file path.

---

##### ~~`tryRemoveFile`~~ <a name="tryRemoveFile" id="projen.github.GitHubProject.tryRemoveFile"></a>

```typescript
public tryRemoveFile(filePath: string): FileBase
```

Finds a file at the specified relative path within this project and removes it.

###### `filePath`<sup>Required</sup> <a name="filePath" id="projen.github.GitHubProject.tryRemoveFile.parameter.filePath"></a>

- *Type:* string

The file path.

If this path is relative, it will be
resolved from the root of _this_ project.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GitHubProject.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.GitHubProject.isProject">isProject</a></code> | Test whether the given construct is a project. |
| <code><a href="#projen.github.GitHubProject.of">of</a></code> | Find the closest ancestor project for given construct. |

---

##### ~~`isConstruct`~~ <a name="isConstruct" id="projen.github.GitHubProject.isConstruct"></a>

```typescript
import { github } from 'projen'

github.GitHubProject.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.GitHubProject.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### ~~`isProject`~~ <a name="isProject" id="projen.github.GitHubProject.isProject"></a>

```typescript
import { github } from 'projen'

github.GitHubProject.isProject(x: any)
```

Test whether the given construct is a project.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.GitHubProject.isProject.parameter.x"></a>

- *Type:* any

---

##### ~~`of`~~ <a name="of" id="projen.github.GitHubProject.of"></a>

```typescript
import { github } from 'projen'

github.GitHubProject.of(construct: IConstruct)
```

Find the closest ancestor project for given construct.

When given a project, this it the project itself.

###### `construct`<sup>Required</sup> <a name="construct" id="projen.github.GitHubProject.of.parameter.construct"></a>

- *Type:* constructs.IConstruct

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHubProject.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.GitHubProject.property.buildTask">buildTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.github.GitHubProject.property.commitGenerated">commitGenerated</a></code> | <code>boolean</code> | Whether to commit the managed files by default. |
| <code><a href="#projen.github.GitHubProject.property.compileTask">compileTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.github.GitHubProject.property.components">components</a></code> | <code>projen.Component[]</code> | Returns all the components within this project. |
| <code><a href="#projen.github.GitHubProject.property.deps">deps</a></code> | <code>projen.Dependencies</code> | Project dependencies. |
| <code><a href="#projen.github.GitHubProject.property.ejected">ejected</a></code> | <code>boolean</code> | Whether or not the project is being ejected. |
| <code><a href="#projen.github.GitHubProject.property.files">files</a></code> | <code>projen.FileBase[]</code> | All files in this project. |
| <code><a href="#projen.github.GitHubProject.property.gitattributes">gitattributes</a></code> | <code>projen.GitAttributesFile</code> | The .gitattributes file for this repository. |
| <code><a href="#projen.github.GitHubProject.property.gitignore">gitignore</a></code> | <code>projen.IgnoreFile</code> | .gitignore. |
| <code><a href="#projen.github.GitHubProject.property.logger">logger</a></code> | <code>projen.Logger</code> | Logging utilities. |
| <code><a href="#projen.github.GitHubProject.property.name">name</a></code> | <code>string</code> | Project name. |
| <code><a href="#projen.github.GitHubProject.property.outdir">outdir</a></code> | <code>string</code> | Absolute output directory of this project. |
| <code><a href="#projen.github.GitHubProject.property.packageTask">packageTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.github.GitHubProject.property.postCompileTask">postCompileTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.github.GitHubProject.property.preCompileTask">preCompileTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.github.GitHubProject.property.projectBuild">projectBuild</a></code> | <code>projen.ProjectBuild</code> | Manages the build process of the project. |
| <code><a href="#projen.github.GitHubProject.property.projenCommand">projenCommand</a></code> | <code>string</code> | The command to use in order to run the projen CLI. |
| <code><a href="#projen.github.GitHubProject.property.root">root</a></code> | <code>projen.Project</code> | The root project. |
| <code><a href="#projen.github.GitHubProject.property.subprojects">subprojects</a></code> | <code>projen.Project[]</code> | Returns all the subprojects within this project. |
| <code><a href="#projen.github.GitHubProject.property.tasks">tasks</a></code> | <code>projen.Tasks</code> | Project tasks. |
| <code><a href="#projen.github.GitHubProject.property.testTask">testTask</a></code> | <code>projen.Task</code> | *No description.* |
| <code><a href="#projen.github.GitHubProject.property.defaultTask">defaultTask</a></code> | <code>projen.Task</code> | This is the "default" task, the one that executes "projen". |
| <code><a href="#projen.github.GitHubProject.property.initProject">initProject</a></code> | <code>projen.InitProject</code> | The options used when this project is bootstrapped via `projen new`. |
| <code><a href="#projen.github.GitHubProject.property.parent">parent</a></code> | <code>projen.Project</code> | A parent project. |
| <code><a href="#projen.github.GitHubProject.property.autoApprove">autoApprove</a></code> | <code><a href="#projen.github.AutoApprove">AutoApprove</a></code> | Auto approve set up for this project. |
| <code><a href="#projen.github.GitHubProject.property.devContainer">devContainer</a></code> | <code>projen.vscode.DevContainer</code> | Access for .devcontainer.json (used for GitHub Codespaces). |
| <code><a href="#projen.github.GitHubProject.property.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | Access all github components. |
| <code><a href="#projen.github.GitHubProject.property.gitpod">gitpod</a></code> | <code>projen.Gitpod</code> | Access for Gitpod. |
| <code><a href="#projen.github.GitHubProject.property.vscode">vscode</a></code> | <code>projen.vscode.VsCode</code> | Access all VSCode components. |

---

##### ~~`node`~~<sup>Required</sup> <a name="node" id="projen.github.GitHubProject.property.node"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### ~~`buildTask`~~<sup>Required</sup> <a name="buildTask" id="projen.github.GitHubProject.property.buildTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly buildTask: Task;
```

- *Type:* projen.Task

---

##### ~~`commitGenerated`~~<sup>Required</sup> <a name="commitGenerated" id="projen.github.GitHubProject.property.commitGenerated"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly commitGenerated: boolean;
```

- *Type:* boolean

Whether to commit the managed files by default.

---

##### ~~`compileTask`~~<sup>Required</sup> <a name="compileTask" id="projen.github.GitHubProject.property.compileTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly compileTask: Task;
```

- *Type:* projen.Task

---

##### ~~`components`~~<sup>Required</sup> <a name="components" id="projen.github.GitHubProject.property.components"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly components: Component[];
```

- *Type:* projen.Component[]

Returns all the components within this project.

---

##### ~~`deps`~~<sup>Required</sup> <a name="deps" id="projen.github.GitHubProject.property.deps"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly deps: Dependencies;
```

- *Type:* projen.Dependencies

Project dependencies.

---

##### ~~`ejected`~~<sup>Required</sup> <a name="ejected" id="projen.github.GitHubProject.property.ejected"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly ejected: boolean;
```

- *Type:* boolean

Whether or not the project is being ejected.

---

##### ~~`files`~~<sup>Required</sup> <a name="files" id="projen.github.GitHubProject.property.files"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly files: FileBase[];
```

- *Type:* projen.FileBase[]

All files in this project.

---

##### ~~`gitattributes`~~<sup>Required</sup> <a name="gitattributes" id="projen.github.GitHubProject.property.gitattributes"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly gitattributes: GitAttributesFile;
```

- *Type:* projen.GitAttributesFile

The .gitattributes file for this repository.

---

##### ~~`gitignore`~~<sup>Required</sup> <a name="gitignore" id="projen.github.GitHubProject.property.gitignore"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly gitignore: IgnoreFile;
```

- *Type:* projen.IgnoreFile

.gitignore.

---

##### ~~`logger`~~<sup>Required</sup> <a name="logger" id="projen.github.GitHubProject.property.logger"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly logger: Logger;
```

- *Type:* projen.Logger

Logging utilities.

---

##### ~~`name`~~<sup>Required</sup> <a name="name" id="projen.github.GitHubProject.property.name"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly name: string;
```

- *Type:* string

Project name.

---

##### ~~`outdir`~~<sup>Required</sup> <a name="outdir" id="projen.github.GitHubProject.property.outdir"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly outdir: string;
```

- *Type:* string

Absolute output directory of this project.

---

##### ~~`packageTask`~~<sup>Required</sup> <a name="packageTask" id="projen.github.GitHubProject.property.packageTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly packageTask: Task;
```

- *Type:* projen.Task

---

##### ~~`postCompileTask`~~<sup>Required</sup> <a name="postCompileTask" id="projen.github.GitHubProject.property.postCompileTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly postCompileTask: Task;
```

- *Type:* projen.Task

---

##### ~~`preCompileTask`~~<sup>Required</sup> <a name="preCompileTask" id="projen.github.GitHubProject.property.preCompileTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly preCompileTask: Task;
```

- *Type:* projen.Task

---

##### ~~`projectBuild`~~<sup>Required</sup> <a name="projectBuild" id="projen.github.GitHubProject.property.projectBuild"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly projectBuild: ProjectBuild;
```

- *Type:* projen.ProjectBuild

Manages the build process of the project.

---

##### ~~`projenCommand`~~<sup>Required</sup> <a name="projenCommand" id="projen.github.GitHubProject.property.projenCommand"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly projenCommand: string;
```

- *Type:* string

The command to use in order to run the projen CLI.

---

##### ~~`root`~~<sup>Required</sup> <a name="root" id="projen.github.GitHubProject.property.root"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly root: Project;
```

- *Type:* projen.Project

The root project.

---

##### ~~`subprojects`~~<sup>Required</sup> <a name="subprojects" id="projen.github.GitHubProject.property.subprojects"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly subprojects: Project[];
```

- *Type:* projen.Project[]

Returns all the subprojects within this project.

---

##### ~~`tasks`~~<sup>Required</sup> <a name="tasks" id="projen.github.GitHubProject.property.tasks"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly tasks: Tasks;
```

- *Type:* projen.Tasks

Project tasks.

---

##### ~~`testTask`~~<sup>Required</sup> <a name="testTask" id="projen.github.GitHubProject.property.testTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly testTask: Task;
```

- *Type:* projen.Task

---

##### ~~`defaultTask`~~<sup>Optional</sup> <a name="defaultTask" id="projen.github.GitHubProject.property.defaultTask"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly defaultTask: Task;
```

- *Type:* projen.Task

This is the "default" task, the one that executes "projen".

Undefined if
the project is being ejected.

---

##### ~~`initProject`~~<sup>Optional</sup> <a name="initProject" id="projen.github.GitHubProject.property.initProject"></a>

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

##### ~~`parent`~~<sup>Optional</sup> <a name="parent" id="projen.github.GitHubProject.property.parent"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly parent: Project;
```

- *Type:* projen.Project

A parent project.

If undefined, this is the root project.

---

##### ~~`autoApprove`~~<sup>Optional</sup> <a name="autoApprove" id="projen.github.GitHubProject.property.autoApprove"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly autoApprove: AutoApprove;
```

- *Type:* <a href="#projen.github.AutoApprove">AutoApprove</a>

Auto approve set up for this project.

---

##### ~~`devContainer`~~<sup>Optional</sup> <a name="devContainer" id="projen.github.GitHubProject.property.devContainer"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly devContainer: DevContainer;
```

- *Type:* projen.vscode.DevContainer

Access for .devcontainer.json (used for GitHub Codespaces).

This will be `undefined` if devContainer boolean is false

---

##### ~~`github`~~<sup>Optional</sup> <a name="github" id="projen.github.GitHubProject.property.github"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly github: GitHub;
```

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

Access all github components.

This will be `undefined` for subprojects.

---

##### ~~`gitpod`~~<sup>Optional</sup> <a name="gitpod" id="projen.github.GitHubProject.property.gitpod"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly gitpod: Gitpod;
```

- *Type:* projen.Gitpod

Access for Gitpod.

This will be `undefined` if gitpod boolean is false

---

##### ~~`vscode`~~<sup>Optional</sup> <a name="vscode" id="projen.github.GitHubProject.property.vscode"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly vscode: VsCode;
```

- *Type:* projen.vscode.VsCode

Access all VSCode components.

This will be `undefined` for subprojects.

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHubProject.property.DEFAULT_TASK">DEFAULT_TASK</a></code> | <code>string</code> | The name of the default task (the task executed when `projen` is run without arguments). |

---

##### ~~`DEFAULT_TASK`~~<sup>Required</sup> <a name="DEFAULT_TASK" id="projen.github.GitHubProject.property.DEFAULT_TASK"></a>

- *Deprecated:* This is a *temporary* class. At the moment, our base project
types such as `NodeProject` and `JavaProject` are derived from this, but we
want to be able to use these project types outside of GitHub as well. One of
the next steps to address this is to abstract workflows so that different
"engines" can be used to implement our CI/CD solutions.

```typescript
public readonly DEFAULT_TASK: string;
```

- *Type:* string

The name of the default task (the task executed when `projen` is run without arguments).

Normally
this task should synthesize the project files.

---

### GithubWorkflow <a name="GithubWorkflow" id="projen.github.GithubWorkflow"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Workflow for GitHub.

A workflow is a configurable automated process made up of one or more jobs.

> [https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)

#### Initializers <a name="Initializers" id="projen.github.GithubWorkflow.Initializer"></a>

```typescript
import { github } from 'projen'

new github.GithubWorkflow(github: GitHub, name: string, options?: GithubWorkflowOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GithubWorkflow.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | The GitHub component of the project this workflow belongs to. |
| <code><a href="#projen.github.GithubWorkflow.Initializer.parameter.name">name</a></code> | <code>string</code> | The name of the workflow, displayed under the repository's "Actions" tab. |
| <code><a href="#projen.github.GithubWorkflow.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.GithubWorkflowOptions">GithubWorkflowOptions</a></code> | Additional options to configure the workflow. |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.GithubWorkflow.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

The GitHub component of the project this workflow belongs to.

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.GithubWorkflow.Initializer.parameter.name"></a>

- *Type:* string

The name of the workflow, displayed under the repository's "Actions" tab.

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.GithubWorkflow.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.GithubWorkflowOptions">GithubWorkflowOptions</a>

Additional options to configure the workflow.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GithubWorkflow.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.GithubWorkflow.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.GithubWorkflow.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.GithubWorkflow.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.GithubWorkflow.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.GithubWorkflow.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.GithubWorkflow.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.GithubWorkflow.addJob">addJob</a></code> | Adds a single job to the workflow. |
| <code><a href="#projen.github.GithubWorkflow.addJobs">addJobs</a></code> | Add jobs to the workflow. |
| <code><a href="#projen.github.GithubWorkflow.appendStep">appendStep</a></code> | Appends a step to the end of a job's step list. |
| <code><a href="#projen.github.GithubWorkflow.getJob">getJob</a></code> | Get a single job from the workflow. |
| <code><a href="#projen.github.GithubWorkflow.getStep">getStep</a></code> | Gets a single step from a job by step ID. |
| <code><a href="#projen.github.GithubWorkflow.insertStepAfter">insertStepAfter</a></code> | Inserts a step after an existing step, identified by ID. |
| <code><a href="#projen.github.GithubWorkflow.insertStepBefore">insertStepBefore</a></code> | Inserts a step before an existing step, identified by ID. |
| <code><a href="#projen.github.GithubWorkflow.on">on</a></code> | Add events to triggers the workflow. |
| <code><a href="#projen.github.GithubWorkflow.patchStep">patchStep</a></code> | Applies a surgical modification to an existing step. |
| <code><a href="#projen.github.GithubWorkflow.removeJob">removeJob</a></code> | Removes a single job to the workflow. |
| <code><a href="#projen.github.GithubWorkflow.removeStep">removeStep</a></code> | Removes a step from a job by step ID. |
| <code><a href="#projen.github.GithubWorkflow.replaceStep">replaceStep</a></code> | Replaces an existing step in a job, preserving its position. |
| <code><a href="#projen.github.GithubWorkflow.updateJob">updateJob</a></code> | Updates a single job to the workflow. |
| <code><a href="#projen.github.GithubWorkflow.updateJobs">updateJobs</a></code> | Updates jobs for this workflow Does a complete replace, it does not try to merge the jobs. |

---

##### `toString` <a name="toString" id="projen.github.GithubWorkflow.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.GithubWorkflow.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.GithubWorkflow.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.GithubWorkflow.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.GithubWorkflow.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.GithubWorkflow.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.GithubWorkflow.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.GithubWorkflow.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.GithubWorkflow.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.GithubWorkflow.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addJob` <a name="addJob" id="projen.github.GithubWorkflow.addJob"></a>

```typescript
public addJob(id: string, job: Job | JobCallingReusableWorkflow): void
```

Adds a single job to the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.GithubWorkflow.addJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `job`<sup>Required</sup> <a name="job" id="projen.github.GithubWorkflow.addJob.parameter.job"></a>

- *Type:* <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>

The job specification.

---

##### `addJobs` <a name="addJobs" id="projen.github.GithubWorkflow.addJobs"></a>

```typescript
public addJobs(jobs: {[ key: string ]: Job | JobCallingReusableWorkflow}): void
```

Add jobs to the workflow.

###### `jobs`<sup>Required</sup> <a name="jobs" id="projen.github.GithubWorkflow.addJobs.parameter.jobs"></a>

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}

Jobs to add.

---

##### `appendStep` <a name="appendStep" id="projen.github.GithubWorkflow.appendStep"></a>

```typescript
public appendStep(jobId: string, step: JobStep): void
```

Appends a step to the end of a job's step list.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.appendStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `step`<sup>Required</sup> <a name="step" id="projen.github.GithubWorkflow.appendStep.parameter.step"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The step to add.

Must have an `id` set.

---

##### `getJob` <a name="getJob" id="projen.github.GithubWorkflow.getJob"></a>

```typescript
public getJob(id: string): Job | JobCallingReusableWorkflow
```

Get a single job from the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.GithubWorkflow.getJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

##### `getStep` <a name="getStep" id="projen.github.GithubWorkflow.getStep"></a>

```typescript
public getStep(jobId: string, stepId: string): JobStep
```

Gets a single step from a job by step ID.

The returned object is frozen and read-only. Use `replaceStep` or
`patchStep` to modify a step.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.getStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.GithubWorkflow.getStep.parameter.stepId"></a>

- *Type:* string

The step ID to look up.

---

##### `insertStepAfter` <a name="insertStepAfter" id="projen.github.GithubWorkflow.insertStepAfter"></a>

```typescript
public insertStepAfter(jobId: string, referenceStepId: string, step: JobStep): void
```

Inserts a step after an existing step, identified by ID.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.insertStepAfter.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `referenceStepId`<sup>Required</sup> <a name="referenceStepId" id="projen.github.GithubWorkflow.insertStepAfter.parameter.referenceStepId"></a>

- *Type:* string

The ID of the step to insert after.

---

###### `step`<sup>Required</sup> <a name="step" id="projen.github.GithubWorkflow.insertStepAfter.parameter.step"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The step to insert.

Must have an `id` set.

---

##### `insertStepBefore` <a name="insertStepBefore" id="projen.github.GithubWorkflow.insertStepBefore"></a>

```typescript
public insertStepBefore(jobId: string, referenceStepId: string, step: JobStep): void
```

Inserts a step before an existing step, identified by ID.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.insertStepBefore.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `referenceStepId`<sup>Required</sup> <a name="referenceStepId" id="projen.github.GithubWorkflow.insertStepBefore.parameter.referenceStepId"></a>

- *Type:* string

The ID of the step to insert before.

---

###### `step`<sup>Required</sup> <a name="step" id="projen.github.GithubWorkflow.insertStepBefore.parameter.step"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The step to insert.

Must have an `id` set.

---

##### `on` <a name="on" id="projen.github.GithubWorkflow.on"></a>

```typescript
public on(events: Triggers): void
```

Add events to triggers the workflow.

###### `events`<sup>Required</sup> <a name="events" id="projen.github.GithubWorkflow.on.parameter.events"></a>

- *Type:* <a href="#projen.github.workflows.Triggers">Triggers</a>

The event(s) to trigger the workflow.

---

##### `patchStep` <a name="patchStep" id="projen.github.GithubWorkflow.patchStep"></a>

```typescript
public patchStep(jobId: string, stepId: string, patch: JobStep): void
```

Applies a surgical modification to an existing step.

The provided patch is shallow-merged onto the existing step. Fields not
present in the patch are preserved unchanged. Use `getStep` to read the
current step values before constructing the patch.

*Example*

```typescript
// Add an env var without replacing existing ones:
const step = workflow.getStep("build", "install");
workflow.patchStep("build", "install", {
  env: { ...step.env, NODE_AUTH_TOKEN: "${{ steps.jfrog.outputs.oidc-token }}" },
});
```


###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.patchStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.GithubWorkflow.patchStep.parameter.stepId"></a>

- *Type:* string

The ID of the step to patch.

---

###### `patch`<sup>Required</sup> <a name="patch" id="projen.github.GithubWorkflow.patchStep.parameter.patch"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

A partial step object whose fields are shallow-merged onto the existing step.

---

##### `removeJob` <a name="removeJob" id="projen.github.GithubWorkflow.removeJob"></a>

```typescript
public removeJob(id: string): void
```

Removes a single job to the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.GithubWorkflow.removeJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

##### `removeStep` <a name="removeStep" id="projen.github.GithubWorkflow.removeStep"></a>

```typescript
public removeStep(jobId: string, stepId: string): void
```

Removes a step from a job by step ID.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.removeStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.GithubWorkflow.removeStep.parameter.stepId"></a>

- *Type:* string

The ID of the step to remove.

---

##### `replaceStep` <a name="replaceStep" id="projen.github.GithubWorkflow.replaceStep"></a>

```typescript
public replaceStep(jobId: string, stepId: string, replacementStep: JobStep): void
```

Replaces an existing step in a job, preserving its position.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.GithubWorkflow.replaceStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.GithubWorkflow.replaceStep.parameter.stepId"></a>

- *Type:* string

The ID of the step to replace.

---

###### `replacementStep`<sup>Required</sup> <a name="replacementStep" id="projen.github.GithubWorkflow.replaceStep.parameter.replacementStep"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The replacement step.

Inherits the original step's ID.

---

##### `updateJob` <a name="updateJob" id="projen.github.GithubWorkflow.updateJob"></a>

```typescript
public updateJob(id: string, job: Job | JobCallingReusableWorkflow): void
```

Updates a single job to the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.GithubWorkflow.updateJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `job`<sup>Required</sup> <a name="job" id="projen.github.GithubWorkflow.updateJob.parameter.job"></a>

- *Type:* <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>

---

##### `updateJobs` <a name="updateJobs" id="projen.github.GithubWorkflow.updateJobs"></a>

```typescript
public updateJobs(jobs: {[ key: string ]: Job | JobCallingReusableWorkflow}): void
```

Updates jobs for this workflow Does a complete replace, it does not try to merge the jobs.

###### `jobs`<sup>Required</sup> <a name="jobs" id="projen.github.GithubWorkflow.updateJobs.parameter.jobs"></a>

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}

Jobs to update.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GithubWorkflow.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.GithubWorkflow.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.GithubWorkflow.isConstruct"></a>

```typescript
import { github } from 'projen'

github.GithubWorkflow.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.GithubWorkflow.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.GithubWorkflow.isComponent"></a>

```typescript
import { github } from 'projen'

github.GithubWorkflow.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.GithubWorkflow.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GithubWorkflow.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.GithubWorkflow.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.GithubWorkflow.property.jobs">jobs</a></code> | <code>{[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> \| <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}</code> | All current jobs of the workflow. |
| <code><a href="#projen.github.GithubWorkflow.property.name">name</a></code> | <code>string</code> | The name of the workflow. |
| <code><a href="#projen.github.GithubWorkflow.property.projenCredentials">projenCredentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | GitHub API authentication method used by projen workflows. |
| <code><a href="#projen.github.GithubWorkflow.property.concurrency">concurrency</a></code> | <code><a href="#projen.github.ConcurrencyOptions">ConcurrencyOptions</a></code> | The concurrency configuration of the workflow. |
| <code><a href="#projen.github.GithubWorkflow.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Additional environment variables to set for the workflow. |
| <code><a href="#projen.github.GithubWorkflow.property.file">file</a></code> | <code>projen.YamlFile</code> | The workflow YAML file. |
| <code><a href="#projen.github.GithubWorkflow.property.runName">runName</a></code> | <code>string</code> | The name for workflow runs generated from the workflow. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.GithubWorkflow.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.GithubWorkflow.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `jobs`<sup>Required</sup> <a name="jobs" id="projen.github.GithubWorkflow.property.jobs"></a>

```typescript
public readonly jobs: {[ key: string ]: Job | JobCallingReusableWorkflow};
```

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}

All current jobs of the workflow.

This is a read-only copy, use the respective helper methods to add, update or remove jobs.

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.GithubWorkflow.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the workflow.

GitHub displays the names of your workflows under your repository's
"Actions" tab.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#name](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#name)

---

##### `projenCredentials`<sup>Required</sup> <a name="projenCredentials" id="projen.github.GithubWorkflow.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>

GitHub API authentication method used by projen workflows.

---

##### `concurrency`<sup>Optional</sup> <a name="concurrency" id="projen.github.GithubWorkflow.property.concurrency"></a>

```typescript
public readonly concurrency: ConcurrencyOptions;
```

- *Type:* <a href="#projen.github.ConcurrencyOptions">ConcurrencyOptions</a>

The concurrency configuration of the workflow.

undefined means no concurrency limitations.

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.GithubWorkflow.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Additional environment variables to set for the workflow.

---

##### `file`<sup>Optional</sup> <a name="file" id="projen.github.GithubWorkflow.property.file"></a>

```typescript
public readonly file: YamlFile;
```

- *Type:* projen.YamlFile

The workflow YAML file.

May not exist if `workflowsEnabled` is false on `GitHub`.

---

##### `runName`<sup>Optional</sup> <a name="runName" id="projen.github.GithubWorkflow.property.runName"></a>

```typescript
public readonly runName: string;
```

- *Type:* string

The name for workflow runs generated from the workflow.

GitHub displays the
workflow run name in the list of workflow runs on your repository's
"Actions" tab. If `run-name` is omitted or is only whitespace, then the run
name is set to event-specific information for the workflow run. For
example, for a workflow triggered by a `push` or `pull_request` event, it
is set as the commit message.

This value can include expressions and can reference `github` and `inputs`
contexts.

---


### Kodiak <a name="Kodiak" id="projen.github.Kodiak"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Configure pull request merging via Kodiak (`.kodiak.toml`).

> [https://kodiakhq.com/](https://kodiakhq.com/)

#### Initializers <a name="Initializers" id="projen.github.Kodiak.Initializer"></a>

```typescript
import { github } from 'projen'

new github.Kodiak(github: GitHub, options?: KodiakOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Kodiak.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.Kodiak.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.KodiakOptions">KodiakOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.Kodiak.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.Kodiak.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.KodiakOptions">KodiakOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Kodiak.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.Kodiak.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.Kodiak.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Kodiak.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.Kodiak.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.Kodiak.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Kodiak.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.Kodiak.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.Kodiak.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.Kodiak.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.Kodiak.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Kodiak.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.Kodiak.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.Kodiak.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.Kodiak.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Kodiak.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.Kodiak.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Kodiak.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.Kodiak.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.Kodiak.isConstruct"></a>

```typescript
import { github } from 'projen'

github.Kodiak.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Kodiak.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.Kodiak.isComponent"></a>

```typescript
import { github } from 'projen'

github.Kodiak.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Kodiak.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Kodiak.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.Kodiak.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.Kodiak.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.Kodiak.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### MergeQueue <a name="MergeQueue" id="projen.github.MergeQueue"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Merge pull requests using a merge queue.

#### Initializers <a name="Initializers" id="projen.github.MergeQueue.Initializer"></a>

```typescript
import { github } from 'projen'

new github.MergeQueue(scope: IConstruct, options?: MergeQueueOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergeQueue.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | *No description.* |
| <code><a href="#projen.github.MergeQueue.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.MergeQueueOptions">MergeQueueOptions</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.github.MergeQueue.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.MergeQueue.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.MergeQueueOptions">MergeQueueOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.MergeQueue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.MergeQueue.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.MergeQueue.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.MergeQueue.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.MergeQueue.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.MergeQueue.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.MergeQueue.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.MergeQueue.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.MergeQueue.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.MergeQueue.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.MergeQueue.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.MergeQueue.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.MergeQueue.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.MergeQueue.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.MergeQueue.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.MergeQueue.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.MergeQueue.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.MergeQueue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.MergeQueue.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.MergeQueue.isConstruct"></a>

```typescript
import { github } from 'projen'

github.MergeQueue.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.MergeQueue.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.MergeQueue.isComponent"></a>

```typescript
import { github } from 'projen'

github.MergeQueue.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.MergeQueue.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergeQueue.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.MergeQueue.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.MergeQueue.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.MergeQueue.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### Mergify <a name="Mergify" id="projen.github.Mergify"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

#### Initializers <a name="Initializers" id="projen.github.Mergify.Initializer"></a>

```typescript
import { github } from 'projen'

new github.Mergify(github: GitHub, options?: MergifyOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Mergify.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.Mergify.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.MergifyOptions">MergifyOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.Mergify.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.Mergify.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.MergifyOptions">MergifyOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Mergify.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.Mergify.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.Mergify.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Mergify.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.Mergify.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.Mergify.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Mergify.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.Mergify.addQueue">addQueue</a></code> | *No description.* |
| <code><a href="#projen.github.Mergify.addRule">addRule</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="projen.github.Mergify.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.Mergify.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.Mergify.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.Mergify.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Mergify.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.Mergify.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.Mergify.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.Mergify.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Mergify.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.Mergify.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addQueue` <a name="addQueue" id="projen.github.Mergify.addQueue"></a>

```typescript
public addQueue(queue: MergifyQueue): void
```

###### `queue`<sup>Required</sup> <a name="queue" id="projen.github.Mergify.addQueue.parameter.queue"></a>

- *Type:* <a href="#projen.github.MergifyQueue">MergifyQueue</a>

---

##### `addRule` <a name="addRule" id="projen.github.Mergify.addRule"></a>

```typescript
public addRule(rule: MergifyRule): void
```

###### `rule`<sup>Required</sup> <a name="rule" id="projen.github.Mergify.addRule.parameter.rule"></a>

- *Type:* <a href="#projen.github.MergifyRule">MergifyRule</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Mergify.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.Mergify.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.Mergify.isConstruct"></a>

```typescript
import { github } from 'projen'

github.Mergify.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Mergify.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.Mergify.isComponent"></a>

```typescript
import { github } from 'projen'

github.Mergify.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Mergify.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Mergify.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.Mergify.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.Mergify.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.Mergify.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### PullRequestBackport <a name="PullRequestBackport" id="projen.github.PullRequestBackport"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

#### Initializers <a name="Initializers" id="projen.github.PullRequestBackport.Initializer"></a>

```typescript
import { github } from 'projen'

new github.PullRequestBackport(scope: IConstruct, options?: PullRequestBackportOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestBackport.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | *No description.* |
| <code><a href="#projen.github.PullRequestBackport.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.PullRequestBackportOptions">PullRequestBackportOptions</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.github.PullRequestBackport.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.PullRequestBackport.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.PullRequestBackportOptions">PullRequestBackportOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestBackport.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.PullRequestBackport.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.PullRequestBackport.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.PullRequestBackport.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.PullRequestBackport.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.PullRequestBackport.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.PullRequestBackport.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.PullRequestBackport.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.PullRequestBackport.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.PullRequestBackport.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.PullRequestBackport.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.PullRequestBackport.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.PullRequestBackport.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.PullRequestBackport.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.PullRequestBackport.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.PullRequestBackport.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.PullRequestBackport.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestBackport.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.PullRequestBackport.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.PullRequestBackport.isConstruct"></a>

```typescript
import { github } from 'projen'

github.PullRequestBackport.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.PullRequestBackport.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.PullRequestBackport.isComponent"></a>

```typescript
import { github } from 'projen'

github.PullRequestBackport.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.PullRequestBackport.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestBackport.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.PullRequestBackport.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.PullRequestBackport.property.file">file</a></code> | <code>projen.JsonFile</code> | *No description.* |
| <code><a href="#projen.github.PullRequestBackport.property.workflow">workflow</a></code> | <code><a href="#projen.github.GithubWorkflow">GithubWorkflow</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.PullRequestBackport.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.PullRequestBackport.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `file`<sup>Required</sup> <a name="file" id="projen.github.PullRequestBackport.property.file"></a>

```typescript
public readonly file: JsonFile;
```

- *Type:* projen.JsonFile

---

##### `workflow`<sup>Required</sup> <a name="workflow" id="projen.github.PullRequestBackport.property.workflow"></a>

```typescript
public readonly workflow: GithubWorkflow;
```

- *Type:* <a href="#projen.github.GithubWorkflow">GithubWorkflow</a>

---


### PullRequestLint <a name="PullRequestLint" id="projen.github.PullRequestLint"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Configure validations to run on GitHub pull requests.

Only generates a file if at least one check is configured.

#### Initializers <a name="Initializers" id="projen.github.PullRequestLint.Initializer"></a>

```typescript
import { github } from 'projen'

new github.PullRequestLint(github: GitHub, options?: PullRequestLintOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestLint.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.PullRequestLint.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.PullRequestLintOptions">PullRequestLintOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.PullRequestLint.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.PullRequestLint.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.PullRequestLintOptions">PullRequestLintOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestLint.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.PullRequestLint.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.PullRequestLint.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.PullRequestLint.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.PullRequestLint.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.PullRequestLint.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.PullRequestLint.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.PullRequestLint.addCheck">addCheck</a></code> | Adds a job to the pull request lint workflow that is part of the consolidated status check. |

---

##### `toString` <a name="toString" id="projen.github.PullRequestLint.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.PullRequestLint.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.PullRequestLint.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.PullRequestLint.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.PullRequestLint.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.PullRequestLint.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.PullRequestLint.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.PullRequestLint.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.PullRequestLint.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.PullRequestLint.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addCheck` <a name="addCheck" id="projen.github.PullRequestLint.addCheck"></a>

```typescript
public addCheck(id: string, job: Job): void
```

Adds a job to the pull request lint workflow that is part of the consolidated status check.

The job also runs for merge groups. Skip it there with a job condition, a skipped job counts as passing.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.PullRequestLint.addCheck.parameter.id"></a>

- *Type:* string

The job ID, unique within the workflow.

---

###### `job`<sup>Required</sup> <a name="job" id="projen.github.PullRequestLint.addCheck.parameter.job"></a>

- *Type:* <a href="#projen.github.workflows.Job">Job</a>

The job definition.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestLint.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.PullRequestLint.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.PullRequestLint.isConstruct"></a>

```typescript
import { github } from 'projen'

github.PullRequestLint.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.PullRequestLint.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.PullRequestLint.isComponent"></a>

```typescript
import { github } from 'projen'

github.PullRequestLint.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.PullRequestLint.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestLint.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.PullRequestLint.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.PullRequestLint.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.PullRequestLint.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### PullRequestTemplate <a name="PullRequestTemplate" id="projen.github.PullRequestTemplate"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Template for GitHub pull requests.

#### Initializers <a name="Initializers" id="projen.github.PullRequestTemplate.Initializer"></a>

```typescript
import { github } from 'projen'

new github.PullRequestTemplate(github: GitHub, options?: PullRequestTemplateOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestTemplate.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.PullRequestTemplate.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.PullRequestTemplateOptions">PullRequestTemplateOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.PullRequestTemplate.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.PullRequestTemplate.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.PullRequestTemplateOptions">PullRequestTemplateOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestTemplate.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.PullRequestTemplate.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.PullRequestTemplate.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.PullRequestTemplate.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.PullRequestTemplate.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.PullRequestTemplate.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.PullRequestTemplate.synthesize">synthesize</a></code> | Writes the file to the project's output directory. |
| <code><a href="#projen.github.PullRequestTemplate.diff">diff</a></code> | Returns a unified diff of the old and new file contents with context lines and hunk headers. |
| <code><a href="#projen.github.PullRequestTemplate.addLine">addLine</a></code> | Adds a line to the text file. |

---

##### `toString` <a name="toString" id="projen.github.PullRequestTemplate.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.PullRequestTemplate.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.PullRequestTemplate.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.PullRequestTemplate.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.PullRequestTemplate.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.PullRequestTemplate.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.PullRequestTemplate.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.PullRequestTemplate.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.PullRequestTemplate.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.PullRequestTemplate.synthesize"></a>

```typescript
public synthesize(): void
```

Writes the file to the project's output directory.

##### `diff` <a name="diff" id="projen.github.PullRequestTemplate.diff"></a>

```typescript
public diff(colorize?: boolean, contextLines?: number): string[]
```

Returns a unified diff of the old and new file contents with context lines and hunk headers.

Only available after synthesis.

This is an expensive operation and should only be used on non time-critical
code paths, like debug output.

###### `colorize`<sup>Optional</sup> <a name="colorize" id="projen.github.PullRequestTemplate.diff.parameter.colorize"></a>

- *Type:* boolean

Whether to colorize the diff output.

---

###### `contextLines`<sup>Optional</sup> <a name="contextLines" id="projen.github.PullRequestTemplate.diff.parameter.contextLines"></a>

- *Type:* number

Number of context lines around changes.

---

##### `addLine` <a name="addLine" id="projen.github.PullRequestTemplate.addLine"></a>

```typescript
public addLine(line: string): void
```

Adds a line to the text file.

###### `line`<sup>Required</sup> <a name="line" id="projen.github.PullRequestTemplate.addLine.parameter.line"></a>

- *Type:* string

the line to add (can use tokens).

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestTemplate.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.PullRequestTemplate.isComponent">isComponent</a></code> | Test whether the given construct is a component. |
| <code><a href="#projen.github.PullRequestTemplate.of">of</a></code> | Returns the `PullRequestTemplate` instance associated with a project or `undefined` if there is no PullRequestTemplate. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.PullRequestTemplate.isConstruct"></a>

```typescript
import { github } from 'projen'

github.PullRequestTemplate.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.PullRequestTemplate.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.PullRequestTemplate.isComponent"></a>

```typescript
import { github } from 'projen'

github.PullRequestTemplate.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.PullRequestTemplate.isComponent.parameter.x"></a>

- *Type:* any

---

##### `of` <a name="of" id="projen.github.PullRequestTemplate.of"></a>

```typescript
import { github } from 'projen'

github.PullRequestTemplate.of(project: Project)
```

Returns the `PullRequestTemplate` instance associated with a project or `undefined` if there is no PullRequestTemplate.

###### `project`<sup>Required</sup> <a name="project" id="projen.github.PullRequestTemplate.of.parameter.project"></a>

- *Type:* projen.Project

The project.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestTemplate.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.PullRequestTemplate.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.PullRequestTemplate.property.absolutePath">absolutePath</a></code> | <code>string</code> | The absolute path of this file. |
| <code><a href="#projen.github.PullRequestTemplate.property.committed">committed</a></code> | <code>boolean</code> | Indicates if the file will be committed. |
| <code><a href="#projen.github.PullRequestTemplate.property.path">path</a></code> | <code>string</code> | The file path, relative to the project's outdir. |
| <code><a href="#projen.github.PullRequestTemplate.property.changed">changed</a></code> | <code>boolean</code> | Indicates if the file has been changed during synthesis. |
| <code><a href="#projen.github.PullRequestTemplate.property.marker">marker</a></code> | <code>string</code> | The projen marker, used to identify files as projen-generated. |
| <code><a href="#projen.github.PullRequestTemplate.property.executable">executable</a></code> | <code>boolean</code> | Indicates if the file should be marked as executable. |
| <code><a href="#projen.github.PullRequestTemplate.property.readonly">readonly</a></code> | <code>boolean</code> | Indicates if the file should be read-only or read-write. |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.PullRequestTemplate.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.PullRequestTemplate.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `absolutePath`<sup>Required</sup> <a name="absolutePath" id="projen.github.PullRequestTemplate.property.absolutePath"></a>

```typescript
public readonly absolutePath: string;
```

- *Type:* string

The absolute path of this file.

---

##### `committed`<sup>Required</sup> <a name="committed" id="projen.github.PullRequestTemplate.property.committed"></a>

```typescript
public readonly committed: boolean;
```

- *Type:* boolean

Indicates if the file will be committed.

---

##### `path`<sup>Required</sup> <a name="path" id="projen.github.PullRequestTemplate.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

The file path, relative to the project's outdir.

---

##### `changed`<sup>Optional</sup> <a name="changed" id="projen.github.PullRequestTemplate.property.changed"></a>

```typescript
public readonly changed: boolean;
```

- *Type:* boolean

Indicates if the file has been changed during synthesis.

This property is
only available in `postSynthesize()` hooks. If this is `undefined`, the
file has not been synthesized yet.

---

##### `marker`<sup>Optional</sup> <a name="marker" id="projen.github.PullRequestTemplate.property.marker"></a>

```typescript
public readonly marker: string;
```

- *Type:* string

The projen marker, used to identify files as projen-generated.

Value is undefined if the project is being ejected.

---

##### `executable`<sup>Required</sup> <a name="executable" id="projen.github.PullRequestTemplate.property.executable"></a>

```typescript
public readonly executable: boolean;
```

- *Type:* boolean

Indicates if the file should be marked as executable.

---

##### `readonly`<sup>Required</sup> <a name="readonly" id="projen.github.PullRequestTemplate.property.readonly"></a>

```typescript
public readonly readonly: boolean;
```

- *Type:* boolean

Indicates if the file should be read-only or read-write.

---


### Stale <a name="Stale" id="projen.github.Stale"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Warns and then closes issues and PRs that have had no activity for a specified amount of time.

The default configuration will:

 * Add a "Stale" label to pull requests after 14 days and closed after 2 days
 * Add a "Stale" label to issues after 60 days and closed after 7 days
 * If a comment is added, the label will be removed and timer is restarted.

> [https://github.com/actions/stale](https://github.com/actions/stale)

#### Initializers <a name="Initializers" id="projen.github.Stale.Initializer"></a>

```typescript
import { github } from 'projen'

new github.Stale(github: GitHub, options?: StaleOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Stale.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.Stale.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.StaleOptions">StaleOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.Stale.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Optional</sup> <a name="options" id="projen.github.Stale.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.StaleOptions">StaleOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Stale.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.Stale.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.Stale.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Stale.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.Stale.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.Stale.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.Stale.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.Stale.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.Stale.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.Stale.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.Stale.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Stale.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.Stale.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.Stale.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.Stale.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.Stale.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.Stale.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.Stale.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.Stale.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.Stale.isConstruct"></a>

```typescript
import { github } from 'projen'

github.Stale.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Stale.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.Stale.isComponent"></a>

```typescript
import { github } from 'projen'

github.Stale.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.Stale.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.Stale.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.Stale.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.Stale.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.Stale.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---


### TaskWorkflow <a name="TaskWorkflow" id="projen.github.TaskWorkflow"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

A GitHub workflow for common build tasks within a project.

#### Initializers <a name="Initializers" id="projen.github.TaskWorkflow.Initializer"></a>

```typescript
import { github } from 'projen'

new github.TaskWorkflow(github: GitHub, options: TaskWorkflowOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.TaskWorkflow.Initializer.parameter.github">github</a></code> | <code><a href="#projen.github.GitHub">GitHub</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflow.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.TaskWorkflowOptions">TaskWorkflowOptions</a></code> | *No description.* |

---

##### `github`<sup>Required</sup> <a name="github" id="projen.github.TaskWorkflow.Initializer.parameter.github"></a>

- *Type:* <a href="#projen.github.GitHub">GitHub</a>

---

##### `options`<sup>Required</sup> <a name="options" id="projen.github.TaskWorkflow.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.TaskWorkflowOptions">TaskWorkflowOptions</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.TaskWorkflow.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.TaskWorkflow.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.TaskWorkflow.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.TaskWorkflow.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.TaskWorkflow.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.TaskWorkflow.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.TaskWorkflow.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |
| <code><a href="#projen.github.TaskWorkflow.addJob">addJob</a></code> | Adds a single job to the workflow. |
| <code><a href="#projen.github.TaskWorkflow.addJobs">addJobs</a></code> | Add jobs to the workflow. |
| <code><a href="#projen.github.TaskWorkflow.appendStep">appendStep</a></code> | Appends a step to the end of a job's step list. |
| <code><a href="#projen.github.TaskWorkflow.getJob">getJob</a></code> | Get a single job from the workflow. |
| <code><a href="#projen.github.TaskWorkflow.getStep">getStep</a></code> | Gets a single step from a job by step ID. |
| <code><a href="#projen.github.TaskWorkflow.insertStepAfter">insertStepAfter</a></code> | Inserts a step after an existing step, identified by ID. |
| <code><a href="#projen.github.TaskWorkflow.insertStepBefore">insertStepBefore</a></code> | Inserts a step before an existing step, identified by ID. |
| <code><a href="#projen.github.TaskWorkflow.on">on</a></code> | Add events to triggers the workflow. |
| <code><a href="#projen.github.TaskWorkflow.patchStep">patchStep</a></code> | Applies a surgical modification to an existing step. |
| <code><a href="#projen.github.TaskWorkflow.removeJob">removeJob</a></code> | Removes a single job to the workflow. |
| <code><a href="#projen.github.TaskWorkflow.removeStep">removeStep</a></code> | Removes a step from a job by step ID. |
| <code><a href="#projen.github.TaskWorkflow.replaceStep">replaceStep</a></code> | Replaces an existing step in a job, preserving its position. |
| <code><a href="#projen.github.TaskWorkflow.updateJob">updateJob</a></code> | Updates a single job to the workflow. |
| <code><a href="#projen.github.TaskWorkflow.updateJobs">updateJobs</a></code> | Updates jobs for this workflow Does a complete replace, it does not try to merge the jobs. |

---

##### `toString` <a name="toString" id="projen.github.TaskWorkflow.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.TaskWorkflow.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.TaskWorkflow.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.TaskWorkflow.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.TaskWorkflow.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.TaskWorkflow.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.TaskWorkflow.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.TaskWorkflow.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.TaskWorkflow.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.TaskWorkflow.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

##### `addJob` <a name="addJob" id="projen.github.TaskWorkflow.addJob"></a>

```typescript
public addJob(id: string, job: Job | JobCallingReusableWorkflow): void
```

Adds a single job to the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.TaskWorkflow.addJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `job`<sup>Required</sup> <a name="job" id="projen.github.TaskWorkflow.addJob.parameter.job"></a>

- *Type:* <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>

The job specification.

---

##### `addJobs` <a name="addJobs" id="projen.github.TaskWorkflow.addJobs"></a>

```typescript
public addJobs(jobs: {[ key: string ]: Job | JobCallingReusableWorkflow}): void
```

Add jobs to the workflow.

###### `jobs`<sup>Required</sup> <a name="jobs" id="projen.github.TaskWorkflow.addJobs.parameter.jobs"></a>

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}

Jobs to add.

---

##### `appendStep` <a name="appendStep" id="projen.github.TaskWorkflow.appendStep"></a>

```typescript
public appendStep(jobId: string, step: JobStep): void
```

Appends a step to the end of a job's step list.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.appendStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `step`<sup>Required</sup> <a name="step" id="projen.github.TaskWorkflow.appendStep.parameter.step"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The step to add.

Must have an `id` set.

---

##### `getJob` <a name="getJob" id="projen.github.TaskWorkflow.getJob"></a>

```typescript
public getJob(id: string): Job | JobCallingReusableWorkflow
```

Get a single job from the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.TaskWorkflow.getJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

##### `getStep` <a name="getStep" id="projen.github.TaskWorkflow.getStep"></a>

```typescript
public getStep(jobId: string, stepId: string): JobStep
```

Gets a single step from a job by step ID.

The returned object is frozen and read-only. Use `replaceStep` or
`patchStep` to modify a step.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.getStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.TaskWorkflow.getStep.parameter.stepId"></a>

- *Type:* string

The step ID to look up.

---

##### `insertStepAfter` <a name="insertStepAfter" id="projen.github.TaskWorkflow.insertStepAfter"></a>

```typescript
public insertStepAfter(jobId: string, referenceStepId: string, step: JobStep): void
```

Inserts a step after an existing step, identified by ID.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.insertStepAfter.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `referenceStepId`<sup>Required</sup> <a name="referenceStepId" id="projen.github.TaskWorkflow.insertStepAfter.parameter.referenceStepId"></a>

- *Type:* string

The ID of the step to insert after.

---

###### `step`<sup>Required</sup> <a name="step" id="projen.github.TaskWorkflow.insertStepAfter.parameter.step"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The step to insert.

Must have an `id` set.

---

##### `insertStepBefore` <a name="insertStepBefore" id="projen.github.TaskWorkflow.insertStepBefore"></a>

```typescript
public insertStepBefore(jobId: string, referenceStepId: string, step: JobStep): void
```

Inserts a step before an existing step, identified by ID.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.insertStepBefore.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `referenceStepId`<sup>Required</sup> <a name="referenceStepId" id="projen.github.TaskWorkflow.insertStepBefore.parameter.referenceStepId"></a>

- *Type:* string

The ID of the step to insert before.

---

###### `step`<sup>Required</sup> <a name="step" id="projen.github.TaskWorkflow.insertStepBefore.parameter.step"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The step to insert.

Must have an `id` set.

---

##### `on` <a name="on" id="projen.github.TaskWorkflow.on"></a>

```typescript
public on(events: Triggers): void
```

Add events to triggers the workflow.

###### `events`<sup>Required</sup> <a name="events" id="projen.github.TaskWorkflow.on.parameter.events"></a>

- *Type:* <a href="#projen.github.workflows.Triggers">Triggers</a>

The event(s) to trigger the workflow.

---

##### `patchStep` <a name="patchStep" id="projen.github.TaskWorkflow.patchStep"></a>

```typescript
public patchStep(jobId: string, stepId: string, patch: JobStep): void
```

Applies a surgical modification to an existing step.

The provided patch is shallow-merged onto the existing step. Fields not
present in the patch are preserved unchanged. Use `getStep` to read the
current step values before constructing the patch.

*Example*

```typescript
// Add an env var without replacing existing ones:
const step = workflow.getStep("build", "install");
workflow.patchStep("build", "install", {
  env: { ...step.env, NODE_AUTH_TOKEN: "${{ steps.jfrog.outputs.oidc-token }}" },
});
```


###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.patchStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.TaskWorkflow.patchStep.parameter.stepId"></a>

- *Type:* string

The ID of the step to patch.

---

###### `patch`<sup>Required</sup> <a name="patch" id="projen.github.TaskWorkflow.patchStep.parameter.patch"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

A partial step object whose fields are shallow-merged onto the existing step.

---

##### `removeJob` <a name="removeJob" id="projen.github.TaskWorkflow.removeJob"></a>

```typescript
public removeJob(id: string): void
```

Removes a single job to the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.TaskWorkflow.removeJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

##### `removeStep` <a name="removeStep" id="projen.github.TaskWorkflow.removeStep"></a>

```typescript
public removeStep(jobId: string, stepId: string): void
```

Removes a step from a job by step ID.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.removeStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.TaskWorkflow.removeStep.parameter.stepId"></a>

- *Type:* string

The ID of the step to remove.

---

##### `replaceStep` <a name="replaceStep" id="projen.github.TaskWorkflow.replaceStep"></a>

```typescript
public replaceStep(jobId: string, stepId: string, replacementStep: JobStep): void
```

Replaces an existing step in a job, preserving its position.

###### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.replaceStep.parameter.jobId"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.TaskWorkflow.replaceStep.parameter.stepId"></a>

- *Type:* string

The ID of the step to replace.

---

###### `replacementStep`<sup>Required</sup> <a name="replacementStep" id="projen.github.TaskWorkflow.replaceStep.parameter.replacementStep"></a>

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>

The replacement step.

Inherits the original step's ID.

---

##### `updateJob` <a name="updateJob" id="projen.github.TaskWorkflow.updateJob"></a>

```typescript
public updateJob(id: string, job: Job | JobCallingReusableWorkflow): void
```

Updates a single job to the workflow.

###### `id`<sup>Required</sup> <a name="id" id="projen.github.TaskWorkflow.updateJob.parameter.id"></a>

- *Type:* string

The job name (unique within the workflow).

---

###### `job`<sup>Required</sup> <a name="job" id="projen.github.TaskWorkflow.updateJob.parameter.job"></a>

- *Type:* <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>

---

##### `updateJobs` <a name="updateJobs" id="projen.github.TaskWorkflow.updateJobs"></a>

```typescript
public updateJobs(jobs: {[ key: string ]: Job | JobCallingReusableWorkflow}): void
```

Updates jobs for this workflow Does a complete replace, it does not try to merge the jobs.

###### `jobs`<sup>Required</sup> <a name="jobs" id="projen.github.TaskWorkflow.updateJobs.parameter.jobs"></a>

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}

Jobs to update.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.TaskWorkflow.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.TaskWorkflow.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.TaskWorkflow.isConstruct"></a>

```typescript
import { github } from 'projen'

github.TaskWorkflow.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.TaskWorkflow.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.TaskWorkflow.isComponent"></a>

```typescript
import { github } from 'projen'

github.TaskWorkflow.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.TaskWorkflow.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.TaskWorkflow.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.TaskWorkflow.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflow.property.jobs">jobs</a></code> | <code>{[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> \| <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}</code> | All current jobs of the workflow. |
| <code><a href="#projen.github.TaskWorkflow.property.name">name</a></code> | <code>string</code> | The name of the workflow. |
| <code><a href="#projen.github.TaskWorkflow.property.projenCredentials">projenCredentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | GitHub API authentication method used by projen workflows. |
| <code><a href="#projen.github.TaskWorkflow.property.concurrency">concurrency</a></code> | <code><a href="#projen.github.ConcurrencyOptions">ConcurrencyOptions</a></code> | The concurrency configuration of the workflow. |
| <code><a href="#projen.github.TaskWorkflow.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Additional environment variables to set for the workflow. |
| <code><a href="#projen.github.TaskWorkflow.property.file">file</a></code> | <code>projen.YamlFile</code> | The workflow YAML file. |
| <code><a href="#projen.github.TaskWorkflow.property.runName">runName</a></code> | <code>string</code> | The name for workflow runs generated from the workflow. |
| <code><a href="#projen.github.TaskWorkflow.property.jobId">jobId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflow.property.artifactsDirectory">artifactsDirectory</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.TaskWorkflow.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.TaskWorkflow.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `jobs`<sup>Required</sup> <a name="jobs" id="projen.github.TaskWorkflow.property.jobs"></a>

```typescript
public readonly jobs: {[ key: string ]: Job | JobCallingReusableWorkflow};
```

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.Job">Job</a> | <a href="#projen.github.workflows.JobCallingReusableWorkflow">JobCallingReusableWorkflow</a>}

All current jobs of the workflow.

This is a read-only copy, use the respective helper methods to add, update or remove jobs.

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.TaskWorkflow.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the workflow.

GitHub displays the names of your workflows under your repository's
"Actions" tab.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#name](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#name)

---

##### `projenCredentials`<sup>Required</sup> <a name="projenCredentials" id="projen.github.TaskWorkflow.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>

GitHub API authentication method used by projen workflows.

---

##### `concurrency`<sup>Optional</sup> <a name="concurrency" id="projen.github.TaskWorkflow.property.concurrency"></a>

```typescript
public readonly concurrency: ConcurrencyOptions;
```

- *Type:* <a href="#projen.github.ConcurrencyOptions">ConcurrencyOptions</a>

The concurrency configuration of the workflow.

undefined means no concurrency limitations.

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.TaskWorkflow.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Additional environment variables to set for the workflow.

---

##### `file`<sup>Optional</sup> <a name="file" id="projen.github.TaskWorkflow.property.file"></a>

```typescript
public readonly file: YamlFile;
```

- *Type:* projen.YamlFile

The workflow YAML file.

May not exist if `workflowsEnabled` is false on `GitHub`.

---

##### `runName`<sup>Optional</sup> <a name="runName" id="projen.github.TaskWorkflow.property.runName"></a>

```typescript
public readonly runName: string;
```

- *Type:* string

The name for workflow runs generated from the workflow.

GitHub displays the
workflow run name in the list of workflow runs on your repository's
"Actions" tab. If `run-name` is omitted or is only whitespace, then the run
name is set to event-specific information for the workflow run. For
example, for a workflow triggered by a `push` or `pull_request` event, it
is set as the commit message.

This value can include expressions and can reference `github` and `inputs`
contexts.

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.TaskWorkflow.property.jobId"></a>

```typescript
public readonly jobId: string;
```

- *Type:* string

---

##### `artifactsDirectory`<sup>Optional</sup> <a name="artifactsDirectory" id="projen.github.TaskWorkflow.property.artifactsDirectory"></a>

```typescript
public readonly artifactsDirectory: string;
```

- *Type:* string

---


### TaskWorkflowJob <a name="TaskWorkflowJob" id="projen.github.TaskWorkflowJob"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

The primary or initial job of a TaskWorkflow.

#### Initializers <a name="Initializers" id="projen.github.TaskWorkflowJob.Initializer"></a>

```typescript
import { github } from 'projen'

new github.TaskWorkflowJob(scope: IConstruct, task: Task, options: TaskWorkflowJobOptions)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.TaskWorkflowJob.Initializer.parameter.scope">scope</a></code> | <code>constructs.IConstruct</code> | should be part of the project the Task belongs to. |
| <code><a href="#projen.github.TaskWorkflowJob.Initializer.parameter.task">task</a></code> | <code>projen.Task</code> | the main task that is run as part of this job. |
| <code><a href="#projen.github.TaskWorkflowJob.Initializer.parameter.options">options</a></code> | <code><a href="#projen.github.TaskWorkflowJobOptions">TaskWorkflowJobOptions</a></code> | options to configure the TaskWorkflowJob. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="projen.github.TaskWorkflowJob.Initializer.parameter.scope"></a>

- *Type:* constructs.IConstruct

should be part of the project the Task belongs to.

---

##### `task`<sup>Required</sup> <a name="task" id="projen.github.TaskWorkflowJob.Initializer.parameter.task"></a>

- *Type:* projen.Task

the main task that is run as part of this job.

---

##### `options`<sup>Required</sup> <a name="options" id="projen.github.TaskWorkflowJob.Initializer.parameter.options"></a>

- *Type:* <a href="#projen.github.TaskWorkflowJobOptions">TaskWorkflowJobOptions</a>

options to configure the TaskWorkflowJob.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.TaskWorkflowJob.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#projen.github.TaskWorkflowJob.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#projen.github.TaskWorkflowJob.postProjectCreation">postProjectCreation</a></code> | Called once, right after `postSynthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.TaskWorkflowJob.postSynthesize">postSynthesize</a></code> | Called after synthesis. |
| <code><a href="#projen.github.TaskWorkflowJob.preSynthesize">preSynthesize</a></code> | Called before synthesis. |
| <code><a href="#projen.github.TaskWorkflowJob.projectCreation">projectCreation</a></code> | Called once, right after `synthesize()`, only when the project is created for the first time. |
| <code><a href="#projen.github.TaskWorkflowJob.synthesize">synthesize</a></code> | Synthesizes files to the project output directory. |

---

##### `toString` <a name="toString" id="projen.github.TaskWorkflowJob.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="projen.github.TaskWorkflowJob.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="projen.github.TaskWorkflowJob.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `postProjectCreation` <a name="postProjectCreation" id="projen.github.TaskWorkflowJob.postProjectCreation"></a>

```typescript
public postProjectCreation(initProject: InitProject): void
```

Called once, right after `postSynthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
It is also skipped when post-synthesis steps are disabled, e.g. `--no-post` or `PROJEN_DISABLE_POST`.
Use it for one-off setup that can be turned off by the user, like running a task to give the user immediate
feedback on their new project. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.TaskWorkflowJob.postProjectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `postSynthesize` <a name="postSynthesize" id="projen.github.TaskWorkflowJob.postSynthesize"></a>

```typescript
public postSynthesize(): void
```

Called after synthesis.

Order is *not* guaranteed.

##### `preSynthesize` <a name="preSynthesize" id="projen.github.TaskWorkflowJob.preSynthesize"></a>

```typescript
public preSynthesize(): void
```

Called before synthesis.

##### `projectCreation` <a name="projectCreation" id="projen.github.TaskWorkflowJob.projectCreation"></a>

```typescript
public projectCreation(initProject: InitProject): void
```

Called once, right after `synthesize()`, only when the project is created for the first time.

It does not run on later `projen` invocations. It only fires for `projen new` (or `Projects.createProject`).
Use it for deterministic, one-off file generation. Order across components is not guaranteed.

###### `initProject`<sup>Required</sup> <a name="initProject" id="projen.github.TaskWorkflowJob.projectCreation.parameter.initProject"></a>

- *Type:* projen.InitProject

Details about how the project was created, e.g. its type and the original CLI args.

---

##### `synthesize` <a name="synthesize" id="projen.github.TaskWorkflowJob.synthesize"></a>

```typescript
public synthesize(): void
```

Synthesizes files to the project output directory.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.TaskWorkflowJob.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#projen.github.TaskWorkflowJob.isComponent">isComponent</a></code> | Test whether the given construct is a component. |

---

##### `isConstruct` <a name="isConstruct" id="projen.github.TaskWorkflowJob.isConstruct"></a>

```typescript
import { github } from 'projen'

github.TaskWorkflowJob.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="projen.github.TaskWorkflowJob.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isComponent` <a name="isComponent" id="projen.github.TaskWorkflowJob.isComponent"></a>

```typescript
import { github } from 'projen'

github.TaskWorkflowJob.isComponent(x: any)
```

Test whether the given construct is a component.

###### `x`<sup>Required</sup> <a name="x" id="projen.github.TaskWorkflowJob.isComponent.parameter.x"></a>

- *Type:* any

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.TaskWorkflowJob.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#projen.github.TaskWorkflowJob.property.project">project</a></code> | <code>projen.Project</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.permissions">permissions</a></code> | <code><a href="#projen.github.workflows.JobPermissions">JobPermissions</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.steps">steps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.concurrency">concurrency</a></code> | <code>any</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.container">container</a></code> | <code><a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.continueOnError">continueOnError</a></code> | <code>boolean</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.defaults">defaults</a></code> | <code><a href="#projen.github.workflows.JobDefaults">JobDefaults</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.environment">environment</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.if">if</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.needs">needs</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.outputs">outputs</a></code> | <code>{[ key: string ]: <a href="#projen.github.workflows.JobStepOutput">JobStepOutput</a>}</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.runsOn">runsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.services">services</a></code> | <code>{[ key: string ]: <a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a>}</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.strategy">strategy</a></code> | <code><a href="#projen.github.workflows.JobStrategy">JobStrategy</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.timeoutMinutes">timeoutMinutes</a></code> | <code>number</code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJob.property.tools">tools</a></code> | <code><a href="#projen.github.workflows.Tools">Tools</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="projen.github.TaskWorkflowJob.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `project`<sup>Required</sup> <a name="project" id="projen.github.TaskWorkflowJob.property.project"></a>

```typescript
public readonly project: Project;
```

- *Type:* projen.Project

---

##### `permissions`<sup>Required</sup> <a name="permissions" id="projen.github.TaskWorkflowJob.property.permissions"></a>

```typescript
public readonly permissions: JobPermissions;
```

- *Type:* <a href="#projen.github.workflows.JobPermissions">JobPermissions</a>

---

##### `steps`<sup>Required</sup> <a name="steps" id="projen.github.TaskWorkflowJob.property.steps"></a>

```typescript
public readonly steps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]

---

##### `concurrency`<sup>Optional</sup> <a name="concurrency" id="projen.github.TaskWorkflowJob.property.concurrency"></a>

```typescript
public readonly concurrency: any;
```

- *Type:* any

---

##### `container`<sup>Optional</sup> <a name="container" id="projen.github.TaskWorkflowJob.property.container"></a>

```typescript
public readonly container: ContainerOptions;
```

- *Type:* <a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a>

---

##### `continueOnError`<sup>Optional</sup> <a name="continueOnError" id="projen.github.TaskWorkflowJob.property.continueOnError"></a>

```typescript
public readonly continueOnError: boolean;
```

- *Type:* boolean

---

##### `defaults`<sup>Optional</sup> <a name="defaults" id="projen.github.TaskWorkflowJob.property.defaults"></a>

```typescript
public readonly defaults: JobDefaults;
```

- *Type:* <a href="#projen.github.workflows.JobDefaults">JobDefaults</a>

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.TaskWorkflowJob.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

---

##### `environment`<sup>Optional</sup> <a name="environment" id="projen.github.TaskWorkflowJob.property.environment"></a>

```typescript
public readonly environment: string;
```

- *Type:* string

---

##### `if`<sup>Optional</sup> <a name="if" id="projen.github.TaskWorkflowJob.property.if"></a>

```typescript
public readonly if: string;
```

- *Type:* string

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.TaskWorkflowJob.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `needs`<sup>Optional</sup> <a name="needs" id="projen.github.TaskWorkflowJob.property.needs"></a>

```typescript
public readonly needs: string[];
```

- *Type:* string[]

---

##### `outputs`<sup>Optional</sup> <a name="outputs" id="projen.github.TaskWorkflowJob.property.outputs"></a>

```typescript
public readonly outputs: {[ key: string ]: JobStepOutput};
```

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.JobStepOutput">JobStepOutput</a>}

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.TaskWorkflowJob.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.TaskWorkflowJob.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

---

##### `services`<sup>Optional</sup> <a name="services" id="projen.github.TaskWorkflowJob.property.services"></a>

```typescript
public readonly services: {[ key: string ]: ContainerOptions};
```

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a>}

---

##### `strategy`<sup>Optional</sup> <a name="strategy" id="projen.github.TaskWorkflowJob.property.strategy"></a>

```typescript
public readonly strategy: JobStrategy;
```

- *Type:* <a href="#projen.github.workflows.JobStrategy">JobStrategy</a>

---

##### `timeoutMinutes`<sup>Optional</sup> <a name="timeoutMinutes" id="projen.github.TaskWorkflowJob.property.timeoutMinutes"></a>

```typescript
public readonly timeoutMinutes: number;
```

- *Type:* number

---

##### `tools`<sup>Optional</sup> <a name="tools" id="projen.github.TaskWorkflowJob.property.tools"></a>

```typescript
public readonly tools: Tools;
```

- *Type:* <a href="#projen.github.workflows.Tools">Tools</a>

---


## Structs <a name="Structs" id="Structs"></a>

### AutoApproveOptions <a name="AutoApproveOptions" id="projen.github.AutoApproveOptions"></a>

Options for 'AutoApprove'.

#### Initializer <a name="Initializer" id="projen.github.AutoApproveOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const autoApproveOptions: github.AutoApproveOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoApproveOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.AutoApproveOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.AutoApproveOptions.property.allowedUsernames">allowedUsernames</a></code> | <code>string[]</code> | Only pull requests authored by these Github usernames will be auto-approved. |
| <code><a href="#projen.github.AutoApproveOptions.property.credentials">credentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | The credentials used to approve pull requests. |
| <code><a href="#projen.github.AutoApproveOptions.property.label">label</a></code> | <code>string</code> | Only pull requests with this label will be auto-approved. |
| <code><a href="#projen.github.AutoApproveOptions.property.secret">secret</a></code> | <code>string</code> | A GitHub secret name which contains a GitHub Access Token with write permissions for the `pull_request` scope. |
| <code><a href="#projen.github.AutoApproveOptions.property.sources">sources</a></code> | <code><a href="#projen.github.PullRequestSource">PullRequestSource</a>[]</code> | Only pull requests from one of these sources will be auto-approved. |

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.AutoApproveOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.AutoApproveOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### ~~`allowedUsernames`~~<sup>Optional</sup> <a name="allowedUsernames" id="projen.github.AutoApproveOptions.property.allowedUsernames"></a>

- *Deprecated:* Use `sources` with `PullRequestSource.fromUsers({ logins })` instead.

```typescript
public readonly allowedUsernames: string[];
```

- *Type:* string[]
- *Default:* ['github-actions[bot]']

Only pull requests authored by these Github usernames will be auto-approved.

An empty list approves pull requests from any user.

---

##### `credentials`<sup>Optional</sup> <a name="credentials" id="projen.github.AutoApproveOptions.property.credentials"></a>

```typescript
public readonly credentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>
- *Default:* the workflow's `GITHUB_TOKEN`

The credentials used to approve pull requests.

Github forbids an identity to approve its own pull request.
These credentials must belong to a different identity than the one creating the pull requests.
Use `environment` on the credentials to restrict which branches can access them.

---

##### `label`<sup>Optional</sup> <a name="label" id="projen.github.AutoApproveOptions.property.label"></a>

```typescript
public readonly label: string;
```

- *Type:* string
- *Default:* 'auto-approve'

Only pull requests with this label will be auto-approved.

This is required in addition to matching one of the `sources`.

---

##### ~~`secret`~~<sup>Optional</sup> <a name="secret" id="projen.github.AutoApproveOptions.property.secret"></a>

- *Deprecated:* Use `credentials` with `GithubCredentials.fromPersonalAccessToken({ secret })` instead.

```typescript
public readonly secret: string;
```

- *Type:* string
- *Default:* "GITHUB_TOKEN"

A GitHub secret name which contains a GitHub Access Token with write permissions for the `pull_request` scope.

This token is used to approve pull requests.

Github forbids an identity to approve its own pull request.
If your project produces automated pull requests using the Github default token -
{@link https://docs.github.com/en/actions/reference/authentication-in-a-workflow | `GITHUB_TOKEN`}
- that you would like auto approved, such as when using the `depsUpgrade` property in
`NodeProjectOptions`, then you must use a different token here.

---

##### `sources`<sup>Optional</sup> <a name="sources" id="projen.github.AutoApproveOptions.property.sources"></a>

```typescript
public readonly sources: PullRequestSource[];
```

- *Type:* <a href="#projen.github.PullRequestSource">PullRequestSource</a>[]
- *Default:* [PullRequestSource.fromUsers({ logins: ["github-actions[bot]"] })]

Only pull requests from one of these sources will be auto-approved.

Components that create pull requests can add more sources with `AutoApprove.addSource()`.
Providing sources, either here or with `addSource()`, replaces the default source.

---

### AutoMergeOptions <a name="AutoMergeOptions" id="projen.github.AutoMergeOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.AutoMergeOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const autoMergeOptions: github.AutoMergeOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoMergeOptions.property.approvedReviews">approvedReviews</a></code> | <code>number</code> | Number of approved code reviews. |
| <code><a href="#projen.github.AutoMergeOptions.property.blockingLabels">blockingLabels</a></code> | <code>string[]</code> | List of labels that will prevent auto-merging. |
| <code><a href="#projen.github.AutoMergeOptions.property.queueName">queueName</a></code> | <code>string</code> | Name of the mergify queue. |
| <code><a href="#projen.github.AutoMergeOptions.property.ruleName">ruleName</a></code> | <code>string</code> | Name of the mergify rule. |

---

##### `approvedReviews`<sup>Optional</sup> <a name="approvedReviews" id="projen.github.AutoMergeOptions.property.approvedReviews"></a>

```typescript
public readonly approvedReviews: number;
```

- *Type:* number
- *Default:* 1

Number of approved code reviews.

---

##### `blockingLabels`<sup>Optional</sup> <a name="blockingLabels" id="projen.github.AutoMergeOptions.property.blockingLabels"></a>

```typescript
public readonly blockingLabels: string[];
```

- *Type:* string[]
- *Default:* ['do-not-merge']

List of labels that will prevent auto-merging.

---

##### `queueName`<sup>Optional</sup> <a name="queueName" id="projen.github.AutoMergeOptions.property.queueName"></a>

```typescript
public readonly queueName: string;
```

- *Type:* string
- *Default:* 'default'

Name of the mergify queue.

---

##### `ruleName`<sup>Optional</sup> <a name="ruleName" id="projen.github.AutoMergeOptions.property.ruleName"></a>

```typescript
public readonly ruleName: string;
```

- *Type:* string
- *Default:* 'Automatic merge on approval and successful build'

Name of the mergify rule.

---

### AutoQueueOptions <a name="AutoQueueOptions" id="projen.github.AutoQueueOptions"></a>

Options for 'AutoQueue'.

#### Initializer <a name="Initializer" id="projen.github.AutoQueueOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const autoQueueOptions: github.AutoQueueOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.AutoQueueOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.AutoQueueOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.AutoQueueOptions.property.allowedUsernames">allowedUsernames</a></code> | <code>string[]</code> | Only pull requests authored by these Github usernames will have auto-queue enabled. |
| <code><a href="#projen.github.AutoQueueOptions.property.labels">labels</a></code> | <code>string[]</code> | Only pull requests with one of this labels will have auto-queue enabled. |
| <code><a href="#projen.github.AutoQueueOptions.property.mergeMethod">mergeMethod</a></code> | <code><a href="#projen.github.MergeMethod">MergeMethod</a></code> | The method used to add the PR to the merge queue Any branch protection rules must allow this merge method. |
| <code><a href="#projen.github.AutoQueueOptions.property.projenCredentials">projenCredentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | Choose a method for authenticating with GitHub to enable auto-queue on pull requests. |
| <code><a href="#projen.github.AutoQueueOptions.property.targetBranches">targetBranches</a></code> | <code>string[]</code> | The branch names that we should auto-queue for. |

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.AutoQueueOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.AutoQueueOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `allowedUsernames`<sup>Optional</sup> <a name="allowedUsernames" id="projen.github.AutoQueueOptions.property.allowedUsernames"></a>

```typescript
public readonly allowedUsernames: string[];
```

- *Type:* string[]
- *Default:* pull requests from all users are eligible for auto-queuing

Only pull requests authored by these Github usernames will have auto-queue enabled.

---

##### `labels`<sup>Optional</sup> <a name="labels" id="projen.github.AutoQueueOptions.property.labels"></a>

```typescript
public readonly labels: string[];
```

- *Type:* string[]
- *Default:* all pull requests are eligible for auto-queueing

Only pull requests with one of this labels will have auto-queue enabled.

---

##### `mergeMethod`<sup>Optional</sup> <a name="mergeMethod" id="projen.github.AutoQueueOptions.property.mergeMethod"></a>

```typescript
public readonly mergeMethod: MergeMethod;
```

- *Type:* <a href="#projen.github.MergeMethod">MergeMethod</a>
- *Default:* MergeMethod.SQUASH

The method used to add the PR to the merge queue Any branch protection rules must allow this merge method.

---

##### `projenCredentials`<sup>Optional</sup> <a name="projenCredentials" id="projen.github.AutoQueueOptions.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>
- *Default:* uses credentials from the GitHub component

Choose a method for authenticating with GitHub to enable auto-queue on pull requests.

The workflow cannot use a default github token. Queuing a PR
with the default token will not trigger any merge queue workflows,
which results in the PR just not getting merged at all.

> [https://projen.io/docs/integrations/github/](https://projen.io/docs/integrations/github/)

---

##### `targetBranches`<sup>Optional</sup> <a name="targetBranches" id="projen.github.AutoQueueOptions.property.targetBranches"></a>

```typescript
public readonly targetBranches: string[];
```

- *Type:* string[]
- *Default:* ['main']

The branch names that we should auto-queue for.

This set of branches should be a subset of `MergeQueueOptions.targetBranches`.

> [!IMPORTANT]
> Be sure not to enable `autoQueue` for branches that don't have branch rules
> with merge requirements set up, otherwise new PRs will be merged
> immediately after creating without a chance for review. Even worse, if you
> have any PRs that get merged without human review, like dependency upgrades,
> an attacker can have quickly automerge their own PR into the automerged
> dependency upgrade PR!

## Automatically merging a set of Stacked PRs

If you set this to `['main']` (the default) you can automatically merge a
set of Stacked PRs in the right order. It works like this:

- Create PR #1 from branch `a`, targeting `main`.
- Create PR #2 from branch `b`, targeting branch `a`.
- Create PR #3 from branch `c`, targeting branch `b`.

Initially, PR #1 will be set to auto-merge, PRs #2 and #3 will not.

Once PR #1 passes all of its requirements it will merge. That will delete
branch `a` and change  the target branch of PR #2 change to `main`. At that
point, auto-queueing will switch on for PR #2 and it gets merged, etc.

> [!IMPORTANT]
> This component will never disable AutoMerge, only enable it. So if a PR is
> initially targeted at one of the branches in this list, and then
> subsequently retargeted to another branch, *AutoMerge is not
> automatically turned off*.

---

### CheckoutOptions <a name="CheckoutOptions" id="projen.github.CheckoutOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.CheckoutOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const checkoutOptions: github.CheckoutOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.CheckoutOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Sets environment variables for steps to use in the runner environment. |
| <code><a href="#projen.github.CheckoutOptions.property.id">id</a></code> | <code>string</code> | A unique identifier for the step. |
| <code><a href="#projen.github.CheckoutOptions.property.if">if</a></code> | <code>string</code> | You can use the if conditional to prevent a job from running unless a condition is met. |
| <code><a href="#projen.github.CheckoutOptions.property.name">name</a></code> | <code>string</code> | A name for your step to display on GitHub. |
| <code><a href="#projen.github.CheckoutOptions.property.shell">shell</a></code> | <code>string</code> | Overrides the default shell settings in the runner's operating system and the job's default. |
| <code><a href="#projen.github.CheckoutOptions.property.workingDirectory">workingDirectory</a></code> | <code>string</code> | Specifies a working directory for a step. |
| <code><a href="#projen.github.CheckoutOptions.property.background">background</a></code> | <code>boolean</code> | Runs a step asynchronously so the job continues to the next step without waiting for it to finish. |
| <code><a href="#projen.github.CheckoutOptions.property.cancel">cancel</a></code> | <code>string</code> | Gracefully terminates a running background step, referenced by its `id`. |
| <code><a href="#projen.github.CheckoutOptions.property.continueOnError">continueOnError</a></code> | <code>boolean</code> | Prevents a job from failing when a step fails. |
| <code><a href="#projen.github.CheckoutOptions.property.parallel">parallel</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Runs a group of steps concurrently, then waits for all of them to finish before continuing. |
| <code><a href="#projen.github.CheckoutOptions.property.timeoutMinutes">timeoutMinutes</a></code> | <code>number</code> | The maximum number of minutes to run the step before killing the process. |
| <code><a href="#projen.github.CheckoutOptions.property.wait">wait</a></code> | <code>string[]</code> | Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for. |
| <code><a href="#projen.github.CheckoutOptions.property.waitAll">waitAll</a></code> | <code>boolean</code> | Pauses the job until all active background steps complete. |
| <code><a href="#projen.github.CheckoutOptions.property.with">with</a></code> | <code><a href="#projen.github.CheckoutWith">CheckoutWith</a></code> | Options for `checkout`. |

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.CheckoutOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Sets environment variables for steps to use in the runner environment.

You can also set environment variables for the entire workflow or a job.

---

##### `id`<sup>Optional</sup> <a name="id" id="projen.github.CheckoutOptions.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

A unique identifier for the step.

You can use the id to reference the
step in contexts.

---

##### `if`<sup>Optional</sup> <a name="if" id="projen.github.CheckoutOptions.property.if"></a>

```typescript
public readonly if: string;
```

- *Type:* string

You can use the if conditional to prevent a job from running unless a condition is met.

You can use any supported context and expression to
create a conditional.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.CheckoutOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

A name for your step to display on GitHub.

---

##### `shell`<sup>Optional</sup> <a name="shell" id="projen.github.CheckoutOptions.property.shell"></a>

```typescript
public readonly shell: string;
```

- *Type:* string

Overrides the default shell settings in the runner's operating system and the job's default.

Refer to GitHub documentation for allowed values.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell)

---

##### `workingDirectory`<sup>Optional</sup> <a name="workingDirectory" id="projen.github.CheckoutOptions.property.workingDirectory"></a>

```typescript
public readonly workingDirectory: string;
```

- *Type:* string

Specifies a working directory for a step.

Overrides a job's working directory.

---

##### `background`<sup>Optional</sup> <a name="background" id="projen.github.CheckoutOptions.property.background"></a>

```typescript
public readonly background: boolean;
```

- *Type:* boolean

Runs a step asynchronously so the job continues to the next step without waiting for it to finish.

Use for long-running processes, such as
databases, servers, or monitoring tasks, that need to run alongside other
steps.

Synchronize with background steps later using `wait` or `waitAll`, or
stop them with `cancel`. Give the step an `id` so it can be referenced.

A maximum of 10 background steps can run concurrently in a single job;
additional background steps are queued until a slot is free.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground)

---

##### `cancel`<sup>Optional</sup> <a name="cancel" id="projen.github.CheckoutOptions.property.cancel"></a>

```typescript
public readonly cancel: string;
```

- *Type:* string

Gracefully terminates a running background step, referenced by its `id`.

The runner sends the step's process a termination signal (SIGTERM) so it
can clean up, and forcibly stops it (SIGKILL) if it does not exit within
a short grace period.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel)

---

##### `continueOnError`<sup>Optional</sup> <a name="continueOnError" id="projen.github.CheckoutOptions.property.continueOnError"></a>

```typescript
public readonly continueOnError: boolean;
```

- *Type:* boolean

Prevents a job from failing when a step fails.

Set to true to allow a job
to pass when this step fails.

---

##### `parallel`<sup>Optional</sup> <a name="parallel" id="projen.github.CheckoutOptions.property.parallel"></a>

```typescript
public readonly parallel: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]

Runs a group of steps concurrently, then waits for all of them to finish before continuing.

This is shorthand for declaring each step with
`background: true` followed by a `wait` step.

Use this when you have a self-contained group of independent steps that
can all run at the same time and don't need to be referenced
individually. Use `background` instead when you need finer control, such
as starting a long-running process that stays up while later steps run.

Each step in the group is subject to the same 10-step concurrency limit
as other background steps. Cannot be used inside a composite action.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel)

---

##### `timeoutMinutes`<sup>Optional</sup> <a name="timeoutMinutes" id="projen.github.CheckoutOptions.property.timeoutMinutes"></a>

```typescript
public readonly timeoutMinutes: number;
```

- *Type:* number

The maximum number of minutes to run the step before killing the process.

---

##### `wait`<sup>Optional</sup> <a name="wait" id="projen.github.CheckoutOptions.property.wait"></a>

```typescript
public readonly wait: string[];
```

- *Type:* string[]

Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for.

This step performs no work itself; it only blocks until the referenced
background steps finish. If a referenced background step failed, the
`wait` step fails too.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait)

---

##### `waitAll`<sup>Optional</sup> <a name="waitAll" id="projen.github.CheckoutOptions.property.waitAll"></a>

```typescript
public readonly waitAll: boolean;
```

- *Type:* boolean

Pauses the job until all active background steps complete.

Fails if any
of the background steps it waits on failed, unless `continueOnError` is
set on this step.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all)

---

##### `with`<sup>Optional</sup> <a name="with" id="projen.github.CheckoutOptions.property.with"></a>

```typescript
public readonly with: CheckoutWith;
```

- *Type:* <a href="#projen.github.CheckoutWith">CheckoutWith</a>

Options for `checkout`.

---

### CheckoutWith <a name="CheckoutWith" id="projen.github.CheckoutWith"></a>

Options for `checkout`.

#### Initializer <a name="Initializer" id="projen.github.CheckoutWith.Initializer"></a>

```typescript
import { github } from 'projen'

const checkoutWith: github.CheckoutWith = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.CheckoutWith.property.allowUnsafePrCheckout">allowUnsafePrCheckout</a></code> | <code>boolean</code> | Allow checking out code from a fork pull request in a `workflow_run` workflow. |
| <code><a href="#projen.github.CheckoutWith.property.fetchDepth">fetchDepth</a></code> | <code>number</code> | Number of commits to fetch. |
| <code><a href="#projen.github.CheckoutWith.property.lfs">lfs</a></code> | <code>boolean</code> | Whether LFS is enabled for the GitHub repository. |
| <code><a href="#projen.github.CheckoutWith.property.path">path</a></code> | <code>string</code> | Relative path under $GITHUB_WORKSPACE to place the repository. |
| <code><a href="#projen.github.CheckoutWith.property.ref">ref</a></code> | <code>string</code> | Branch or tag name. |
| <code><a href="#projen.github.CheckoutWith.property.repository">repository</a></code> | <code>string</code> | The repository (owner/repo) to use. |
| <code><a href="#projen.github.CheckoutWith.property.submodules">submodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether to checkout Git submodules. |
| <code><a href="#projen.github.CheckoutWith.property.token">token</a></code> | <code>string</code> | A GitHub token to use when checking out the repository. |

---

##### `allowUnsafePrCheckout`<sup>Optional</sup> <a name="allowUnsafePrCheckout" id="projen.github.CheckoutWith.property.allowUnsafePrCheckout"></a>

```typescript
public readonly allowUnsafePrCheckout: boolean;
```

- *Type:* boolean
- *Default:* false

Allow checking out code from a fork pull request in a `workflow_run` workflow.

Only enable this if the workflow never executes the checked out code.

---

##### `fetchDepth`<sup>Optional</sup> <a name="fetchDepth" id="projen.github.CheckoutWith.property.fetchDepth"></a>

```typescript
public readonly fetchDepth: number;
```

- *Type:* number
- *Default:* 1

Number of commits to fetch.

0 indicates all history for all branches and tags.

---

##### `lfs`<sup>Optional</sup> <a name="lfs" id="projen.github.CheckoutWith.property.lfs"></a>

```typescript
public readonly lfs: boolean;
```

- *Type:* boolean
- *Default:* false

Whether LFS is enabled for the GitHub repository.

---

##### `path`<sup>Optional</sup> <a name="path" id="projen.github.CheckoutWith.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string
- *Default:* $GITHUB_WORKSPACE

Relative path under $GITHUB_WORKSPACE to place the repository.

---

##### `ref`<sup>Optional</sup> <a name="ref" id="projen.github.CheckoutWith.property.ref"></a>

```typescript
public readonly ref: string;
```

- *Type:* string
- *Default:* the default branch is implicitly used

Branch or tag name.

---

##### `repository`<sup>Optional</sup> <a name="repository" id="projen.github.CheckoutWith.property.repository"></a>

```typescript
public readonly repository: string;
```

- *Type:* string
- *Default:* the default repository is implicitly used

The repository (owner/repo) to use.

---

##### `submodules`<sup>Optional</sup> <a name="submodules" id="projen.github.CheckoutWith.property.submodules"></a>

```typescript
public readonly submodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>
- *Default:* CheckoutSubmodules.DISABLED

Whether to checkout Git submodules.

---

##### `token`<sup>Optional</sup> <a name="token" id="projen.github.CheckoutWith.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string
- *Default:* the default GITHUB_TOKEN is implicitly used

A GitHub token to use when checking out the repository.

If the intent is to push changes back to the branch, then you must use a
PAT with `repo` (and possibly `workflows`) permissions.

---

### CheckoutWithPatchOptions <a name="CheckoutWithPatchOptions" id="projen.github.CheckoutWithPatchOptions"></a>

Options for `checkoutWithPatch`.

#### Initializer <a name="Initializer" id="projen.github.CheckoutWithPatchOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const checkoutWithPatchOptions: github.CheckoutWithPatchOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.allowUnsafePrCheckout">allowUnsafePrCheckout</a></code> | <code>boolean</code> | Allow checking out code from a fork pull request in a `workflow_run` workflow. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.fetchDepth">fetchDepth</a></code> | <code>number</code> | Number of commits to fetch. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.lfs">lfs</a></code> | <code>boolean</code> | Whether LFS is enabled for the GitHub repository. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.path">path</a></code> | <code>string</code> | Relative path under $GITHUB_WORKSPACE to place the repository. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.ref">ref</a></code> | <code>string</code> | Branch or tag name. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.repository">repository</a></code> | <code>string</code> | The repository (owner/repo) to use. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.submodules">submodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether to checkout Git submodules. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.token">token</a></code> | <code>string</code> | A GitHub token to use when checking out the repository. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.artifactName">artifactName</a></code> | <code>string</code> | The name of the patch artifact to download. |
| <code><a href="#projen.github.CheckoutWithPatchOptions.property.patchFile">patchFile</a></code> | <code>string</code> | The name of the patch file inside the downloaded artifact. |

---

##### `allowUnsafePrCheckout`<sup>Optional</sup> <a name="allowUnsafePrCheckout" id="projen.github.CheckoutWithPatchOptions.property.allowUnsafePrCheckout"></a>

```typescript
public readonly allowUnsafePrCheckout: boolean;
```

- *Type:* boolean
- *Default:* false

Allow checking out code from a fork pull request in a `workflow_run` workflow.

Only enable this if the workflow never executes the checked out code.

---

##### `fetchDepth`<sup>Optional</sup> <a name="fetchDepth" id="projen.github.CheckoutWithPatchOptions.property.fetchDepth"></a>

```typescript
public readonly fetchDepth: number;
```

- *Type:* number
- *Default:* 1

Number of commits to fetch.

0 indicates all history for all branches and tags.

---

##### `lfs`<sup>Optional</sup> <a name="lfs" id="projen.github.CheckoutWithPatchOptions.property.lfs"></a>

```typescript
public readonly lfs: boolean;
```

- *Type:* boolean
- *Default:* false

Whether LFS is enabled for the GitHub repository.

---

##### `path`<sup>Optional</sup> <a name="path" id="projen.github.CheckoutWithPatchOptions.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string
- *Default:* $GITHUB_WORKSPACE

Relative path under $GITHUB_WORKSPACE to place the repository.

---

##### `ref`<sup>Optional</sup> <a name="ref" id="projen.github.CheckoutWithPatchOptions.property.ref"></a>

```typescript
public readonly ref: string;
```

- *Type:* string
- *Default:* the default branch is implicitly used

Branch or tag name.

---

##### `repository`<sup>Optional</sup> <a name="repository" id="projen.github.CheckoutWithPatchOptions.property.repository"></a>

```typescript
public readonly repository: string;
```

- *Type:* string
- *Default:* the default repository is implicitly used

The repository (owner/repo) to use.

---

##### `submodules`<sup>Optional</sup> <a name="submodules" id="projen.github.CheckoutWithPatchOptions.property.submodules"></a>

```typescript
public readonly submodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>
- *Default:* CheckoutSubmodules.DISABLED

Whether to checkout Git submodules.

---

##### `token`<sup>Optional</sup> <a name="token" id="projen.github.CheckoutWithPatchOptions.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string
- *Default:* the default GITHUB_TOKEN is implicitly used

A GitHub token to use when checking out the repository.

If the intent is to push changes back to the branch, then you must use a
PAT with `repo` (and possibly `workflows`) permissions.

---

##### `artifactName`<sup>Optional</sup> <a name="artifactName" id="projen.github.CheckoutWithPatchOptions.property.artifactName"></a>

```typescript
public readonly artifactName: string;
```

- *Type:* string
- *Default:* the patch file name

The name of the patch artifact to download.

---

##### `patchFile`<sup>Optional</sup> <a name="patchFile" id="projen.github.CheckoutWithPatchOptions.property.patchFile"></a>

```typescript
public readonly patchFile: string;
```

- *Type:* string
- *Default:* "repo.patch"

The name of the patch file inside the downloaded artifact.

---

### ConcurrencyOptions <a name="ConcurrencyOptions" id="projen.github.ConcurrencyOptions"></a>

Options for `concurrency`.

#### Initializer <a name="Initializer" id="projen.github.ConcurrencyOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const concurrencyOptions: github.ConcurrencyOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.ConcurrencyOptions.property.cancelInProgress">cancelInProgress</a></code> | <code>boolean</code> | When a workflow is triggered while another one (in the same group) is running, should GitHub cancel the running workflow? |
| <code><a href="#projen.github.ConcurrencyOptions.property.group">group</a></code> | <code>string</code> | Concurrency group controls which workflow runs will share the same concurrency limit. |

---

##### `cancelInProgress`<sup>Optional</sup> <a name="cancelInProgress" id="projen.github.ConcurrencyOptions.property.cancelInProgress"></a>

```typescript
public readonly cancelInProgress: boolean;
```

- *Type:* boolean
- *Default:* false

When a workflow is triggered while another one (in the same group) is running, should GitHub cancel the running workflow?

---

##### `group`<sup>Optional</sup> <a name="group" id="projen.github.ConcurrencyOptions.property.group"></a>

```typescript
public readonly group: string;
```

- *Type:* string
- *Default:* ${{ github.workflow }}

Concurrency group controls which workflow runs will share the same concurrency limit.

For example, if you specify `${{ github.workflow }}-${{ github.ref }}`, workflow runs triggered
on the same branch cannot run concurrently, but workflows runs triggered on different branches can.

> [https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/using-concurrency#example-concurrency-groups](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/using-concurrency#example-concurrency-groups)

---

### ContributorStatementOptions <a name="ContributorStatementOptions" id="projen.github.ContributorStatementOptions"></a>

Options for requiring a contributor statement on Pull Requests.

#### Initializer <a name="Initializer" id="projen.github.ContributorStatementOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const contributorStatementOptions: github.ContributorStatementOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.ContributorStatementOptions.property.exemptLabels">exemptLabels</a></code> | <code>string[]</code> | Pull requests with one of these labels are exempted from a contributor statement. |
| <code><a href="#projen.github.ContributorStatementOptions.property.exemptUsers">exemptUsers</a></code> | <code>string[]</code> | Pull requests from these GitHub users are exempted from a contributor statement. |

---

##### `exemptLabels`<sup>Optional</sup> <a name="exemptLabels" id="projen.github.ContributorStatementOptions.property.exemptLabels"></a>

```typescript
public readonly exemptLabels: string[];
```

- *Type:* string[]
- *Default:* no labels are excluded

Pull requests with one of these labels are exempted from a contributor statement.

---

##### `exemptUsers`<sup>Optional</sup> <a name="exemptUsers" id="projen.github.ContributorStatementOptions.property.exemptUsers"></a>

```typescript
public readonly exemptUsers: string[];
```

- *Type:* string[]
- *Default:* no users are exempted

Pull requests from these GitHub users are exempted from a contributor statement.

---

### CreatePullRequestOptions <a name="CreatePullRequestOptions" id="projen.github.CreatePullRequestOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.CreatePullRequestOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const createPullRequestOptions: github.CreatePullRequestOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.CreatePullRequestOptions.property.pullRequestDescription">pullRequestDescription</a></code> | <code>string</code> | Description added to the pull request. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.pullRequestTitle">pullRequestTitle</a></code> | <code>string</code> | The full title used to create the pull request. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.workflowName">workflowName</a></code> | <code>string</code> | The name of the workflow that will create the PR. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.addPaths">addPaths</a></code> | <code>string[]</code> | Paths to add to the commit, mapping to the action's `add-paths` input. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.assignees">assignees</a></code> | <code>string[]</code> | Assignees to add on the PR. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.baseBranch">baseBranch</a></code> | <code>string</code> | Sets the pull request base branch. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.branchName">branchName</a></code> | <code>string</code> | The pull request branch name. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.credentials">credentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | The job credentials used to create the pull request. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.deleteBranch">deleteBranch</a></code> | <code>boolean</code> | Whether to delete the pull request branch when the pull request is closed, mapping to the action's `delete-branch` input. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.gitIdentity">gitIdentity</a></code> | <code><a href="#projen.github.GitIdentity">GitIdentity</a></code> | The git identity used to create the commit. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.labels">labels</a></code> | <code>string[]</code> | Labels to apply on the PR. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.signoff">signoff</a></code> | <code>boolean</code> | Add Signed-off-by line by the committer at the end of the commit log message. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.stepId">stepId</a></code> | <code>string</code> | The step ID which produces the output which indicates if a patch was created. |
| <code><a href="#projen.github.CreatePullRequestOptions.property.stepName">stepName</a></code> | <code>string</code> | The name of the step displayed on GitHub. |

---

##### `pullRequestDescription`<sup>Required</sup> <a name="pullRequestDescription" id="projen.github.CreatePullRequestOptions.property.pullRequestDescription"></a>

```typescript
public readonly pullRequestDescription: string;
```

- *Type:* string

Description added to the pull request.

Providence information are automatically added.

---

##### `pullRequestTitle`<sup>Required</sup> <a name="pullRequestTitle" id="projen.github.CreatePullRequestOptions.property.pullRequestTitle"></a>

```typescript
public readonly pullRequestTitle: string;
```

- *Type:* string

The full title used to create the pull request.

If PR titles are validated in this repo, the title should comply with the respective rules.

---

##### `workflowName`<sup>Required</sup> <a name="workflowName" id="projen.github.CreatePullRequestOptions.property.workflowName"></a>

```typescript
public readonly workflowName: string;
```

- *Type:* string

The name of the workflow that will create the PR.

---

##### `addPaths`<sup>Optional</sup> <a name="addPaths" id="projen.github.CreatePullRequestOptions.property.addPaths"></a>

```typescript
public readonly addPaths: string[];
```

- *Type:* string[]
- *Default:* all paths

Paths to add to the commit, mapping to the action's `add-paths` input.

---

##### `assignees`<sup>Optional</sup> <a name="assignees" id="projen.github.CreatePullRequestOptions.property.assignees"></a>

```typescript
public readonly assignees: string[];
```

- *Type:* string[]
- *Default:* no assignees

Assignees to add on the PR.

---

##### `baseBranch`<sup>Optional</sup> <a name="baseBranch" id="projen.github.CreatePullRequestOptions.property.baseBranch"></a>

```typescript
public readonly baseBranch: string;
```

- *Type:* string
- *Default:* The branch checked out in the workflow.

Sets the pull request base branch.

---

##### `branchName`<sup>Optional</sup> <a name="branchName" id="projen.github.CreatePullRequestOptions.property.branchName"></a>

```typescript
public readonly branchName: string;
```

- *Type:* string
- *Default:* `github-actions/${options.workflowName}`

The pull request branch name.

---

##### `credentials`<sup>Optional</sup> <a name="credentials" id="projen.github.CreatePullRequestOptions.property.credentials"></a>

```typescript
public readonly credentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>

The job credentials used to create the pull request.

Provided credentials must have permissions to create a pull request on the repository.

---

##### `deleteBranch`<sup>Optional</sup> <a name="deleteBranch" id="projen.github.CreatePullRequestOptions.property.deleteBranch"></a>

```typescript
public readonly deleteBranch: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to delete the pull request branch when the pull request is closed, mapping to the action's `delete-branch` input.

---

##### `gitIdentity`<sup>Optional</sup> <a name="gitIdentity" id="projen.github.CreatePullRequestOptions.property.gitIdentity"></a>

```typescript
public readonly gitIdentity: GitIdentity;
```

- *Type:* <a href="#projen.github.GitIdentity">GitIdentity</a>
- *Default:* default GitHub Actions user

The git identity used to create the commit.

---

##### `labels`<sup>Optional</sup> <a name="labels" id="projen.github.CreatePullRequestOptions.property.labels"></a>

```typescript
public readonly labels: string[];
```

- *Type:* string[]
- *Default:* no labels.

Labels to apply on the PR.

---

##### `signoff`<sup>Optional</sup> <a name="signoff" id="projen.github.CreatePullRequestOptions.property.signoff"></a>

```typescript
public readonly signoff: boolean;
```

- *Type:* boolean
- *Default:* true

Add Signed-off-by line by the committer at the end of the commit log message.

---

##### `stepId`<sup>Optional</sup> <a name="stepId" id="projen.github.CreatePullRequestOptions.property.stepId"></a>

```typescript
public readonly stepId: string;
```

- *Type:* string
- *Default:* "create_pr"

The step ID which produces the output which indicates if a patch was created.

---

##### `stepName`<sup>Optional</sup> <a name="stepName" id="projen.github.CreatePullRequestOptions.property.stepName"></a>

```typescript
public readonly stepName: string;
```

- *Type:* string
- *Default:* "Create Pull Request"

The name of the step displayed on GitHub.

---

### DependabotAllow <a name="DependabotAllow" id="projen.github.DependabotAllow"></a>

You can use the `allow` option to customize which dependencies are updated.

The allow option supports the following options.

#### Initializer <a name="Initializer" id="projen.github.DependabotAllow.Initializer"></a>

```typescript
import { github } from 'projen'

const dependabotAllow: github.DependabotAllow = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependabotAllow.property.dependencyName">dependencyName</a></code> | <code>string</code> | Use to allow updates for dependencies with matching names, optionally using `*` to match zero or more characters. |

---

##### `dependencyName`<sup>Required</sup> <a name="dependencyName" id="projen.github.DependabotAllow.property.dependencyName"></a>

```typescript
public readonly dependencyName: string;
```

- *Type:* string

Use to allow updates for dependencies with matching names, optionally using `*` to match zero or more characters.

For Java dependencies, the format of the dependency-name attribute is:
`groupId:artifactId`, for example: `org.kohsuke:github-api`.

---

### DependabotCooldown <a name="DependabotCooldown" id="projen.github.DependabotCooldown"></a>

Defines a cooldown period for dependency version updates.

> [https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown-](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown-)

#### Initializer <a name="Initializer" id="projen.github.DependabotCooldown.Initializer"></a>

```typescript
import { github } from 'projen'

const dependabotCooldown: github.DependabotCooldown = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependabotCooldown.property.defaultDays">defaultDays</a></code> | <code>number</code> | Default cooldown period (in days) for all dependencies without specific semver rules. |
| <code><a href="#projen.github.DependabotCooldown.property.exclude">exclude</a></code> | <code>string[]</code> | List of dependencies excluded from cooldown. |
| <code><a href="#projen.github.DependabotCooldown.property.include">include</a></code> | <code>string[]</code> | List of dependencies to apply cooldown to. |
| <code><a href="#projen.github.DependabotCooldown.property.semverMajorDays">semverMajorDays</a></code> | <code>number</code> | Cooldown period (in days) for major version updates. |
| <code><a href="#projen.github.DependabotCooldown.property.semverMinorDays">semverMinorDays</a></code> | <code>number</code> | Cooldown period (in days) for minor version updates. |
| <code><a href="#projen.github.DependabotCooldown.property.semverPatchDays">semverPatchDays</a></code> | <code>number</code> | Cooldown period (in days) for patch version updates. |

---

##### `defaultDays`<sup>Optional</sup> <a name="defaultDays" id="projen.github.DependabotCooldown.property.defaultDays"></a>

```typescript
public readonly defaultDays: number;
```

- *Type:* number
- *Default:* no default cooldown

Default cooldown period (in days) for all dependencies without specific semver rules.

---

##### `exclude`<sup>Optional</sup> <a name="exclude" id="projen.github.DependabotCooldown.property.exclude"></a>

```typescript
public readonly exclude: string[];
```

- *Type:* string[]
- *Default:* no exclusions

List of dependencies excluded from cooldown.

Supports wildcards.
Takes precedence over `include`.

---

##### `include`<sup>Optional</sup> <a name="include" id="projen.github.DependabotCooldown.property.include"></a>

```typescript
public readonly include: string[];
```

- *Type:* string[]
- *Default:* all dependencies

List of dependencies to apply cooldown to.

Supports wildcards.

---

##### `semverMajorDays`<sup>Optional</sup> <a name="semverMajorDays" id="projen.github.DependabotCooldown.property.semverMajorDays"></a>

```typescript
public readonly semverMajorDays: number;
```

- *Type:* number
- *Default:* uses defaultDays

Cooldown period (in days) for major version updates.

---

##### `semverMinorDays`<sup>Optional</sup> <a name="semverMinorDays" id="projen.github.DependabotCooldown.property.semverMinorDays"></a>

```typescript
public readonly semverMinorDays: number;
```

- *Type:* number
- *Default:* uses defaultDays

Cooldown period (in days) for minor version updates.

---

##### `semverPatchDays`<sup>Optional</sup> <a name="semverPatchDays" id="projen.github.DependabotCooldown.property.semverPatchDays"></a>

```typescript
public readonly semverPatchDays: number;
```

- *Type:* number
- *Default:* uses defaultDays

Cooldown period (in days) for patch version updates.

---

### DependabotGroup <a name="DependabotGroup" id="projen.github.DependabotGroup"></a>

Defines a single group for dependency updates.

> [https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference#groups--](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference#groups--)

#### Initializer <a name="Initializer" id="projen.github.DependabotGroup.Initializer"></a>

```typescript
import { github } from 'projen'

const dependabotGroup: github.DependabotGroup = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependabotGroup.property.patterns">patterns</a></code> | <code>string[]</code> | Define a list of strings (with or without wildcards) that will match package names to form this dependency group. |
| <code><a href="#projen.github.DependabotGroup.property.appliesTo">appliesTo</a></code> | <code><a href="#projen.github.DependabotGroupAppliesTo">DependabotGroupAppliesTo</a></code> | Specify which type of update the group applies to. |
| <code><a href="#projen.github.DependabotGroup.property.dependencyType">dependencyType</a></code> | <code><a href="#projen.github.DependabotGroupDependencyType">DependabotGroupDependencyType</a></code> | Limit the group to a type of dependency. |
| <code><a href="#projen.github.DependabotGroup.property.excludePatterns">excludePatterns</a></code> | <code>string[]</code> | Optionally you can use this to exclude certain dependencies from the group. |
| <code><a href="#projen.github.DependabotGroup.property.updateTypes">updateTypes</a></code> | <code><a href="#projen.github.DependabotGroupUpdateType">DependabotGroupUpdateType</a>[]</code> | Limit the group to one or more semantic versioning levels. |

---

##### `patterns`<sup>Required</sup> <a name="patterns" id="projen.github.DependabotGroup.property.patterns"></a>

```typescript
public readonly patterns: string[];
```

- *Type:* string[]

Define a list of strings (with or without wildcards) that will match package names to form this dependency group.

---

##### `appliesTo`<sup>Optional</sup> <a name="appliesTo" id="projen.github.DependabotGroup.property.appliesTo"></a>

```typescript
public readonly appliesTo: DependabotGroupAppliesTo;
```

- *Type:* <a href="#projen.github.DependabotGroupAppliesTo">DependabotGroupAppliesTo</a>
- *Default:* version updates

Specify which type of update the group applies to.

---

##### `dependencyType`<sup>Optional</sup> <a name="dependencyType" id="projen.github.DependabotGroup.property.dependencyType"></a>

```typescript
public readonly dependencyType: DependabotGroupDependencyType;
```

- *Type:* <a href="#projen.github.DependabotGroupDependencyType">DependabotGroupDependencyType</a>
- *Default:* all types of dependencies

Limit the group to a type of dependency.

> [https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference#dependency-type-groups](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference#dependency-type-groups)

---

##### `excludePatterns`<sup>Optional</sup> <a name="excludePatterns" id="projen.github.DependabotGroup.property.excludePatterns"></a>

```typescript
public readonly excludePatterns: string[];
```

- *Type:* string[]

Optionally you can use this to exclude certain dependencies from the group.

---

##### `updateTypes`<sup>Optional</sup> <a name="updateTypes" id="projen.github.DependabotGroup.property.updateTypes"></a>

```typescript
public readonly updateTypes: DependabotGroupUpdateType[];
```

- *Type:* <a href="#projen.github.DependabotGroupUpdateType">DependabotGroupUpdateType</a>[]
- *Default:* all semantic versioning levels

Limit the group to one or more semantic versioning levels.

If specified, must contain at least one element and elements must be unique.

> [https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference#update-types-groups](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference#update-types-groups)

---

### DependabotIgnore <a name="DependabotIgnore" id="projen.github.DependabotIgnore"></a>

You can use the `ignore` option to customize which dependencies are updated.

The ignore option supports the following options.

#### Initializer <a name="Initializer" id="projen.github.DependabotIgnore.Initializer"></a>

```typescript
import { github } from 'projen'

const dependabotIgnore: github.DependabotIgnore = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependabotIgnore.property.dependencyName">dependencyName</a></code> | <code>string</code> | Use to ignore updates for dependencies with matching names, optionally using `*` to match zero or more characters. |
| <code><a href="#projen.github.DependabotIgnore.property.versions">versions</a></code> | <code>string[]</code> | Use to ignore specific versions or ranges of versions. |

---

##### `dependencyName`<sup>Required</sup> <a name="dependencyName" id="projen.github.DependabotIgnore.property.dependencyName"></a>

```typescript
public readonly dependencyName: string;
```

- *Type:* string

Use to ignore updates for dependencies with matching names, optionally using `*` to match zero or more characters.

For Java dependencies, the format of the dependency-name attribute is:
`groupId:artifactId`, for example: `org.kohsuke:github-api`.

---

##### `versions`<sup>Optional</sup> <a name="versions" id="projen.github.DependabotIgnore.property.versions"></a>

```typescript
public readonly versions: string[];
```

- *Type:* string[]

Use to ignore specific versions or ranges of versions.

If you want to
define a range, use the standard pattern for the package manager (for
example: `^1.0.0` for npm, or `~> 2.0` for Bundler).

---

### DependabotOptions <a name="DependabotOptions" id="projen.github.DependabotOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.DependabotOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const dependabotOptions: github.DependabotOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependabotOptions.property.allow">allow</a></code> | <code><a href="#projen.github.DependabotAllow">DependabotAllow</a>[]</code> | https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#allow. |
| <code><a href="#projen.github.DependabotOptions.property.assignees">assignees</a></code> | <code>string[]</code> | Specify individual assignees or teams of assignees for all pull requests raised for a package manager. |
| <code><a href="#projen.github.DependabotOptions.property.cooldown">cooldown</a></code> | <code><a href="#projen.github.DependabotCooldown">DependabotCooldown</a></code> | Defines a cooldown period for dependency version updates. |
| <code><a href="#projen.github.DependabotOptions.property.groups">groups</a></code> | <code>{[ key: string ]: <a href="#projen.github.DependabotGroup">DependabotGroup</a>}</code> | https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#groups. |
| <code><a href="#projen.github.DependabotOptions.property.ignore">ignore</a></code> | <code><a href="#projen.github.DependabotIgnore">DependabotIgnore</a>[]</code> | You can use the `ignore` option to customize which dependencies are updated. |
| <code><a href="#projen.github.DependabotOptions.property.ignoreProjen">ignoreProjen</a></code> | <code>boolean</code> | Ignores updates to `projen`. |
| <code><a href="#projen.github.DependabotOptions.property.labels">labels</a></code> | <code>string[]</code> | List of labels to apply to the created PR's. |
| <code><a href="#projen.github.DependabotOptions.property.openPullRequestsLimit">openPullRequestsLimit</a></code> | <code>number</code> | Sets the maximum of pull requests Dependabot opens for version updates. |
| <code><a href="#projen.github.DependabotOptions.property.registries">registries</a></code> | <code>{[ key: string ]: <a href="#projen.github.DependabotRegistry">DependabotRegistry</a>}</code> | Map of package registries to use. |
| <code><a href="#projen.github.DependabotOptions.property.reviewers">reviewers</a></code> | <code>string[]</code> | Specify individual reviewers or teams of reviewers for all pull requests raised for a package manager. |
| <code><a href="#projen.github.DependabotOptions.property.scheduleInterval">scheduleInterval</a></code> | <code><a href="#projen.github.DependabotScheduleInterval">DependabotScheduleInterval</a></code> | How often to check for new versions and raise pull requests. |
| <code><a href="#projen.github.DependabotOptions.property.targetBranch">targetBranch</a></code> | <code>string</code> | https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#target-branch You can configure the target branch for raising pull requests for version updates against. |
| <code><a href="#projen.github.DependabotOptions.property.versioningStrategy">versioningStrategy</a></code> | <code><a href="#projen.github.VersioningStrategy">VersioningStrategy</a></code> | The strategy to use when edits manifest and lock files. |

---

##### `allow`<sup>Optional</sup> <a name="allow" id="projen.github.DependabotOptions.property.allow"></a>

```typescript
public readonly allow: DependabotAllow[];
```

- *Type:* <a href="#projen.github.DependabotAllow">DependabotAllow</a>[]
- *Default:* []

https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#allow.

Use the allow option to customize which dependencies are updated. This
applies to both version and security updates.

---

##### `assignees`<sup>Optional</sup> <a name="assignees" id="projen.github.DependabotOptions.property.assignees"></a>

```typescript
public readonly assignees: string[];
```

- *Type:* string[]
- *Default:* []

Specify individual assignees or teams of assignees for all pull requests raised for a package manager.

---

##### `cooldown`<sup>Optional</sup> <a name="cooldown" id="projen.github.DependabotOptions.property.cooldown"></a>

```typescript
public readonly cooldown: DependabotCooldown;
```

- *Type:* <a href="#projen.github.DependabotCooldown">DependabotCooldown</a>
- *Default:* no cooldown

Defines a cooldown period for dependency version updates.

During the cooldown, Dependabot will not propose updates for a dependency.
This only applies to version updates, not security updates.

> [https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown-](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#cooldown-)

---

##### `groups`<sup>Optional</sup> <a name="groups" id="projen.github.DependabotOptions.property.groups"></a>

```typescript
public readonly groups: {[ key: string ]: DependabotGroup};
```

- *Type:* {[ key: string ]: <a href="#projen.github.DependabotGroup">DependabotGroup</a>}
- *Default:* []

https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#groups.

You can create groups to package dependency updates together into a single PR.

---

##### `ignore`<sup>Optional</sup> <a name="ignore" id="projen.github.DependabotOptions.property.ignore"></a>

```typescript
public readonly ignore: DependabotIgnore[];
```

- *Type:* <a href="#projen.github.DependabotIgnore">DependabotIgnore</a>[]
- *Default:* []

You can use the `ignore` option to customize which dependencies are updated.

The ignore option supports the following options.

---

##### `ignoreProjen`<sup>Optional</sup> <a name="ignoreProjen" id="projen.github.DependabotOptions.property.ignoreProjen"></a>

```typescript
public readonly ignoreProjen: boolean;
```

- *Type:* boolean
- *Default:* true

Ignores updates to `projen`.

This is required since projen updates may cause changes in committed files
and anti-tamper checks will fail.

Projen upgrades are covered through the `UpgradeDependencies` component,
which cannot be enabled together with Dependabot.

---

##### `labels`<sup>Optional</sup> <a name="labels" id="projen.github.DependabotOptions.property.labels"></a>

```typescript
public readonly labels: string[];
```

- *Type:* string[]

List of labels to apply to the created PR's.

---

##### `openPullRequestsLimit`<sup>Optional</sup> <a name="openPullRequestsLimit" id="projen.github.DependabotOptions.property.openPullRequestsLimit"></a>

```typescript
public readonly openPullRequestsLimit: number;
```

- *Type:* number
- *Default:* 5

Sets the maximum of pull requests Dependabot opens for version updates.

Dependabot will not open any new requests until some of those open requests
are merged or closed.

---

##### `registries`<sup>Optional</sup> <a name="registries" id="projen.github.DependabotOptions.property.registries"></a>

```typescript
public readonly registries: {[ key: string ]: DependabotRegistry};
```

- *Type:* {[ key: string ]: <a href="#projen.github.DependabotRegistry">DependabotRegistry</a>}
- *Default:* use public registries

Map of package registries to use.

---

##### `reviewers`<sup>Optional</sup> <a name="reviewers" id="projen.github.DependabotOptions.property.reviewers"></a>

```typescript
public readonly reviewers: string[];
```

- *Type:* string[]
- *Default:* []

Specify individual reviewers or teams of reviewers for all pull requests raised for a package manager.

---

##### `scheduleInterval`<sup>Optional</sup> <a name="scheduleInterval" id="projen.github.DependabotOptions.property.scheduleInterval"></a>

```typescript
public readonly scheduleInterval: DependabotScheduleInterval;
```

- *Type:* <a href="#projen.github.DependabotScheduleInterval">DependabotScheduleInterval</a>
- *Default:* ScheduleInterval.DAILY

How often to check for new versions and raise pull requests.

---

##### `targetBranch`<sup>Optional</sup> <a name="targetBranch" id="projen.github.DependabotOptions.property.targetBranch"></a>

```typescript
public readonly targetBranch: string;
```

- *Type:* string

https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file#target-branch You can configure the target branch for raising pull requests for version updates against.

---

##### `versioningStrategy`<sup>Optional</sup> <a name="versioningStrategy" id="projen.github.DependabotOptions.property.versioningStrategy"></a>

```typescript
public readonly versioningStrategy: VersioningStrategy;
```

- *Type:* <a href="#projen.github.VersioningStrategy">VersioningStrategy</a>
- *Default:* VersioningStrategy.LOCKFILE_ONLY The default is to only update the lock file because package.json is controlled by projen and any outside updates will fail the build.

The strategy to use when edits manifest and lock files.

---

### DependabotRegistry <a name="DependabotRegistry" id="projen.github.DependabotRegistry"></a>

Use to add private registry support for dependabot.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#configuration-options-for-private-registries](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#configuration-options-for-private-registries)

#### Initializer <a name="Initializer" id="projen.github.DependabotRegistry.Initializer"></a>

```typescript
import { github } from 'projen'

const dependabotRegistry: github.DependabotRegistry = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependabotRegistry.property.type">type</a></code> | <code><a href="#projen.github.DependabotRegistryType">DependabotRegistryType</a></code> | Registry type e.g. 'npm-registry' or 'docker-registry'. |
| <code><a href="#projen.github.DependabotRegistry.property.url">url</a></code> | <code>string</code> | Url for the registry e.g. 'https://npm.pkg.github.com' or 'registry.hub.docker.com'. |
| <code><a href="#projen.github.DependabotRegistry.property.key">key</a></code> | <code>string</code> | A reference to a Dependabot secret containing an access key for this registry. |
| <code><a href="#projen.github.DependabotRegistry.property.organization">organization</a></code> | <code>string</code> | Used with the hex-organization registry type. |
| <code><a href="#projen.github.DependabotRegistry.property.password">password</a></code> | <code>string</code> | A reference to a Dependabot secret containing the password for the specified user. |
| <code><a href="#projen.github.DependabotRegistry.property.replacesBase">replacesBase</a></code> | <code>boolean</code> | For registries with type: python-index, if the boolean value is true, pip esolves dependencies by using the specified URL rather than the base URL of the Python Package Index (by default https://pypi.org/simple). |
| <code><a href="#projen.github.DependabotRegistry.property.token">token</a></code> | <code>string</code> | Secret token for dependabot access e.g. '${{ secrets.DEPENDABOT_PACKAGE_TOKEN }}'. |
| <code><a href="#projen.github.DependabotRegistry.property.username">username</a></code> | <code>string</code> | The username that Dependabot uses to access the registry. |

---

##### `type`<sup>Required</sup> <a name="type" id="projen.github.DependabotRegistry.property.type"></a>

```typescript
public readonly type: DependabotRegistryType;
```

- *Type:* <a href="#projen.github.DependabotRegistryType">DependabotRegistryType</a>

Registry type e.g. 'npm-registry' or 'docker-registry'.

---

##### `url`<sup>Required</sup> <a name="url" id="projen.github.DependabotRegistry.property.url"></a>

```typescript
public readonly url: string;
```

- *Type:* string

Url for the registry e.g. 'https://npm.pkg.github.com' or 'registry.hub.docker.com'.

---

##### `key`<sup>Optional</sup> <a name="key" id="projen.github.DependabotRegistry.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string
- *Default:* undefined

A reference to a Dependabot secret containing an access key for this registry.

---

##### `organization`<sup>Optional</sup> <a name="organization" id="projen.github.DependabotRegistry.property.organization"></a>

```typescript
public readonly organization: string;
```

- *Type:* string
- *Default:* undefined

Used with the hex-organization registry type.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#hex-organization](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#hex-organization)

---

##### `password`<sup>Optional</sup> <a name="password" id="projen.github.DependabotRegistry.property.password"></a>

```typescript
public readonly password: string;
```

- *Type:* string
- *Default:* undefined

A reference to a Dependabot secret containing the password for the specified user.

---

##### `replacesBase`<sup>Optional</sup> <a name="replacesBase" id="projen.github.DependabotRegistry.property.replacesBase"></a>

```typescript
public readonly replacesBase: boolean;
```

- *Type:* boolean
- *Default:* undefined

For registries with type: python-index, if the boolean value is true, pip esolves dependencies by using the specified URL rather than the base URL of the Python Package Index (by default https://pypi.org/simple).

---

##### `token`<sup>Optional</sup> <a name="token" id="projen.github.DependabotRegistry.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string
- *Default:* undefined

Secret token for dependabot access e.g. '${{ secrets.DEPENDABOT_PACKAGE_TOKEN }}'.

---

##### `username`<sup>Optional</sup> <a name="username" id="projen.github.DependabotRegistry.property.username"></a>

```typescript
public readonly username: string;
```

- *Type:* string
- *Default:* do not authenticate

The username that Dependabot uses to access the registry.

---

### DependencyReviewOptions <a name="DependencyReviewOptions" id="projen.github.DependencyReviewOptions"></a>

Options for the DependencyReview component.

#### Initializer <a name="Initializer" id="projen.github.DependencyReviewOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const dependencyReviewOptions: github.DependencyReviewOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DependencyReviewOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.DependencyReviewOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.DependencyReviewOptions.property.allowGhsas">allowGhsas</a></code> | <code>string[]</code> | GitHub Advisory Database IDs that can be skipped during detection. |
| <code><a href="#projen.github.DependencyReviewOptions.property.allowLicenses">allowLicenses</a></code> | <code>string[]</code> | List of allowed SPDX license identifiers. |
| <code><a href="#projen.github.DependencyReviewOptions.property.commentSummaryInPr">commentSummaryInPr</a></code> | <code>string</code> | Whether to post a comment summary on the PR. |
| <code><a href="#projen.github.DependencyReviewOptions.property.configFile">configFile</a></code> | <code>string</code> | Path to an external configuration file. |
| <code><a href="#projen.github.DependencyReviewOptions.property.denyPackages">denyPackages</a></code> | <code>string[]</code> | Packages to block in a PR (in purl format). |
| <code><a href="#projen.github.DependencyReviewOptions.property.failOnScopes">failOnScopes</a></code> | <code>string[]</code> | Scopes of dependencies to fail on. |
| <code><a href="#projen.github.DependencyReviewOptions.property.failOnSeverity">failOnSeverity</a></code> | <code>string</code> | The severity level at which the action will fail. |
| <code><a href="#projen.github.DependencyReviewOptions.property.licenseCheck">licenseCheck</a></code> | <code>boolean</code> | Enable or disable the license check. |
| <code><a href="#projen.github.DependencyReviewOptions.property.showOpenSSFScorecard">showOpenSSFScorecard</a></code> | <code>boolean</code> | Show OpenSSF Scorecard scores for dependencies. |
| <code><a href="#projen.github.DependencyReviewOptions.property.vulnerabilityCheck">vulnerabilityCheck</a></code> | <code>boolean</code> | Enable or disable the vulnerability check. |
| <code><a href="#projen.github.DependencyReviewOptions.property.warnOnly">warnOnly</a></code> | <code>boolean</code> | When true, the action will only warn and not fail. |
| <code><a href="#projen.github.DependencyReviewOptions.property.warnOnOpenSSFScorecardLevel">warnOnOpenSSFScorecardLevel</a></code> | <code>number</code> | Score threshold for OpenSSF Scorecard warnings. |

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.DependencyReviewOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.DependencyReviewOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `allowGhsas`<sup>Optional</sup> <a name="allowGhsas" id="projen.github.DependencyReviewOptions.property.allowGhsas"></a>

```typescript
public readonly allowGhsas: string[];
```

- *Type:* string[]
- *Default:* no advisories are skipped

GitHub Advisory Database IDs that can be skipped during detection.

---

##### `allowLicenses`<sup>Optional</sup> <a name="allowLicenses" id="projen.github.DependencyReviewOptions.property.allowLicenses"></a>

```typescript
public readonly allowLicenses: string[];
```

- *Type:* string[]
- *Default:* no license allow-list

List of allowed SPDX license identifiers.

---

##### `commentSummaryInPr`<sup>Optional</sup> <a name="commentSummaryInPr" id="projen.github.DependencyReviewOptions.property.commentSummaryInPr"></a>

```typescript
public readonly commentSummaryInPr: string;
```

- *Type:* string
- *Default:* "always"

Whether to post a comment summary on the PR.

---

##### `configFile`<sup>Optional</sup> <a name="configFile" id="projen.github.DependencyReviewOptions.property.configFile"></a>

```typescript
public readonly configFile: string;
```

- *Type:* string
- *Default:* no external config

Path to an external configuration file.

---

##### `denyPackages`<sup>Optional</sup> <a name="denyPackages" id="projen.github.DependencyReviewOptions.property.denyPackages"></a>

```typescript
public readonly denyPackages: string[];
```

- *Type:* string[]
- *Default:* no packages are denied

Packages to block in a PR (in purl format).

---

##### `failOnScopes`<sup>Optional</sup> <a name="failOnScopes" id="projen.github.DependencyReviewOptions.property.failOnScopes"></a>

```typescript
public readonly failOnScopes: string[];
```

- *Type:* string[]
- *Default:* no scopes filter (action default is "runtime")

Scopes of dependencies to fail on.

---

##### `failOnSeverity`<sup>Optional</sup> <a name="failOnSeverity" id="projen.github.DependencyReviewOptions.property.failOnSeverity"></a>

```typescript
public readonly failOnSeverity: string;
```

- *Type:* string
- *Default:* no minimum severity (action default is "low")

The severity level at which the action will fail.

---

##### `licenseCheck`<sup>Optional</sup> <a name="licenseCheck" id="projen.github.DependencyReviewOptions.property.licenseCheck"></a>

```typescript
public readonly licenseCheck: boolean;
```

- *Type:* boolean
- *Default:* true

Enable or disable the license check.

---

##### `showOpenSSFScorecard`<sup>Optional</sup> <a name="showOpenSSFScorecard" id="projen.github.DependencyReviewOptions.property.showOpenSSFScorecard"></a>

```typescript
public readonly showOpenSSFScorecard: boolean;
```

- *Type:* boolean
- *Default:* true

Show OpenSSF Scorecard scores for dependencies.

---

##### `vulnerabilityCheck`<sup>Optional</sup> <a name="vulnerabilityCheck" id="projen.github.DependencyReviewOptions.property.vulnerabilityCheck"></a>

```typescript
public readonly vulnerabilityCheck: boolean;
```

- *Type:* boolean
- *Default:* true

Enable or disable the vulnerability check.

---

##### `warnOnly`<sup>Optional</sup> <a name="warnOnly" id="projen.github.DependencyReviewOptions.property.warnOnly"></a>

```typescript
public readonly warnOnly: boolean;
```

- *Type:* boolean
- *Default:* false

When true, the action will only warn and not fail.

---

##### `warnOnOpenSSFScorecardLevel`<sup>Optional</sup> <a name="warnOnOpenSSFScorecardLevel" id="projen.github.DependencyReviewOptions.property.warnOnOpenSSFScorecardLevel"></a>

```typescript
public readonly warnOnOpenSSFScorecardLevel: number;
```

- *Type:* number
- *Default:* 3

Score threshold for OpenSSF Scorecard warnings.

---

### DownloadArtifactOptions <a name="DownloadArtifactOptions" id="projen.github.DownloadArtifactOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.DownloadArtifactOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const downloadArtifactOptions: github.DownloadArtifactOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DownloadArtifactOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Sets environment variables for steps to use in the runner environment. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.id">id</a></code> | <code>string</code> | A unique identifier for the step. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.if">if</a></code> | <code>string</code> | You can use the if conditional to prevent a job from running unless a condition is met. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.name">name</a></code> | <code>string</code> | A name for your step to display on GitHub. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.shell">shell</a></code> | <code>string</code> | Overrides the default shell settings in the runner's operating system and the job's default. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.workingDirectory">workingDirectory</a></code> | <code>string</code> | Specifies a working directory for a step. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.background">background</a></code> | <code>boolean</code> | Runs a step asynchronously so the job continues to the next step without waiting for it to finish. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.cancel">cancel</a></code> | <code>string</code> | Gracefully terminates a running background step, referenced by its `id`. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.continueOnError">continueOnError</a></code> | <code>boolean</code> | Prevents a job from failing when a step fails. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.parallel">parallel</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Runs a group of steps concurrently, then waits for all of them to finish before continuing. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.timeoutMinutes">timeoutMinutes</a></code> | <code>number</code> | The maximum number of minutes to run the step before killing the process. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.wait">wait</a></code> | <code>string[]</code> | Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.waitAll">waitAll</a></code> | <code>boolean</code> | Pauses the job until all active background steps complete. |
| <code><a href="#projen.github.DownloadArtifactOptions.property.with">with</a></code> | <code><a href="#projen.github.DownloadArtifactWith">DownloadArtifactWith</a></code> | Options for `download-artifact`. |

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.DownloadArtifactOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Sets environment variables for steps to use in the runner environment.

You can also set environment variables for the entire workflow or a job.

---

##### `id`<sup>Optional</sup> <a name="id" id="projen.github.DownloadArtifactOptions.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

A unique identifier for the step.

You can use the id to reference the
step in contexts.

---

##### `if`<sup>Optional</sup> <a name="if" id="projen.github.DownloadArtifactOptions.property.if"></a>

```typescript
public readonly if: string;
```

- *Type:* string

You can use the if conditional to prevent a job from running unless a condition is met.

You can use any supported context and expression to
create a conditional.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.DownloadArtifactOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

A name for your step to display on GitHub.

---

##### `shell`<sup>Optional</sup> <a name="shell" id="projen.github.DownloadArtifactOptions.property.shell"></a>

```typescript
public readonly shell: string;
```

- *Type:* string

Overrides the default shell settings in the runner's operating system and the job's default.

Refer to GitHub documentation for allowed values.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell)

---

##### `workingDirectory`<sup>Optional</sup> <a name="workingDirectory" id="projen.github.DownloadArtifactOptions.property.workingDirectory"></a>

```typescript
public readonly workingDirectory: string;
```

- *Type:* string

Specifies a working directory for a step.

Overrides a job's working directory.

---

##### `background`<sup>Optional</sup> <a name="background" id="projen.github.DownloadArtifactOptions.property.background"></a>

```typescript
public readonly background: boolean;
```

- *Type:* boolean

Runs a step asynchronously so the job continues to the next step without waiting for it to finish.

Use for long-running processes, such as
databases, servers, or monitoring tasks, that need to run alongside other
steps.

Synchronize with background steps later using `wait` or `waitAll`, or
stop them with `cancel`. Give the step an `id` so it can be referenced.

A maximum of 10 background steps can run concurrently in a single job;
additional background steps are queued until a slot is free.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground)

---

##### `cancel`<sup>Optional</sup> <a name="cancel" id="projen.github.DownloadArtifactOptions.property.cancel"></a>

```typescript
public readonly cancel: string;
```

- *Type:* string

Gracefully terminates a running background step, referenced by its `id`.

The runner sends the step's process a termination signal (SIGTERM) so it
can clean up, and forcibly stops it (SIGKILL) if it does not exit within
a short grace period.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel)

---

##### `continueOnError`<sup>Optional</sup> <a name="continueOnError" id="projen.github.DownloadArtifactOptions.property.continueOnError"></a>

```typescript
public readonly continueOnError: boolean;
```

- *Type:* boolean

Prevents a job from failing when a step fails.

Set to true to allow a job
to pass when this step fails.

---

##### `parallel`<sup>Optional</sup> <a name="parallel" id="projen.github.DownloadArtifactOptions.property.parallel"></a>

```typescript
public readonly parallel: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]

Runs a group of steps concurrently, then waits for all of them to finish before continuing.

This is shorthand for declaring each step with
`background: true` followed by a `wait` step.

Use this when you have a self-contained group of independent steps that
can all run at the same time and don't need to be referenced
individually. Use `background` instead when you need finer control, such
as starting a long-running process that stays up while later steps run.

Each step in the group is subject to the same 10-step concurrency limit
as other background steps. Cannot be used inside a composite action.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel)

---

##### `timeoutMinutes`<sup>Optional</sup> <a name="timeoutMinutes" id="projen.github.DownloadArtifactOptions.property.timeoutMinutes"></a>

```typescript
public readonly timeoutMinutes: number;
```

- *Type:* number

The maximum number of minutes to run the step before killing the process.

---

##### `wait`<sup>Optional</sup> <a name="wait" id="projen.github.DownloadArtifactOptions.property.wait"></a>

```typescript
public readonly wait: string[];
```

- *Type:* string[]

Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for.

This step performs no work itself; it only blocks until the referenced
background steps finish. If a referenced background step failed, the
`wait` step fails too.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait)

---

##### `waitAll`<sup>Optional</sup> <a name="waitAll" id="projen.github.DownloadArtifactOptions.property.waitAll"></a>

```typescript
public readonly waitAll: boolean;
```

- *Type:* boolean

Pauses the job until all active background steps complete.

Fails if any
of the background steps it waits on failed, unless `continueOnError` is
set on this step.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all)

---

##### `with`<sup>Required</sup> <a name="with" id="projen.github.DownloadArtifactOptions.property.with"></a>

```typescript
public readonly with: DownloadArtifactWith;
```

- *Type:* <a href="#projen.github.DownloadArtifactWith">DownloadArtifactWith</a>

Options for `download-artifact`.

---

### DownloadArtifactWith <a name="DownloadArtifactWith" id="projen.github.DownloadArtifactWith"></a>

#### Initializer <a name="Initializer" id="projen.github.DownloadArtifactWith.Initializer"></a>

```typescript
import { github } from 'projen'

const downloadArtifactWith: github.DownloadArtifactWith = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.DownloadArtifactWith.property.artifactIds">artifactIds</a></code> | <code>string[]</code> | IDs of the artifacts to download. |
| <code><a href="#projen.github.DownloadArtifactWith.property.mergeMultiple">mergeMultiple</a></code> | <code>boolean</code> | When multiple artifacts are matched, this changes the behavior of the destination directories If true, the downloaded artifacts will be in the same directory specified by path If false, the downloaded artifacts will be extracted into individual named directories within the specified path. |
| <code><a href="#projen.github.DownloadArtifactWith.property.name">name</a></code> | <code>string</code> | Name of the artifact to download. |
| <code><a href="#projen.github.DownloadArtifactWith.property.path">path</a></code> | <code>string</code> | A file, directory or wildcard pattern that describes what to download. |
| <code><a href="#projen.github.DownloadArtifactWith.property.pattern">pattern</a></code> | <code>string</code> | A glob pattern to the artifacts that should be downloaded This is ignored if name is specified. |
| <code><a href="#projen.github.DownloadArtifactWith.property.repository">repository</a></code> | <code>string</code> | The repository owner and the repository name joined together by "/" If github-token is specified, this is the repository that artifacts will be downloaded from. |
| <code><a href="#projen.github.DownloadArtifactWith.property.runId">runId</a></code> | <code>string</code> | The id of the workflow run where the desired download artifact was uploaded from If github-token is specified, this is the run that artifacts will be downloaded from. |
| <code><a href="#projen.github.DownloadArtifactWith.property.token">token</a></code> | <code>string</code> | The GitHub token used to authenticate with the GitHub API to download artifacts from a different repository or from a different workflow run. |

---

##### `artifactIds`<sup>Optional</sup> <a name="artifactIds" id="projen.github.DownloadArtifactWith.property.artifactIds"></a>

```typescript
public readonly artifactIds: string[];
```

- *Type:* string[]

IDs of the artifacts to download.

Either inputs `artifact-ids` or `name` can be used, but not both.

---

##### `mergeMultiple`<sup>Optional</sup> <a name="mergeMultiple" id="projen.github.DownloadArtifactWith.property.mergeMultiple"></a>

```typescript
public readonly mergeMultiple: boolean;
```

- *Type:* boolean
- *Default:* false

When multiple artifacts are matched, this changes the behavior of the destination directories If true, the downloaded artifacts will be in the same directory specified by path If false, the downloaded artifacts will be extracted into individual named directories within the specified path.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.DownloadArtifactWith.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string
- *Default:* If unspecified, all artifacts for the run are downloaded

Name of the artifact to download.

---

##### `path`<sup>Optional</sup> <a name="path" id="projen.github.DownloadArtifactWith.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string
- *Default:* $GITHUB_WORKSPACE

A file, directory or wildcard pattern that describes what to download.

Supports basic tilde expansion.

---

##### `pattern`<sup>Optional</sup> <a name="pattern" id="projen.github.DownloadArtifactWith.property.pattern"></a>

```typescript
public readonly pattern: string;
```

- *Type:* string

A glob pattern to the artifacts that should be downloaded This is ignored if name is specified.

---

##### `repository`<sup>Optional</sup> <a name="repository" id="projen.github.DownloadArtifactWith.property.repository"></a>

```typescript
public readonly repository: string;
```

- *Type:* string
- *Default:* ${{ github.repository }}

The repository owner and the repository name joined together by "/" If github-token is specified, this is the repository that artifacts will be downloaded from.

---

##### `runId`<sup>Optional</sup> <a name="runId" id="projen.github.DownloadArtifactWith.property.runId"></a>

```typescript
public readonly runId: string;
```

- *Type:* string
- *Default:* ${{ github.run_id }}

The id of the workflow run where the desired download artifact was uploaded from If github-token is specified, this is the run that artifacts will be downloaded from.

---

##### `token`<sup>Optional</sup> <a name="token" id="projen.github.DownloadArtifactWith.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string
- *Default:* If unspecified, the action will download artifacts from the current repo and the current workflow run

The GitHub token used to authenticate with the GitHub API to download artifacts from a different repository or from a different workflow run.

---

### GithubCredentialsAppOptions <a name="GithubCredentialsAppOptions" id="projen.github.GithubCredentialsAppOptions"></a>

Options for `GithubCredentials.fromApp`.

#### Initializer <a name="Initializer" id="projen.github.GithubCredentialsAppOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const githubCredentialsAppOptions: github.GithubCredentialsAppOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.appIdSecret">appIdSecret</a></code> | <code>string</code> | The secret containing the GitHub App ID. |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.clientIdSecret">clientIdSecret</a></code> | <code>string</code> | The secret containing the GitHub App's Client ID. |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.environment">environment</a></code> | <code>string</code> | The GitHub Actions environment the secrets are added to. |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.owner">owner</a></code> | <code>string</code> | The owner of the GitHub App installation. |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.permissions">permissions</a></code> | <code><a href="#projen.github.workflows.AppPermissions">AppPermissions</a></code> | The permissions granted to the token. |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.privateKeySecret">privateKeySecret</a></code> | <code>string</code> | The secret containing the GitHub App private key. |
| <code><a href="#projen.github.GithubCredentialsAppOptions.property.repositories">repositories</a></code> | <code>string[]</code> | List of repositories to grant access to. |

---

##### ~~`appIdSecret`~~<sup>Optional</sup> <a name="appIdSecret" id="projen.github.GithubCredentialsAppOptions.property.appIdSecret"></a>

- *Deprecated:* `actions/create-github-app-token` has deprecated the App ID in
favor of the Client ID. Add the App's Client ID as a secret and use
`clientIdSecret` instead.

```typescript
public readonly appIdSecret: string;
```

- *Type:* string
- *Default:* "PROJEN_APP_ID", unless `clientIdSecret` is set

The secret containing the GitHub App ID.

When `clientIdSecret` is also set, this is used only as a fallback while
that secret is empty. When only this is set, it is passed as `client-id`
and the workflow logs a warning to set `clientIdSecret`.

---

##### `clientIdSecret`<sup>Optional</sup> <a name="clientIdSecret" id="projen.github.GithubCredentialsAppOptions.property.clientIdSecret"></a>

```typescript
public readonly clientIdSecret: string;
```

- *Type:* string
- *Default:* "PROJEN_APP_CLIENT_ID", unless `appIdSecret` is set

The secret containing the GitHub App's Client ID.

The token step passes it as `client-id`. The Client ID is shown on the
App's settings page (e.g. `Iv23li...`) and is a different value from the
App ID.

When neither this nor `appIdSecret` is set, the default secret names are
used, and the App ID is passed in its place while the Client ID secret is
empty, with a warning, so a repo switches to the Client ID as soon as the
secret is added. When both are set, the same fallback applies to the
names given. When only this is set, there is no fallback.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="projen.github.GithubCredentialsAppOptions.property.environment"></a>

```typescript
public readonly environment: string;
```

- *Type:* string
- *Default:* no environment used

The GitHub Actions environment the secrets are added to.

This can be used to add explicit approval steps to access the secrets.

---

##### `owner`<sup>Optional</sup> <a name="owner" id="projen.github.GithubCredentialsAppOptions.property.owner"></a>

```typescript
public readonly owner: string;
```

- *Type:* string
- *Default:* if empty, defaults to the current repository owner

The owner of the GitHub App installation.

---

##### `permissions`<sup>Optional</sup> <a name="permissions" id="projen.github.GithubCredentialsAppOptions.property.permissions"></a>

```typescript
public readonly permissions: AppPermissions;
```

- *Type:* <a href="#projen.github.workflows.AppPermissions">AppPermissions</a>
- *Default:* all permissions granted to the app

The permissions granted to the token.

---

##### `privateKeySecret`<sup>Optional</sup> <a name="privateKeySecret" id="projen.github.GithubCredentialsAppOptions.property.privateKeySecret"></a>

```typescript
public readonly privateKeySecret: string;
```

- *Type:* string
- *Default:* "PROJEN_APP_PRIVATE_KEY"

The secret containing the GitHub App private key.

Escaped newlines (\\n) will be automatically replaced with actual newlines.

---

##### `repositories`<sup>Optional</sup> <a name="repositories" id="projen.github.GithubCredentialsAppOptions.property.repositories"></a>

```typescript
public readonly repositories: string[];
```

- *Type:* string[]
- *Default:* if owner is set and repositories is empty, access will be scoped to all repositories in the provided repository owner's installation. If owner and repositories are empty, access will be scoped to only the current repository.

List of repositories to grant access to.

---

### GithubCredentialsPersonalAccessTokenOptions <a name="GithubCredentialsPersonalAccessTokenOptions" id="projen.github.GithubCredentialsPersonalAccessTokenOptions"></a>

Options for `GithubCredentials.fromPersonalAccessToken`.

#### Initializer <a name="Initializer" id="projen.github.GithubCredentialsPersonalAccessTokenOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const githubCredentialsPersonalAccessTokenOptions: github.GithubCredentialsPersonalAccessTokenOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GithubCredentialsPersonalAccessTokenOptions.property.environment">environment</a></code> | <code>string</code> | The GitHub Actions environment the secrets is added to. |
| <code><a href="#projen.github.GithubCredentialsPersonalAccessTokenOptions.property.secret">secret</a></code> | <code>string</code> | The name of the secret that holds the GitHub personal access token. |

---

##### `environment`<sup>Optional</sup> <a name="environment" id="projen.github.GithubCredentialsPersonalAccessTokenOptions.property.environment"></a>

```typescript
public readonly environment: string;
```

- *Type:* string
- *Default:* no environment used

The GitHub Actions environment the secrets is added to.

This can be used to add explicit approval steps to access the secret.

---

##### `secret`<sup>Optional</sup> <a name="secret" id="projen.github.GithubCredentialsPersonalAccessTokenOptions.property.secret"></a>

```typescript
public readonly secret: string;
```

- *Type:* string
- *Default:* "PROJEN_GITHUB_TOKEN"

The name of the secret that holds the GitHub personal access token.

---

### GitHubOptions <a name="GitHubOptions" id="projen.github.GitHubOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.GitHubOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const gitHubOptions: github.GitHubOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHubOptions.property.checkoutSubmodules">checkoutSubmodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether to checkout Git submodules. |
| <code><a href="#projen.github.GitHubOptions.property.dependencyReview">dependencyReview</a></code> | <code>boolean</code> | Enable the dependency-review-action workflow on pull requests. |
| <code><a href="#projen.github.GitHubOptions.property.dependencyReviewOptions">dependencyReviewOptions</a></code> | <code><a href="#projen.github.DependencyReviewOptions">DependencyReviewOptions</a></code> | Options for the dependency review workflow. |
| <code><a href="#projen.github.GitHubOptions.property.downloadLfs">downloadLfs</a></code> | <code>boolean</code> | Download files in LFS in workflows. |
| <code><a href="#projen.github.GitHubOptions.property.kodiak">kodiak</a></code> | <code>boolean</code> | Whether Kodiak (`.kodiak.toml`) should be enabled on this repository. |
| <code><a href="#projen.github.GitHubOptions.property.kodiakOptions">kodiakOptions</a></code> | <code><a href="#projen.github.KodiakOptions">KodiakOptions</a></code> | Options for Kodiak. |
| <code><a href="#projen.github.GitHubOptions.property.mergeQueue">mergeQueue</a></code> | <code>boolean</code> | Whether a merge queue should be used on this repository to merge pull requests. |
| <code><a href="#projen.github.GitHubOptions.property.mergeQueueOptions">mergeQueueOptions</a></code> | <code><a href="#projen.github.MergeQueueOptions">MergeQueueOptions</a></code> | Options for MergeQueue. |
| <code><a href="#projen.github.GitHubOptions.property.mergify">mergify</a></code> | <code>boolean</code> | Whether mergify should be enabled on this repository or not. |
| <code><a href="#projen.github.GitHubOptions.property.mergifyOptions">mergifyOptions</a></code> | <code><a href="#projen.github.MergifyOptions">MergifyOptions</a></code> | Options for Mergify. |
| <code><a href="#projen.github.GitHubOptions.property.projenCredentials">projenCredentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | Choose a method of providing GitHub API access for projen workflows. |
| <code><a href="#projen.github.GitHubOptions.property.pullRequestBackport">pullRequestBackport</a></code> | <code>boolean</code> | Add a workflow that allows backport of PRs to other branches using labels. |
| <code><a href="#projen.github.GitHubOptions.property.pullRequestBackportOptions">pullRequestBackportOptions</a></code> | <code><a href="#projen.github.PullRequestBackportOptions">PullRequestBackportOptions</a></code> | Options for configuring pull request backport. |
| <code><a href="#projen.github.GitHubOptions.property.pullRequestLint">pullRequestLint</a></code> | <code>boolean</code> | Add a workflow that performs basic checks for pull requests, like validating that PRs follow Conventional Commits. |
| <code><a href="#projen.github.GitHubOptions.property.pullRequestLintOptions">pullRequestLintOptions</a></code> | <code><a href="#projen.github.PullRequestLintOptions">PullRequestLintOptions</a></code> | Options for configuring a pull request linter. |
| <code><a href="#projen.github.GitHubOptions.property.workflowRunsOn">workflowRunsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.GitHubOptions.property.workflowRunsOnGroup">workflowRunsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.GitHubOptions.property.workflows">workflows</a></code> | <code>boolean</code> | Enables GitHub workflows. |

---

##### `checkoutSubmodules`<sup>Optional</sup> <a name="checkoutSubmodules" id="projen.github.GitHubOptions.property.checkoutSubmodules"></a>

```typescript
public readonly checkoutSubmodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>
- *Default:* CheckoutSubmodules.DISABLED

Whether to checkout Git submodules.

---

##### `dependencyReview`<sup>Optional</sup> <a name="dependencyReview" id="projen.github.GitHubOptions.property.dependencyReview"></a>

```typescript
public readonly dependencyReview: boolean;
```

- *Type:* boolean
- *Default:* false

Enable the dependency-review-action workflow on pull requests.

Adds a separate workflow that runs `actions/dependency-review-action`
to scan pull requests for newly introduced vulnerable or non-compliant
dependencies.

---

##### `dependencyReviewOptions`<sup>Optional</sup> <a name="dependencyReviewOptions" id="projen.github.GitHubOptions.property.dependencyReviewOptions"></a>

```typescript
public readonly dependencyReviewOptions: DependencyReviewOptions;
```

- *Type:* <a href="#projen.github.DependencyReviewOptions">DependencyReviewOptions</a>
- *Default:* default options

Options for the dependency review workflow.

Only used when `dependencyReview` is `true`.

---

##### `downloadLfs`<sup>Optional</sup> <a name="downloadLfs" id="projen.github.GitHubOptions.property.downloadLfs"></a>

```typescript
public readonly downloadLfs: boolean;
```

- *Type:* boolean
- *Default:* true if the associated project has `lfsPatterns`, `false` otherwise

Download files in LFS in workflows.

---

##### `kodiak`<sup>Optional</sup> <a name="kodiak" id="projen.github.GitHubOptions.property.kodiak"></a>

```typescript
public readonly kodiak: boolean;
```

- *Type:* boolean
- *Default:* false

Whether Kodiak (`.kodiak.toml`) should be enabled on this repository.

---

##### `kodiakOptions`<sup>Optional</sup> <a name="kodiakOptions" id="projen.github.GitHubOptions.property.kodiakOptions"></a>

```typescript
public readonly kodiakOptions: KodiakOptions;
```

- *Type:* <a href="#projen.github.KodiakOptions">KodiakOptions</a>
- *Default:* default options

Options for Kodiak.

---

##### `mergeQueue`<sup>Optional</sup> <a name="mergeQueue" id="projen.github.GitHubOptions.property.mergeQueue"></a>

```typescript
public readonly mergeQueue: boolean;
```

- *Type:* boolean
- *Default:* false

Whether a merge queue should be used on this repository to merge pull requests.

Requires additional configuration of the repositories branch protection rules.

---

##### `mergeQueueOptions`<sup>Optional</sup> <a name="mergeQueueOptions" id="projen.github.GitHubOptions.property.mergeQueueOptions"></a>

```typescript
public readonly mergeQueueOptions: MergeQueueOptions;
```

- *Type:* <a href="#projen.github.MergeQueueOptions">MergeQueueOptions</a>
- *Default:* default options

Options for MergeQueue.

---

##### `mergify`<sup>Optional</sup> <a name="mergify" id="projen.github.GitHubOptions.property.mergify"></a>

```typescript
public readonly mergify: boolean;
```

- *Type:* boolean
- *Default:* true

Whether mergify should be enabled on this repository or not.

---

##### `mergifyOptions`<sup>Optional</sup> <a name="mergifyOptions" id="projen.github.GitHubOptions.property.mergifyOptions"></a>

```typescript
public readonly mergifyOptions: MergifyOptions;
```

- *Type:* <a href="#projen.github.MergifyOptions">MergifyOptions</a>
- *Default:* default options

Options for Mergify.

---

##### `projenCredentials`<sup>Optional</sup> <a name="projenCredentials" id="projen.github.GitHubOptions.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>
- *Default:* use a personal access token named PROJEN_GITHUB_TOKEN

Choose a method of providing GitHub API access for projen workflows.

---

##### `pullRequestBackport`<sup>Optional</sup> <a name="pullRequestBackport" id="projen.github.GitHubOptions.property.pullRequestBackport"></a>

```typescript
public readonly pullRequestBackport: boolean;
```

- *Type:* boolean
- *Default:* false

Add a workflow that allows backport of PRs to other branches using labels.

When opening a new PR add a backport label to it,
and the PR will be backported to the target branches once the PR is merged.

Should not be used together with mergify.

---

##### `pullRequestBackportOptions`<sup>Optional</sup> <a name="pullRequestBackportOptions" id="projen.github.GitHubOptions.property.pullRequestBackportOptions"></a>

```typescript
public readonly pullRequestBackportOptions: PullRequestBackportOptions;
```

- *Type:* <a href="#projen.github.PullRequestBackportOptions">PullRequestBackportOptions</a>
- *Default:* see defaults in `PullRequestBackportOptions`

Options for configuring pull request backport.

---

##### `pullRequestLint`<sup>Optional</sup> <a name="pullRequestLint" id="projen.github.GitHubOptions.property.pullRequestLint"></a>

```typescript
public readonly pullRequestLint: boolean;
```

- *Type:* boolean
- *Default:* true

Add a workflow that performs basic checks for pull requests, like validating that PRs follow Conventional Commits.

---

##### `pullRequestLintOptions`<sup>Optional</sup> <a name="pullRequestLintOptions" id="projen.github.GitHubOptions.property.pullRequestLintOptions"></a>

```typescript
public readonly pullRequestLintOptions: PullRequestLintOptions;
```

- *Type:* <a href="#projen.github.PullRequestLintOptions">PullRequestLintOptions</a>
- *Default:* see defaults in `PullRequestLintOptions`

Options for configuring a pull request linter.

---

##### `workflowRunsOn`<sup>Optional</sup> <a name="workflowRunsOn" id="projen.github.GitHubOptions.property.workflowRunsOn"></a>

```typescript
public readonly workflowRunsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `workflowRunsOnGroup`<sup>Optional</sup> <a name="workflowRunsOnGroup" id="projen.github.GitHubOptions.property.workflowRunsOnGroup"></a>

```typescript
public readonly workflowRunsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `workflows`<sup>Optional</sup> <a name="workflows" id="projen.github.GitHubOptions.property.workflows"></a>

```typescript
public readonly workflows: boolean;
```

- *Type:* boolean
- *Default:* true

Enables GitHub workflows.

If this is set to `false`, workflows will not be created.

---

### GitHubProjectOptions <a name="GitHubProjectOptions" id="projen.github.GitHubProjectOptions"></a>

Options for `GitHubProject`.

#### Initializer <a name="Initializer" id="projen.github.GitHubProjectOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const gitHubProjectOptions: github.GitHubProjectOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitHubProjectOptions.property.name">name</a></code> | <code>string</code> | This is the name of your project. |
| <code><a href="#projen.github.GitHubProjectOptions.property.commitGenerated">commitGenerated</a></code> | <code>boolean</code> | Whether to commit the managed files by default. |
| <code><a href="#projen.github.GitHubProjectOptions.property.gitIgnoreOptions">gitIgnoreOptions</a></code> | <code>projen.IgnoreFileOptions</code> | Configuration options for .gitignore file. |
| <code><a href="#projen.github.GitHubProjectOptions.property.gitOptions">gitOptions</a></code> | <code>projen.GitOptions</code> | Configuration options for git. |
| <code><a href="#projen.github.GitHubProjectOptions.property.logging">logging</a></code> | <code>projen.LoggerOptions</code> | Configure logging options such as verbosity. |
| <code><a href="#projen.github.GitHubProjectOptions.property.outdir">outdir</a></code> | <code>string</code> | The root directory of the project. |
| <code><a href="#projen.github.GitHubProjectOptions.property.parent">parent</a></code> | <code>projen.Project</code> | The parent project, if this project is part of a bigger project. |
| <code><a href="#projen.github.GitHubProjectOptions.property.projectTree">projectTree</a></code> | <code>boolean</code> | Generate a project tree file (`.projen/tree.json`) that shows all components and their relationships. Useful for understanding your project structure and debugging. |
| <code><a href="#projen.github.GitHubProjectOptions.property.projenCommand">projenCommand</a></code> | <code>string</code> | The shell command to use in order to run the projen CLI. |
| <code><a href="#projen.github.GitHubProjectOptions.property.projenrcJson">projenrcJson</a></code> | <code>boolean</code> | Generate (once) .projenrc.json (in JSON). Set to `false` in order to disable .projenrc.json generation. |
| <code><a href="#projen.github.GitHubProjectOptions.property.projenrcJsonOptions">projenrcJsonOptions</a></code> | <code>projen.ProjenrcJsonOptions</code> | Options for .projenrc.json. |
| <code><a href="#projen.github.GitHubProjectOptions.property.renovatebot">renovatebot</a></code> | <code>boolean</code> | Use renovatebot to handle dependency upgrades. |
| <code><a href="#projen.github.GitHubProjectOptions.property.renovatebotOptions">renovatebotOptions</a></code> | <code>projen.RenovatebotOptions</code> | Options for renovatebot. |
| <code><a href="#projen.github.GitHubProjectOptions.property.autoApproveOptions">autoApproveOptions</a></code> | <code><a href="#projen.github.AutoApproveOptions">AutoApproveOptions</a></code> | Enable and configure the 'auto approve' workflow. |
| <code><a href="#projen.github.GitHubProjectOptions.property.autoMerge">autoMerge</a></code> | <code>boolean</code> | Enable automatic merging on GitHub. |
| <code><a href="#projen.github.GitHubProjectOptions.property.autoMergeOptions">autoMergeOptions</a></code> | <code><a href="#projen.github.AutoMergeOptions">AutoMergeOptions</a></code> | Configure options for automatic merging on GitHub. |
| <code><a href="#projen.github.GitHubProjectOptions.property.clobber">clobber</a></code> | <code>boolean</code> | Add a `clobber` task which resets the repo to origin. |
| <code><a href="#projen.github.GitHubProjectOptions.property.devContainer">devContainer</a></code> | <code>boolean</code> | Add a VSCode development environment (used for GitHub Codespaces). |
| <code><a href="#projen.github.GitHubProjectOptions.property.github">github</a></code> | <code>boolean</code> | Enable GitHub integration. |
| <code><a href="#projen.github.GitHubProjectOptions.property.githubOptions">githubOptions</a></code> | <code><a href="#projen.github.GitHubOptions">GitHubOptions</a></code> | Options for GitHub integration. |
| <code><a href="#projen.github.GitHubProjectOptions.property.gitpod">gitpod</a></code> | <code>boolean</code> | Add a Gitpod development environment. |
| <code><a href="#projen.github.GitHubProjectOptions.property.projenCredentials">projenCredentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | Choose a method of providing GitHub API access for projen workflows. |
| <code><a href="#projen.github.GitHubProjectOptions.property.readme">readme</a></code> | <code>projen.SampleReadmeProps</code> | The README setup. |
| <code><a href="#projen.github.GitHubProjectOptions.property.stale">stale</a></code> | <code>boolean</code> | Auto-close of stale issues and pull request. |
| <code><a href="#projen.github.GitHubProjectOptions.property.staleOptions">staleOptions</a></code> | <code><a href="#projen.github.StaleOptions">StaleOptions</a></code> | Auto-close stale issues and pull requests. |
| <code><a href="#projen.github.GitHubProjectOptions.property.vscode">vscode</a></code> | <code>boolean</code> | Enable VSCode integration. |

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.GitHubProjectOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string
- *Default:* $BASEDIR

This is the name of your project.

---

##### `commitGenerated`<sup>Optional</sup> <a name="commitGenerated" id="projen.github.GitHubProjectOptions.property.commitGenerated"></a>

```typescript
public readonly commitGenerated: boolean;
```

- *Type:* boolean
- *Default:* true

Whether to commit the managed files by default.

---

##### `gitIgnoreOptions`<sup>Optional</sup> <a name="gitIgnoreOptions" id="projen.github.GitHubProjectOptions.property.gitIgnoreOptions"></a>

```typescript
public readonly gitIgnoreOptions: IgnoreFileOptions;
```

- *Type:* projen.IgnoreFileOptions

Configuration options for .gitignore file.

---

##### `gitOptions`<sup>Optional</sup> <a name="gitOptions" id="projen.github.GitHubProjectOptions.property.gitOptions"></a>

```typescript
public readonly gitOptions: GitOptions;
```

- *Type:* projen.GitOptions

Configuration options for git.

---

##### `logging`<sup>Optional</sup> <a name="logging" id="projen.github.GitHubProjectOptions.property.logging"></a>

```typescript
public readonly logging: LoggerOptions;
```

- *Type:* projen.LoggerOptions
- *Default:* {}

Configure logging options such as verbosity.

---

##### `outdir`<sup>Optional</sup> <a name="outdir" id="projen.github.GitHubProjectOptions.property.outdir"></a>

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

##### `parent`<sup>Optional</sup> <a name="parent" id="projen.github.GitHubProjectOptions.property.parent"></a>

```typescript
public readonly parent: Project;
```

- *Type:* projen.Project

The parent project, if this project is part of a bigger project.

---

##### `projectTree`<sup>Optional</sup> <a name="projectTree" id="projen.github.GitHubProjectOptions.property.projectTree"></a>

```typescript
public readonly projectTree: boolean;
```

- *Type:* boolean
- *Default:* false

Generate a project tree file (`.projen/tree.json`) that shows all components and their relationships. Useful for understanding your project structure and debugging.

---

##### `projenCommand`<sup>Optional</sup> <a name="projenCommand" id="projen.github.GitHubProjectOptions.property.projenCommand"></a>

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

##### `projenrcJson`<sup>Optional</sup> <a name="projenrcJson" id="projen.github.GitHubProjectOptions.property.projenrcJson"></a>

```typescript
public readonly projenrcJson: boolean;
```

- *Type:* boolean
- *Default:* false

Generate (once) .projenrc.json (in JSON). Set to `false` in order to disable .projenrc.json generation.

---

##### `projenrcJsonOptions`<sup>Optional</sup> <a name="projenrcJsonOptions" id="projen.github.GitHubProjectOptions.property.projenrcJsonOptions"></a>

```typescript
public readonly projenrcJsonOptions: ProjenrcJsonOptions;
```

- *Type:* projen.ProjenrcJsonOptions
- *Default:* default options

Options for .projenrc.json.

---

##### `renovatebot`<sup>Optional</sup> <a name="renovatebot" id="projen.github.GitHubProjectOptions.property.renovatebot"></a>

```typescript
public readonly renovatebot: boolean;
```

- *Type:* boolean
- *Default:* false

Use renovatebot to handle dependency upgrades.

---

##### `renovatebotOptions`<sup>Optional</sup> <a name="renovatebotOptions" id="projen.github.GitHubProjectOptions.property.renovatebotOptions"></a>

```typescript
public readonly renovatebotOptions: RenovatebotOptions;
```

- *Type:* projen.RenovatebotOptions
- *Default:* default options

Options for renovatebot.

---

##### `autoApproveOptions`<sup>Optional</sup> <a name="autoApproveOptions" id="projen.github.GitHubProjectOptions.property.autoApproveOptions"></a>

```typescript
public readonly autoApproveOptions: AutoApproveOptions;
```

- *Type:* <a href="#projen.github.AutoApproveOptions">AutoApproveOptions</a>
- *Default:* auto approve is disabled

Enable and configure the 'auto approve' workflow.

---

##### `autoMerge`<sup>Optional</sup> <a name="autoMerge" id="projen.github.GitHubProjectOptions.property.autoMerge"></a>

```typescript
public readonly autoMerge: boolean;
```

- *Type:* boolean
- *Default:* true

Enable automatic merging on GitHub.

Has no effect if `github.mergify`
is set to false.

---

##### `autoMergeOptions`<sup>Optional</sup> <a name="autoMergeOptions" id="projen.github.GitHubProjectOptions.property.autoMergeOptions"></a>

```typescript
public readonly autoMergeOptions: AutoMergeOptions;
```

- *Type:* <a href="#projen.github.AutoMergeOptions">AutoMergeOptions</a>
- *Default:* see defaults in `AutoMergeOptions`

Configure options for automatic merging on GitHub.

Has no effect if
`github.mergify` or `autoMerge` is set to false.

---

##### `clobber`<sup>Optional</sup> <a name="clobber" id="projen.github.GitHubProjectOptions.property.clobber"></a>

```typescript
public readonly clobber: boolean;
```

- *Type:* boolean
- *Default:* true, but false for subprojects

Add a `clobber` task which resets the repo to origin.

---

##### `devContainer`<sup>Optional</sup> <a name="devContainer" id="projen.github.GitHubProjectOptions.property.devContainer"></a>

```typescript
public readonly devContainer: boolean;
```

- *Type:* boolean
- *Default:* false

Add a VSCode development environment (used for GitHub Codespaces).

---

##### `github`<sup>Optional</sup> <a name="github" id="projen.github.GitHubProjectOptions.property.github"></a>

```typescript
public readonly github: boolean;
```

- *Type:* boolean
- *Default:* true

Enable GitHub integration.

Enabled by default for root projects. Disabled for non-root projects.

---

##### `githubOptions`<sup>Optional</sup> <a name="githubOptions" id="projen.github.GitHubProjectOptions.property.githubOptions"></a>

```typescript
public readonly githubOptions: GitHubOptions;
```

- *Type:* <a href="#projen.github.GitHubOptions">GitHubOptions</a>
- *Default:* see GitHubOptions

Options for GitHub integration.

---

##### `gitpod`<sup>Optional</sup> <a name="gitpod" id="projen.github.GitHubProjectOptions.property.gitpod"></a>

```typescript
public readonly gitpod: boolean;
```

- *Type:* boolean
- *Default:* false

Add a Gitpod development environment.

---

##### `projenCredentials`<sup>Optional</sup> <a name="projenCredentials" id="projen.github.GitHubProjectOptions.property.projenCredentials"></a>

```typescript
public readonly projenCredentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>
- *Default:* use a personal access token named PROJEN_GITHUB_TOKEN

Choose a method of providing GitHub API access for projen workflows.

---

##### `readme`<sup>Optional</sup> <a name="readme" id="projen.github.GitHubProjectOptions.property.readme"></a>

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


##### `stale`<sup>Optional</sup> <a name="stale" id="projen.github.GitHubProjectOptions.property.stale"></a>

```typescript
public readonly stale: boolean;
```

- *Type:* boolean
- *Default:* false

Auto-close of stale issues and pull request.

See `staleOptions` for options.

---

##### `staleOptions`<sup>Optional</sup> <a name="staleOptions" id="projen.github.GitHubProjectOptions.property.staleOptions"></a>

```typescript
public readonly staleOptions: StaleOptions;
```

- *Type:* <a href="#projen.github.StaleOptions">StaleOptions</a>
- *Default:* see defaults in `StaleOptions`

Auto-close stale issues and pull requests.

To disable set `stale` to `false`.

---

##### `vscode`<sup>Optional</sup> <a name="vscode" id="projen.github.GitHubProjectOptions.property.vscode"></a>

```typescript
public readonly vscode: boolean;
```

- *Type:* boolean
- *Default:* true

Enable VSCode integration.

Enabled by default for root projects. Disabled for non-root projects.

---

### GithubWorkflowOptions <a name="GithubWorkflowOptions" id="projen.github.GithubWorkflowOptions"></a>

Options for `GithubWorkflow`.

#### Initializer <a name="Initializer" id="projen.github.GithubWorkflowOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const githubWorkflowOptions: github.GithubWorkflowOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GithubWorkflowOptions.property.concurrencyOptions">concurrencyOptions</a></code> | <code><a href="#projen.github.ConcurrencyOptions">ConcurrencyOptions</a></code> | Concurrency ensures that only a single job or workflow using the same concurrency group will run at a time. |
| <code><a href="#projen.github.GithubWorkflowOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Additional environment variables to set for the workflow. |
| <code><a href="#projen.github.GithubWorkflowOptions.property.fileName">fileName</a></code> | <code>string</code> | Set a custom file name for the workflow definition file. Must include either a .yml or .yaml file extension. |
| <code><a href="#projen.github.GithubWorkflowOptions.property.force">force</a></code> | <code>boolean</code> | Force the creation of the workflow even if `workflows` is disabled in `GitHub`. |
| <code><a href="#projen.github.GithubWorkflowOptions.property.limitConcurrency">limitConcurrency</a></code> | <code>boolean</code> | Enable concurrency limitations. |

---

##### `concurrencyOptions`<sup>Optional</sup> <a name="concurrencyOptions" id="projen.github.GithubWorkflowOptions.property.concurrencyOptions"></a>

```typescript
public readonly concurrencyOptions: ConcurrencyOptions;
```

- *Type:* <a href="#projen.github.ConcurrencyOptions">ConcurrencyOptions</a>
- *Default:* { group: ${{ github.workflow }}, cancelInProgress: false }

Concurrency ensures that only a single job or workflow using the same concurrency group will run at a time.

Currently in beta.

> [https://docs.github.com/en/actions/learn-github-actions/workflow-syntax-for-github-actions#concurrency](https://docs.github.com/en/actions/learn-github-actions/workflow-syntax-for-github-actions#concurrency)

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.GithubWorkflowOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* no additional environment variables

Additional environment variables to set for the workflow.

---

##### `fileName`<sup>Optional</sup> <a name="fileName" id="projen.github.GithubWorkflowOptions.property.fileName"></a>

```typescript
public readonly fileName: string;
```

- *Type:* string
- *Default:* a path-safe version of the workflow name plus the .yml file ending, e.g. build.yml

Set a custom file name for the workflow definition file. Must include either a .yml or .yaml file extension.

Use this option to set a file name for the workflow file, that is different than the display name.

---

*Example*

```typescript
"my-workflow.yaml"
```


##### `force`<sup>Optional</sup> <a name="force" id="projen.github.GithubWorkflowOptions.property.force"></a>

```typescript
public readonly force: boolean;
```

- *Type:* boolean
- *Default:* false

Force the creation of the workflow even if `workflows` is disabled in `GitHub`.

---

##### `limitConcurrency`<sup>Optional</sup> <a name="limitConcurrency" id="projen.github.GithubWorkflowOptions.property.limitConcurrency"></a>

```typescript
public readonly limitConcurrency: boolean;
```

- *Type:* boolean
- *Default:* false

Enable concurrency limitations.

Use `concurrencyOptions` to configure specific non default values.

---

### GitIdentity <a name="GitIdentity" id="projen.github.GitIdentity"></a>

Represents the git identity.

#### Initializer <a name="Initializer" id="projen.github.GitIdentity.Initializer"></a>

```typescript
import { github } from 'projen'

const gitIdentity: github.GitIdentity = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GitIdentity.property.email">email</a></code> | <code>string</code> | The email address of the git user. |
| <code><a href="#projen.github.GitIdentity.property.name">name</a></code> | <code>string</code> | The name of the user. |

---

##### `email`<sup>Required</sup> <a name="email" id="projen.github.GitIdentity.property.email"></a>

```typescript
public readonly email: string;
```

- *Type:* string

The email address of the git user.

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.GitIdentity.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the user.

---

### KodiakApproveOptions <a name="KodiakApproveOptions" id="projen.github.KodiakApproveOptions"></a>

Options for Kodiak `[approve]`.

#### Initializer <a name="Initializer" id="projen.github.KodiakApproveOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const kodiakApproveOptions: github.KodiakApproveOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.KodiakApproveOptions.property.autoApproveLabels">autoApproveLabels</a></code> | <code>string[]</code> | Automatically approve pull requests that have any of these labels. |
| <code><a href="#projen.github.KodiakApproveOptions.property.autoApproveUsernames">autoApproveUsernames</a></code> | <code>string[]</code> | Automatically approve pull requests opened by these usernames. |

---

##### `autoApproveLabels`<sup>Optional</sup> <a name="autoApproveLabels" id="projen.github.KodiakApproveOptions.property.autoApproveLabels"></a>

```typescript
public readonly autoApproveLabels: string[];
```

- *Type:* string[]
- *Default:* no labels auto-approved

Automatically approve pull requests that have any of these labels.

---

##### `autoApproveUsernames`<sup>Optional</sup> <a name="autoApproveUsernames" id="projen.github.KodiakApproveOptions.property.autoApproveUsernames"></a>

```typescript
public readonly autoApproveUsernames: string[];
```

- *Type:* string[]
- *Default:* no usernames auto-approved

Automatically approve pull requests opened by these usernames.

---

### KodiakAutomergeDependencies <a name="KodiakAutomergeDependencies" id="projen.github.KodiakAutomergeDependencies"></a>

Options for Kodiak `[merge.automerge_dependencies]`.

#### Initializer <a name="Initializer" id="projen.github.KodiakAutomergeDependencies.Initializer"></a>

```typescript
import { github } from 'projen'

const kodiakAutomergeDependencies: github.KodiakAutomergeDependencies = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.KodiakAutomergeDependencies.property.usernames">usernames</a></code> | <code>string[]</code> | Restrict dependency auto-merging to specific bot or user logins. |
| <code><a href="#projen.github.KodiakAutomergeDependencies.property.versions">versions</a></code> | <code><a href="#projen.github.KodiakDependencyVersion">KodiakDependencyVersion</a>[]</code> | Restrict auto-merging to specific semver upgrade levels. |

---

##### `usernames`<sup>Optional</sup> <a name="usernames" id="projen.github.KodiakAutomergeDependencies.property.usernames"></a>

```typescript
public readonly usernames: string[];
```

- *Type:* string[]
- *Default:* no username filter

Restrict dependency auto-merging to specific bot or user logins.

---

##### `versions`<sup>Optional</sup> <a name="versions" id="projen.github.KodiakAutomergeDependencies.property.versions"></a>

```typescript
public readonly versions: KodiakDependencyVersion[];
```

- *Type:* <a href="#projen.github.KodiakDependencyVersion">KodiakDependencyVersion</a>[]
- *Default:* no dependency upgrade levels are auto-merged

Restrict auto-merging to specific semver upgrade levels.

---

### KodiakMergeMessageOptions <a name="KodiakMergeMessageOptions" id="projen.github.KodiakMergeMessageOptions"></a>

Options for Kodiak `[merge.message]`.

#### Initializer <a name="Initializer" id="projen.github.KodiakMergeMessageOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const kodiakMergeMessageOptions: github.KodiakMergeMessageOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.body">body</a></code> | <code><a href="#projen.github.KodiakMessageBody">KodiakMessageBody</a></code> | Body of the merge commit. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.bodyType">bodyType</a></code> | <code><a href="#projen.github.KodiakMessageBodyType">KodiakMessageBodyType</a></code> | Format used to render the pull request body in the merge commit. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.cutBodyAfter">cutBodyAfter</a></code> | <code>string</code> | Remove all content after this string in the pull request body. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.cutBodyAndText">cutBodyAndText</a></code> | <code>boolean</code> | Also remove the strings set in `cutBodyBefore` and `cutBodyAfter`. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.cutBodyBefore">cutBodyBefore</a></code> | <code>string</code> | Remove all content before this string in the pull request body. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.includeCoauthors">includeCoauthors</a></code> | <code>boolean</code> | Add authors of the pull request's commits as coauthors of the merge commit. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.includePrNumber">includePrNumber</a></code> | <code>boolean</code> | Add the pull request number to the merge commit title. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.includePullRequestAuthor">includePullRequestAuthor</a></code> | <code>boolean</code> | Add the pull request author as a coauthor of the merge commit. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.includePullRequestUrl">includePullRequestUrl</a></code> | <code>boolean</code> | Append the pull request URL to the merge commit body. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.stripHtmlComments">stripHtmlComments</a></code> | <code>boolean</code> | Strip HTML comments from the merge commit body. |
| <code><a href="#projen.github.KodiakMergeMessageOptions.property.title">title</a></code> | <code><a href="#projen.github.KodiakMessageTitle">KodiakMessageTitle</a></code> | Title of the merge commit. |

---

##### `body`<sup>Optional</sup> <a name="body" id="projen.github.KodiakMergeMessageOptions.property.body"></a>

```typescript
public readonly body: KodiakMessageBody;
```

- *Type:* <a href="#projen.github.KodiakMessageBody">KodiakMessageBody</a>
- *Default:* KodiakMessageBody.GITHUB_DEFAULT

Body of the merge commit.

---

##### `bodyType`<sup>Optional</sup> <a name="bodyType" id="projen.github.KodiakMergeMessageOptions.property.bodyType"></a>

```typescript
public readonly bodyType: KodiakMessageBodyType;
```

- *Type:* <a href="#projen.github.KodiakMessageBodyType">KodiakMessageBodyType</a>
- *Default:* KodiakMessageBodyType.MARKDOWN

Format used to render the pull request body in the merge commit.

Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.

---

##### `cutBodyAfter`<sup>Optional</sup> <a name="cutBodyAfter" id="projen.github.KodiakMergeMessageOptions.property.cutBodyAfter"></a>

```typescript
public readonly cutBodyAfter: string;
```

- *Type:* string
- *Default:* no content is removed

Remove all content after this string in the pull request body.

Only applies when `bodyType` is `KodiakMessageBodyType.MARKDOWN`.

---

##### `cutBodyAndText`<sup>Optional</sup> <a name="cutBodyAndText" id="projen.github.KodiakMergeMessageOptions.property.cutBodyAndText"></a>

```typescript
public readonly cutBodyAndText: boolean;
```

- *Type:* boolean
- *Default:* false

Also remove the strings set in `cutBodyBefore` and `cutBodyAfter`.

---

##### `cutBodyBefore`<sup>Optional</sup> <a name="cutBodyBefore" id="projen.github.KodiakMergeMessageOptions.property.cutBodyBefore"></a>

```typescript
public readonly cutBodyBefore: string;
```

- *Type:* string
- *Default:* no content is removed

Remove all content before this string in the pull request body.

Only applies when `bodyType` is `KodiakMessageBodyType.MARKDOWN`.

---

##### `includeCoauthors`<sup>Optional</sup> <a name="includeCoauthors" id="projen.github.KodiakMergeMessageOptions.property.includeCoauthors"></a>

```typescript
public readonly includeCoauthors: boolean;
```

- *Type:* boolean
- *Default:* false

Add authors of the pull request's commits as coauthors of the merge commit.

Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.

---

##### `includePrNumber`<sup>Optional</sup> <a name="includePrNumber" id="projen.github.KodiakMergeMessageOptions.property.includePrNumber"></a>

```typescript
public readonly includePrNumber: boolean;
```

- *Type:* boolean
- *Default:* true

Add the pull request number to the merge commit title.

Only applies when `title` is not `KodiakMessageTitle.GITHUB_DEFAULT`.

---

##### `includePullRequestAuthor`<sup>Optional</sup> <a name="includePullRequestAuthor" id="projen.github.KodiakMergeMessageOptions.property.includePullRequestAuthor"></a>

```typescript
public readonly includePullRequestAuthor: boolean;
```

- *Type:* boolean
- *Default:* false

Add the pull request author as a coauthor of the merge commit.

Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.

---

##### `includePullRequestUrl`<sup>Optional</sup> <a name="includePullRequestUrl" id="projen.github.KodiakMergeMessageOptions.property.includePullRequestUrl"></a>

```typescript
public readonly includePullRequestUrl: boolean;
```

- *Type:* boolean
- *Default:* false

Append the pull request URL to the merge commit body.

Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.

---

##### `stripHtmlComments`<sup>Optional</sup> <a name="stripHtmlComments" id="projen.github.KodiakMergeMessageOptions.property.stripHtmlComments"></a>

```typescript
public readonly stripHtmlComments: boolean;
```

- *Type:* boolean
- *Default:* false

Strip HTML comments from the merge commit body.

Only applies when `bodyType` is `KodiakMessageBodyType.MARKDOWN`.

---

##### `title`<sup>Optional</sup> <a name="title" id="projen.github.KodiakMergeMessageOptions.property.title"></a>

```typescript
public readonly title: KodiakMessageTitle;
```

- *Type:* <a href="#projen.github.KodiakMessageTitle">KodiakMessageTitle</a>
- *Default:* KodiakMessageTitle.GITHUB_DEFAULT

Title of the merge commit.

---

### KodiakMergeOptions <a name="KodiakMergeOptions" id="projen.github.KodiakMergeOptions"></a>

Options for Kodiak `[merge]`.

#### Initializer <a name="Initializer" id="projen.github.KodiakMergeOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const kodiakMergeOptions: github.KodiakMergeOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.KodiakMergeOptions.property.automergeDependencies">automergeDependencies</a></code> | <code><a href="#projen.github.KodiakAutomergeDependencies">KodiakAutomergeDependencies</a></code> | Configure automatic merging for dependency update bots such as Dependabot or Renovate. |
| <code><a href="#projen.github.KodiakMergeOptions.property.automergeLabel">automergeLabel</a></code> | <code>string</code> | Label required on a pull request to trigger auto-merge. |
| <code><a href="#projen.github.KodiakMergeOptions.property.blockingLabels">blockingLabels</a></code> | <code>string[]</code> | Do not merge pull requests that have any of these labels. |
| <code><a href="#projen.github.KodiakMergeOptions.property.blockingTitleRegex">blockingTitleRegex</a></code> | <code>string</code> | Do not merge pull requests whose title matches this regex. |
| <code><a href="#projen.github.KodiakMergeOptions.property.blockOnNeutralRequiredCheckRuns">blockOnNeutralRequiredCheckRuns</a></code> | <code>boolean</code> | Do not merge pull requests when a required check run has a neutral conclusion. |
| <code><a href="#projen.github.KodiakMergeOptions.property.deleteBranchOnMerge">deleteBranchOnMerge</a></code> | <code>boolean</code> | Automatically delete the head branch after merging. |
| <code><a href="#projen.github.KodiakMergeOptions.property.doNotMerge">doNotMerge</a></code> | <code>boolean</code> | Prevent Kodiak from merging pull requests while still allowing updates. |
| <code><a href="#projen.github.KodiakMergeOptions.property.dontWaitOnStatusChecks">dontWaitOnStatusChecks</a></code> | <code>string[]</code> | Names of status checks not to wait for when merging. |
| <code><a href="#projen.github.KodiakMergeOptions.property.message">message</a></code> | <code><a href="#projen.github.KodiakMergeMessageOptions">KodiakMergeMessageOptions</a></code> | Merge commit message settings (`[merge.message]`). |
| <code><a href="#projen.github.KodiakMergeOptions.property.method">method</a></code> | <code><a href="#projen.github.MergeMethod">MergeMethod</a></code> | Merge strategy used when merging pull requests. |
| <code><a href="#projen.github.KodiakMergeOptions.property.notifyOnConflict">notifyOnConflict</a></code> | <code>boolean</code> | Comment on the pull request and remove the automerge label when there is a merge conflict. |
| <code><a href="#projen.github.KodiakMergeOptions.property.optimisticUpdates">optimisticUpdates</a></code> | <code>boolean</code> | Update out-of-date pull requests without waiting for running status checks to finish. |
| <code><a href="#projen.github.KodiakMergeOptions.property.prioritizeReadyToMerge">prioritizeReadyToMerge</a></code> | <code>boolean</code> | Prioritize pull requests that are already up-to-date and passing checks. |
| <code><a href="#projen.github.KodiakMergeOptions.property.priorityMergeLabel">priorityMergeLabel</a></code> | <code>string</code> | Label that moves a pull request to the front of the merge queue. |
| <code><a href="#projen.github.KodiakMergeOptions.property.requireAutomergeLabel">requireAutomergeLabel</a></code> | <code>boolean</code> | Whether pull requests must have `automergeLabel` to be merged by Kodiak. |
| <code><a href="#projen.github.KodiakMergeOptions.property.showMissingAutomergeLabelMessage">showMissingAutomergeLabelMessage</a></code> | <code>boolean</code> | Show a status message when the automerge label is required but missing on a pull request. |

---

##### `automergeDependencies`<sup>Optional</sup> <a name="automergeDependencies" id="projen.github.KodiakMergeOptions.property.automergeDependencies"></a>

```typescript
public readonly automergeDependencies: KodiakAutomergeDependencies;
```

- *Type:* <a href="#projen.github.KodiakAutomergeDependencies">KodiakAutomergeDependencies</a>
- *Default:* dependency auto-merge is not configured

Configure automatic merging for dependency update bots such as Dependabot or Renovate.

---

##### `automergeLabel`<sup>Optional</sup> <a name="automergeLabel" id="projen.github.KodiakMergeOptions.property.automergeLabel"></a>

```typescript
public readonly automergeLabel: string;
```

- *Type:* string
- *Default:* "automerge"

Label required on a pull request to trigger auto-merge.

---

##### `blockingLabels`<sup>Optional</sup> <a name="blockingLabels" id="projen.github.KodiakMergeOptions.property.blockingLabels"></a>

```typescript
public readonly blockingLabels: string[];
```

- *Type:* string[]
- *Default:* no blocking labels

Do not merge pull requests that have any of these labels.

---

##### `blockingTitleRegex`<sup>Optional</sup> <a name="blockingTitleRegex" id="projen.github.KodiakMergeOptions.property.blockingTitleRegex"></a>

```typescript
public readonly blockingTitleRegex: string;
```

- *Type:* string
- *Default:* "^WIP:.*"

Do not merge pull requests whose title matches this regex.

Set to `""` to disable.

---

##### `blockOnNeutralRequiredCheckRuns`<sup>Optional</sup> <a name="blockOnNeutralRequiredCheckRuns" id="projen.github.KodiakMergeOptions.property.blockOnNeutralRequiredCheckRuns"></a>

```typescript
public readonly blockOnNeutralRequiredCheckRuns: boolean;
```

- *Type:* boolean
- *Default:* false

Do not merge pull requests when a required check run has a neutral conclusion.

---

##### `deleteBranchOnMerge`<sup>Optional</sup> <a name="deleteBranchOnMerge" id="projen.github.KodiakMergeOptions.property.deleteBranchOnMerge"></a>

```typescript
public readonly deleteBranchOnMerge: boolean;
```

- *Type:* boolean
- *Default:* false

Automatically delete the head branch after merging.

---

##### `doNotMerge`<sup>Optional</sup> <a name="doNotMerge" id="projen.github.KodiakMergeOptions.property.doNotMerge"></a>

```typescript
public readonly doNotMerge: boolean;
```

- *Type:* boolean
- *Default:* false

Prevent Kodiak from merging pull requests while still allowing updates.

---

##### `dontWaitOnStatusChecks`<sup>Optional</sup> <a name="dontWaitOnStatusChecks" id="projen.github.KodiakMergeOptions.property.dontWaitOnStatusChecks"></a>

```typescript
public readonly dontWaitOnStatusChecks: string[];
```

- *Type:* string[]
- *Default:* wait for all status checks

Names of status checks not to wait for when merging.

Pull requests with any of these checks still running are skipped.

---

##### `message`<sup>Optional</sup> <a name="message" id="projen.github.KodiakMergeOptions.property.message"></a>

```typescript
public readonly message: KodiakMergeMessageOptions;
```

- *Type:* <a href="#projen.github.KodiakMergeMessageOptions">KodiakMergeMessageOptions</a>
- *Default:* GitHub's default merge commit message

Merge commit message settings (`[merge.message]`).

---

##### `method`<sup>Optional</sup> <a name="method" id="projen.github.KodiakMergeOptions.property.method"></a>

```typescript
public readonly method: MergeMethod;
```

- *Type:* <a href="#projen.github.MergeMethod">MergeMethod</a>
- *Default:* the first merge method enabled on the repository (merge, then squash, then rebase)

Merge strategy used when merging pull requests.

---

##### `notifyOnConflict`<sup>Optional</sup> <a name="notifyOnConflict" id="projen.github.KodiakMergeOptions.property.notifyOnConflict"></a>

```typescript
public readonly notifyOnConflict: boolean;
```

- *Type:* boolean
- *Default:* true

Comment on the pull request and remove the automerge label when there is a merge conflict.

Only applies when `requireAutomergeLabel` is enabled.

---

##### `optimisticUpdates`<sup>Optional</sup> <a name="optimisticUpdates" id="projen.github.KodiakMergeOptions.property.optimisticUpdates"></a>

```typescript
public readonly optimisticUpdates: boolean;
```

- *Type:* boolean
- *Default:* true

Update out-of-date pull requests without waiting for running status checks to finish.

---

##### `prioritizeReadyToMerge`<sup>Optional</sup> <a name="prioritizeReadyToMerge" id="projen.github.KodiakMergeOptions.property.prioritizeReadyToMerge"></a>

```typescript
public readonly prioritizeReadyToMerge: boolean;
```

- *Type:* boolean
- *Default:* false

Prioritize pull requests that are already up-to-date and passing checks.

---

##### `priorityMergeLabel`<sup>Optional</sup> <a name="priorityMergeLabel" id="projen.github.KodiakMergeOptions.property.priorityMergeLabel"></a>

```typescript
public readonly priorityMergeLabel: string;
```

- *Type:* string
- *Default:* no priority label

Label that moves a pull request to the front of the merge queue.

---

##### `requireAutomergeLabel`<sup>Optional</sup> <a name="requireAutomergeLabel" id="projen.github.KodiakMergeOptions.property.requireAutomergeLabel"></a>

```typescript
public readonly requireAutomergeLabel: boolean;
```

- *Type:* boolean
- *Default:* true

Whether pull requests must have `automergeLabel` to be merged by Kodiak.

---

##### `showMissingAutomergeLabelMessage`<sup>Optional</sup> <a name="showMissingAutomergeLabelMessage" id="projen.github.KodiakMergeOptions.property.showMissingAutomergeLabelMessage"></a>

```typescript
public readonly showMissingAutomergeLabelMessage: boolean;
```

- *Type:* boolean
- *Default:* true

Show a status message when the automerge label is required but missing on a pull request.

---

### KodiakOptions <a name="KodiakOptions" id="projen.github.KodiakOptions"></a>

Configure Kodiak (`.kodiak.toml`).

> [https://kodiakhq.com/docs/config-reference](https://kodiakhq.com/docs/config-reference)

#### Initializer <a name="Initializer" id="projen.github.KodiakOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const kodiakOptions: github.KodiakOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.KodiakOptions.property.approve">approve</a></code> | <code><a href="#projen.github.KodiakApproveOptions">KodiakApproveOptions</a></code> | Auto-approval settings (`[approve]`). |
| <code><a href="#projen.github.KodiakOptions.property.disableBotLabel">disableBotLabel</a></code> | <code>string</code> | Label that disables Kodiak on a pull request. |
| <code><a href="#projen.github.KodiakOptions.property.merge">merge</a></code> | <code><a href="#projen.github.KodiakMergeOptions">KodiakMergeOptions</a></code> | Merge settings (`[merge]`). |
| <code><a href="#projen.github.KodiakOptions.property.update">update</a></code> | <code><a href="#projen.github.KodiakUpdateOptions">KodiakUpdateOptions</a></code> | Branch update settings (`[update]`). |
| <code><a href="#projen.github.KodiakOptions.property.version">version</a></code> | <code>number</code> | Kodiak configuration format version. |

---

##### `approve`<sup>Optional</sup> <a name="approve" id="projen.github.KodiakOptions.property.approve"></a>

```typescript
public readonly approve: KodiakApproveOptions;
```

- *Type:* <a href="#projen.github.KodiakApproveOptions">KodiakApproveOptions</a>
- *Default:* no auto-approval rules configured

Auto-approval settings (`[approve]`).

---

##### `disableBotLabel`<sup>Optional</sup> <a name="disableBotLabel" id="projen.github.KodiakOptions.property.disableBotLabel"></a>

```typescript
public readonly disableBotLabel: string;
```

- *Type:* string
- *Default:* "kodiak:disabled"

Label that disables Kodiak on a pull request.

---

##### `merge`<sup>Optional</sup> <a name="merge" id="projen.github.KodiakOptions.property.merge"></a>

```typescript
public readonly merge: KodiakMergeOptions;
```

- *Type:* <a href="#projen.github.KodiakMergeOptions">KodiakMergeOptions</a>
- *Default:* default Kodiak merge behavior

Merge settings (`[merge]`).

---

##### `update`<sup>Optional</sup> <a name="update" id="projen.github.KodiakOptions.property.update"></a>

```typescript
public readonly update: KodiakUpdateOptions;
```

- *Type:* <a href="#projen.github.KodiakUpdateOptions">KodiakUpdateOptions</a>
- *Default:* default Kodiak update behavior

Branch update settings (`[update]`).

---

##### `version`<sup>Optional</sup> <a name="version" id="projen.github.KodiakOptions.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number
- *Default:* 1

Kodiak configuration format version.

---

### KodiakUpdateOptions <a name="KodiakUpdateOptions" id="projen.github.KodiakUpdateOptions"></a>

Options for Kodiak `[update]`.

#### Initializer <a name="Initializer" id="projen.github.KodiakUpdateOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const kodiakUpdateOptions: github.KodiakUpdateOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.KodiakUpdateOptions.property.always">always</a></code> | <code>boolean</code> | Automatically update out-of-date pull requests rather than waiting until queued for merge. |
| <code><a href="#projen.github.KodiakUpdateOptions.property.autoupdateLabel">autoupdateLabel</a></code> | <code>string</code> | Only update pull requests carrying this label. |
| <code><a href="#projen.github.KodiakUpdateOptions.property.ignoredUsernames">ignoredUsernames</a></code> | <code>string[]</code> | Usernames whose pull requests should not be automatically updated. |
| <code><a href="#projen.github.KodiakUpdateOptions.property.requireAutomergeLabel">requireAutomergeLabel</a></code> | <code>boolean</code> | Only update pull requests that have the automerge label. |

---

##### `always`<sup>Optional</sup> <a name="always" id="projen.github.KodiakUpdateOptions.property.always"></a>

```typescript
public readonly always: boolean;
```

- *Type:* boolean
- *Default:* false

Automatically update out-of-date pull requests rather than waiting until queued for merge.

---

##### `autoupdateLabel`<sup>Optional</sup> <a name="autoupdateLabel" id="projen.github.KodiakUpdateOptions.property.autoupdateLabel"></a>

```typescript
public readonly autoupdateLabel: string;
```

- *Type:* string
- *Default:* no label-based auto-update (see `update.always`)

Only update pull requests carrying this label.

---

##### `ignoredUsernames`<sup>Optional</sup> <a name="ignoredUsernames" id="projen.github.KodiakUpdateOptions.property.ignoredUsernames"></a>

```typescript
public readonly ignoredUsernames: string[];
```

- *Type:* string[]
- *Default:* no usernames ignored

Usernames whose pull requests should not be automatically updated.

---

##### `requireAutomergeLabel`<sup>Optional</sup> <a name="requireAutomergeLabel" id="projen.github.KodiakUpdateOptions.property.requireAutomergeLabel"></a>

```typescript
public readonly requireAutomergeLabel: boolean;
```

- *Type:* boolean
- *Default:* true

Only update pull requests that have the automerge label.

Only applies when `always` is enabled.

---

### MergeQueueOptions <a name="MergeQueueOptions" id="projen.github.MergeQueueOptions"></a>

Options for 'MergeQueue'.

#### Initializer <a name="Initializer" id="projen.github.MergeQueueOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const mergeQueueOptions: github.MergeQueueOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergeQueueOptions.property.autoQueue">autoQueue</a></code> | <code>boolean</code> | Should pull requests be queued automatically to be merged once they pass required checks. |
| <code><a href="#projen.github.MergeQueueOptions.property.autoQueueOptions">autoQueueOptions</a></code> | <code><a href="#projen.github.AutoQueueOptions">AutoQueueOptions</a></code> | Configure auto-queue pull requests. |
| <code><a href="#projen.github.MergeQueueOptions.property.targetBranches">targetBranches</a></code> | <code>string[]</code> | The branches that can be merged into using MergeQueue. |

---

##### `autoQueue`<sup>Optional</sup> <a name="autoQueue" id="projen.github.MergeQueueOptions.property.autoQueue"></a>

```typescript
public readonly autoQueue: boolean;
```

- *Type:* boolean
- *Default:* true

Should pull requests be queued automatically to be merged once they pass required checks.

---

##### `autoQueueOptions`<sup>Optional</sup> <a name="autoQueueOptions" id="projen.github.MergeQueueOptions.property.autoQueueOptions"></a>

```typescript
public readonly autoQueueOptions: AutoQueueOptions;
```

- *Type:* <a href="#projen.github.AutoQueueOptions">AutoQueueOptions</a>
- *Default:* see AutoQueueOptions

Configure auto-queue pull requests.

---

##### `targetBranches`<sup>Optional</sup> <a name="targetBranches" id="projen.github.MergeQueueOptions.property.targetBranches"></a>

```typescript
public readonly targetBranches: string[];
```

- *Type:* string[]
- *Default:* all branches

The branches that can be merged into using MergeQueue.

---

### MergifyCommitMessageFormat <a name="MergifyCommitMessageFormat" id="projen.github.MergifyCommitMessageFormat"></a>

Declarative configuration for Mergify `commit_message_format`.

> [https://docs.mergify.com/workflow/actions/merge/#customizing-the-commit-message](https://docs.mergify.com/workflow/actions/merge/#customizing-the-commit-message)

#### Initializer <a name="Initializer" id="projen.github.MergifyCommitMessageFormat.Initializer"></a>

```typescript
import { github } from 'projen'

const mergifyCommitMessageFormat: github.MergifyCommitMessageFormat = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergifyCommitMessageFormat.property.body">body</a></code> | <code>string</code> | Commit body format. |
| <code><a href="#projen.github.MergifyCommitMessageFormat.property.title">title</a></code> | <code>string</code> | Commit title format. |
| <code><a href="#projen.github.MergifyCommitMessageFormat.property.trailers">trailers</a></code> | <code>string[]</code> | Optional list of trailers to append to the commit message. |

---

##### `body`<sup>Optional</sup> <a name="body" id="projen.github.MergifyCommitMessageFormat.property.body"></a>

```typescript
public readonly body: string;
```

- *Type:* string

Commit body format.

`inherit`: use the GitHub repository default merge commit body format
- `pr-body`: use the pull request body
- `empty`: set the commit body to be empty

---

##### `title`<sup>Optional</sup> <a name="title" id="projen.github.MergifyCommitMessageFormat.property.title"></a>

```typescript
public readonly title: string;
```

- *Type:* string

Commit title format.

`inherit`: use the GitHub repository default merge commit title format
- `pr-title`: use the pull request title (with the PR number appended)

---

##### `trailers`<sup>Optional</sup> <a name="trailers" id="projen.github.MergifyCommitMessageFormat.property.trailers"></a>

```typescript
public readonly trailers: string[];
```

- *Type:* string[]

Optional list of trailers to append to the commit message.

---

### MergifyConditionalOperator <a name="MergifyConditionalOperator" id="projen.github.MergifyConditionalOperator"></a>

The Mergify conditional operators that can be used are: `or` and `and`.

Note: The number of nested conditions is limited to 3.

> [https://docs.mergify.io/conditions/#combining-conditions-with-operators](https://docs.mergify.io/conditions/#combining-conditions-with-operators)

#### Initializer <a name="Initializer" id="projen.github.MergifyConditionalOperator.Initializer"></a>

```typescript
import { github } from 'projen'

const mergifyConditionalOperator: github.MergifyConditionalOperator = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergifyConditionalOperator.property.and">and</a></code> | <code>string \| <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]</code> | *No description.* |
| <code><a href="#projen.github.MergifyConditionalOperator.property.or">or</a></code> | <code>string \| <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]</code> | *No description.* |

---

##### `and`<sup>Optional</sup> <a name="and" id="projen.github.MergifyConditionalOperator.property.and"></a>

```typescript
public readonly and: (string | MergifyConditionalOperator)[];
```

- *Type:* string | <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]

---

##### `or`<sup>Optional</sup> <a name="or" id="projen.github.MergifyConditionalOperator.property.or"></a>

```typescript
public readonly or: (string | MergifyConditionalOperator)[];
```

- *Type:* string | <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]

---

### MergifyOptions <a name="MergifyOptions" id="projen.github.MergifyOptions"></a>

Configure Mergify.

This currently only offers a subset of options available.

> [https://docs.mergify.com/configuration/file-format/](https://docs.mergify.com/configuration/file-format/)

#### Initializer <a name="Initializer" id="projen.github.MergifyOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const mergifyOptions: github.MergifyOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergifyOptions.property.queues">queues</a></code> | <code><a href="#projen.github.MergifyQueue">MergifyQueue</a>[]</code> | The available merge queues. |
| <code><a href="#projen.github.MergifyOptions.property.rules">rules</a></code> | <code><a href="#projen.github.MergifyRule">MergifyRule</a>[]</code> | Pull request automation rules. |

---

##### `queues`<sup>Optional</sup> <a name="queues" id="projen.github.MergifyOptions.property.queues"></a>

```typescript
public readonly queues: MergifyQueue[];
```

- *Type:* <a href="#projen.github.MergifyQueue">MergifyQueue</a>[]

The available merge queues.

---

##### `rules`<sup>Optional</sup> <a name="rules" id="projen.github.MergifyOptions.property.rules"></a>

```typescript
public readonly rules: MergifyRule[];
```

- *Type:* <a href="#projen.github.MergifyRule">MergifyRule</a>[]

Pull request automation rules.

---

### MergifyQueue <a name="MergifyQueue" id="projen.github.MergifyQueue"></a>

#### Initializer <a name="Initializer" id="projen.github.MergifyQueue.Initializer"></a>

```typescript
import { github } from 'projen'

const mergifyQueue: github.MergifyQueue = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergifyQueue.property.name">name</a></code> | <code>string</code> | The name of the queue. |
| <code><a href="#projen.github.MergifyQueue.property.commitMessageFormat">commitMessageFormat</a></code> | <code><a href="#projen.github.MergifyCommitMessageFormat">MergifyCommitMessageFormat</a></code> | When merging with the merge or squash method, configure the title, body, and trailers of the resulting commit. |
| <code><a href="#projen.github.MergifyQueue.property.commitMessageTemplate">commitMessageTemplate</a></code> | <code>string</code> | Template to use as the commit message when using the merge or squash merge method. |
| <code><a href="#projen.github.MergifyQueue.property.mergeConditions">mergeConditions</a></code> | <code>string \| <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]</code> | The list of conditions to match to get the queued pull request merged. |
| <code><a href="#projen.github.MergifyQueue.property.mergeMethod">mergeMethod</a></code> | <code>string</code> | Merge method to use. |
| <code><a href="#projen.github.MergifyQueue.property.queueConditions">queueConditions</a></code> | <code>string \| <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]</code> | The list of conditions that needs to match to queue the pull request. |
| <code><a href="#projen.github.MergifyQueue.property.updateMethod">updateMethod</a></code> | <code>string</code> | Method to use to update the pull request with its base branch when the speculative check is done in-place. |

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.MergifyQueue.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the queue.

---

##### `commitMessageFormat`<sup>Optional</sup> <a name="commitMessageFormat" id="projen.github.MergifyQueue.property.commitMessageFormat"></a>

```typescript
public readonly commitMessageFormat: MergifyCommitMessageFormat;
```

- *Type:* <a href="#projen.github.MergifyCommitMessageFormat">MergifyCommitMessageFormat</a>

When merging with the merge or squash method, configure the title, body, and trailers of the resulting commit.

> [https://docs.mergify.com/workflow/actions/merge/#customizing-the-commit-message](https://docs.mergify.com/workflow/actions/merge/#customizing-the-commit-message)

---

##### ~~`commitMessageTemplate`~~<sup>Optional</sup> <a name="commitMessageTemplate" id="projen.github.MergifyQueue.property.commitMessageTemplate"></a>

- *Deprecated:* Use `commitMessageFormat` instead.

```typescript
public readonly commitMessageTemplate: string;
```

- *Type:* string

Template to use as the commit message when using the merge or squash merge method.

---

##### `mergeConditions`<sup>Optional</sup> <a name="mergeConditions" id="projen.github.MergifyQueue.property.mergeConditions"></a>

```typescript
public readonly mergeConditions: (string | MergifyConditionalOperator)[];
```

- *Type:* string | <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]

The list of conditions to match to get the queued pull request merged.

This automatically includes the queueConditions.
In case of speculative merge pull request, the merge conditions are evaluated against the temporary pull request instead of the original one.

> [https://docs.mergify.com/conditions/#conditions](https://docs.mergify.com/conditions/#conditions)

---

##### `mergeMethod`<sup>Optional</sup> <a name="mergeMethod" id="projen.github.MergifyQueue.property.mergeMethod"></a>

```typescript
public readonly mergeMethod: string;
```

- *Type:* string
- *Default:* "merge"

Merge method to use.

Possible values are `merge`, `squash`, `rebase` or `fast-forward`.
`fast-forward` is not supported on queues with `speculative_checks` > 1, `batch_size` > 1, or with `allow_inplace_checks` set to false.

---

##### `queueConditions`<sup>Optional</sup> <a name="queueConditions" id="projen.github.MergifyQueue.property.queueConditions"></a>

```typescript
public readonly queueConditions: (string | MergifyConditionalOperator)[];
```

- *Type:* string | <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]

The list of conditions that needs to match to queue the pull request.

> [https://docs.mergify.com/conditions/#conditions](https://docs.mergify.com/conditions/#conditions)

---

##### `updateMethod`<sup>Optional</sup> <a name="updateMethod" id="projen.github.MergifyQueue.property.updateMethod"></a>

```typescript
public readonly updateMethod: string;
```

- *Type:* string
- *Default:* `merge` for all merge methods except `fast-forward` where `rebase` is used

Method to use to update the pull request with its base branch when the speculative check is done in-place.

Possible values:
 - `merge` to merge the base branch into the pull request.
 - `rebase` to rebase the pull request against its base branch.

Note that the `rebase` method has some drawbacks, see Mergify docs for details.

> [https://docs.mergify.com/actions/queue/#queue-rules](https://docs.mergify.com/actions/queue/#queue-rules)

---

### MergifyRule <a name="MergifyRule" id="projen.github.MergifyRule"></a>

#### Initializer <a name="Initializer" id="projen.github.MergifyRule.Initializer"></a>

```typescript
import { github } from 'projen'

const mergifyRule: github.MergifyRule = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.MergifyRule.property.actions">actions</a></code> | <code>{[ key: string ]: any}</code> | A dictionary made of Actions that will be executed on the matching pull requests. |
| <code><a href="#projen.github.MergifyRule.property.conditions">conditions</a></code> | <code>string \| <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]</code> | A list of Conditions string that must match against the pull request for the rule to be applied. |
| <code><a href="#projen.github.MergifyRule.property.name">name</a></code> | <code>string</code> | The name of the rule. |

---

##### `actions`<sup>Required</sup> <a name="actions" id="projen.github.MergifyRule.property.actions"></a>

```typescript
public readonly actions: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

A dictionary made of Actions that will be executed on the matching pull requests.

> [https://docs.mergify.io/actions/#actions](https://docs.mergify.io/actions/#actions)

---

##### `conditions`<sup>Required</sup> <a name="conditions" id="projen.github.MergifyRule.property.conditions"></a>

```typescript
public readonly conditions: (string | MergifyConditionalOperator)[];
```

- *Type:* string | <a href="#projen.github.MergifyConditionalOperator">MergifyConditionalOperator</a>[]

A list of Conditions string that must match against the pull request for the rule to be applied.

> [https://docs.mergify.io/conditions/#conditions](https://docs.mergify.io/conditions/#conditions)

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.MergifyRule.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the rule.

This is not used by the engine directly,
but is used when reporting information about a rule.

---

### PullRequestBackportOptions <a name="PullRequestBackportOptions" id="projen.github.PullRequestBackportOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.PullRequestBackportOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestBackportOptions: github.PullRequestBackportOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestBackportOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.autoApproveBackport">autoApproveBackport</a></code> | <code>boolean</code> | Automatically approve backport PRs if the 'auto approve' workflow is available. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.backportBranchNamePrefix">backportBranchNamePrefix</a></code> | <code>string</code> | The prefix used to name backport branches. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.backportPRLabels">backportPRLabels</a></code> | <code>string[]</code> | The labels added to the created backport PR. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.branches">branches</a></code> | <code>string[]</code> | List of branches that can be a target for backports. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.createWithConflicts">createWithConflicts</a></code> | <code>boolean</code> | Should this created Backport PRs with conflicts. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.labelPrefix">labelPrefix</a></code> | <code>string</code> | The prefix used to detect PRs that should be backported. |
| <code><a href="#projen.github.PullRequestBackportOptions.property.workflowName">workflowName</a></code> | <code>string</code> | The name of the workflow. |

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.PullRequestBackportOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.PullRequestBackportOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `autoApproveBackport`<sup>Optional</sup> <a name="autoApproveBackport" id="projen.github.PullRequestBackportOptions.property.autoApproveBackport"></a>

```typescript
public readonly autoApproveBackport: boolean;
```

- *Type:* boolean
- *Default:* true

Automatically approve backport PRs if the 'auto approve' workflow is available.

---

##### `backportBranchNamePrefix`<sup>Optional</sup> <a name="backportBranchNamePrefix" id="projen.github.PullRequestBackportOptions.property.backportBranchNamePrefix"></a>

```typescript
public readonly backportBranchNamePrefix: string;
```

- *Type:* string
- *Default:* "backport/"

The prefix used to name backport branches.

Make sure to include a separator at the end like `/` or `_`.

---

##### `backportPRLabels`<sup>Optional</sup> <a name="backportPRLabels" id="projen.github.PullRequestBackportOptions.property.backportPRLabels"></a>

```typescript
public readonly backportPRLabels: string[];
```

- *Type:* string[]
- *Default:* ["backport"]

The labels added to the created backport PR.

---

##### `branches`<sup>Optional</sup> <a name="branches" id="projen.github.PullRequestBackportOptions.property.branches"></a>

```typescript
public readonly branches: string[];
```

- *Type:* string[]
- *Default:* allow backports to all release branches

List of branches that can be a target for backports.

---

##### `createWithConflicts`<sup>Optional</sup> <a name="createWithConflicts" id="projen.github.PullRequestBackportOptions.property.createWithConflicts"></a>

```typescript
public readonly createWithConflicts: boolean;
```

- *Type:* boolean
- *Default:* true

Should this created Backport PRs with conflicts.

Conflicts will have to be resolved manually, but a PR is always created.
Set to `false` to prevent the backport PR from being created if there are conflicts.

---

##### `labelPrefix`<sup>Optional</sup> <a name="labelPrefix" id="projen.github.PullRequestBackportOptions.property.labelPrefix"></a>

```typescript
public readonly labelPrefix: string;
```

- *Type:* string
- *Default:* "backport-to-"

The prefix used to detect PRs that should be backported.

---

##### `workflowName`<sup>Optional</sup> <a name="workflowName" id="projen.github.PullRequestBackportOptions.property.workflowName"></a>

```typescript
public readonly workflowName: string;
```

- *Type:* string
- *Default:* "backport"

The name of the workflow.

---

### PullRequestFromPatchOptions <a name="PullRequestFromPatchOptions" id="projen.github.PullRequestFromPatchOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.PullRequestFromPatchOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestFromPatchOptions: github.PullRequestFromPatchOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.pullRequestDescription">pullRequestDescription</a></code> | <code>string</code> | Description added to the pull request. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.pullRequestTitle">pullRequestTitle</a></code> | <code>string</code> | The full title used to create the pull request. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.workflowName">workflowName</a></code> | <code>string</code> | The name of the workflow that will create the PR. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.addPaths">addPaths</a></code> | <code>string[]</code> | Paths to add to the commit, mapping to the action's `add-paths` input. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.assignees">assignees</a></code> | <code>string[]</code> | Assignees to add on the PR. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.baseBranch">baseBranch</a></code> | <code>string</code> | Sets the pull request base branch. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.branchName">branchName</a></code> | <code>string</code> | The pull request branch name. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.credentials">credentials</a></code> | <code><a href="#projen.github.GithubCredentials">GithubCredentials</a></code> | The job credentials used to create the pull request. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.deleteBranch">deleteBranch</a></code> | <code>boolean</code> | Whether to delete the pull request branch when the pull request is closed, mapping to the action's `delete-branch` input. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.gitIdentity">gitIdentity</a></code> | <code><a href="#projen.github.GitIdentity">GitIdentity</a></code> | The git identity used to create the commit. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.labels">labels</a></code> | <code>string[]</code> | Labels to apply on the PR. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.signoff">signoff</a></code> | <code>boolean</code> | Add Signed-off-by line by the committer at the end of the commit log message. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.stepId">stepId</a></code> | <code>string</code> | The step ID which produces the output which indicates if a patch was created. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.stepName">stepName</a></code> | <code>string</code> | The name of the step displayed on GitHub. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.patch">patch</a></code> | <code><a href="#projen.github.PullRequestPatchSource">PullRequestPatchSource</a></code> | Information about the patch that is used to create the pull request. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.jobName">jobName</a></code> | <code>string</code> | The name of the job displayed on GitHub. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.PullRequestFromPatchOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |

---

##### `pullRequestDescription`<sup>Required</sup> <a name="pullRequestDescription" id="projen.github.PullRequestFromPatchOptions.property.pullRequestDescription"></a>

```typescript
public readonly pullRequestDescription: string;
```

- *Type:* string

Description added to the pull request.

Providence information are automatically added.

---

##### `pullRequestTitle`<sup>Required</sup> <a name="pullRequestTitle" id="projen.github.PullRequestFromPatchOptions.property.pullRequestTitle"></a>

```typescript
public readonly pullRequestTitle: string;
```

- *Type:* string

The full title used to create the pull request.

If PR titles are validated in this repo, the title should comply with the respective rules.

---

##### `workflowName`<sup>Required</sup> <a name="workflowName" id="projen.github.PullRequestFromPatchOptions.property.workflowName"></a>

```typescript
public readonly workflowName: string;
```

- *Type:* string

The name of the workflow that will create the PR.

---

##### `addPaths`<sup>Optional</sup> <a name="addPaths" id="projen.github.PullRequestFromPatchOptions.property.addPaths"></a>

```typescript
public readonly addPaths: string[];
```

- *Type:* string[]
- *Default:* all paths

Paths to add to the commit, mapping to the action's `add-paths` input.

---

##### `assignees`<sup>Optional</sup> <a name="assignees" id="projen.github.PullRequestFromPatchOptions.property.assignees"></a>

```typescript
public readonly assignees: string[];
```

- *Type:* string[]
- *Default:* no assignees

Assignees to add on the PR.

---

##### `baseBranch`<sup>Optional</sup> <a name="baseBranch" id="projen.github.PullRequestFromPatchOptions.property.baseBranch"></a>

```typescript
public readonly baseBranch: string;
```

- *Type:* string
- *Default:* The branch checked out in the workflow.

Sets the pull request base branch.

---

##### `branchName`<sup>Optional</sup> <a name="branchName" id="projen.github.PullRequestFromPatchOptions.property.branchName"></a>

```typescript
public readonly branchName: string;
```

- *Type:* string
- *Default:* `github-actions/${options.workflowName}`

The pull request branch name.

---

##### `credentials`<sup>Optional</sup> <a name="credentials" id="projen.github.PullRequestFromPatchOptions.property.credentials"></a>

```typescript
public readonly credentials: GithubCredentials;
```

- *Type:* <a href="#projen.github.GithubCredentials">GithubCredentials</a>

The job credentials used to create the pull request.

Provided credentials must have permissions to create a pull request on the repository.

---

##### `deleteBranch`<sup>Optional</sup> <a name="deleteBranch" id="projen.github.PullRequestFromPatchOptions.property.deleteBranch"></a>

```typescript
public readonly deleteBranch: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to delete the pull request branch when the pull request is closed, mapping to the action's `delete-branch` input.

---

##### `gitIdentity`<sup>Optional</sup> <a name="gitIdentity" id="projen.github.PullRequestFromPatchOptions.property.gitIdentity"></a>

```typescript
public readonly gitIdentity: GitIdentity;
```

- *Type:* <a href="#projen.github.GitIdentity">GitIdentity</a>
- *Default:* default GitHub Actions user

The git identity used to create the commit.

---

##### `labels`<sup>Optional</sup> <a name="labels" id="projen.github.PullRequestFromPatchOptions.property.labels"></a>

```typescript
public readonly labels: string[];
```

- *Type:* string[]
- *Default:* no labels.

Labels to apply on the PR.

---

##### `signoff`<sup>Optional</sup> <a name="signoff" id="projen.github.PullRequestFromPatchOptions.property.signoff"></a>

```typescript
public readonly signoff: boolean;
```

- *Type:* boolean
- *Default:* true

Add Signed-off-by line by the committer at the end of the commit log message.

---

##### `stepId`<sup>Optional</sup> <a name="stepId" id="projen.github.PullRequestFromPatchOptions.property.stepId"></a>

```typescript
public readonly stepId: string;
```

- *Type:* string
- *Default:* "create_pr"

The step ID which produces the output which indicates if a patch was created.

---

##### `stepName`<sup>Optional</sup> <a name="stepName" id="projen.github.PullRequestFromPatchOptions.property.stepName"></a>

```typescript
public readonly stepName: string;
```

- *Type:* string
- *Default:* "Create Pull Request"

The name of the step displayed on GitHub.

---

##### `patch`<sup>Required</sup> <a name="patch" id="projen.github.PullRequestFromPatchOptions.property.patch"></a>

```typescript
public readonly patch: PullRequestPatchSource;
```

- *Type:* <a href="#projen.github.PullRequestPatchSource">PullRequestPatchSource</a>

Information about the patch that is used to create the pull request.

---

##### `jobName`<sup>Optional</sup> <a name="jobName" id="projen.github.PullRequestFromPatchOptions.property.jobName"></a>

```typescript
public readonly jobName: string;
```

- *Type:* string
- *Default:* "Create Pull Request"

The name of the job displayed on GitHub.

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.PullRequestFromPatchOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.PullRequestFromPatchOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

### PullRequestLintOptions <a name="PullRequestLintOptions" id="projen.github.PullRequestLintOptions"></a>

Options for PullRequestLint.

#### Initializer <a name="Initializer" id="projen.github.PullRequestLintOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestLintOptions: github.PullRequestLintOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestLintOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.PullRequestLintOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.PullRequestLintOptions.property.consolidatedStatusCheck">consolidatedStatusCheck</a></code> | <code>boolean</code> | Add a job that combines the results of all checks into a single status check. |
| <code><a href="#projen.github.PullRequestLintOptions.property.contributorStatement">contributorStatement</a></code> | <code>string</code> | Require a contributor statement to be included in the PR description. |
| <code><a href="#projen.github.PullRequestLintOptions.property.contributorStatementOptions">contributorStatementOptions</a></code> | <code><a href="#projen.github.ContributorStatementOptions">ContributorStatementOptions</a></code> | Options for requiring a contributor statement on Pull Requests. |
| <code><a href="#projen.github.PullRequestLintOptions.property.semanticTitle">semanticTitle</a></code> | <code>boolean</code> | Validate that pull request titles follow Conventional Commits. |
| <code><a href="#projen.github.PullRequestLintOptions.property.semanticTitleOptions">semanticTitleOptions</a></code> | <code><a href="#projen.github.SemanticTitleOptions">SemanticTitleOptions</a></code> | Options for validating the conventional commit title linter. |
| <code><a href="#projen.github.PullRequestLintOptions.property.trigger">trigger</a></code> | <code><a href="#projen.github.PullRequestLintTrigger">PullRequestLintTrigger</a></code> | The pull request event that triggers the workflow. |

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.PullRequestLintOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.PullRequestLintOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `consolidatedStatusCheck`<sup>Optional</sup> <a name="consolidatedStatusCheck" id="projen.github.PullRequestLintOptions.property.consolidatedStatusCheck"></a>

```typescript
public readonly consolidatedStatusCheck: boolean;
```

- *Type:* boolean
- *Default:* true

Add a job that combines the results of all checks into a single status check.

Use this job as the required status check, so it does not need updating when checks are added or removed.

---

##### `contributorStatement`<sup>Optional</sup> <a name="contributorStatement" id="projen.github.PullRequestLintOptions.property.contributorStatement"></a>

```typescript
public readonly contributorStatement: string;
```

- *Type:* string
- *Default:* no contributor statement is required

Require a contributor statement to be included in the PR description.

For example confirming that the contribution has been made by the contributor and complies with the project's license.

Appends the statement to the end of the Pull Request template.

---

##### `contributorStatementOptions`<sup>Optional</sup> <a name="contributorStatementOptions" id="projen.github.PullRequestLintOptions.property.contributorStatementOptions"></a>

```typescript
public readonly contributorStatementOptions: ContributorStatementOptions;
```

- *Type:* <a href="#projen.github.ContributorStatementOptions">ContributorStatementOptions</a>
- *Default:* none

Options for requiring a contributor statement on Pull Requests.

---

##### `semanticTitle`<sup>Optional</sup> <a name="semanticTitle" id="projen.github.PullRequestLintOptions.property.semanticTitle"></a>

```typescript
public readonly semanticTitle: boolean;
```

- *Type:* boolean
- *Default:* true

Validate that pull request titles follow Conventional Commits.

> [https://www.conventionalcommits.org/](https://www.conventionalcommits.org/)

---

##### `semanticTitleOptions`<sup>Optional</sup> <a name="semanticTitleOptions" id="projen.github.PullRequestLintOptions.property.semanticTitleOptions"></a>

```typescript
public readonly semanticTitleOptions: SemanticTitleOptions;
```

- *Type:* <a href="#projen.github.SemanticTitleOptions">SemanticTitleOptions</a>
- *Default:* title must start with "feat", "fix", or "chore"

Options for validating the conventional commit title linter.

---

##### `trigger`<sup>Optional</sup> <a name="trigger" id="projen.github.PullRequestLintOptions.property.trigger"></a>

```typescript
public readonly trigger: PullRequestLintTrigger;
```

- *Type:* <a href="#projen.github.PullRequestLintTrigger">PullRequestLintTrigger</a>
- *Default:* PullRequestLintTrigger.PULL_REQUEST_TARGET

The pull request event that triggers the workflow.

---

### PullRequestPatchSource <a name="PullRequestPatchSource" id="projen.github.PullRequestPatchSource"></a>

#### Initializer <a name="Initializer" id="projen.github.PullRequestPatchSource.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestPatchSource: github.PullRequestPatchSource = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestPatchSource.property.allowUnsafePrCheckout">allowUnsafePrCheckout</a></code> | <code>boolean</code> | Allow checking out code from a fork pull request in a `workflow_run` workflow. |
| <code><a href="#projen.github.PullRequestPatchSource.property.fetchDepth">fetchDepth</a></code> | <code>number</code> | Number of commits to fetch. |
| <code><a href="#projen.github.PullRequestPatchSource.property.lfs">lfs</a></code> | <code>boolean</code> | Whether LFS is enabled for the GitHub repository. |
| <code><a href="#projen.github.PullRequestPatchSource.property.path">path</a></code> | <code>string</code> | Relative path under $GITHUB_WORKSPACE to place the repository. |
| <code><a href="#projen.github.PullRequestPatchSource.property.ref">ref</a></code> | <code>string</code> | Branch or tag name. |
| <code><a href="#projen.github.PullRequestPatchSource.property.repository">repository</a></code> | <code>string</code> | The repository (owner/repo) to use. |
| <code><a href="#projen.github.PullRequestPatchSource.property.submodules">submodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether to checkout Git submodules. |
| <code><a href="#projen.github.PullRequestPatchSource.property.token">token</a></code> | <code>string</code> | A GitHub token to use when checking out the repository. |
| <code><a href="#projen.github.PullRequestPatchSource.property.artifactName">artifactName</a></code> | <code>string</code> | The name of the patch artifact to download. |
| <code><a href="#projen.github.PullRequestPatchSource.property.patchFile">patchFile</a></code> | <code>string</code> | The name of the patch file inside the downloaded artifact. |
| <code><a href="#projen.github.PullRequestPatchSource.property.jobId">jobId</a></code> | <code>string</code> | The id of the job that created the patch file. |
| <code><a href="#projen.github.PullRequestPatchSource.property.outputName">outputName</a></code> | <code>string</code> | The name of the output that indicates if a patch has been created. |

---

##### `allowUnsafePrCheckout`<sup>Optional</sup> <a name="allowUnsafePrCheckout" id="projen.github.PullRequestPatchSource.property.allowUnsafePrCheckout"></a>

```typescript
public readonly allowUnsafePrCheckout: boolean;
```

- *Type:* boolean
- *Default:* false

Allow checking out code from a fork pull request in a `workflow_run` workflow.

Only enable this if the workflow never executes the checked out code.

---

##### `fetchDepth`<sup>Optional</sup> <a name="fetchDepth" id="projen.github.PullRequestPatchSource.property.fetchDepth"></a>

```typescript
public readonly fetchDepth: number;
```

- *Type:* number
- *Default:* 1

Number of commits to fetch.

0 indicates all history for all branches and tags.

---

##### `lfs`<sup>Optional</sup> <a name="lfs" id="projen.github.PullRequestPatchSource.property.lfs"></a>

```typescript
public readonly lfs: boolean;
```

- *Type:* boolean
- *Default:* false

Whether LFS is enabled for the GitHub repository.

---

##### `path`<sup>Optional</sup> <a name="path" id="projen.github.PullRequestPatchSource.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string
- *Default:* $GITHUB_WORKSPACE

Relative path under $GITHUB_WORKSPACE to place the repository.

---

##### `ref`<sup>Optional</sup> <a name="ref" id="projen.github.PullRequestPatchSource.property.ref"></a>

```typescript
public readonly ref: string;
```

- *Type:* string
- *Default:* the default branch is implicitly used

Branch or tag name.

---

##### `repository`<sup>Optional</sup> <a name="repository" id="projen.github.PullRequestPatchSource.property.repository"></a>

```typescript
public readonly repository: string;
```

- *Type:* string
- *Default:* the default repository is implicitly used

The repository (owner/repo) to use.

---

##### `submodules`<sup>Optional</sup> <a name="submodules" id="projen.github.PullRequestPatchSource.property.submodules"></a>

```typescript
public readonly submodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>
- *Default:* CheckoutSubmodules.DISABLED

Whether to checkout Git submodules.

---

##### `token`<sup>Optional</sup> <a name="token" id="projen.github.PullRequestPatchSource.property.token"></a>

```typescript
public readonly token: string;
```

- *Type:* string
- *Default:* the default GITHUB_TOKEN is implicitly used

A GitHub token to use when checking out the repository.

If the intent is to push changes back to the branch, then you must use a
PAT with `repo` (and possibly `workflows`) permissions.

---

##### `artifactName`<sup>Optional</sup> <a name="artifactName" id="projen.github.PullRequestPatchSource.property.artifactName"></a>

```typescript
public readonly artifactName: string;
```

- *Type:* string
- *Default:* the patch file name

The name of the patch artifact to download.

---

##### `patchFile`<sup>Optional</sup> <a name="patchFile" id="projen.github.PullRequestPatchSource.property.patchFile"></a>

```typescript
public readonly patchFile: string;
```

- *Type:* string
- *Default:* "repo.patch"

The name of the patch file inside the downloaded artifact.

---

##### `jobId`<sup>Required</sup> <a name="jobId" id="projen.github.PullRequestPatchSource.property.jobId"></a>

```typescript
public readonly jobId: string;
```

- *Type:* string

The id of the job that created the patch file.

---

##### `outputName`<sup>Required</sup> <a name="outputName" id="projen.github.PullRequestPatchSource.property.outputName"></a>

```typescript
public readonly outputName: string;
```

- *Type:* string

The name of the output that indicates if a patch has been created.

---

### PullRequestSourceBranchOptions <a name="PullRequestSourceBranchOptions" id="projen.github.PullRequestSourceBranchOptions"></a>

Options for `PullRequestSource.fromBranch`.

#### Initializer <a name="Initializer" id="projen.github.PullRequestSourceBranchOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestSourceBranchOptions: github.PullRequestSourceBranchOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestSourceBranchOptions.property.authors">authors</a></code> | <code>string[]</code> | The GitHub usernames that may author the pull request. |
| <code><a href="#projen.github.PullRequestSourceBranchOptions.property.branch">branch</a></code> | <code>string</code> | The exact branch the pull request comes from. |
| <code><a href="#projen.github.PullRequestSourceBranchOptions.property.branchPrefix">branchPrefix</a></code> | <code>string</code> | A prefix the branch the pull request comes from must start with. |
| <code><a href="#projen.github.PullRequestSourceBranchOptions.property.targetBranches">targetBranches</a></code> | <code>string[]</code> | The branches the pull request may target. |

---

##### `authors`<sup>Optional</sup> <a name="authors" id="projen.github.PullRequestSourceBranchOptions.property.authors"></a>

```typescript
public readonly authors: string[];
```

- *Type:* string[]
- *Default:* any author

The GitHub usernames that may author the pull request.

---

##### `branch`<sup>Optional</sup> <a name="branch" id="projen.github.PullRequestSourceBranchOptions.property.branch"></a>

```typescript
public readonly branch: string;
```

- *Type:* string
- *Default:* use `branchPrefix`

The exact branch the pull request comes from.

---

##### `branchPrefix`<sup>Optional</sup> <a name="branchPrefix" id="projen.github.PullRequestSourceBranchOptions.property.branchPrefix"></a>

```typescript
public readonly branchPrefix: string;
```

- *Type:* string
- *Default:* use `branch`

A prefix the branch the pull request comes from must start with.

Make sure to include a separator at the end like `/` or `-`.

---

##### `targetBranches`<sup>Optional</sup> <a name="targetBranches" id="projen.github.PullRequestSourceBranchOptions.property.targetBranches"></a>

```typescript
public readonly targetBranches: string[];
```

- *Type:* string[]
- *Default:* any target branch

The branches the pull request may target.

---

### PullRequestSourceUsersOptions <a name="PullRequestSourceUsersOptions" id="projen.github.PullRequestSourceUsersOptions"></a>

Options for `PullRequestSource.fromUsers`.

#### Initializer <a name="Initializer" id="projen.github.PullRequestSourceUsersOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestSourceUsersOptions: github.PullRequestSourceUsersOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestSourceUsersOptions.property.logins">logins</a></code> | <code>string[]</code> | The GitHub usernames that may author the pull request. |

---

##### `logins`<sup>Required</sup> <a name="logins" id="projen.github.PullRequestSourceUsersOptions.property.logins"></a>

```typescript
public readonly logins: string[];
```

- *Type:* string[]

The GitHub usernames that may author the pull request.

---

### PullRequestTemplateOptions <a name="PullRequestTemplateOptions" id="projen.github.PullRequestTemplateOptions"></a>

Options for `PullRequestTemplate`.

#### Initializer <a name="Initializer" id="projen.github.PullRequestTemplateOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const pullRequestTemplateOptions: github.PullRequestTemplateOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.PullRequestTemplateOptions.property.lines">lines</a></code> | <code>string[]</code> | The contents of the template. |

---

##### `lines`<sup>Optional</sup> <a name="lines" id="projen.github.PullRequestTemplateOptions.property.lines"></a>

```typescript
public readonly lines: string[];
```

- *Type:* string[]
- *Default:* a standard default template will be created.

The contents of the template.

You can use `addLine()` to add additional lines.

---

### SemanticTitleOptions <a name="SemanticTitleOptions" id="projen.github.SemanticTitleOptions"></a>

Options for linting that PR titles follow Conventional Commits.

> [https://www.conventionalcommits.org/](https://www.conventionalcommits.org/)

#### Initializer <a name="Initializer" id="projen.github.SemanticTitleOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const semanticTitleOptions: github.SemanticTitleOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.SemanticTitleOptions.property.requireScope">requireScope</a></code> | <code>boolean</code> | Configure that a scope must always be provided. |
| <code><a href="#projen.github.SemanticTitleOptions.property.scopes">scopes</a></code> | <code>string[]</code> | Configure which scopes are allowed (newline-delimited). |
| <code><a href="#projen.github.SemanticTitleOptions.property.types">types</a></code> | <code>string[]</code> | Configure a list of commit types that are allowed. |

---

##### `requireScope`<sup>Optional</sup> <a name="requireScope" id="projen.github.SemanticTitleOptions.property.requireScope"></a>

```typescript
public readonly requireScope: boolean;
```

- *Type:* boolean
- *Default:* false

Configure that a scope must always be provided.

e.g. feat(ui), fix(core)

---

##### `scopes`<sup>Optional</sup> <a name="scopes" id="projen.github.SemanticTitleOptions.property.scopes"></a>

```typescript
public readonly scopes: string[];
```

- *Type:* string[]
- *Default:* all scopes allowed

Configure which scopes are allowed (newline-delimited).

These are regex patterns auto-wrapped in `^ $`.

---

##### `types`<sup>Optional</sup> <a name="types" id="projen.github.SemanticTitleOptions.property.types"></a>

```typescript
public readonly types: string[];
```

- *Type:* string[]
- *Default:* ["feat", "fix", "chore"]

Configure a list of commit types that are allowed.

---

### SetupGitIdentityOptions <a name="SetupGitIdentityOptions" id="projen.github.SetupGitIdentityOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.SetupGitIdentityOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const setupGitIdentityOptions: github.SetupGitIdentityOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Sets environment variables for steps to use in the runner environment. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.id">id</a></code> | <code>string</code> | A unique identifier for the step. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.if">if</a></code> | <code>string</code> | You can use the if conditional to prevent a job from running unless a condition is met. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.name">name</a></code> | <code>string</code> | A name for your step to display on GitHub. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.shell">shell</a></code> | <code>string</code> | Overrides the default shell settings in the runner's operating system and the job's default. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.workingDirectory">workingDirectory</a></code> | <code>string</code> | Specifies a working directory for a step. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.background">background</a></code> | <code>boolean</code> | Runs a step asynchronously so the job continues to the next step without waiting for it to finish. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.cancel">cancel</a></code> | <code>string</code> | Gracefully terminates a running background step, referenced by its `id`. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.continueOnError">continueOnError</a></code> | <code>boolean</code> | Prevents a job from failing when a step fails. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.parallel">parallel</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Runs a group of steps concurrently, then waits for all of them to finish before continuing. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.timeoutMinutes">timeoutMinutes</a></code> | <code>number</code> | The maximum number of minutes to run the step before killing the process. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.wait">wait</a></code> | <code>string[]</code> | Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.waitAll">waitAll</a></code> | <code>boolean</code> | Pauses the job until all active background steps complete. |
| <code><a href="#projen.github.SetupGitIdentityOptions.property.gitIdentity">gitIdentity</a></code> | <code><a href="#projen.github.GitIdentity">GitIdentity</a></code> | The identity to use. |

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.SetupGitIdentityOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Sets environment variables for steps to use in the runner environment.

You can also set environment variables for the entire workflow or a job.

---

##### `id`<sup>Optional</sup> <a name="id" id="projen.github.SetupGitIdentityOptions.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

A unique identifier for the step.

You can use the id to reference the
step in contexts.

---

##### `if`<sup>Optional</sup> <a name="if" id="projen.github.SetupGitIdentityOptions.property.if"></a>

```typescript
public readonly if: string;
```

- *Type:* string

You can use the if conditional to prevent a job from running unless a condition is met.

You can use any supported context and expression to
create a conditional.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.SetupGitIdentityOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

A name for your step to display on GitHub.

---

##### `shell`<sup>Optional</sup> <a name="shell" id="projen.github.SetupGitIdentityOptions.property.shell"></a>

```typescript
public readonly shell: string;
```

- *Type:* string

Overrides the default shell settings in the runner's operating system and the job's default.

Refer to GitHub documentation for allowed values.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell)

---

##### `workingDirectory`<sup>Optional</sup> <a name="workingDirectory" id="projen.github.SetupGitIdentityOptions.property.workingDirectory"></a>

```typescript
public readonly workingDirectory: string;
```

- *Type:* string

Specifies a working directory for a step.

Overrides a job's working directory.

---

##### `background`<sup>Optional</sup> <a name="background" id="projen.github.SetupGitIdentityOptions.property.background"></a>

```typescript
public readonly background: boolean;
```

- *Type:* boolean

Runs a step asynchronously so the job continues to the next step without waiting for it to finish.

Use for long-running processes, such as
databases, servers, or monitoring tasks, that need to run alongside other
steps.

Synchronize with background steps later using `wait` or `waitAll`, or
stop them with `cancel`. Give the step an `id` so it can be referenced.

A maximum of 10 background steps can run concurrently in a single job;
additional background steps are queued until a slot is free.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground)

---

##### `cancel`<sup>Optional</sup> <a name="cancel" id="projen.github.SetupGitIdentityOptions.property.cancel"></a>

```typescript
public readonly cancel: string;
```

- *Type:* string

Gracefully terminates a running background step, referenced by its `id`.

The runner sends the step's process a termination signal (SIGTERM) so it
can clean up, and forcibly stops it (SIGKILL) if it does not exit within
a short grace period.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel)

---

##### `continueOnError`<sup>Optional</sup> <a name="continueOnError" id="projen.github.SetupGitIdentityOptions.property.continueOnError"></a>

```typescript
public readonly continueOnError: boolean;
```

- *Type:* boolean

Prevents a job from failing when a step fails.

Set to true to allow a job
to pass when this step fails.

---

##### `parallel`<sup>Optional</sup> <a name="parallel" id="projen.github.SetupGitIdentityOptions.property.parallel"></a>

```typescript
public readonly parallel: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]

Runs a group of steps concurrently, then waits for all of them to finish before continuing.

This is shorthand for declaring each step with
`background: true` followed by a `wait` step.

Use this when you have a self-contained group of independent steps that
can all run at the same time and don't need to be referenced
individually. Use `background` instead when you need finer control, such
as starting a long-running process that stays up while later steps run.

Each step in the group is subject to the same 10-step concurrency limit
as other background steps. Cannot be used inside a composite action.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel)

---

##### `timeoutMinutes`<sup>Optional</sup> <a name="timeoutMinutes" id="projen.github.SetupGitIdentityOptions.property.timeoutMinutes"></a>

```typescript
public readonly timeoutMinutes: number;
```

- *Type:* number

The maximum number of minutes to run the step before killing the process.

---

##### `wait`<sup>Optional</sup> <a name="wait" id="projen.github.SetupGitIdentityOptions.property.wait"></a>

```typescript
public readonly wait: string[];
```

- *Type:* string[]

Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for.

This step performs no work itself; it only blocks until the referenced
background steps finish. If a referenced background step failed, the
`wait` step fails too.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait)

---

##### `waitAll`<sup>Optional</sup> <a name="waitAll" id="projen.github.SetupGitIdentityOptions.property.waitAll"></a>

```typescript
public readonly waitAll: boolean;
```

- *Type:* boolean

Pauses the job until all active background steps complete.

Fails if any
of the background steps it waits on failed, unless `continueOnError` is
set on this step.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all)

---

##### `gitIdentity`<sup>Required</sup> <a name="gitIdentity" id="projen.github.SetupGitIdentityOptions.property.gitIdentity"></a>

```typescript
public readonly gitIdentity: GitIdentity;
```

- *Type:* <a href="#projen.github.GitIdentity">GitIdentity</a>

The identity to use.

---

### StaleBehavior <a name="StaleBehavior" id="projen.github.StaleBehavior"></a>

Stale behavior.

#### Initializer <a name="Initializer" id="projen.github.StaleBehavior.Initializer"></a>

```typescript
import { github } from 'projen'

const staleBehavior: github.StaleBehavior = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.StaleBehavior.property.closeMessage">closeMessage</a></code> | <code>string</code> | The comment to add to the issue/PR when it's closed. |
| <code><a href="#projen.github.StaleBehavior.property.daysBeforeClose">daysBeforeClose</a></code> | <code>number</code> | Days until the issue/PR is closed after it is marked as "Stale". |
| <code><a href="#projen.github.StaleBehavior.property.daysBeforeStale">daysBeforeStale</a></code> | <code>number</code> | How many days until the issue or pull request is marked as "Stale". |
| <code><a href="#projen.github.StaleBehavior.property.enabled">enabled</a></code> | <code>boolean</code> | Determines if this behavior is enabled. |
| <code><a href="#projen.github.StaleBehavior.property.exemptLabels">exemptLabels</a></code> | <code>string[]</code> | Label which exempt an issue/PR from becoming stale. |
| <code><a href="#projen.github.StaleBehavior.property.staleLabel">staleLabel</a></code> | <code>string</code> | The label to apply to the issue/PR when it becomes stale. |
| <code><a href="#projen.github.StaleBehavior.property.staleMessage">staleMessage</a></code> | <code>string</code> | The comment to add to the issue/PR when it becomes stale. |

---

##### `closeMessage`<sup>Optional</sup> <a name="closeMessage" id="projen.github.StaleBehavior.property.closeMessage"></a>

```typescript
public readonly closeMessage: string;
```

- *Type:* string
- *Default:* "Closing this pull request as it hasn\'t seen activity for a while. Please add a comment

The comment to add to the issue/PR when it's closed.

---

##### `daysBeforeClose`<sup>Optional</sup> <a name="daysBeforeClose" id="projen.github.StaleBehavior.property.daysBeforeClose"></a>

```typescript
public readonly daysBeforeClose: number;
```

- *Type:* number
- *Default:* 

Days until the issue/PR is closed after it is marked as "Stale".

Set to -1 to disable.

---

##### `daysBeforeStale`<sup>Optional</sup> <a name="daysBeforeStale" id="projen.github.StaleBehavior.property.daysBeforeStale"></a>

```typescript
public readonly daysBeforeStale: number;
```

- *Type:* number
- *Default:* 

How many days until the issue or pull request is marked as "Stale".

Set to -1 to disable.

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="projen.github.StaleBehavior.property.enabled"></a>

```typescript
public readonly enabled: boolean;
```

- *Type:* boolean
- *Default:* true

Determines if this behavior is enabled.

Same as setting `daysBeforeStale` and `daysBeforeClose` to `-1`.

---

##### `exemptLabels`<sup>Optional</sup> <a name="exemptLabels" id="projen.github.StaleBehavior.property.exemptLabels"></a>

```typescript
public readonly exemptLabels: string[];
```

- *Type:* string[]
- *Default:* ["backlog"]

Label which exempt an issue/PR from becoming stale.

Set to `[]` to disable.

---

##### `staleLabel`<sup>Optional</sup> <a name="staleLabel" id="projen.github.StaleBehavior.property.staleLabel"></a>

```typescript
public readonly staleLabel: string;
```

- *Type:* string
- *Default:* "stale"

The label to apply to the issue/PR when it becomes stale.

---

##### `staleMessage`<sup>Optional</sup> <a name="staleMessage" id="projen.github.StaleBehavior.property.staleMessage"></a>

```typescript
public readonly staleMessage: string;
```

- *Type:* string
- *Default:* "This pull request is now marked as stale because hasn\'t seen activity for a while. Add a comment or it will be closed soon."

The comment to add to the issue/PR when it becomes stale.

---

### StaleOptions <a name="StaleOptions" id="projen.github.StaleOptions"></a>

Options for `Stale`.

#### Initializer <a name="Initializer" id="projen.github.StaleOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const staleOptions: github.StaleOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.StaleOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.StaleOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.StaleOptions.property.issues">issues</a></code> | <code><a href="#projen.github.StaleBehavior">StaleBehavior</a></code> | How to handle stale issues. |
| <code><a href="#projen.github.StaleOptions.property.pullRequest">pullRequest</a></code> | <code><a href="#projen.github.StaleBehavior">StaleBehavior</a></code> | How to handle stale pull requests. |

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.StaleOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.StaleOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `issues`<sup>Optional</sup> <a name="issues" id="projen.github.StaleOptions.property.issues"></a>

```typescript
public readonly issues: StaleBehavior;
```

- *Type:* <a href="#projen.github.StaleBehavior">StaleBehavior</a>
- *Default:* By default, stale issues with no activity will be marked as stale after 60 days and closed within 7 days.

How to handle stale issues.

---

##### `pullRequest`<sup>Optional</sup> <a name="pullRequest" id="projen.github.StaleOptions.property.pullRequest"></a>

```typescript
public readonly pullRequest: StaleBehavior;
```

- *Type:* <a href="#projen.github.StaleBehavior">StaleBehavior</a>
- *Default:* By default, pull requests with no activity will be marked as stale after 14 days and closed within 2 days with relevant comments.

How to handle stale pull requests.

---

### TaskWorkflowJobOptions <a name="TaskWorkflowJobOptions" id="projen.github.TaskWorkflowJobOptions"></a>

Options to create the Job associated with a TaskWorkflow.

#### Initializer <a name="Initializer" id="projen.github.TaskWorkflowJobOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const taskWorkflowJobOptions: github.TaskWorkflowJobOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.permissions">permissions</a></code> | <code><a href="#projen.github.workflows.JobPermissions">JobPermissions</a></code> | Permissions for the build job. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.artifactsDirectory">artifactsDirectory</a></code> | <code>string</code> | A directory name which contains artifacts to be uploaded (e.g. `dist`). If this is set, the contents of this directory will be uploaded as an artifact at the end of the workflow run, even if other steps fail. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.checkoutSubmodules">checkoutSubmodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether to checkout Git submodules. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.checkoutWith">checkoutWith</a></code> | <code><a href="#projen.github.CheckoutWith">CheckoutWith</a></code> | Override for the `with` property of the source code checkout step. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.condition">condition</a></code> | <code>string</code> | Adds an 'if' condition to the workflow. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.container">container</a></code> | <code><a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.downloadLfs">downloadLfs</a></code> | <code>boolean</code> | Whether to download files from Git LFS for this workflow. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Workflow environment variables. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.environment">environment</a></code> | <code>string</code> | The GitHub Actions environment used for the job. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.gitIdentity">gitIdentity</a></code> | <code><a href="#projen.github.GitIdentity">GitIdentity</a></code> | The git identity to use in this workflow. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.jobDefaults">jobDefaults</a></code> | <code><a href="#projen.github.workflows.JobDefaults">JobDefaults</a></code> | Default settings for all steps in the TaskWorkflow Job. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.outputs">outputs</a></code> | <code>{[ key: string ]: <a href="#projen.github.workflows.JobStepOutput">JobStepOutput</a>}</code> | Mapping of job output names to values/expressions. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.postBuildSteps">postBuildSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Actions to run after the main build step. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.preBuildSteps">preBuildSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Steps to run before the main build step. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.preCheckoutSteps">preCheckoutSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Initial steps to run before the source code checkout. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.TaskWorkflowJobOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |

---

##### `permissions`<sup>Required</sup> <a name="permissions" id="projen.github.TaskWorkflowJobOptions.property.permissions"></a>

```typescript
public readonly permissions: JobPermissions;
```

- *Type:* <a href="#projen.github.workflows.JobPermissions">JobPermissions</a>

Permissions for the build job.

---

##### `artifactsDirectory`<sup>Optional</sup> <a name="artifactsDirectory" id="projen.github.TaskWorkflowJobOptions.property.artifactsDirectory"></a>

```typescript
public readonly artifactsDirectory: string;
```

- *Type:* string
- *Default:* not set

A directory name which contains artifacts to be uploaded (e.g. `dist`). If this is set, the contents of this directory will be uploaded as an artifact at the end of the workflow run, even if other steps fail.

---

##### `checkoutSubmodules`<sup>Optional</sup> <a name="checkoutSubmodules" id="projen.github.TaskWorkflowJobOptions.property.checkoutSubmodules"></a>

```typescript
public readonly checkoutSubmodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>
- *Default:* Use the setting on the corresponding GitHub project

Whether to checkout Git submodules.

---

##### `checkoutWith`<sup>Optional</sup> <a name="checkoutWith" id="projen.github.TaskWorkflowJobOptions.property.checkoutWith"></a>

```typescript
public readonly checkoutWith: CheckoutWith;
```

- *Type:* <a href="#projen.github.CheckoutWith">CheckoutWith</a>
- *Default:* not set

Override for the `with` property of the source code checkout step.

---

##### `condition`<sup>Optional</sup> <a name="condition" id="projen.github.TaskWorkflowJobOptions.property.condition"></a>

```typescript
public readonly condition: string;
```

- *Type:* string

Adds an 'if' condition to the workflow.

---

##### `container`<sup>Optional</sup> <a name="container" id="projen.github.TaskWorkflowJobOptions.property.container"></a>

```typescript
public readonly container: ContainerOptions;
```

- *Type:* <a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a>
- *Default:* default image

---

##### `downloadLfs`<sup>Optional</sup> <a name="downloadLfs" id="projen.github.TaskWorkflowJobOptions.property.downloadLfs"></a>

```typescript
public readonly downloadLfs: boolean;
```

- *Type:* boolean
- *Default:* Use the setting on the corresponding GitHub project

Whether to download files from Git LFS for this workflow.

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.TaskWorkflowJobOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* {}

Workflow environment variables.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="projen.github.TaskWorkflowJobOptions.property.environment"></a>

```typescript
public readonly environment: string;
```

- *Type:* string
- *Default:* no environment used

The GitHub Actions environment used for the job.

---

##### `gitIdentity`<sup>Optional</sup> <a name="gitIdentity" id="projen.github.TaskWorkflowJobOptions.property.gitIdentity"></a>

```typescript
public readonly gitIdentity: GitIdentity;
```

- *Type:* <a href="#projen.github.GitIdentity">GitIdentity</a>
- *Default:* default GitHub Actions user

The git identity to use in this workflow.

---

##### `jobDefaults`<sup>Optional</sup> <a name="jobDefaults" id="projen.github.TaskWorkflowJobOptions.property.jobDefaults"></a>

```typescript
public readonly jobDefaults: JobDefaults;
```

- *Type:* <a href="#projen.github.workflows.JobDefaults">JobDefaults</a>

Default settings for all steps in the TaskWorkflow Job.

---

##### `outputs`<sup>Optional</sup> <a name="outputs" id="projen.github.TaskWorkflowJobOptions.property.outputs"></a>

```typescript
public readonly outputs: {[ key: string ]: JobStepOutput};
```

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.JobStepOutput">JobStepOutput</a>}
- *Default:* {}

Mapping of job output names to values/expressions.

---

##### `postBuildSteps`<sup>Optional</sup> <a name="postBuildSteps" id="projen.github.TaskWorkflowJobOptions.property.postBuildSteps"></a>

```typescript
public readonly postBuildSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]
- *Default:* not set

Actions to run after the main build step.

---

##### `preBuildSteps`<sup>Optional</sup> <a name="preBuildSteps" id="projen.github.TaskWorkflowJobOptions.property.preBuildSteps"></a>

```typescript
public readonly preBuildSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]
- *Default:* not set

Steps to run before the main build step.

---

##### `preCheckoutSteps`<sup>Optional</sup> <a name="preCheckoutSteps" id="projen.github.TaskWorkflowJobOptions.property.preCheckoutSteps"></a>

```typescript
public readonly preCheckoutSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]
- *Default:* not set

Initial steps to run before the source code checkout.

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.TaskWorkflowJobOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.TaskWorkflowJobOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

### TaskWorkflowOptions <a name="TaskWorkflowOptions" id="projen.github.TaskWorkflowOptions"></a>

Options to create a TaskWorkflow.

#### Initializer <a name="Initializer" id="projen.github.TaskWorkflowOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const taskWorkflowOptions: github.TaskWorkflowOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.TaskWorkflowOptions.property.permissions">permissions</a></code> | <code><a href="#projen.github.workflows.JobPermissions">JobPermissions</a></code> | Permissions for the build job. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.artifactsDirectory">artifactsDirectory</a></code> | <code>string</code> | A directory name which contains artifacts to be uploaded (e.g. `dist`). If this is set, the contents of this directory will be uploaded as an artifact at the end of the workflow run, even if other steps fail. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.checkoutSubmodules">checkoutSubmodules</a></code> | <code><a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a></code> | Whether to checkout Git submodules. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.checkoutWith">checkoutWith</a></code> | <code><a href="#projen.github.CheckoutWith">CheckoutWith</a></code> | Override for the `with` property of the source code checkout step. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.condition">condition</a></code> | <code>string</code> | Adds an 'if' condition to the workflow. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.container">container</a></code> | <code><a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a></code> | *No description.* |
| <code><a href="#projen.github.TaskWorkflowOptions.property.downloadLfs">downloadLfs</a></code> | <code>boolean</code> | Whether to download files from Git LFS for this workflow. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Workflow environment variables. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.environment">environment</a></code> | <code>string</code> | The GitHub Actions environment used for the job. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.gitIdentity">gitIdentity</a></code> | <code><a href="#projen.github.GitIdentity">GitIdentity</a></code> | The git identity to use in this workflow. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.jobDefaults">jobDefaults</a></code> | <code><a href="#projen.github.workflows.JobDefaults">JobDefaults</a></code> | Default settings for all steps in the TaskWorkflow Job. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.outputs">outputs</a></code> | <code>{[ key: string ]: <a href="#projen.github.workflows.JobStepOutput">JobStepOutput</a>}</code> | Mapping of job output names to values/expressions. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.postBuildSteps">postBuildSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Actions to run after the main build step. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.preBuildSteps">preBuildSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Steps to run before the main build step. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.preCheckoutSteps">preCheckoutSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Initial steps to run before the source code checkout. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.runsOn">runsOn</a></code> | <code>string[]</code> | Github Runner selection labels. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.runsOnGroup">runsOnGroup</a></code> | <code>projen.GroupRunnerOptions</code> | Github Runner Group selection options. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.name">name</a></code> | <code>string</code> | The workflow name. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.task">task</a></code> | <code>projen.Task</code> | The main task to be executed. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.jobId">jobId</a></code> | <code>string</code> | The primary job id. |
| <code><a href="#projen.github.TaskWorkflowOptions.property.triggers">triggers</a></code> | <code><a href="#projen.github.workflows.Triggers">Triggers</a></code> | The triggers for the workflow. |

---

##### `permissions`<sup>Required</sup> <a name="permissions" id="projen.github.TaskWorkflowOptions.property.permissions"></a>

```typescript
public readonly permissions: JobPermissions;
```

- *Type:* <a href="#projen.github.workflows.JobPermissions">JobPermissions</a>

Permissions for the build job.

---

##### `artifactsDirectory`<sup>Optional</sup> <a name="artifactsDirectory" id="projen.github.TaskWorkflowOptions.property.artifactsDirectory"></a>

```typescript
public readonly artifactsDirectory: string;
```

- *Type:* string
- *Default:* not set

A directory name which contains artifacts to be uploaded (e.g. `dist`). If this is set, the contents of this directory will be uploaded as an artifact at the end of the workflow run, even if other steps fail.

---

##### `checkoutSubmodules`<sup>Optional</sup> <a name="checkoutSubmodules" id="projen.github.TaskWorkflowOptions.property.checkoutSubmodules"></a>

```typescript
public readonly checkoutSubmodules: CheckoutSubmodules;
```

- *Type:* <a href="#projen.github.CheckoutSubmodules">CheckoutSubmodules</a>
- *Default:* Use the setting on the corresponding GitHub project

Whether to checkout Git submodules.

---

##### `checkoutWith`<sup>Optional</sup> <a name="checkoutWith" id="projen.github.TaskWorkflowOptions.property.checkoutWith"></a>

```typescript
public readonly checkoutWith: CheckoutWith;
```

- *Type:* <a href="#projen.github.CheckoutWith">CheckoutWith</a>
- *Default:* not set

Override for the `with` property of the source code checkout step.

---

##### `condition`<sup>Optional</sup> <a name="condition" id="projen.github.TaskWorkflowOptions.property.condition"></a>

```typescript
public readonly condition: string;
```

- *Type:* string

Adds an 'if' condition to the workflow.

---

##### `container`<sup>Optional</sup> <a name="container" id="projen.github.TaskWorkflowOptions.property.container"></a>

```typescript
public readonly container: ContainerOptions;
```

- *Type:* <a href="#projen.github.workflows.ContainerOptions">ContainerOptions</a>
- *Default:* default image

---

##### `downloadLfs`<sup>Optional</sup> <a name="downloadLfs" id="projen.github.TaskWorkflowOptions.property.downloadLfs"></a>

```typescript
public readonly downloadLfs: boolean;
```

- *Type:* boolean
- *Default:* Use the setting on the corresponding GitHub project

Whether to download files from Git LFS for this workflow.

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.TaskWorkflowOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}
- *Default:* {}

Workflow environment variables.

---

##### `environment`<sup>Optional</sup> <a name="environment" id="projen.github.TaskWorkflowOptions.property.environment"></a>

```typescript
public readonly environment: string;
```

- *Type:* string
- *Default:* no environment used

The GitHub Actions environment used for the job.

---

##### `gitIdentity`<sup>Optional</sup> <a name="gitIdentity" id="projen.github.TaskWorkflowOptions.property.gitIdentity"></a>

```typescript
public readonly gitIdentity: GitIdentity;
```

- *Type:* <a href="#projen.github.GitIdentity">GitIdentity</a>
- *Default:* default GitHub Actions user

The git identity to use in this workflow.

---

##### `jobDefaults`<sup>Optional</sup> <a name="jobDefaults" id="projen.github.TaskWorkflowOptions.property.jobDefaults"></a>

```typescript
public readonly jobDefaults: JobDefaults;
```

- *Type:* <a href="#projen.github.workflows.JobDefaults">JobDefaults</a>

Default settings for all steps in the TaskWorkflow Job.

---

##### `outputs`<sup>Optional</sup> <a name="outputs" id="projen.github.TaskWorkflowOptions.property.outputs"></a>

```typescript
public readonly outputs: {[ key: string ]: JobStepOutput};
```

- *Type:* {[ key: string ]: <a href="#projen.github.workflows.JobStepOutput">JobStepOutput</a>}
- *Default:* {}

Mapping of job output names to values/expressions.

---

##### `postBuildSteps`<sup>Optional</sup> <a name="postBuildSteps" id="projen.github.TaskWorkflowOptions.property.postBuildSteps"></a>

```typescript
public readonly postBuildSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]
- *Default:* not set

Actions to run after the main build step.

---

##### `preBuildSteps`<sup>Optional</sup> <a name="preBuildSteps" id="projen.github.TaskWorkflowOptions.property.preBuildSteps"></a>

```typescript
public readonly preBuildSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]
- *Default:* not set

Steps to run before the main build step.

---

##### `preCheckoutSteps`<sup>Optional</sup> <a name="preCheckoutSteps" id="projen.github.TaskWorkflowOptions.property.preCheckoutSteps"></a>

```typescript
public readonly preCheckoutSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]
- *Default:* not set

Initial steps to run before the source code checkout.

---

##### `runsOn`<sup>Optional</sup> <a name="runsOn" id="projen.github.TaskWorkflowOptions.property.runsOn"></a>

```typescript
public readonly runsOn: string[];
```

- *Type:* string[]
- *Default:* ["ubuntu-latest"]

Github Runner selection labels.

---

##### `runsOnGroup`<sup>Optional</sup> <a name="runsOnGroup" id="projen.github.TaskWorkflowOptions.property.runsOnGroup"></a>

```typescript
public readonly runsOnGroup: GroupRunnerOptions;
```

- *Type:* projen.GroupRunnerOptions

Github Runner Group selection options.

---

##### `name`<sup>Required</sup> <a name="name" id="projen.github.TaskWorkflowOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The workflow name.

---

##### `task`<sup>Required</sup> <a name="task" id="projen.github.TaskWorkflowOptions.property.task"></a>

```typescript
public readonly task: Task;
```

- *Type:* projen.Task

The main task to be executed.

---

##### `jobId`<sup>Optional</sup> <a name="jobId" id="projen.github.TaskWorkflowOptions.property.jobId"></a>

```typescript
public readonly jobId: string;
```

- *Type:* string
- *Default:* "build"

The primary job id.

---

##### `triggers`<sup>Optional</sup> <a name="triggers" id="projen.github.TaskWorkflowOptions.property.triggers"></a>

```typescript
public readonly triggers: Triggers;
```

- *Type:* <a href="#projen.github.workflows.Triggers">Triggers</a>
- *Default:* by default workflows can only be triggered by manually.

The triggers for the workflow.

---

### UploadArtifactOptions <a name="UploadArtifactOptions" id="projen.github.UploadArtifactOptions"></a>

#### Initializer <a name="Initializer" id="projen.github.UploadArtifactOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const uploadArtifactOptions: github.UploadArtifactOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.UploadArtifactOptions.property.env">env</a></code> | <code>{[ key: string ]: string}</code> | Sets environment variables for steps to use in the runner environment. |
| <code><a href="#projen.github.UploadArtifactOptions.property.id">id</a></code> | <code>string</code> | A unique identifier for the step. |
| <code><a href="#projen.github.UploadArtifactOptions.property.if">if</a></code> | <code>string</code> | You can use the if conditional to prevent a job from running unless a condition is met. |
| <code><a href="#projen.github.UploadArtifactOptions.property.name">name</a></code> | <code>string</code> | A name for your step to display on GitHub. |
| <code><a href="#projen.github.UploadArtifactOptions.property.shell">shell</a></code> | <code>string</code> | Overrides the default shell settings in the runner's operating system and the job's default. |
| <code><a href="#projen.github.UploadArtifactOptions.property.workingDirectory">workingDirectory</a></code> | <code>string</code> | Specifies a working directory for a step. |
| <code><a href="#projen.github.UploadArtifactOptions.property.background">background</a></code> | <code>boolean</code> | Runs a step asynchronously so the job continues to the next step without waiting for it to finish. |
| <code><a href="#projen.github.UploadArtifactOptions.property.cancel">cancel</a></code> | <code>string</code> | Gracefully terminates a running background step, referenced by its `id`. |
| <code><a href="#projen.github.UploadArtifactOptions.property.continueOnError">continueOnError</a></code> | <code>boolean</code> | Prevents a job from failing when a step fails. |
| <code><a href="#projen.github.UploadArtifactOptions.property.parallel">parallel</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Runs a group of steps concurrently, then waits for all of them to finish before continuing. |
| <code><a href="#projen.github.UploadArtifactOptions.property.timeoutMinutes">timeoutMinutes</a></code> | <code>number</code> | The maximum number of minutes to run the step before killing the process. |
| <code><a href="#projen.github.UploadArtifactOptions.property.wait">wait</a></code> | <code>string[]</code> | Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for. |
| <code><a href="#projen.github.UploadArtifactOptions.property.waitAll">waitAll</a></code> | <code>boolean</code> | Pauses the job until all active background steps complete. |
| <code><a href="#projen.github.UploadArtifactOptions.property.with">with</a></code> | <code><a href="#projen.github.UploadArtifactWith">UploadArtifactWith</a></code> | Options for `upload-artifact`. |

---

##### `env`<sup>Optional</sup> <a name="env" id="projen.github.UploadArtifactOptions.property.env"></a>

```typescript
public readonly env: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

Sets environment variables for steps to use in the runner environment.

You can also set environment variables for the entire workflow or a job.

---

##### `id`<sup>Optional</sup> <a name="id" id="projen.github.UploadArtifactOptions.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

A unique identifier for the step.

You can use the id to reference the
step in contexts.

---

##### `if`<sup>Optional</sup> <a name="if" id="projen.github.UploadArtifactOptions.property.if"></a>

```typescript
public readonly if: string;
```

- *Type:* string

You can use the if conditional to prevent a job from running unless a condition is met.

You can use any supported context and expression to
create a conditional.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.UploadArtifactOptions.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

A name for your step to display on GitHub.

---

##### `shell`<sup>Optional</sup> <a name="shell" id="projen.github.UploadArtifactOptions.property.shell"></a>

```typescript
public readonly shell: string;
```

- *Type:* string

Overrides the default shell settings in the runner's operating system and the job's default.

Refer to GitHub documentation for allowed values.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsshell)

---

##### `workingDirectory`<sup>Optional</sup> <a name="workingDirectory" id="projen.github.UploadArtifactOptions.property.workingDirectory"></a>

```typescript
public readonly workingDirectory: string;
```

- *Type:* string

Specifies a working directory for a step.

Overrides a job's working directory.

---

##### `background`<sup>Optional</sup> <a name="background" id="projen.github.UploadArtifactOptions.property.background"></a>

```typescript
public readonly background: boolean;
```

- *Type:* boolean

Runs a step asynchronously so the job continues to the next step without waiting for it to finish.

Use for long-running processes, such as
databases, servers, or monitoring tasks, that need to run alongside other
steps.

Synchronize with background steps later using `wait` or `waitAll`, or
stop them with `cancel`. Give the step an `id` so it can be referenced.

A maximum of 10 background steps can run concurrently in a single job;
additional background steps are queued until a slot is free.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsbackground)

---

##### `cancel`<sup>Optional</sup> <a name="cancel" id="projen.github.UploadArtifactOptions.property.cancel"></a>

```typescript
public readonly cancel: string;
```

- *Type:* string

Gracefully terminates a running background step, referenced by its `id`.

The runner sends the step's process a termination signal (SIGTERM) so it
can clean up, and forcibly stops it (SIGKILL) if it does not exit within
a short grace period.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepscancel)

---

##### `continueOnError`<sup>Optional</sup> <a name="continueOnError" id="projen.github.UploadArtifactOptions.property.continueOnError"></a>

```typescript
public readonly continueOnError: boolean;
```

- *Type:* boolean

Prevents a job from failing when a step fails.

Set to true to allow a job
to pass when this step fails.

---

##### `parallel`<sup>Optional</sup> <a name="parallel" id="projen.github.UploadArtifactOptions.property.parallel"></a>

```typescript
public readonly parallel: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]

Runs a group of steps concurrently, then waits for all of them to finish before continuing.

This is shorthand for declaring each step with
`background: true` followed by a `wait` step.

Use this when you have a self-contained group of independent steps that
can all run at the same time and don't need to be referenced
individually. Use `background` instead when you need finer control, such
as starting a long-running process that stays up while later steps run.

Each step in the group is subject to the same 10-step concurrency limit
as other background steps. Cannot be used inside a composite action.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsparallel)

---

##### `timeoutMinutes`<sup>Optional</sup> <a name="timeoutMinutes" id="projen.github.UploadArtifactOptions.property.timeoutMinutes"></a>

```typescript
public readonly timeoutMinutes: number;
```

- *Type:* number

The maximum number of minutes to run the step before killing the process.

---

##### `wait`<sup>Optional</sup> <a name="wait" id="projen.github.UploadArtifactOptions.property.wait"></a>

```typescript
public readonly wait: string[];
```

- *Type:* string[]

Pauses the job until one or more background steps complete. Provide the `id`s of the background steps to wait for.

This step performs no work itself; it only blocks until the referenced
background steps finish. If a referenced background step failed, the
`wait` step fails too.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait)

---

##### `waitAll`<sup>Optional</sup> <a name="waitAll" id="projen.github.UploadArtifactOptions.property.waitAll"></a>

```typescript
public readonly waitAll: boolean;
```

- *Type:* boolean

Pauses the job until all active background steps complete.

Fails if any
of the background steps it waits on failed, unless `continueOnError` is
set on this step.

> [https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepswait-all)

---

##### `with`<sup>Required</sup> <a name="with" id="projen.github.UploadArtifactOptions.property.with"></a>

```typescript
public readonly with: UploadArtifactWith;
```

- *Type:* <a href="#projen.github.UploadArtifactWith">UploadArtifactWith</a>

Options for `upload-artifact`.

---

### UploadArtifactWith <a name="UploadArtifactWith" id="projen.github.UploadArtifactWith"></a>

#### Initializer <a name="Initializer" id="projen.github.UploadArtifactWith.Initializer"></a>

```typescript
import { github } from 'projen'

const uploadArtifactWith: github.UploadArtifactWith = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.UploadArtifactWith.property.path">path</a></code> | <code>string</code> | A file, directory or wildcard pattern that describes what to upload. |
| <code><a href="#projen.github.UploadArtifactWith.property.compressionLevel">compressionLevel</a></code> | <code>number</code> | The level of compression for Zlib to be applied to the artifact archive. |
| <code><a href="#projen.github.UploadArtifactWith.property.ifNoFilesFound">ifNoFilesFound</a></code> | <code>string</code> | The desired behavior if no files are found using the provided path. |
| <code><a href="#projen.github.UploadArtifactWith.property.includeHiddenFiles">includeHiddenFiles</a></code> | <code>boolean</code> | Whether to include hidden files in the provided path in the artifact. |
| <code><a href="#projen.github.UploadArtifactWith.property.name">name</a></code> | <code>string</code> | Name of the artifact to upload. |
| <code><a href="#projen.github.UploadArtifactWith.property.overwrite">overwrite</a></code> | <code>boolean</code> | Whether action should overwrite an existing artifact with the same name (should one exist). |
| <code><a href="#projen.github.UploadArtifactWith.property.retentionDays">retentionDays</a></code> | <code>number</code> | Duration after which artifact will expire in days. 0 means using default repository retention. |

---

##### `path`<sup>Required</sup> <a name="path" id="projen.github.UploadArtifactWith.property.path"></a>

```typescript
public readonly path: string;
```

- *Type:* string

A file, directory or wildcard pattern that describes what to upload.

---

##### `compressionLevel`<sup>Optional</sup> <a name="compressionLevel" id="projen.github.UploadArtifactWith.property.compressionLevel"></a>

```typescript
public readonly compressionLevel: number;
```

- *Type:* number
- *Default:* 6

The level of compression for Zlib to be applied to the artifact archive.

The value can range from 0 to 9.
For large files that are not easily compressed, a value of 0 is recommended for significantly faster uploads.

---

##### `ifNoFilesFound`<sup>Optional</sup> <a name="ifNoFilesFound" id="projen.github.UploadArtifactWith.property.ifNoFilesFound"></a>

```typescript
public readonly ifNoFilesFound: string;
```

- *Type:* string
- *Default:* "warn"

The desired behavior if no files are found using the provided path.

Available Options:
  warn: Output a warning but do not fail the action
  error: Fail the action with an error message
  ignore: Do not output any warnings or errors, the action does not fail

---

##### `includeHiddenFiles`<sup>Optional</sup> <a name="includeHiddenFiles" id="projen.github.UploadArtifactWith.property.includeHiddenFiles"></a>

```typescript
public readonly includeHiddenFiles: boolean;
```

- *Type:* boolean
- *Default:* false

Whether to include hidden files in the provided path in the artifact.

The file contents of any hidden files in the path should be validated before enabled this to avoid uploading sensitive information.

---

##### `name`<sup>Optional</sup> <a name="name" id="projen.github.UploadArtifactWith.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string
- *Default:* "artifact"

Name of the artifact to upload.

---

##### `overwrite`<sup>Optional</sup> <a name="overwrite" id="projen.github.UploadArtifactWith.property.overwrite"></a>

```typescript
public readonly overwrite: boolean;
```

- *Type:* boolean
- *Default:* true

Whether action should overwrite an existing artifact with the same name (should one exist).

Introduced in v4 and represents a breaking change from the behavior of the v3 action.
To maintain backwards compatibility with existing, this should be set the `true` (the default).

---

##### `retentionDays`<sup>Optional</sup> <a name="retentionDays" id="projen.github.UploadArtifactWith.property.retentionDays"></a>

```typescript
public readonly retentionDays: number;
```

- *Type:* number
- *Default:* The default repository retention

Duration after which artifact will expire in days. 0 means using default repository retention.

Minimum 1 day.
Maximum 90 days unless changed from the repository settings page.

---

### UploadGitPatchOptions <a name="UploadGitPatchOptions" id="projen.github.UploadGitPatchOptions"></a>

Options for `uploadGitPatch`.

#### Initializer <a name="Initializer" id="projen.github.UploadGitPatchOptions.Initializer"></a>

```typescript
import { github } from 'projen'

const uploadGitPatchOptions: github.UploadGitPatchOptions = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.UploadGitPatchOptions.property.outputName">outputName</a></code> | <code>string</code> | The name of the output to emit. |
| <code><a href="#projen.github.UploadGitPatchOptions.property.stepId">stepId</a></code> | <code>string</code> | The step ID which produces the output which indicates if a patch was created. |
| <code><a href="#projen.github.UploadGitPatchOptions.property.artifactName">artifactName</a></code> | <code>string</code> | The name of the uploaded patch artifact. |
| <code><a href="#projen.github.UploadGitPatchOptions.property.mutationError">mutationError</a></code> | <code>string</code> | Fail if a mutation was found and print this error message. |
| <code><a href="#projen.github.UploadGitPatchOptions.property.patchFile">patchFile</a></code> | <code>string</code> | The local file used to store the patch. |
| <code><a href="#projen.github.UploadGitPatchOptions.property.stepName">stepName</a></code> | <code>string</code> | The name of the step. |

---

##### `outputName`<sup>Required</sup> <a name="outputName" id="projen.github.UploadGitPatchOptions.property.outputName"></a>

```typescript
public readonly outputName: string;
```

- *Type:* string

The name of the output to emit.

It will be set to `true` if there was a diff.

---

##### `stepId`<sup>Required</sup> <a name="stepId" id="projen.github.UploadGitPatchOptions.property.stepId"></a>

```typescript
public readonly stepId: string;
```

- *Type:* string

The step ID which produces the output which indicates if a patch was created.

---

##### `artifactName`<sup>Optional</sup> <a name="artifactName" id="projen.github.UploadGitPatchOptions.property.artifactName"></a>

```typescript
public readonly artifactName: string;
```

- *Type:* string
- *Default:* the patch file name

The name of the uploaded patch artifact.

---

##### `mutationError`<sup>Optional</sup> <a name="mutationError" id="projen.github.UploadGitPatchOptions.property.mutationError"></a>

```typescript
public readonly mutationError: string;
```

- *Type:* string
- *Default:* do not fail upon mutation

Fail if a mutation was found and print this error message.

---

##### `patchFile`<sup>Optional</sup> <a name="patchFile" id="projen.github.UploadGitPatchOptions.property.patchFile"></a>

```typescript
public readonly patchFile: string;
```

- *Type:* string
- *Default:* "repo.patch"

The local file used to store the patch.

---

##### `stepName`<sup>Optional</sup> <a name="stepName" id="projen.github.UploadGitPatchOptions.property.stepName"></a>

```typescript
public readonly stepName: string;
```

- *Type:* string
- *Default:* "Find mutations"

The name of the step.

---

## Classes <a name="Classes" id="Classes"></a>

### ActionRefs <a name="ActionRefs" id="projen.github.ActionRefs"></a>

Fully qualified references (`owner/repo@ref`) for GitHub Actions.

Use these when authoring workflow steps, so that every step references a
reviewed action version.




#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_CHECKOUT">ACTIONS_CHECKOUT</a></code> | <code>string</code> | actions/checkout at v7.0.1. |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_CREATE_GITHUB_APP_TOKEN">ACTIONS_CREATE_GITHUB_APP_TOKEN</a></code> | <code>string</code> | actions/create-github-app-token at v3.4.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_DEPENDENCY_REVIEW_ACTION">ACTIONS_DEPENDENCY_REVIEW_ACTION</a></code> | <code>string</code> | actions/dependency-review-action at v5.0.1 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_DOWNLOAD_ARTIFACT">ACTIONS_DOWNLOAD_ARTIFACT</a></code> | <code>string</code> | actions/download-artifact at v8.0.2. |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_GITHUB_SCRIPT">ACTIONS_GITHUB_SCRIPT</a></code> | <code>string</code> | actions/github-script at v9.0.0. |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_SETUP_DOTNET">ACTIONS_SETUP_DOTNET</a></code> | <code>string</code> | actions/setup-dotnet at v6.1.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_SETUP_GO">ACTIONS_SETUP_GO</a></code> | <code>string</code> | actions/setup-go at v7.1.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_SETUP_JAVA">ACTIONS_SETUP_JAVA</a></code> | <code>string</code> | actions/setup-java at v6.3.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_SETUP_NODE">ACTIONS_SETUP_NODE</a></code> | <code>string</code> | actions/setup-node at v7.2.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_SETUP_PYTHON">ACTIONS_SETUP_PYTHON</a></code> | <code>string</code> | actions/setup-python at v7.1.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_STALE">ACTIONS_STALE</a></code> | <code>string</code> | actions/stale at v11.0.0 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.ACTIONS_UPLOAD_ARTIFACT">ACTIONS_UPLOAD_ARTIFACT</a></code> | <code>string</code> | actions/upload-artifact at v7.0.2. |
| <code><a href="#projen.github.ActionRefs.property.AMANNN_ACTION_SEMANTIC_PULL_REQUEST">AMANNN_ACTION_SEMANTIC_PULL_REQUEST</a></code> | <code>string</code> | amannn/action-semantic-pull-request at v6.1.4 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.AWS_ACTIONS_CONFIGURE_AWS_CREDENTIALS">AWS_ACTIONS_CONFIGURE_AWS_CREDENTIALS</a></code> | <code>string</code> | aws-actions/configure-aws-credentials at v6.3.2 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.CODECOV_CODECOV_ACTION">CODECOV_CODECOV_ACTION</a></code> | <code>string</code> | codecov/codecov-action at v7.1.1 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.OVEN_SH_SETUP_BUN">OVEN_SH_SETUP_BUN</a></code> | <code>string</code> | oven-sh/setup-bun at v2.2.0. |
| <code><a href="#projen.github.ActionRefs.property.PETER_EVANS_CREATE_PULL_REQUEST">PETER_EVANS_CREATE_PULL_REQUEST</a></code> | <code>string</code> | peter-evans/create-pull-request at v8.1.3 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.PNPM_ACTION_SETUP">PNPM_ACTION_SETUP</a></code> | <code>string</code> | pnpm/action-setup at v6.1.1 (immutable). |
| <code><a href="#projen.github.ActionRefs.property.SQREN_BACKPORT_GITHUB_ACTION">SQREN_BACKPORT_GITHUB_ACTION</a></code> | <code>string</code> | sqren/backport-github-action at v12.0.4. |

---

##### `ACTIONS_CHECKOUT`<sup>Required</sup> <a name="ACTIONS_CHECKOUT" id="projen.github.ActionRefs.property.ACTIONS_CHECKOUT"></a>

```typescript
public readonly ACTIONS_CHECKOUT: string;
```

- *Type:* string

actions/checkout at v7.0.1.

---

##### `ACTIONS_CREATE_GITHUB_APP_TOKEN`<sup>Required</sup> <a name="ACTIONS_CREATE_GITHUB_APP_TOKEN" id="projen.github.ActionRefs.property.ACTIONS_CREATE_GITHUB_APP_TOKEN"></a>

```typescript
public readonly ACTIONS_CREATE_GITHUB_APP_TOKEN: string;
```

- *Type:* string

actions/create-github-app-token at v3.4.0 (immutable).

---

##### `ACTIONS_DEPENDENCY_REVIEW_ACTION`<sup>Required</sup> <a name="ACTIONS_DEPENDENCY_REVIEW_ACTION" id="projen.github.ActionRefs.property.ACTIONS_DEPENDENCY_REVIEW_ACTION"></a>

```typescript
public readonly ACTIONS_DEPENDENCY_REVIEW_ACTION: string;
```

- *Type:* string

actions/dependency-review-action at v5.0.1 (immutable).

---

##### `ACTIONS_DOWNLOAD_ARTIFACT`<sup>Required</sup> <a name="ACTIONS_DOWNLOAD_ARTIFACT" id="projen.github.ActionRefs.property.ACTIONS_DOWNLOAD_ARTIFACT"></a>

```typescript
public readonly ACTIONS_DOWNLOAD_ARTIFACT: string;
```

- *Type:* string

actions/download-artifact at v8.0.2.

---

##### `ACTIONS_GITHUB_SCRIPT`<sup>Required</sup> <a name="ACTIONS_GITHUB_SCRIPT" id="projen.github.ActionRefs.property.ACTIONS_GITHUB_SCRIPT"></a>

```typescript
public readonly ACTIONS_GITHUB_SCRIPT: string;
```

- *Type:* string

actions/github-script at v9.0.0.

---

##### `ACTIONS_SETUP_DOTNET`<sup>Required</sup> <a name="ACTIONS_SETUP_DOTNET" id="projen.github.ActionRefs.property.ACTIONS_SETUP_DOTNET"></a>

```typescript
public readonly ACTIONS_SETUP_DOTNET: string;
```

- *Type:* string

actions/setup-dotnet at v6.1.0 (immutable).

---

##### `ACTIONS_SETUP_GO`<sup>Required</sup> <a name="ACTIONS_SETUP_GO" id="projen.github.ActionRefs.property.ACTIONS_SETUP_GO"></a>

```typescript
public readonly ACTIONS_SETUP_GO: string;
```

- *Type:* string

actions/setup-go at v7.1.0 (immutable).

---

##### `ACTIONS_SETUP_JAVA`<sup>Required</sup> <a name="ACTIONS_SETUP_JAVA" id="projen.github.ActionRefs.property.ACTIONS_SETUP_JAVA"></a>

```typescript
public readonly ACTIONS_SETUP_JAVA: string;
```

- *Type:* string

actions/setup-java at v6.3.0 (immutable).

---

##### `ACTIONS_SETUP_NODE`<sup>Required</sup> <a name="ACTIONS_SETUP_NODE" id="projen.github.ActionRefs.property.ACTIONS_SETUP_NODE"></a>

```typescript
public readonly ACTIONS_SETUP_NODE: string;
```

- *Type:* string

actions/setup-node at v7.2.0 (immutable).

---

##### `ACTIONS_SETUP_PYTHON`<sup>Required</sup> <a name="ACTIONS_SETUP_PYTHON" id="projen.github.ActionRefs.property.ACTIONS_SETUP_PYTHON"></a>

```typescript
public readonly ACTIONS_SETUP_PYTHON: string;
```

- *Type:* string

actions/setup-python at v7.1.0 (immutable).

---

##### `ACTIONS_STALE`<sup>Required</sup> <a name="ACTIONS_STALE" id="projen.github.ActionRefs.property.ACTIONS_STALE"></a>

```typescript
public readonly ACTIONS_STALE: string;
```

- *Type:* string

actions/stale at v11.0.0 (immutable).

---

##### `ACTIONS_UPLOAD_ARTIFACT`<sup>Required</sup> <a name="ACTIONS_UPLOAD_ARTIFACT" id="projen.github.ActionRefs.property.ACTIONS_UPLOAD_ARTIFACT"></a>

```typescript
public readonly ACTIONS_UPLOAD_ARTIFACT: string;
```

- *Type:* string

actions/upload-artifact at v7.0.2.

---

##### `AMANNN_ACTION_SEMANTIC_PULL_REQUEST`<sup>Required</sup> <a name="AMANNN_ACTION_SEMANTIC_PULL_REQUEST" id="projen.github.ActionRefs.property.AMANNN_ACTION_SEMANTIC_PULL_REQUEST"></a>

```typescript
public readonly AMANNN_ACTION_SEMANTIC_PULL_REQUEST: string;
```

- *Type:* string

amannn/action-semantic-pull-request at v6.1.4 (immutable).

---

##### `AWS_ACTIONS_CONFIGURE_AWS_CREDENTIALS`<sup>Required</sup> <a name="AWS_ACTIONS_CONFIGURE_AWS_CREDENTIALS" id="projen.github.ActionRefs.property.AWS_ACTIONS_CONFIGURE_AWS_CREDENTIALS"></a>

```typescript
public readonly AWS_ACTIONS_CONFIGURE_AWS_CREDENTIALS: string;
```

- *Type:* string

aws-actions/configure-aws-credentials at v6.3.2 (immutable).

---

##### `CODECOV_CODECOV_ACTION`<sup>Required</sup> <a name="CODECOV_CODECOV_ACTION" id="projen.github.ActionRefs.property.CODECOV_CODECOV_ACTION"></a>

```typescript
public readonly CODECOV_CODECOV_ACTION: string;
```

- *Type:* string

codecov/codecov-action at v7.1.1 (immutable).

---

##### `OVEN_SH_SETUP_BUN`<sup>Required</sup> <a name="OVEN_SH_SETUP_BUN" id="projen.github.ActionRefs.property.OVEN_SH_SETUP_BUN"></a>

```typescript
public readonly OVEN_SH_SETUP_BUN: string;
```

- *Type:* string

oven-sh/setup-bun at v2.2.0.

---

##### `PETER_EVANS_CREATE_PULL_REQUEST`<sup>Required</sup> <a name="PETER_EVANS_CREATE_PULL_REQUEST" id="projen.github.ActionRefs.property.PETER_EVANS_CREATE_PULL_REQUEST"></a>

```typescript
public readonly PETER_EVANS_CREATE_PULL_REQUEST: string;
```

- *Type:* string

peter-evans/create-pull-request at v8.1.3 (immutable).

---

##### `PNPM_ACTION_SETUP`<sup>Required</sup> <a name="PNPM_ACTION_SETUP" id="projen.github.ActionRefs.property.PNPM_ACTION_SETUP"></a>

```typescript
public readonly PNPM_ACTION_SETUP: string;
```

- *Type:* string

pnpm/action-setup at v6.1.1 (immutable).

---

##### `SQREN_BACKPORT_GITHUB_ACTION`<sup>Required</sup> <a name="SQREN_BACKPORT_GITHUB_ACTION" id="projen.github.ActionRefs.property.SQREN_BACKPORT_GITHUB_ACTION"></a>

```typescript
public readonly SQREN_BACKPORT_GITHUB_ACTION: string;
```

- *Type:* string

sqren/backport-github-action at v12.0.4.

---

### GitHubActionsProvider <a name="GitHubActionsProvider" id="projen.github.GitHubActionsProvider"></a>

Manage the versions used for GitHub Actions used in steps.

#### Initializers <a name="Initializers" id="projen.github.GitHubActionsProvider.Initializer"></a>

```typescript
import { github } from 'projen'

new github.GitHubActionsProvider()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GitHubActionsProvider.get">get</a></code> | Resolve an action name to the version that should be used, taking into account any overrides. |
| <code><a href="#projen.github.GitHubActionsProvider.set">set</a></code> | Define an override for a given action. |

---

##### `get` <a name="get" id="projen.github.GitHubActionsProvider.get"></a>

```typescript
public get(action: string): string
```

Resolve an action name to the version that should be used, taking into account any overrides.

###### `action`<sup>Required</sup> <a name="action" id="projen.github.GitHubActionsProvider.get.parameter.action"></a>

- *Type:* string

---

##### `set` <a name="set" id="projen.github.GitHubActionsProvider.set"></a>

```typescript
public set(action: string, override: string): void
```

Define an override for a given action.

Specify the action name without a version to override all usages of the action.
You can also override a specific action version, by providing the version string.
Specific overrides take precedence over overrides without a version.

If an override for the same action name is set multiple times, the last override is used.

*Example*

```typescript
// Force any use of `actions/checkout` to use a pin a specific commit
project.github.actions.set("actions/checkout", "actions/checkout@aaaaaa");

// But pin usage of `v4` to a different commit
project.github.actions.set("actions/checkout@v6", "actions/checkout@ffffff");
```


###### `action`<sup>Required</sup> <a name="action" id="projen.github.GitHubActionsProvider.set.parameter.action"></a>

- *Type:* string

---

###### `override`<sup>Required</sup> <a name="override" id="projen.github.GitHubActionsProvider.set.parameter.override"></a>

- *Type:* string

---




### GithubCredentials <a name="GithubCredentials" id="projen.github.GithubCredentials"></a>

Represents a method of providing GitHub API access for projen workflows.


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.GithubCredentials.fromApp">fromApp</a></code> | Provide API access through a GitHub App. |
| <code><a href="#projen.github.GithubCredentials.fromPersonalAccessToken">fromPersonalAccessToken</a></code> | Provide API access through a GitHub personal access token. |

---

##### `fromApp` <a name="fromApp" id="projen.github.GithubCredentials.fromApp"></a>

```typescript
import { github } from 'projen'

github.GithubCredentials.fromApp(options?: GithubCredentialsAppOptions)
```

Provide API access through a GitHub App.

The GitHub App must be installed on the GitHub repo, and its Client ID and
a private key must be added as secrets to the repo. Until the Client ID
secret is added, the App ID secret is used in its place. The name of the
secrets can be specified here.

> [https://projen.io/docs/integrations/github/#github-app](https://projen.io/docs/integrations/github/#github-app)

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.GithubCredentials.fromApp.parameter.options"></a>

- *Type:* <a href="#projen.github.GithubCredentialsAppOptions">GithubCredentialsAppOptions</a>

---

##### `fromPersonalAccessToken` <a name="fromPersonalAccessToken" id="projen.github.GithubCredentials.fromPersonalAccessToken"></a>

```typescript
import { github } from 'projen'

github.GithubCredentials.fromPersonalAccessToken(options?: GithubCredentialsPersonalAccessTokenOptions)
```

Provide API access through a GitHub personal access token.

The token must be added as a secret to the GitHub repo, and the name of the
secret can be specified here.

> [https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.GithubCredentials.fromPersonalAccessToken.parameter.options"></a>

- *Type:* <a href="#projen.github.GithubCredentialsPersonalAccessTokenOptions">GithubCredentialsPersonalAccessTokenOptions</a>

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#projen.github.GithubCredentials.property.setupSteps">setupSteps</a></code> | <code><a href="#projen.github.workflows.JobStep">JobStep</a>[]</code> | Setup steps to obtain GitHub credentials. |
| <code><a href="#projen.github.GithubCredentials.property.tokenRef">tokenRef</a></code> | <code>string</code> | The value to use in a workflow when a GitHub token is expected. |
| <code><a href="#projen.github.GithubCredentials.property.environment">environment</a></code> | <code>string</code> | The GitHub Actions environment the credentials have been added to. |

---

##### `setupSteps`<sup>Required</sup> <a name="setupSteps" id="projen.github.GithubCredentials.property.setupSteps"></a>

```typescript
public readonly setupSteps: JobStep[];
```

- *Type:* <a href="#projen.github.workflows.JobStep">JobStep</a>[]

Setup steps to obtain GitHub credentials.

---

##### `tokenRef`<sup>Required</sup> <a name="tokenRef" id="projen.github.GithubCredentials.property.tokenRef"></a>

```typescript
public readonly tokenRef: string;
```

- *Type:* string

The value to use in a workflow when a GitHub token is expected.

This
typically looks like "${{ some.path.to.a.value }}".

---

##### `environment`<sup>Optional</sup> <a name="environment" id="projen.github.GithubCredentials.property.environment"></a>

```typescript
public readonly environment: string;
```

- *Type:* string

The GitHub Actions environment the credentials have been added to.

---


### PullRequestSource <a name="PullRequestSource" id="projen.github.PullRequestSource"></a>

Describes where a pull request comes from.

Used to select which pull requests a workflow acts on, e.g. which pull requests are auto-approved.


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestSource.fromBranch">fromBranch</a></code> | Pull requests from a head branch in this repository. |
| <code><a href="#projen.github.PullRequestSource.fromUsers">fromUsers</a></code> | Pull requests authored by any of the given users. |

---

##### `fromBranch` <a name="fromBranch" id="projen.github.PullRequestSource.fromBranch"></a>

```typescript
import { github } from 'projen'

github.PullRequestSource.fromBranch(options: PullRequestSourceBranchOptions)
```

Pull requests from a head branch in this repository.

Anyone who can push to the head branch controls the content of the pull request.
Protect the matching branches with a ruleset that only allows the intended automation
to create, update and delete them.

###### `options`<sup>Required</sup> <a name="options" id="projen.github.PullRequestSource.fromBranch.parameter.options"></a>

- *Type:* <a href="#projen.github.PullRequestSourceBranchOptions">PullRequestSourceBranchOptions</a>

---

##### `fromUsers` <a name="fromUsers" id="projen.github.PullRequestSource.fromUsers"></a>

```typescript
import { github } from 'projen'

github.PullRequestSource.fromUsers(options: PullRequestSourceUsersOptions)
```

Pull requests authored by any of the given users.

Anyone with access to the credentials of these users can author a matching pull request.

###### `options`<sup>Required</sup> <a name="options" id="projen.github.PullRequestSource.fromUsers.parameter.options"></a>

- *Type:* <a href="#projen.github.PullRequestSourceUsersOptions">PullRequestSourceUsersOptions</a>

---



### WorkflowActions <a name="WorkflowActions" id="projen.github.WorkflowActions"></a>

A set of utility functions for creating GitHub actions in workflows.

#### Initializers <a name="Initializers" id="projen.github.WorkflowActions.Initializer"></a>

```typescript
import { github } from 'projen'

new github.WorkflowActions()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.WorkflowActions.checkoutWithPatch">checkoutWithPatch</a></code> | Checks out a repository and applies a git patch that was created using `uploadGitPatch`. |
| <code><a href="#projen.github.WorkflowActions.createPullRequest">createPullRequest</a></code> | A step that creates a pull request based on the current repo state. |
| <code><a href="#projen.github.WorkflowActions.uploadGitPatch">uploadGitPatch</a></code> | Creates a .patch file from the current git diff and uploads it as an artifact. Use `checkoutWithPatch` to download and apply in another job. |

---

##### `checkoutWithPatch` <a name="checkoutWithPatch" id="projen.github.WorkflowActions.checkoutWithPatch"></a>

```typescript
import { github } from 'projen'

github.WorkflowActions.checkoutWithPatch(options?: CheckoutWithPatchOptions)
```

Checks out a repository and applies a git patch that was created using `uploadGitPatch`.

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.WorkflowActions.checkoutWithPatch.parameter.options"></a>

- *Type:* <a href="#projen.github.CheckoutWithPatchOptions">CheckoutWithPatchOptions</a>

Options.

---

##### `createPullRequest` <a name="createPullRequest" id="projen.github.WorkflowActions.createPullRequest"></a>

```typescript
import { github } from 'projen'

github.WorkflowActions.createPullRequest(options: CreatePullRequestOptions)
```

A step that creates a pull request based on the current repo state.

###### `options`<sup>Required</sup> <a name="options" id="projen.github.WorkflowActions.createPullRequest.parameter.options"></a>

- *Type:* <a href="#projen.github.CreatePullRequestOptions">CreatePullRequestOptions</a>

Options.

---

##### `uploadGitPatch` <a name="uploadGitPatch" id="projen.github.WorkflowActions.uploadGitPatch"></a>

```typescript
import { github } from 'projen'

github.WorkflowActions.uploadGitPatch(options: UploadGitPatchOptions)
```

Creates a .patch file from the current git diff and uploads it as an artifact. Use `checkoutWithPatch` to download and apply in another job.

If a patch was uploaded, the action can optionally fail the job.

###### `options`<sup>Required</sup> <a name="options" id="projen.github.WorkflowActions.uploadGitPatch.parameter.options"></a>

- *Type:* <a href="#projen.github.UploadGitPatchOptions">UploadGitPatchOptions</a>

Options.

---



### WorkflowJobs <a name="WorkflowJobs" id="projen.github.WorkflowJobs"></a>

A set of utility functions for creating jobs in GitHub Workflows.

#### Initializers <a name="Initializers" id="projen.github.WorkflowJobs.Initializer"></a>

```typescript
import { github } from 'projen'

new github.WorkflowJobs()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.WorkflowJobs.pullRequestFromPatch">pullRequestFromPatch</a></code> | Creates a pull request with the changes of a patch file. |

---

##### `pullRequestFromPatch` <a name="pullRequestFromPatch" id="projen.github.WorkflowJobs.pullRequestFromPatch"></a>

```typescript
import { github } from 'projen'

github.WorkflowJobs.pullRequestFromPatch(options: PullRequestFromPatchOptions)
```

Creates a pull request with the changes of a patch file.

###### `options`<sup>Required</sup> <a name="options" id="projen.github.WorkflowJobs.pullRequestFromPatch.parameter.options"></a>

- *Type:* <a href="#projen.github.PullRequestFromPatchOptions">PullRequestFromPatchOptions</a>

---



### WorkflowSteps <a name="WorkflowSteps" id="projen.github.WorkflowSteps"></a>

A collection of very commonly used, individual, GitHub Workflow Job steps.

#### Initializers <a name="Initializers" id="projen.github.WorkflowSteps.Initializer"></a>

```typescript
import { github } from 'projen'

new github.WorkflowSteps()
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.WorkflowSteps.checkout">checkout</a></code> | Checks out a repository. |
| <code><a href="#projen.github.WorkflowSteps.downloadArtifact">downloadArtifact</a></code> | Downloads an artifact. |
| <code><a href="#projen.github.WorkflowSteps.setupGitIdentity">setupGitIdentity</a></code> | Configures the git identity (user name and email). |
| <code><a href="#projen.github.WorkflowSteps.tagExists">tagExists</a></code> | Checks if a tag exists. |
| <code><a href="#projen.github.WorkflowSteps.uploadArtifact">uploadArtifact</a></code> | Uploads an artifact. |

---

##### `checkout` <a name="checkout" id="projen.github.WorkflowSteps.checkout"></a>

```typescript
import { github } from 'projen'

github.WorkflowSteps.checkout(options?: CheckoutOptions)
```

Checks out a repository.

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.WorkflowSteps.checkout.parameter.options"></a>

- *Type:* <a href="#projen.github.CheckoutOptions">CheckoutOptions</a>

Options to configure the `checkout` JobStep.

---

##### `downloadArtifact` <a name="downloadArtifact" id="projen.github.WorkflowSteps.downloadArtifact"></a>

```typescript
import { github } from 'projen'

github.WorkflowSteps.downloadArtifact(options?: DownloadArtifactOptions)
```

Downloads an artifact.

###### `options`<sup>Optional</sup> <a name="options" id="projen.github.WorkflowSteps.downloadArtifact.parameter.options"></a>

- *Type:* <a href="#projen.github.DownloadArtifactOptions">DownloadArtifactOptions</a>

Options to configure the `download-artifact` JobStep.

---

##### `setupGitIdentity` <a name="setupGitIdentity" id="projen.github.WorkflowSteps.setupGitIdentity"></a>

```typescript
import { github } from 'projen'

github.WorkflowSteps.setupGitIdentity(options: SetupGitIdentityOptions)
```

Configures the git identity (user name and email).

###### `options`<sup>Required</sup> <a name="options" id="projen.github.WorkflowSteps.setupGitIdentity.parameter.options"></a>

- *Type:* <a href="#projen.github.SetupGitIdentityOptions">SetupGitIdentityOptions</a>

Options to configure the git identity JobStep.

---

##### `tagExists` <a name="tagExists" id="projen.github.WorkflowSteps.tagExists"></a>

```typescript
import { github } from 'projen'

github.WorkflowSteps.tagExists(tag: string, options: JobStepConfiguration)
```

Checks if a tag exists.

Requires a checkout step to have been run before this step with "fetch-depth" set to "0".

Outputs:
- `exists`: A string value of 'true' or 'false' indicating if the tag exists.

###### `tag`<sup>Required</sup> <a name="tag" id="projen.github.WorkflowSteps.tagExists.parameter.tag"></a>

- *Type:* string

The tag to check.

You may use valid bash code instead of a literal string in this field.

---

###### `options`<sup>Required</sup> <a name="options" id="projen.github.WorkflowSteps.tagExists.parameter.options"></a>

- *Type:* <a href="#projen.github.workflows.JobStepConfiguration">JobStepConfiguration</a>

Options to configure the `tag-exists` JobStep.

---

##### `uploadArtifact` <a name="uploadArtifact" id="projen.github.WorkflowSteps.uploadArtifact"></a>

```typescript
import { github } from 'projen'

github.WorkflowSteps.uploadArtifact(options: UploadArtifactOptions)
```

Uploads an artifact.

###### `options`<sup>Required</sup> <a name="options" id="projen.github.WorkflowSteps.uploadArtifact.parameter.options"></a>

- *Type:* <a href="#projen.github.UploadArtifactOptions">UploadArtifactOptions</a>

Options to configure the `upload-artifact` JobStep.

---



## Protocols <a name="Protocols" id="Protocols"></a>

### IAddConditionsLater <a name="IAddConditionsLater" id="projen.github.IAddConditionsLater"></a>

- *Implemented By:* <a href="#projen.github.IAddConditionsLater">IAddConditionsLater</a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.IAddConditionsLater.render">render</a></code> | *No description.* |

---

##### `render` <a name="render" id="projen.github.IAddConditionsLater.render"></a>

```typescript
public render(): string[]
```


## Enums <a name="Enums" id="Enums"></a>

### CheckoutSubmodules <a name="CheckoutSubmodules" id="projen.github.CheckoutSubmodules"></a>

Whether to checkout Git submodules in CI workflows.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.CheckoutSubmodules.DISABLED">DISABLED</a></code> | Don't checkout submodules. |
| <code><a href="#projen.github.CheckoutSubmodules.ENABLED">ENABLED</a></code> | Checkout only top-level submodules. |
| <code><a href="#projen.github.CheckoutSubmodules.RECURSIVE">RECURSIVE</a></code> | Checkout submodules recursively. |

---

##### `DISABLED` <a name="DISABLED" id="projen.github.CheckoutSubmodules.DISABLED"></a>

Don't checkout submodules.

---


##### `ENABLED` <a name="ENABLED" id="projen.github.CheckoutSubmodules.ENABLED"></a>

Checkout only top-level submodules.

---


##### `RECURSIVE` <a name="RECURSIVE" id="projen.github.CheckoutSubmodules.RECURSIVE"></a>

Checkout submodules recursively.

---


### DependabotGroupAppliesTo <a name="DependabotGroupAppliesTo" id="projen.github.DependabotGroupAppliesTo"></a>

The type of update a group applies to.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependabotGroupAppliesTo.VERSION_UPDATES">VERSION_UPDATES</a></code> | Apply only to version updates. |
| <code><a href="#projen.github.DependabotGroupAppliesTo.SECURITY_UPDATES">SECURITY_UPDATES</a></code> | Apply only to security updates. |

---

##### `VERSION_UPDATES` <a name="VERSION_UPDATES" id="projen.github.DependabotGroupAppliesTo.VERSION_UPDATES"></a>

Apply only to version updates.

---


##### `SECURITY_UPDATES` <a name="SECURITY_UPDATES" id="projen.github.DependabotGroupAppliesTo.SECURITY_UPDATES"></a>

Apply only to security updates.

---


### DependabotGroupDependencyType <a name="DependabotGroupDependencyType" id="projen.github.DependabotGroupDependencyType"></a>

The type of dependency a group may be limited to.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependabotGroupDependencyType.DEVELOPMENT">DEVELOPMENT</a></code> | Include only dependencies in the "Development dependency group". |
| <code><a href="#projen.github.DependabotGroupDependencyType.PRODUCTION">PRODUCTION</a></code> | Include only dependencies in the "Production dependency group". |

---

##### `DEVELOPMENT` <a name="DEVELOPMENT" id="projen.github.DependabotGroupDependencyType.DEVELOPMENT"></a>

Include only dependencies in the "Development dependency group".

---


##### `PRODUCTION` <a name="PRODUCTION" id="projen.github.DependabotGroupDependencyType.PRODUCTION"></a>

Include only dependencies in the "Production dependency group".

---


### DependabotGroupUpdateType <a name="DependabotGroupUpdateType" id="projen.github.DependabotGroupUpdateType"></a>

The semantic versioning levels a group may be limited to.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependabotGroupUpdateType.MAJOR">MAJOR</a></code> | Include major releases. |
| <code><a href="#projen.github.DependabotGroupUpdateType.MINOR">MINOR</a></code> | Include minor releases. |
| <code><a href="#projen.github.DependabotGroupUpdateType.PATCH">PATCH</a></code> | Include patch releases. |

---

##### `MAJOR` <a name="MAJOR" id="projen.github.DependabotGroupUpdateType.MAJOR"></a>

Include major releases.

---


##### `MINOR` <a name="MINOR" id="projen.github.DependabotGroupUpdateType.MINOR"></a>

Include minor releases.

---


##### `PATCH` <a name="PATCH" id="projen.github.DependabotGroupUpdateType.PATCH"></a>

Include patch releases.

---


### DependabotRegistryType <a name="DependabotRegistryType" id="projen.github.DependabotRegistryType"></a>

Each configuration type requires you to provide particular settings.

Some types allow more than one way to connect

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#configuration-options-for-private-registries](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#configuration-options-for-private-registries)

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependabotRegistryType.COMPOSER_REGISTRY">COMPOSER_REGISTRY</a></code> | The composer-repository type supports username and password. |
| <code><a href="#projen.github.DependabotRegistryType.DOCKER_REGISTRY">DOCKER_REGISTRY</a></code> | The docker-registry type supports username and password. |
| <code><a href="#projen.github.DependabotRegistryType.GIT">GIT</a></code> | The git type supports username and password. |
| <code><a href="#projen.github.DependabotRegistryType.HEX_ORGANIZATION">HEX_ORGANIZATION</a></code> | The hex-organization type supports organization and key. |
| <code><a href="#projen.github.DependabotRegistryType.MAVEN_REPOSITORY">MAVEN_REPOSITORY</a></code> | The maven-repository type supports username and password, or token. |
| <code><a href="#projen.github.DependabotRegistryType.NPM_REGISTRY">NPM_REGISTRY</a></code> | The npm-registry type supports username and password, or token. |
| <code><a href="#projen.github.DependabotRegistryType.NUGET_FEED">NUGET_FEED</a></code> | The nuget-feed type supports username and password, or token. |
| <code><a href="#projen.github.DependabotRegistryType.PYTHON_INDEX">PYTHON_INDEX</a></code> | The python-index type supports username and password, or token. |
| <code><a href="#projen.github.DependabotRegistryType.RUBYGEMS_SERVER">RUBYGEMS_SERVER</a></code> | The rubygems-server type supports username and password, or token. |
| <code><a href="#projen.github.DependabotRegistryType.TERRAFORM_REGISTRY">TERRAFORM_REGISTRY</a></code> | The terraform-registry type supports a token. |

---

##### `COMPOSER_REGISTRY` <a name="COMPOSER_REGISTRY" id="projen.github.DependabotRegistryType.COMPOSER_REGISTRY"></a>

The composer-repository type supports username and password.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#composer-repository](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#composer-repository)

---


##### `DOCKER_REGISTRY` <a name="DOCKER_REGISTRY" id="projen.github.DependabotRegistryType.DOCKER_REGISTRY"></a>

The docker-registry type supports username and password.

The docker-registry type can also be used to pull from Amazon ECR using static AWS credentials

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#docker-registry](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#docker-registry)

---


##### `GIT` <a name="GIT" id="projen.github.DependabotRegistryType.GIT"></a>

The git type supports username and password.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#git](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#git)

---


##### `HEX_ORGANIZATION` <a name="HEX_ORGANIZATION" id="projen.github.DependabotRegistryType.HEX_ORGANIZATION"></a>

The hex-organization type supports organization and key.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#hex-organization](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#hex-organization)

---


##### `MAVEN_REPOSITORY` <a name="MAVEN_REPOSITORY" id="projen.github.DependabotRegistryType.MAVEN_REPOSITORY"></a>

The maven-repository type supports username and password, or token.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#maven-repository](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#maven-repository)

---


##### `NPM_REGISTRY` <a name="NPM_REGISTRY" id="projen.github.DependabotRegistryType.NPM_REGISTRY"></a>

The npm-registry type supports username and password, or token.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#npm-registry](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#npm-registry)

---


##### `NUGET_FEED` <a name="NUGET_FEED" id="projen.github.DependabotRegistryType.NUGET_FEED"></a>

The nuget-feed type supports username and password, or token.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#nuget-feed](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#nuget-feed)

---


##### `PYTHON_INDEX` <a name="PYTHON_INDEX" id="projen.github.DependabotRegistryType.PYTHON_INDEX"></a>

The python-index type supports username and password, or token.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#python-index](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#python-index)

---


##### `RUBYGEMS_SERVER` <a name="RUBYGEMS_SERVER" id="projen.github.DependabotRegistryType.RUBYGEMS_SERVER"></a>

The rubygems-server type supports username and password, or token.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#rubygems-server](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#rubygems-server)

---


##### `TERRAFORM_REGISTRY` <a name="TERRAFORM_REGISTRY" id="projen.github.DependabotRegistryType.TERRAFORM_REGISTRY"></a>

The terraform-registry type supports a token.

> [https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#terraform-registry](https://docs.github.com/en/code-security/supply-chain-security/keeping-your-dependencies-updated-automatically/configuration-options-for-dependency-updates#terraform-registry)

---


### DependabotScheduleInterval <a name="DependabotScheduleInterval" id="projen.github.DependabotScheduleInterval"></a>

How often to check for new versions and raise pull requests for version updates.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.DependabotScheduleInterval.DAILY">DAILY</a></code> | Runs on every weekday, Monday to Friday. |
| <code><a href="#projen.github.DependabotScheduleInterval.WEEKLY">WEEKLY</a></code> | Runs once each week. |
| <code><a href="#projen.github.DependabotScheduleInterval.MONTHLY">MONTHLY</a></code> | Runs once each month. |

---

##### `DAILY` <a name="DAILY" id="projen.github.DependabotScheduleInterval.DAILY"></a>

Runs on every weekday, Monday to Friday.

---


##### `WEEKLY` <a name="WEEKLY" id="projen.github.DependabotScheduleInterval.WEEKLY"></a>

Runs once each week.

By default, this is on Monday.

---


##### `MONTHLY` <a name="MONTHLY" id="projen.github.DependabotScheduleInterval.MONTHLY"></a>

Runs once each month.

This is on the first day of the month.

---


### KodiakDependencyVersion <a name="KodiakDependencyVersion" id="projen.github.KodiakDependencyVersion"></a>

Dependency version bump levels eligible for Kodiak auto-merge.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.KodiakDependencyVersion.MAJOR">MAJOR</a></code> | Major semver updates. |
| <code><a href="#projen.github.KodiakDependencyVersion.MINOR">MINOR</a></code> | Minor semver updates. |
| <code><a href="#projen.github.KodiakDependencyVersion.PATCH">PATCH</a></code> | Patch semver updates. |

---

##### `MAJOR` <a name="MAJOR" id="projen.github.KodiakDependencyVersion.MAJOR"></a>

Major semver updates.

---


##### `MINOR` <a name="MINOR" id="projen.github.KodiakDependencyVersion.MINOR"></a>

Minor semver updates.

---


##### `PATCH` <a name="PATCH" id="projen.github.KodiakDependencyVersion.PATCH"></a>

Patch semver updates.

---


### KodiakMessageBody <a name="KodiakMessageBody" id="projen.github.KodiakMessageBody"></a>

Merge commit body styles for Kodiak `merge.message.body`.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.KodiakMessageBody.GITHUB_DEFAULT">GITHUB_DEFAULT</a></code> | Use GitHub's default body, which combines the titles of the pull request's commits. |
| <code><a href="#projen.github.KodiakMessageBody.PULL_REQUEST_BODY">PULL_REQUEST_BODY</a></code> | Use the pull request body. |
| <code><a href="#projen.github.KodiakMessageBody.EMPTY">EMPTY</a></code> | Use an empty body. |

---

##### `GITHUB_DEFAULT` <a name="GITHUB_DEFAULT" id="projen.github.KodiakMessageBody.GITHUB_DEFAULT"></a>

Use GitHub's default body, which combines the titles of the pull request's commits.

---


##### `PULL_REQUEST_BODY` <a name="PULL_REQUEST_BODY" id="projen.github.KodiakMessageBody.PULL_REQUEST_BODY"></a>

Use the pull request body.

---


##### `EMPTY` <a name="EMPTY" id="projen.github.KodiakMessageBody.EMPTY"></a>

Use an empty body.

---


### KodiakMessageBodyType <a name="KodiakMessageBodyType" id="projen.github.KodiakMessageBodyType"></a>

Text formats for Kodiak `merge.message.body_type`.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.KodiakMessageBodyType.MARKDOWN">MARKDOWN</a></code> | Markdown. |
| <code><a href="#projen.github.KodiakMessageBodyType.PLAIN_TEXT">PLAIN_TEXT</a></code> | Plain text. |
| <code><a href="#projen.github.KodiakMessageBodyType.HTML">HTML</a></code> | HTML. |

---

##### `MARKDOWN` <a name="MARKDOWN" id="projen.github.KodiakMessageBodyType.MARKDOWN"></a>

Markdown.

---


##### `PLAIN_TEXT` <a name="PLAIN_TEXT" id="projen.github.KodiakMessageBodyType.PLAIN_TEXT"></a>

Plain text.

---


##### `HTML` <a name="HTML" id="projen.github.KodiakMessageBodyType.HTML"></a>

HTML.

---


### KodiakMessageTitle <a name="KodiakMessageTitle" id="projen.github.KodiakMessageTitle"></a>

Merge commit title styles for Kodiak `merge.message.title`.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.KodiakMessageTitle.GITHUB_DEFAULT">GITHUB_DEFAULT</a></code> | Use GitHub's default title for the merge method. |
| <code><a href="#projen.github.KodiakMessageTitle.PULL_REQUEST_TITLE">PULL_REQUEST_TITLE</a></code> | Use the pull request title. |

---

##### `GITHUB_DEFAULT` <a name="GITHUB_DEFAULT" id="projen.github.KodiakMessageTitle.GITHUB_DEFAULT"></a>

Use GitHub's default title for the merge method.

---


##### `PULL_REQUEST_TITLE` <a name="PULL_REQUEST_TITLE" id="projen.github.KodiakMessageTitle.PULL_REQUEST_TITLE"></a>

Use the pull request title.

---


### MergeMethod <a name="MergeMethod" id="projen.github.MergeMethod"></a>

The merge method used to add the PR to the merge queue.

Behavior can be further configured in repository settings.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.MergeMethod.SQUASH">SQUASH</a></code> | *No description.* |
| <code><a href="#projen.github.MergeMethod.MERGE">MERGE</a></code> | *No description.* |
| <code><a href="#projen.github.MergeMethod.REBASE">REBASE</a></code> | *No description.* |

---

##### `SQUASH` <a name="SQUASH" id="projen.github.MergeMethod.SQUASH"></a>

---


##### `MERGE` <a name="MERGE" id="projen.github.MergeMethod.MERGE"></a>

---


##### `REBASE` <a name="REBASE" id="projen.github.MergeMethod.REBASE"></a>

---


### PullRequestLintTrigger <a name="PullRequestLintTrigger" id="projen.github.PullRequestLintTrigger"></a>

The pull request event that triggers the pull request lint workflow.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.PullRequestLintTrigger.PULL_REQUEST_TARGET">PULL_REQUEST_TARGET</a></code> | Run in the context of the base branch, with access to secrets and a read/write token. |
| <code><a href="#projen.github.PullRequestLintTrigger.PULL_REQUEST">PULL_REQUEST</a></code> | Run in the context of the merge commit, with a read-only token for pull requests from forks. |

---

##### `PULL_REQUEST_TARGET` <a name="PULL_REQUEST_TARGET" id="projen.github.PullRequestLintTrigger.PULL_REQUEST_TARGET"></a>

Run in the context of the base branch, with access to secrets and a read/write token.

---


##### `PULL_REQUEST` <a name="PULL_REQUEST" id="projen.github.PullRequestLintTrigger.PULL_REQUEST"></a>

Run in the context of the merge commit, with a read-only token for pull requests from forks.

---


### VersioningStrategy <a name="VersioningStrategy" id="projen.github.VersioningStrategy"></a>

The strategy to use when edits manifest and lock files.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#projen.github.VersioningStrategy.LOCKFILE_ONLY">LOCKFILE_ONLY</a></code> | Only create pull requests to update lockfiles updates. |
| <code><a href="#projen.github.VersioningStrategy.AUTO">AUTO</a></code> | - For apps, the version requirements are increased. |
| <code><a href="#projen.github.VersioningStrategy.WIDEN">WIDEN</a></code> | Relax the version requirement to include both the new and old version, when possible. |
| <code><a href="#projen.github.VersioningStrategy.INCREASE">INCREASE</a></code> | Always increase the version requirement to match the new version. |
| <code><a href="#projen.github.VersioningStrategy.INCREASE_IF_NECESSARY">INCREASE_IF_NECESSARY</a></code> | Increase the version requirement only when required by the new version. |

---

##### `LOCKFILE_ONLY` <a name="LOCKFILE_ONLY" id="projen.github.VersioningStrategy.LOCKFILE_ONLY"></a>

Only create pull requests to update lockfiles updates.

Ignore any new
versions that would require package manifest changes.

---


##### `AUTO` <a name="AUTO" id="projen.github.VersioningStrategy.AUTO"></a>

For apps, the version requirements are increased.

For libraries, the range of versions is widened.

---


##### `WIDEN` <a name="WIDEN" id="projen.github.VersioningStrategy.WIDEN"></a>

Relax the version requirement to include both the new and old version, when possible.

---


##### `INCREASE` <a name="INCREASE" id="projen.github.VersioningStrategy.INCREASE"></a>

Always increase the version requirement to match the new version.

---


##### `INCREASE_IF_NECESSARY` <a name="INCREASE_IF_NECESSARY" id="projen.github.VersioningStrategy.INCREASE_IF_NECESSARY"></a>

Increase the version requirement only when required by the new version.

---

