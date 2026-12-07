import {
  accessSync,
  constants,
  existsSync,
  readdirSync,
  readFileSync,
  unlinkSync,
} from "fs";
import { join, resolve } from "path";
import * as semver from "semver";
import type { PnpmWorkspaceYamlOptions } from "./pnpm-workspace";
import { PnpmWorkspaceYaml } from "./pnpm-workspace";
import {
  execCommand,
  extractCodeArtifactDetails,
  isYarnBerry,
  isYarnClassic,
  minVersion,
  tryResolveDependencyVersion,
} from "./util";
import type { YarnrcOptions } from "./yarnrc";
import { Yarnrc } from "./yarnrc";
import { resolve as resolveJson } from "../_resolve";
import { Component } from "../component";
import { DependencyType } from "../dependencies";
import { JsonFile } from "../json";
import type { Project } from "../project";
import { isAwsCodeArtifactRegistry } from "../release";
import type { Task } from "../task";
import type { TaskStep } from "../task-model";
import { isTruthy, normalizePersistedPath, sorted, writeFile } from "../util";

const UNLICENSED = "UNLICENSED";
const DEFAULT_NPM_REGISTRY_URL = "https://registry.npmjs.org/";
const GITHUB_PACKAGES_REGISTRY = "npm.pkg.github.com";
const DEFAULT_NPM_TOKEN_SECRET = "NPM_TOKEN";
const DEFAULT_GITHUB_TOKEN_SECRET = "GITHUB_TOKEN";
const DEFAULT_PNPM_VERSION = "10.33.0";
const DEFAULT_YARN_BERRY_VERSION = "4.13.0";
const DEFAULT_YARN_CLASSIC_VERSION = "1.22.22";

export interface NodePackageOptions {
  /**
   * The "name" in package.json
   * @default - defaults to project name
   * @featured
   */
  readonly packageName?: string;
  /**
   * The description is just a string that helps people understand the purpose of the package.
   * It can be used when searching for packages in a package manager as well.
   * See https://classic.yarnpkg.com/en/docs/package-json/#toc-description
   * @featured
   */
  readonly description?: string;

  /**
   * Runtime dependencies of this module.
   *
   * The recommendation is to only specify the module name here (e.g.
   * `express`). This will behave similar to `pnpm add` or `npm install` in the
   * sense that it will add the module as a dependency to your `package.json`
   * file with the latest version (`^`). You can specify semver requirements in
   * the same syntax passed to `pnpm add` or `npm i` (e.g. `express@^2`) and
   * this will be what your `package.json` will eventually include.
   *
   * @example [ 'express', 'lodash', 'foo@^2' ]
   * @default []
   * @featured
   */
  readonly deps?: string[];

  /**
   * Build dependencies for this module. These dependencies will only be
   * available in your build environment but will not be fetched when this
   * module is consumed.
   *
   * The recommendation is to only specify the module name here (e.g.
   * `express`). This will behave similar to `pnpm add` or `npm install` in the
   * sense that it will add the module as a dependency to your `package.json`
   * file with the latest version (`^`). You can specify semver requirements in
   * the same syntax passed to `pnpm add` or `npm i` (e.g. `express@^2`) and
   * this will be what your `package.json` will eventually include.
   *
   * @example [ 'typescript', '@types/express' ]
   * @default []
   * @featured
   */
  readonly devDeps?: string[];

  /**
   * Peer dependencies for this module. Dependencies listed here are required to
   * be installed (and satisfied) by the _consumer_ of this library. Using peer
   * dependencies allows you to ensure that only a single module of a certain
   * library exists in the `node_modules` tree of your consumers.
   *
   * Note that prior to npm@7, peer dependencies are _not_ automatically
   * installed, which means that adding peer dependencies to a library will be a
   * breaking change for your customers.
   *
   * Unless `peerDependencyOptions.pinnedDevDependency` is disabled (it is
   * enabled by default), projen will automatically add a dev dependency with a
   * pinned version for each peer dependency. This will ensure that you build &
   * test your module against the lowest peer version required.
   *
   * @default []
   */
  readonly peerDeps?: string[];

  /**
   * List of dependencies to bundle into this module. These modules will be
   * added both to the `dependencies` section and `bundledDependencies` section of
   * your `package.json`.
   *
   * The recommendation is to only specify the module name here (e.g.
   * `express`). This will behave similar to `pnpm add` or `npm install` in the
   * sense that it will add the module as a dependency to your `package.json`
   * file with the latest version (`^`). You can specify semver requirements in
   * the same syntax passed to `pnpm add` or `npm i` (e.g. `express@^2`) and
   * this will be what your `package.json` will eventually include.
   */
  readonly bundledDeps?: string[];

  /**
   * Options for `peerDeps`.
   */
  readonly peerDependencyOptions?: PeerDependencyOptions;

  /**
   * Additional information about how peer dependencies are used, rendered as
   * `peerDependenciesMeta` in `package.json`. For example, this can mark peer
   * dependencies as optional.
   *
   * Each key must also be declared as a peer dependency.
   *
   * @see https://docs.npmjs.com/cli/v11/configuring-npm/package-json#peerdependenciesmeta
   * @example { "aws-cdk-lib": { optional: true } }
   * @default - no `peerDependenciesMeta`
   */
  readonly peerDependenciesMeta?: Record<string, PeerDependencyMeta>;

  /**
   * Allow the project to include `peerDependencies` and `bundledDependencies`.
   * This is normally only allowed for libraries. For apps, there's no meaning
   * for specifying these.
   *
   * @default true
   */
  readonly allowLibraryDependencies?: boolean;

  /**
   * Keywords to include in `package.json`.
   */
  readonly keywords?: string[];

  /**
   * Configuration values available to package scripts at runtime.
   *
   * Values should be JSON-serializable.
   *
   * @see https://docs.npmjs.com/cli/v11/configuring-npm/package-json#config
   * @default - no package configuration
   */
  readonly config?: Record<string, any>;

  /**
   * Module entrypoint (`main` in `package.json`)
   *
   * Set to an empty string to not include `main` in your package.json
   *
   * @default "lib/index.js"
   */
  readonly entrypoint?: string;

  /**
   * Binary programs vended with your module.
   *
   * You can use this option to add/customize how binaries are represented in
   * your `package.json`, but unless `autoDetectBin` is `false`, every
   * executable file under `bin` will automatically be added to this section.
   */
  readonly bin?: Record<string, string>;

  /**
   * Automatically add all executables under the `bin` directory to your
   * `package.json` file under the `bin` section.
   *
   * @default true
   */
  readonly autoDetectBin?: boolean;

  /**
   * The Node Package Manager used to execute scripts
   *
   * @default - Detected from the calling process or `YARN_CLASSIC` if detection fails.
   * @pjnew $PACKAGE_MANAGER
   */
  readonly packageManager?: NodePackageManager;

  /**
   * Add a `dedupe` task that deduplicates project dependencies.
   *
   * Deduplication prevents multiple versions of the same package from being
   * installed, if a single version can satisfy all requested version ranges.
   * This prevents version proliferation and reduces the size of the dependency
   * tree.
   *
   * The behavior depends on the package manager:
   * - npm: runs `npm dedupe` after every mutating install.
   * - pnpm: runs `pnpm dedupe` after every mutating install.
   * - Yarn Berry: runs `yarn dedupe` after every mutating install. If
   *   `yarnBerryOptions.dedupePackages` is set, only the listed packages are
   *   deduplicated.
   * - Yarn Classic: `yarn install` already deduplicates, so the task only
   *   prints an informational message.
   * - Bun: not supported, enabling this option throws an error.
   *
   * @default - false, unless `yarnBerryOptions.dedupePackages` is set
   */
  readonly dedupeDeps?: boolean;

  /**
   * The repository is the location where the actual code for your package lives.
   * See https://classic.yarnpkg.com/en/docs/package-json/#toc-repository
   */
  readonly repository?: string;

  /**
   * If the package.json for your package is not in the root directory (for example if it is part of a monorepo),
   * you can specify the directory in which it lives.
   */
  readonly repositoryDirectory?: string;

  /**
   * Author's name
   */
  readonly authorName?: string;

  /**
   * Author's e-mail
   */
  readonly authorEmail?: string;

  /**
   * Author's URL / Website
   */
  readonly authorUrl?: string;

  /**
   * Is the author an organization
   */
  readonly authorOrganization?: boolean;

  /**
   * Package's Homepage / Website
   */
  readonly homepage?: string;

  /**
   * Package's Stability
   */
  readonly stability?: string;

  /**
   * The minimum node version required by this package to function.
   * Most projects should not use this option.
   *
   * The value indicates that the package is incompatible with any older versions of node.
   * This requirement is enforced via the engines field.
   *
   * You will normally not need to set this option, even if your package is incompatible with EOL versions of node.
   * Consider this option only if your package depends on a specific feature, that is not available in other LTS versions.
   * Setting this option has very high impact on the consumers of your package,
   * as package managers will actively prevent usage with node versions you have marked as incompatible.
   *
   * To change the node version of your CI/CD workflows, use `workflowNodeVersion`.
   *
   * @default - no minimum version is enforced

   */
  readonly minNodeVersion?: string;

  /**
   * The maximum node version supported by this package.
   * Most projects should not use this option.
   *
   * The value indicates that the package is incompatible with any newer versions of node.
   * This requirement is enforced via the engines field.
   *
   * You will normally not need to set this option.
   * Consider this option only if your package is known to not function with newer versions of node.
   *
   * @default - no maximum version is enforced
   */
  readonly maxNodeVersion?: string;

  /**
   * The version of PNPM to use if using PNPM as a package manager.
   *
   * @default "10.33.0"
   */
  readonly pnpmVersion?: string;

  /**
   * The version of Bun to use if using Bun as a package manager.
   *
   * @default "latest"
   */
  readonly bunVersion?: string;

  /**
   * License's SPDX identifier.
   * See https://github.com/projen/projen/tree/main/license-text for a list of supported licenses.
   * Use the `licensed` option if you want to no license to be specified.
   *
   * @default "Apache-2.0"
   */
  readonly license?: string;

  /**
   * Indicates if a license should be added.
   *
   * @default true
   */
  readonly licensed?: boolean;

  /**
   * The base URL of the npm package registry.
   *
   * Must be a URL (e.g. start with "https://" or "http://").
   * A trailing slash is added if missing.
   *
   * @default "https://registry.npmjs.org"
   */
  readonly npmRegistryUrl?: string;

  /**
   * The url to your project's issue tracker.
   */
  readonly bugsUrl?: string;

  /**
   * The email address to which issues should be reported.
   */
  readonly bugsEmail?: string;

  /**
   * Access level of the npm package.
   *
   * @default - for scoped packages (e.g. `foo@bar`), the default is
   * `NpmAccess.RESTRICTED`, for non-scoped packages, the default is
   * `NpmAccess.PUBLIC`.
   */
  readonly npmAccess?: NpmAccess;

  /**
   * Should provenance statements be generated when the package is published.
   *
   * A supported package manager is required to publish a package with npm provenance statements and
   * you will need to use a supported CI/CD provider.
   *
   * Note that the projen `Release` and `Publisher` components are using `publib` to publish packages,
   * which is using npm internally and supports provenance statements independently of the package manager used.
   *
   * @see https://docs.npmjs.com/generating-provenance-statements
   * @default - true for public packages, false otherwise
   */
  readonly npmProvenance?: boolean;

  /**
   * GitHub secret which contains the NPM token to use when publishing packages.
   *
   * @default "NPM_TOKEN"
   */
  readonly npmTokenSecret?: string;

  /**
   * Use trusted publishing for publishing to npmjs.com
   * Needs to be pre-configured on npm.js to work.
   *
   * @see
   *
   * @default - false
   */
  readonly npmTrustedPublishing?: boolean;

  /**
   * Wait until the published package version is available from the npm registry before the publish job completes.
   *
   * Enable this when packages that depend on the published package are released right after.
   *
   * @default false
   */
  readonly npmVerifyPublished?: boolean;

  /**
   * How long to wait, in seconds, for the published package version to be available.
   *
   * Requires `npmVerifyPublished` to be enabled.
   *
   * @default 3600
   */
  readonly npmVerifyPublishedTimeoutSeconds?: number;

  /**
   * Options for npm packages using AWS CodeArtifact.
   * This is required if publishing packages to, or installing scoped packages from AWS CodeArtifact
   *
   * @default - undefined
   */
  readonly codeArtifactOptions?: CodeArtifactOptions;

  /**
   * Options for privately hosted scoped packages
   *
   * @default - fetch all scoped packages from the public npm registry
   */
  readonly scopedPackagesOptions?: ScopedPackagesOptions[];

  /**
   * Options for Yarn Berry
   *
   * @default - Yarn Berry v4 with all default options
   */
  readonly yarnBerryOptions?: YarnBerryOptions;

  /**
   * Options for pnpm
   *
   * @default - all default options
   */
  readonly pnpmOptions?: PnpmOptions;

  /**
   * Configure the `devEngines` field in `package.json`.
   *
   * The `devEngines.packageManager` field is automatically populated based on
   * the resolved `packageManager` value. Any fields provided here are merged
   * with the auto-populated `packageManager` entry.
   *
   * @see https://docs.npmjs.com/cli/v10/configuring-npm/package-json#devengines
   */
  readonly devEngines?: DevEngines;

  /**
   * Automatically add the resolved `packageManager` to `devEngines.packageManager`
   * in `package.json`, setting `onFail` to `ignore`.
   *
   * @default true
   */
  readonly addPackageManagerToDevEngines?: boolean;

  /**
   * Automatically delete lockfiles from package managers that are not the
   * active one. Only triggered when the lockfile for the configured package
   * manager already exists.
   *
   * This is useful when migrating between package managers to avoid conflicts.
   *
   * @default true
   */
  readonly deleteOrphanedLockFiles?: boolean;

  /**
   * List of dependency (package) names that are allowed to run lifecycle
   * install scripts (`preinstall`, `install`, `postinstall`, `prepare`)
   * during dependency installation.
   *
   * These scripts can execute arbitrary code, making them a common
   * supply-chain attack vector. Package managers are moving toward
   * blocking them by default and requiring an explicit allowlist.
   * Configuring `allowScripts` sets up that allowlist so scripts only run
   * for the packages you have explicitly reviewed and trust.
   *
   * Support for this setting depends on the configured `packageManager`:
   *
   * - `NPM`: written to the native `allowScripts` field in `package.json`
   *   (requires npm >= 11.16; see https://docs.npmjs.com/cli/v11/commands/npm-approve-scripts).
   * - `BUN`: written to the native `trustedDependencies` field in
   *   `package.json` (see https://bun.com/docs/pm/lifecycle).
   * - `PNPM`: written to the `onlyBuiltDependencies` setting in
   *   `pnpm-workspace.yaml` (see https://pnpm.io/settings#onlybuiltdependencies).
   * - `YARN2`, `YARN_BERRY`: written to the native
   *   `dependenciesMeta.<pkg>.built` allowlist in `package.json`, combined
   *   with `enableScripts: false` in `.yarnrc.yml` (see
   *   https://yarnpkg.com/features/security#postinstalls). If you set
   *   `yarnBerryOptions.yarnRcOptions.enableScripts` explicitly, that value
   *   is respected instead of being overridden.
   * - `YARN`, `YARN_CLASSIC`: not supported. Yarn Classic has no native
   *   mechanism to allowlist install scripts for specific dependencies.
   *   Setting this option with one of these package managers throws an
   *   error at synthesis time.
   *
   * @default - all install scripts are allowed to run (package manager default)
   */
  readonly allowScripts?: string[];
}

/**
 * A dependency entry for the `devEngines` field in `package.json`.
 */
export interface DevEngineDependency {
  /**
   * The name of the dependency.
   */
  readonly name: string;

  /**
   * The version range for the dependency.
   *
   * @default "*"
   */
  readonly version?: string;

  /**
   * What action to take if validation fails.
   *
   * @default "error"
   */
  readonly onFail?: "ignore" | "warn" | "error" | "download";
}

/**
 * The `devEngines` field in `package.json`.
 *
 * @see https://docs.npmjs.com/cli/v10/configuring-npm/package-json#devengines
 */
export interface DevEngines {
  /**
   * Supported operating systems.
   */
  readonly os?: DevEngineDependency | DevEngineDependency[];

  /**
   * Supported CPU architectures.
   */
  readonly cpu?: DevEngineDependency | DevEngineDependency[];

  /**
   * Supported C standard libraries.
   */
  readonly libc?: DevEngineDependency | DevEngineDependency[];

  /**
   * Supported JavaScript runtimes.
   */
  readonly runtime?: DevEngineDependency | DevEngineDependency[];

  /**
   * Supported package managers.
   */
  readonly packageManager?: DevEngineDependency | DevEngineDependency[];
}

/**
 * Options for authorizing requests to a AWS CodeArtifact npm repository.
 */
export enum CodeArtifactAuthProvider {
  /**
   * Fixed credentials provided via Github secrets.
   */
  ACCESS_AND_SECRET_KEY_PAIR = "ACCESS_AND_SECRET_KEY_PAIR",

  /**
   * Ephemeral credentials provided via Github's OIDC integration with an IAM role.
   * See:
   * https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html
   * https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services
   */
  GITHUB_OIDC = "GITHUB_OIDC",
}

/**
 * Options for publishing npm packages to AWS CodeArtifact.
 */
export interface CodeArtifactOptions {
  /**
   * Provider to use for authorizing requests to AWS CodeArtifact.
   *
   * @default CodeArtifactAuthProvider.ACCESS_AND_SECRET_KEY_PAIR
   */
  readonly authProvider?: CodeArtifactAuthProvider;

  /**
   * GitHub secret which contains the AWS access key ID to use when publishing packages to AWS CodeArtifact.
   * This property must be specified only when publishing to AWS CodeArtifact (`npmRegistryUrl` contains AWS CodeArtifact URL).
   *
   * @default - When the `authProvider` value is set to
   * `CodeArtifactAuthProvider.ACCESS_AND_SECRET_KEY_PAIR`, the default is
   * "AWS_ACCESS_KEY_ID". For `CodeArtifactAuthProvider.GITHUB_OIDC`, this
   * value must be left undefined.
   */
  readonly accessKeyIdSecret?: string;

  /**
   * GitHub secret which contains the AWS secret access key to use when publishing packages to AWS CodeArtifact.
   * This property must be specified only when publishing to AWS CodeArtifact (`npmRegistryUrl` contains AWS CodeArtifact URL).
   *
   * @default - When the `authProvider` value is set to
   * `CodeArtifactAuthProvider.ACCESS_AND_SECRET_KEY_PAIR`, the default is
   * "AWS_SECRET_ACCESS_KEY". For `CodeArtifactAuthProvider.GITHUB_OIDC`, this
   * value must be left undefined.
   */
  readonly secretAccessKeySecret?: string;

  /**
   * ARN of AWS role to be assumed prior to get authorization token from AWS CodeArtifact
   * This property must be specified only when publishing to AWS CodeArtifact (`registry` contains AWS CodeArtifact URL).
   * When using the `CodeArtifactAuthProvider.GITHUB_OIDC` auth provider, this value must be defined.
   *
   * @default undefined
   */
  readonly roleToAssume?: string;
}

/**
 * Options for scoped packages
 */
export interface ScopedPackagesOptions {
  /**
   * Scope of the packages
   *
   * @example "@angular"
   */
  readonly scope: string;

  /**
   * URL of the registry for scoped packages
   */
  readonly registryUrl: string;
}

/**
 * Represents the npm `package.json` file.
 */
export class NodePackage extends Component {
  /**
   * Returns the `NodePackage` instance associated with a project or `undefined` if
   * there is no NodePackage.
   * @param project The project
   * @returns A NodePackage, or undefined
   */
  public static of(project: Project): NodePackage | undefined {
    const isIt = (o: Component): o is NodePackage => o instanceof NodePackage;
    return project.components.find(isIt);
  }

  /**
   * The name of the npm package.
   */
  public readonly packageName: string;

  /**
   * The module's entrypoint (e.g. `lib/index.js`).
   */
  public readonly entrypoint: string;

  /**
   * Allow project to take library dependencies.
   */
  public readonly allowLibraryDependencies: boolean;

  /**
   * The package manager to use.
   */
  public readonly packageManager: NodePackageManager;

  /**
   * @deprecated use `addField(x, y)`
   */
  public readonly manifest: any;

  /**
   * The minimum node version required by this package to function.
   *
   * This value indicates the package is incompatible with older versions.
   */
  public readonly minNodeVersion?: string;

  /**
   * Maximum node version supported by this package.
   *
   * The value indicates the package is incompatible with newer versions.
   */
  public readonly maxNodeVersion?: string;

  /**
   * The version of PNPM to use if using PNPM as a package manager.
   *
   * @returns `undefined` if the package manager is not PNPM.
   */
  public get pnpmVersion(): string | undefined {
    return this.packageManager === NodePackageManager.PNPM
      ? this._pnpmVersion
      : undefined;
  }

  /**
   * The version of Bun to use if using Bun as a package manager.
   *
   * @returns `undefined` if the package manager is not Bun.
   */
  public get bunVersion(): string | undefined {
    return this.packageManager === NodePackageManager.BUN
      ? this._bunVersion
      : undefined;
  }

  /**
   * The version of Yarn to use if using Yarn as a package manager.
   *
   * @returns `undefined` if the package manager is not Yarn.
   */
  public get yarnVersion(): string | undefined {
    if (isYarnBerry(this.packageManager)) {
      return this._yarnBerryVersion;
    }
    if (isYarnClassic(this.packageManager)) {
      return DEFAULT_YARN_CLASSIC_VERSION;
    }
    return undefined;
  }

  private readonly _pnpmVersion: string;
  private readonly _bunVersion: string;
  private readonly _yarnBerryVersion: string;
  private readonly _options: NodePackageOptions;

  /**
   * The SPDX license of this module. `undefined` if this package is not licensed.
   */
  public readonly license?: string;

  /**
   * npm registry (e.g. `https://registry.npmjs.org`). Use `npmRegistryHost` to get just the host name.
   */
  public readonly npmRegistryUrl: string;

  /**
   * The npm registry host (e.g. `registry.npmjs.org`).
   */
  public readonly npmRegistry: string;

  /**
   * GitHub secret which contains the NPM token to use when publishing packages.
   */
  public readonly npmTokenSecret?: string;

  /**
   * Options for npm packages using AWS CodeArtifact.
   * This is required if publishing packages to, or installing scoped packages from AWS CodeArtifact
   *
   * @default - undefined
   */
  readonly codeArtifactOptions?: CodeArtifactOptions;

  /**
   * Options for privately hosted scoped packages
   *
   * @default undefined
   */
  readonly scopedPackagesOptions?: ScopedPackagesOptions[];

  /**
   * npm package access level.
   */
  public readonly npmAccess: NpmAccess;

  /**
   * Should provenance statements be generated when package is published.
   */
  public readonly npmProvenance: boolean;

  /**
   * The name of the lock file.
   */
  public readonly lockFile: string;

  /**
   * The task for installing project dependencies (non-frozen).
   */
  public readonly installTask: Task;

  /**
   * The task for installing project dependencies (frozen).
   */
  public readonly installCiTask: Task;

  /**
   * The task for deduplicating project dependencies, if configured.
   */
  public readonly dedupeTask?: Task;

  /**
   * The package.json file.
   */
  public readonly file: JsonFile;

  private readonly scripts: Record<string, string> = {};
  private readonly scriptsToBeRemoved = new Set<string>();
  private readonly keywords: Set<string> = new Set();
  private readonly allowedScripts: Set<string> = new Set();
  private readonly bin: Record<string, string> = {};
  private readonly engines: Record<string, string> = {};
  private readonly peerDependencyOptions: PeerDependencyOptions;
  private readonly peerDependenciesMeta: Record<string, PeerDependencyMeta> =
    {};
  private readonly _prev?: Record<string, any>;
  private _renderedDeps?: NpmDependencies;
  private readonly _packageManagerExplicit: boolean;

  constructor(project: Project, options: NodePackageOptions = {}) {
    super(project);

    this.packageName = options.packageName ?? project.name;
    this.peerDependencyOptions = {
      pinnedDevDependency: true,
      ...options.peerDependencyOptions,
    };
    this.allowLibraryDependencies = options.allowLibraryDependencies ?? true;

    // Read previous package.json early so we can use it for inference
    this._prev = this.readPackageJson();

    // Resolve package manager: explicit > inferred from package.json > fallback
    if (options.packageManager) {
      this.packageManager = options.packageManager;
      this._packageManagerExplicit = true;
    } else {
      this._packageManagerExplicit = false;
      const fromPkgJson = inferPackageManagerFromPkgJson(
        this._prev,
        project.outdir,
      );
      if (fromPkgJson) {
        this.packageManager = fromPkgJson;
      } else {
        this.project.logger.warn(
          `[DEPRECATED] "packageManager" is not set in projenrc, defaulting to "${NodePackageManager.YARN_CLASSIC}". ` +
            `This will become a required option in a future version. Please set it explicitly.`,
        );
        this.packageManager = NodePackageManager.YARN_CLASSIC;
      }
    }

    this.entrypoint = options.entrypoint ?? "lib/index.js";
    this.lockFile = determineLockfile(this.packageManager);

    // Clean up lockfiles from other package managers during migration
    if (options.deleteOrphanedLockFiles !== false) {
      this.deleteOrphanedLockFiles();
    }

    this.project.annotateGenerated(`/${this.lockFile}`);

    const {
      npmAccess,
      npmRegistry,
      npmRegistryUrl,
      npmTokenSecret,
      codeArtifactOptions,
      scopedPackagesOptions,
      npmProvenance,
    } = this.parseNpmOptions(options);
    this.npmAccess = npmAccess;
    this.npmRegistry = npmRegistry;
    this.npmRegistryUrl = npmRegistryUrl;
    this.npmTokenSecret = npmTokenSecret;
    this.codeArtifactOptions = codeArtifactOptions;
    this.scopedPackagesOptions = scopedPackagesOptions;
    this.npmProvenance = npmProvenance;

    this.processDeps(options);

    // empty objects are here to preserve order for backwards compatibility
    this.manifest = {
      name: this.packageName,
      description: options.description,
      repository: !options.repository
        ? undefined
        : {
            type: "git",
            url: options.repository,
            directory: options.repositoryDirectory,
          },
      bin: () => this.renderBin(),
      scripts: () => this.renderScripts(),
      author: this.renderAuthor(options),
      devDependencies: {},
      peerDependencies: {},
      peerDependenciesMeta: () => this.renderPeerDependenciesMeta(),
      dependencies: {},
      bundledDependencies: [],
      ...this.renderPackageResolutions(),
      keywords: () => this.renderKeywords(),
      config: options.config,
      engines: () => this.renderEngines(),
      devEngines: () => this.renderDevEngines(),
      main: this.entrypoint !== "" ? this.entrypoint : undefined,
      license: () => this.license ?? UNLICENSED,
      homepage: options.homepage,
      stability: options.stability,
      publishConfig: () => this.renderPublishConfig(),
      typesVersions: this._prev?.typesVersions,
      allowScripts:
        this.packageManager === NodePackageManager.NPM
          ? () => this.renderNpmAllowScripts()
          : undefined,
      trustedDependencies:
        this.packageManager === NodePackageManager.BUN
          ? () => this.renderBunTrustedDependencies()
          : undefined,
      dependenciesMeta: isYarnBerry(this.packageManager)
        ? () => this.renderYarnBerryDependenciesMeta()
        : undefined,

      // in release CI builds we bump the version before we run "build" so we want
      // to preserve the version number. otherwise, we always set it to 0.0.0
      version: this.determineVersion(this._prev?.version),
      bugs:
        options.bugsEmail || options.bugsUrl
          ? {
              email: options.bugsEmail,
              url: options.bugsUrl,
            }
          : undefined,
    };

    // Resolve package manager versions
    this._options = options;
    this._pnpmVersion = options.pnpmVersion ?? DEFAULT_PNPM_VERSION;
    this._bunVersion = options.bunVersion ?? "latest";
    this._yarnBerryVersion =
      options.yarnBerryOptions?.version ?? DEFAULT_YARN_BERRY_VERSION;
    this.addAllowedScripts(...(options.allowScripts ?? []));

    // Configure Yarn Berry if using
    if (isYarnBerry(this.packageManager)) {
      this.configureYarnBerry(project, options);
    }

    // Configure pnpm if using
    if (this.packageManager === NodePackageManager.PNPM) {
      this.configurePnpm(project, options);
    }

    this.file = new JsonFile(this, "package.json", {
      obj: this.manifest,
      readonly: false, // we want "yarn add" to work and we have anti-tamper
      newline: true, // all package managers prefer a newline, see https://github.com/projen/projen/issues/2076
      committed: true, // needs to be committed so users can install the dependencies
    });

    this.addKeywords(...(options.keywords ?? []));
    this.addBin(options.bin ?? {});

    // automatically add all executable files under "bin"
    if (options.autoDetectBin ?? true) {
      this.autoDiscoverBinaries();
    }

    // node version
    this.minNodeVersion = options.minNodeVersion;
    this.maxNodeVersion = options.maxNodeVersion;
    this.addNodeEngine();

    this.configureCorepack();

    this.addCodeArtifactLoginScript();

    // license
    if (options.licensed ?? true) {
      this.license = options.license ?? "Apache-2.0";
    }

    this.installTask = project.addTask("install", {
      description:
        "Install project dependencies and update lockfile (non-frozen)",
      exec: this.installAndUpdateLockfileCommand,
    });

    this.installCiTask = project.addTask("install:ci", {
      description: "Install project dependencies using frozen lockfile",
      exec: this.installCommand,
    });

    // Needs to happen after the install tasks have been added
    this.dedupeTask = this.maybeAddDedupeTask(options);
  }

  /**
   * Adds a `dedupe` task if enabled via `dedupeDeps` or implied by
   * `yarnBerryOptions.dedupePackages`.
   *
   * @returns the dedupe task, or `undefined` if not enabled.
   */
  private maybeAddDedupeTask(options: NodePackageOptions): Task | undefined {
    const yarnBerryDedupePackages = options.yarnBerryOptions?.dedupePackages;
    if (!(options.dedupeDeps ?? yarnBerryDedupePackages !== undefined)) {
      return undefined;
    }

    if (this.packageManager === NodePackageManager.BUN) {
      throw new Error(
        "The 'dedupeDeps' option is not supported for Bun: bun does not provide a dedupe command.",
      );
    }

    const dedupeTask = this.project.addTask("dedupe", {
      description: "Deduplicate project dependencies",
    });

    if (isYarnClassic(this.packageManager)) {
      // Yarn Classic always deduplicates as part of `yarn install`
      dedupeTask.say(
        "The dedupe command isn't necessary. `yarn install` will already dedupe.",
      );
    } else {
      dedupeTask.execArgs(
        isYarnBerry(this.packageManager)
          ? ["yarn", "dedupe", ...(yarnBerryDedupePackages ?? [])]
          : [this.packageManager, "dedupe"],
      );

      // Add dedupe to mutable install task
      this.installTask.spawn(dedupeTask);
    }

    return dedupeTask;
  }

  /**
   * Defines normal dependencies.
   *
   * @param deps Names modules to install. By default, the the dependency will
   * be installed in the next `pnpm projen` run and the version will be recorded
   * in your `package.json` file. You can upgrade manually or using `pnpm
   * add/update`. If you wish to specify a version range use this syntax:
   * `module@^7`.
   */
  public addDeps(...deps: string[]) {
    for (const dep of deps) {
      this.project.deps.addDependency(dep, DependencyType.RUNTIME);
    }
  }

  /**
   * Defines development/test dependencies.
   *
   * @param deps Names modules to install. By default, the the dependency will
   * be installed in the next `pnpm projen` run and the version will be recorded
   * in your `package.json` file. You can upgrade manually or using `pnpm
   * add/update`. If you wish to specify a version range use this syntax:
   * `module@^7`.
   */
  public addDevDeps(...deps: string[]) {
    for (const dep of deps) {
      this.project.deps.addDependency(dep, DependencyType.BUILD);
    }
  }

  /**
   * Defines peer dependencies.
   *
   * When adding peer dependencies, a devDependency will also be added on the
   * pinned version of the declared peer. This will ensure that you are testing
   * your code against the minimum version required from your consumers.
   *
   * @param deps Names modules to install. By default, the the dependency will
   * be installed in the next `pnpm projen` run and the version will be recorded
   * in your `package.json` file. You can upgrade manually or using `pnpm
   * add/update`. If you wish to specify a version range use this syntax:
   * `module@^7`.
   */
  public addPeerDeps(...deps: string[]) {
    if (Object.keys(deps).length && !this.allowLibraryDependencies) {
      throw new Error(
        `cannot add peer dependencies to an APP project: ${Object.keys(
          deps,
        ).join(",")}`,
      );
    }

    for (const dep of deps) {
      this.project.deps.addDependency(dep, DependencyType.PEER);
    }
  }

  /**
   * Adds `peerDependenciesMeta` information for a peer dependency, e.g. to
   * mark it as optional.
   *
   * The dependency must also be declared as a peer dependency.
   *
   * @param name The name of the peer dependency.
   * @param meta The metadata for the peer dependency.
   */
  public addPeerDependencyMeta(name: string, meta: PeerDependencyMeta) {
    this.peerDependenciesMeta[name] = {
      ...this.peerDependenciesMeta[name],
      ...meta,
    };
  }

  /**
   * Defines bundled dependencies.
   *
   * Bundled dependencies will be added as normal dependencies as well as to the
   * `bundledDependencies` section of your `package.json`.
   *
   * @param deps Names modules to install. By default, the the dependency will
   * be installed in the next `pnpm projen` run and the version will be recorded
   * in your `package.json` file. You can upgrade manually or using `pnpm
   * add/update`. If you wish to specify a version range use this syntax:
   * `module@^7`.
   */
  public addBundledDeps(...deps: string[]) {
    if (deps.length && !this.allowLibraryDependencies) {
      throw new Error(
        `cannot add bundled dependencies to an APP project: ${deps.join(",")}`,
      );
    }

    for (const dep of deps) {
      this.project.deps.addDependency(dep, DependencyType.BUNDLED);
    }
  }

  /**
   * Adds an `engines` requirement to your package.
   * @param engine The engine (e.g. `node`)
   * @param version The semantic version requirement (e.g. `^10`)
   */
  public addEngine(engine: string, version: string) {
    this.engines[engine] = version;
  }

  /**
   * Adds keywords to package.json (deduplicated)
   * @param keywords The keywords to add
   */
  public addKeywords(...keywords: string[]) {
    for (const k of keywords) {
      this.keywords.add(k);
    }
  }

  /**
   * Allows the given dependency (package) names to run lifecycle install
   * scripts (`preinstall`, `install`, `postinstall`, `prepare`), in addition
   * to any already allowed via the `allowScripts` option or previous calls.
   *
   * Useful for project types that want to allowlist a package by default
   * while still letting consumers add further packages via `allowScripts`.
   *
   * @param packages The dependency (package) names to allow.
   * @see NodePackageOptions.allowScripts
   */
  public addAllowedScripts(...packages: string[]) {
    for (const pkg of packages) {
      this.allowedScripts.add(pkg);
    }
  }

  /**
   * Removes the given dependency (package) names from the `allowScripts`
   * allowlist, whether they were added via the `allowScripts` option, a
   * project type default, or a previous call to `addAllowedScripts`.
   *
   * @param packages The dependency (package) names to remove.
   * @see NodePackageOptions.allowScripts
   */
  public removeAllowedScripts(...packages: string[]) {
    for (const pkg of packages) {
      this.allowedScripts.delete(pkg);
    }
  }

  public addBin(bins: Record<string, string>) {
    for (const [k, v] of Object.entries(bins)) {
      this.bin[k] = v;
    }
  }

  /**
   * Add a npm package.json script.
   *
   * @param name The script name
   * @param command The command to execute, run by the package manager's shell.
   */
  public setScript(name: string, command: string) {
    this.scripts[name] = command;
  }

  /**
   * Removes an npm script (always successful).
   *
   * @param name The name of the script.
   */
  public removeScript(name: string) {
    // need to keep track in case there's a task of the same name
    this.scriptsToBeRemoved.add(name);
    delete this.scripts[name];
  }

  /**
   * Directly set fields in `package.json`.
   * @escape
   * @param name field name
   * @param value field value
   */
  public addField(name: string, value: any) {
    this.manifest[name] = value;
  }

  /**
   * Sets the package version.
   * @param version Package version.
   */
  public addVersion(version: string) {
    this.manifest.version = version;
  }

  /**
   * Defines resolutions for dependencies to change the normally resolved
   * version of a dependency to something else.
   *
   * @param resolutions Names resolutions to be added. Specify a version or
   * range with this syntax:
   * `module@^7`
   */
  public addPackageResolutions(...resolutions: string[]) {
    for (const resolution of resolutions) {
      this.project.deps.addDependency(resolution, DependencyType.OVERRIDE);
    }
  }

  /**
   * Returns the package manager's immutable install command with a frozen lockfile, e.g. `npm ci` or `pnpm ci`.
   *
   * Prefer using `NodePackage.installCiTask`. The raw command string is intended for bootstrapping.
   */
  public get installCommand() {
    return this.renderInstallCommand(true);
  }

  /**
   * Returns the package manager's mutable install command with lockfile update, e.g. `npm install` or `pnpm install`.
   *
   * Prefer using `NodePackage.installTask`. The raw command string is intended for bootstrapping.
   */
  public get installAndUpdateLockfileCommand() {
    return this.renderInstallCommand(false);
  }

  /**
   * Attempt to resolve the currently installed version for a given dependency.
   *
   * @remarks
   * This method will first look through the current project's dependencies.
   * If found and semantically valid (not '*'), that will be used.
   * Otherwise, it will fall back to locating a `package.json` manifest for the dependency
   * through node's internal resolution reading the version from there.
   *
   * @param dependencyName Dependency to resolve for.
   */
  public tryResolveDependencyVersion(
    dependencyName: string,
  ): string | undefined {
    try {
      const fromDeps = this.project.deps.tryGetDependency(dependencyName);
      const version = semver.coerce(fromDeps?.version, { loose: true });
      if (version) {
        return version.format();
      }
    } catch {}
    return tryResolveDependencyVersion(dependencyName, {
      paths: [this.project.outdir],
    });
  }

  // ---------------------------------------------------------------------------------------
  public synthesize() {
    this._renderedDeps = this.renderDependencies();
    super.synthesize();
  }

  public postSynthesize() {
    super.postSynthesize();

    // Phase 1: install if package.json changed or node_modules is missing
    const initialTrigger = this.determineInitialInstallTrigger();
    if (initialTrigger) {
      this.logInstallTrigger(initialTrigger);
      this.installDependencies(initialTrigger);
    }

    // Phase 2: resolve "*" deps and install again if versions changed
    const resolutions = this.resolveDepsAndWritePackageJson();
    if (resolutions?.length) {
      const trigger: InstallTrigger = {
        reason: InstallReason.DEPS_RESOLVED,
        resolutions,
      };
      this.logInstallTrigger(trigger);
      this.installDependencies(trigger);
    }
  }

  /**
   * Checks whether dependencies need to be installed before dependency
   * resolution.
   *
   * @returns a structured trigger describing the reason, or `undefined` if
   * no install is needed.
   */
  private determineInitialInstallTrigger(): InstallTrigger | undefined {
    const hasNodeModules = existsSync(
      join(this.project.outdir, "node_modules"),
    );

    if (this.file.changed) {
      return {
        reason: InstallReason.PACKAGE_JSON_CHANGED,
        diff: this.file.diff(true),
      };
    }

    if (!hasNodeModules) {
      return { reason: InstallReason.NO_NODE_MODULES };
    }

    return undefined;
  }

  /**
   * Logs user-facing information about why dependencies are being installed.
   * Emits an info-level summary and debug-level details (reason, diff, resolutions).
   */
  private logInstallTrigger(trigger: InstallTrigger) {
    this.project.logger.info(
      "Installing dependencies... (use --debug for details)",
    );
    this.project.logger.debug(`Install reason: ${trigger.reason}`);

    if (trigger.diff) {
      this.project.logger.debug(
        `package.json diff:\n${trigger.diff.join("\n")}`,
      );
    }

    if (trigger.resolutions?.length) {
      this.project.logger.info(
        `Resolved dependency versions:\n${trigger.resolutions.map((r) => `  ${r}`).join("\n")}`,
      );
    }
  }

  /**
   * The command prefix to use when executing binary commands for this package
   * manager (e.g. `npx`, `pnpm exec`, `yarn`, `bunx`).
   */
  public get execCommand(): string {
    return execCommand(this.packageManager);
  }

  /**
   * Returns `true` if we are running within a CI build.
   */
  private get isAutomatedBuild(): boolean {
    return isTruthy(process.env.CI);
  }

  private determineVersion(currVersion?: string) {
    if (!this.isReleaseBuild) {
      return "0.0.0";
    }

    return currVersion ?? "0.0.0";
  }

  /**
   * Returns `true` if this is a CI release build.
   */
  private get isReleaseBuild(): boolean {
    return isTruthy(process.env.RELEASE);
  }

  // -------------------------------------------------------------------------------------------

  private parseNpmOptions(options: NodePackageOptions) {
    const npmRegistryUrl = options.npmRegistryUrl;

    const npmr = new URL(npmRegistryUrl ?? DEFAULT_NPM_REGISTRY_URL);
    if (!npmr || !npmr.hostname || !npmr.href) {
      throw new Error(
        `unable to determine npm registry host from url ${npmRegistryUrl}. Is this really a URL?`,
      );
    }
    // npm only matches credentials to registry URLs that end with a slash
    if (!npmr.pathname.endsWith("/")) {
      npmr.pathname += "/";
    }

    const npmAccess = options.npmAccess ?? defaultNpmAccess(this.packageName);
    if (!isScoped(this.packageName) && npmAccess === NpmAccess.RESTRICTED) {
      throw new Error(
        `"npmAccess" cannot be RESTRICTED for non-scoped npm package "${this.packageName}"`,
      );
    }

    const npmProvenance =
      options.npmProvenance ?? npmAccess === NpmAccess.PUBLIC;
    if (npmProvenance && npmAccess !== NpmAccess.PUBLIC) {
      throw new Error(
        `"npmProvenance" can only be enabled for public packages`,
      );
    }

    const isAwsCodeArtifact = isAwsCodeArtifactRegistry(npmRegistryUrl);
    const hasScopedPackage =
      options.scopedPackagesOptions &&
      options.scopedPackagesOptions.length !== 0;

    if (isAwsCodeArtifact) {
      if (options.npmTokenSecret) {
        throw new Error(
          '"npmTokenSecret" must not be specified when publishing AWS CodeArtifact.',
        );
      } else if (
        options.codeArtifactOptions?.authProvider ===
        CodeArtifactAuthProvider.GITHUB_OIDC
      ) {
        if (
          options.codeArtifactOptions.accessKeyIdSecret ||
          options.codeArtifactOptions.secretAccessKeySecret
        ) {
          throw new Error(
            "access and secret key pair should not be provided when using GITHUB_OIDC auth provider for AWS CodeArtifact",
          );
        } else if (!options.codeArtifactOptions.roleToAssume) {
          throw new Error(
            '"roleToAssume" property is required when using GITHUB_OIDC for AWS CodeArtifact options',
          );
        }
      }
    } else {
      if (
        (options.codeArtifactOptions?.accessKeyIdSecret ||
          options.codeArtifactOptions?.secretAccessKeySecret ||
          options.codeArtifactOptions?.roleToAssume) &&
        !hasScopedPackage
      ) {
        throw new Error(
          "codeArtifactOptions must only be specified when publishing AWS CodeArtifact or used in scoped packages.",
        );
      }
    }

    // apply defaults for AWS CodeArtifact
    let codeArtifactOptions: CodeArtifactOptions | undefined;
    if (isAwsCodeArtifact || hasScopedPackage) {
      const authProvider =
        options.codeArtifactOptions?.authProvider ??
        CodeArtifactAuthProvider.ACCESS_AND_SECRET_KEY_PAIR;
      const isAccessSecretKeyPairAuth =
        authProvider === CodeArtifactAuthProvider.ACCESS_AND_SECRET_KEY_PAIR;
      codeArtifactOptions = {
        authProvider,
        accessKeyIdSecret:
          options.codeArtifactOptions?.accessKeyIdSecret ??
          (isAccessSecretKeyPairAuth ? "AWS_ACCESS_KEY_ID" : undefined),
        secretAccessKeySecret:
          options.codeArtifactOptions?.secretAccessKeySecret ??
          (isAccessSecretKeyPairAuth ? "AWS_SECRET_ACCESS_KEY" : undefined),
        roleToAssume: options.codeArtifactOptions?.roleToAssume,
      };
    }

    return {
      npmAccess,
      npmRegistry: npmr.hostname + this.renderNpmRegistryPath(npmr.pathname!),
      npmRegistryUrl: npmr.href,
      npmTokenSecret: options.npmTrustedPublishing
        ? undefined
        : defaultNpmToken(options.npmTokenSecret, npmr.hostname),
      codeArtifactOptions,
      scopedPackagesOptions: this.parseScopedPackagesOptions(
        options.scopedPackagesOptions,
      ),
      npmProvenance,
    };
  }

  private parseScopedPackagesOptions(
    scopedPackagesOptions?: ScopedPackagesOptions[],
  ): ScopedPackagesOptions[] | undefined {
    if (!scopedPackagesOptions) {
      return undefined;
    }

    return scopedPackagesOptions.map((option): ScopedPackagesOptions => {
      if (!isScoped(option.scope)) {
        throw new Error(
          `Scope must start with "@" in options, found ${option.scope}`,
        );
      }

      if (!isAwsCodeArtifactRegistry(option.registryUrl)) {
        throw new Error(
          `Only AWS Code artifact scoped registry is supported for now, found ${option.registryUrl}`,
        );
      }

      const result: ScopedPackagesOptions = {
        registryUrl: option.registryUrl,
        scope: option.scope,
      };

      return result;
    });
  }

  private addCodeArtifactLoginScript() {
    if (
      !this.scopedPackagesOptions ||
      this.scopedPackagesOptions.length === 0
    ) {
      return;
    }

    this.project.addTask("ca:login", {
      steps: [
        { execArgs: ["which", "aws"] }, // check that AWS CLI is installed
        ...this.scopedPackagesOptions.flatMap((scopedPackagesOption) => {
          const { registryUrl, scope } = scopedPackagesOption;
          const { domain, region, accountId, registry } =
            extractCodeArtifactDetails(registryUrl);
          // reference: https://docs.aws.amazon.com/codeartifact/latest/ug/npm-auth.html
          const steps: TaskStep[] = [
            {
              execArgs: [
                "npm",
                "config",
                "set",
                `${scope}:registry`,
                registryUrl,
              ],
            },
            {
              env: {
                CODEARTIFACT_AUTH_TOKEN: `$(aws codeartifact get-authorization-token --domain ${domain} --region ${region} --domain-owner ${accountId} --query authorizationToken --output text)`,
                CODEARTIFACT_AUTH_TOKEN_KEY: `//${registry}:_authToken`,
              },
              // needs a shell to expand env vars
              exec: 'npm config set "$CODEARTIFACT_AUTH_TOKEN_KEY=$CODEARTIFACT_AUTH_TOKEN"',
            },
          ];

          if (!this.minNodeVersion || semver.major(this.minNodeVersion) <= 16) {
            steps.push({
              execArgs: [
                "npm",
                "config",
                "set",
                `//${registry}:always-auth=true`,
              ],
            });
          }

          return steps;
        }),
      ],
    });
  }

  private addNodeEngine() {
    if (!this.minNodeVersion && !this.maxNodeVersion) {
      return;
    }

    let nodeVersion = "";
    if (this.minNodeVersion) {
      nodeVersion += `>= ${this.minNodeVersion}`;
    }
    if (this.maxNodeVersion) {
      nodeVersion += ` <= ${this.maxNodeVersion}`;
    }
    this.addEngine("node", nodeVersion);
  }

  private renderNpmRegistryPath(path: string | undefined): string {
    if (!path || path == "/") {
      return "";
    } else {
      return path;
    }
  }

  private renderInstallCommand(frozen: boolean) {
    switch (this.packageManager) {
      case NodePackageManager.YARN:
      case NodePackageManager.YARN_CLASSIC:
        return [
          "yarn install",
          "--check-files", // ensure all modules exist (especially projen which was just removed).
          ...(frozen ? ["--frozen-lockfile"] : []),
        ].join(" ");
      case NodePackageManager.YARN2:
      case NodePackageManager.YARN_BERRY:
        return [
          "yarn install",
          ...(frozen ? ["--immutable"] : ["--no-immutable"]),
        ].join(" ");
      case NodePackageManager.NPM:
        return frozen ? "npm ci" : "npm install";
      case NodePackageManager.PNPM:
        return frozen
          ? "pnpm i --frozen-lockfile"
          : "pnpm i --no-frozen-lockfile";
      case NodePackageManager.BUN:
        return ["bun install", ...(frozen ? ["--frozen-lockfile"] : [])].join(
          " ",
        );

      default:
        throw new Error(`unexpected package manager ${this.packageManager}`);
    }
  }

  private processDeps(options: NodePackageOptions) {
    this.addDeps(...(options.deps ?? []));
    this.addDevDeps(...(options.devDeps ?? []));
    this.addPeerDeps(...(options.peerDeps ?? []));
    for (const [name, meta] of Object.entries(
      options.peerDependenciesMeta ?? {},
    )) {
      this.addPeerDependencyMeta(name, meta);
    }
    this.addBundledDeps(...(options.bundledDeps ?? []));
  }

  private renderDependencies(): NpmDependencies {
    const devDependencies: Record<string, string> = {};
    const peerDependencies: Record<string, string> = {};
    const dependencies: Record<string, string> = {};
    const bundledDependencies = new Array<string>();

    // synthetic dependencies: add a pinned build dependency to ensure we are
    // testing against the minimum requirement of the peer.
    if (this.peerDependencyOptions.pinnedDevDependency) {
      for (const dep of this.project.deps.all.filter(
        (d) => d.type === DependencyType.PEER,
      )) {
        let req = dep.name;

        // Skip if we already have a runtime dependency on this peer and no build dependency yet.
        // If there is a build dep already, we need to override its version.
        if (
          this.project.deps.tryGetDependency(
            dep.name,
            DependencyType.RUNTIME,
          ) &&
          !this.project.deps.tryGetDependency(dep.name, DependencyType.BUILD)
        ) {
          continue;
        }

        if (dep.version) {
          const ver = minVersion(dep.version);
          if (!ver) {
            throw new Error(
              `unable to determine minimum semver for peer dependency ${dep.name}@${dep.version}`,
            );
          }

          req += "@" + ver;
        }
        this.addDevDeps(req);
      }
    }

    for (const dep of this.project.deps.all) {
      let version = dep.version ?? "*";
      let name = dep.name;

      if (name.startsWith("file:")) {
        const localDependencyPath = name.substring(5);
        const depPackageJson = resolve(
          this.project.outdir,
          localDependencyPath,
          "package.json",
        );
        const pkgFile = readFileSync(depPackageJson, "utf8");
        const pkg = JSON.parse(pkgFile);
        version = localDependencyPath;
        name = pkg.name;
      }

      switch (dep.type) {
        case DependencyType.BUNDLED:
          bundledDependencies.push(name);

          const depDecls = this.project.deps.all.filter((d) => d.name === name);
          if (depDecls.some((d) => d.type === DependencyType.PEER)) {
            throw new Error(
              `unable to bundle "${name}": it cannot appear as a peer dependency (bundled would always take precedence over peer)`,
            );
          }

          // I've observed that at least npm 10.8.2 will silently fail to bundle
          // a dependency if it is [also] part of `devDependencies`. It must exist in
          // `dependencies` and `dependencies` only.
          if (depDecls.some((d) => d.type === DependencyType.BUILD)) {
            throw new Error(
              `unable to bundle "${name}": it cannot appear as a devDependency (only prod dependencies are bundled, and any dependency appearing as a devDependency is considered to be not a prod dependency)`,
            );
          }

          // also add as a runtime dependency
          dependencies[name] = version;
          break;

        case DependencyType.PEER:
          peerDependencies[name] = version;
          break;

        case DependencyType.RUNTIME:
          dependencies[name] = version;
          break;

        case DependencyType.TEST:
        case DependencyType.DEVENV:
        case DependencyType.BUILD:
          devDependencies[name] = version;
          break;
      }
    }

    // returns a lazy value to normalize during synthesis
    const normalize = (obj: any) => () => sorted(obj);

    // update the manifest we are about to save into `package.json`
    this.manifest.devDependencies = normalize(devDependencies);
    this.manifest.peerDependencies = normalize(peerDependencies);
    this.manifest.dependencies = normalize(dependencies);
    this.manifest.bundledDependencies = sorted(bundledDependencies);

    // nothing further to do if package.json file does not exist
    if (!this._prev) {
      return { devDependencies, peerDependencies, dependencies };
    }

    const unmanagedRemoved: string[] = [];

    const readDeps = (
      user: Record<string, string>,
      current: Record<string, string> = {},
    ) => {
      for (const [name, userVersion] of Object.entries(user)) {
        const currentVersion = current[name];

        // respect user version if it's not '*' or if current version is undefined
        if (userVersion !== "*" || !currentVersion || currentVersion === "*") {
          continue;
        }

        // memoize current version in memory so it is preserved when saving
        user[name] = currentVersion;
      }

      // report removals
      for (const name of Object.keys(current ?? {})) {
        if (!user[name]) {
          this.project.logger.verbose(`${name}: removed`);
          unmanagedRemoved.push(name);
        }
      }
    };

    readDeps(devDependencies, this._prev.devDependencies);
    readDeps(dependencies, this._prev.dependencies);
    readDeps(peerDependencies, this._prev.peerDependencies);

    if (unmanagedRemoved.length > 0) {
      this.project.logger.warn(
        `Removing unmanaged dependencies not declared in .projenrc: ${unmanagedRemoved.join(", ")}. ` +
          "These were likely installed via a package manager (e.g. npm install). " +
          "To keep them, add them to your .projenrc and run projen again.",
      );
    }

    return { devDependencies, dependencies, peerDependencies };
  }

  /**
   * Resolves any deps that do not have a specified version (e.g. `*`) and
   * updates `package.json` if needed. Does not log or install — the caller
   * is responsible for acting on the returned changes.
   *
   * @returns list of human-readable resolution changes, or `undefined` if
   * `package.json` does not exist. An empty array means no changes were made.
   */
  private resolveDepsAndWritePackageJson(): string[] | undefined {
    const outdir = this.project.outdir;
    const rootPackageJson = join(outdir, "package.json");

    const original = readFileSync(rootPackageJson, "utf8");
    const pkg = JSON.parse(original);
    const changes: string[] = [];

    const resolveDeps = (
      current: { [name: string]: string },
      user: Record<string, string>,
    ) => {
      const result: Record<string, string> = {};
      current = current ?? {};
      user = user ?? {};

      for (const [name, currentDefinition] of Object.entries(user)) {
        // find actual version from node_modules
        let desiredVersion = currentDefinition;

        if (currentDefinition === "*") {
          // we already know we don't have the version in project `deps`,
          // so skip straight to checking manifest.
          const resolvedVersion = tryResolveDependencyVersion(name, {
            paths: [this.project.outdir],
          });
          if (!resolvedVersion) {
            this.project.logger.warn(
              `unable to resolve version for ${name} from installed modules`,
            );
            continue;
          }
          desiredVersion = `^${resolvedVersion}`;
        }

        if (currentDefinition !== desiredVersion) {
          changes.push(`${name}: ${currentDefinition} => ${desiredVersion}`);
        }

        result[name] = desiredVersion;
      }

      // collect removed packages
      for (const name of Object.keys(current)) {
        if (!result[name]) {
          changes.push(`${name}: removed`);
        }
      }

      return result;
    };

    const rendered = this._renderedDeps;
    if (!rendered) {
      throw new Error("assertion failed");
    }

    const deps = resolveDeps(pkg.dependencies, rendered.dependencies);
    const devDeps = resolveDeps(pkg.devDependencies, rendered.devDependencies);
    const peerDeps = resolveDeps(
      pkg.peerDependencies,
      rendered.peerDependencies,
    );

    if (this.peerDependencyOptions.pinnedDevDependency) {
      for (const [name, version] of Object.entries(peerDeps)) {
        // Skip if we already have a runtime dependency on this peer
        // or if devDependency version is already set.
        // Relies on the "*" devDependency added in the presynth step
        if (deps[name] || rendered.devDependencies[name] !== "*") {
          continue;
        }

        // Take version and pin as dev dependency
        const ver = minVersion(version);
        if (!ver) {
          throw new Error(
            `unable to determine minimum semver for peer dependency ${name}@${version}`,
          );
        }

        devDeps[name] = ver;
      }
    }

    pkg.dependencies = sorted(deps);
    pkg.devDependencies = sorted(devDeps);
    pkg.peerDependencies = sorted(peerDeps);

    const updated = JSON.stringify(pkg, undefined, 2) + "\n";

    if (original === updated) {
      return [];
    }

    writeFile(rootPackageJson, updated);
    return changes;
  }

  private renderPackageResolutions() {
    const render = () => {
      const overridingDependencies = this.project.deps.all.filter(
        (dep) => dep.type === DependencyType.OVERRIDE,
      );
      if (!overridingDependencies.length) {
        return undefined;
      }

      return Object.fromEntries(
        overridingDependencies.map(({ name, version = "*" }) => [
          name,
          version,
        ]),
      );
    };

    switch (this.packageManager) {
      case NodePackageManager.NPM:
      case NodePackageManager.BUN:
        return { overrides: render };
      case NodePackageManager.PNPM:
        return this.project.parent
          ? undefined
          : { pnpm: { overrides: render } };
      case NodePackageManager.YARN:
      case NodePackageManager.YARN2:
      case NodePackageManager.YARN_CLASSIC:
      case NodePackageManager.YARN_BERRY:
      default:
        return { resolutions: render };
    }
  }

  /**
   * Renders the native npm `allowScripts` field (`{ "pkg": true }`) from the
   * `allowScripts` allowlist.
   *
   * @see https://docs.npmjs.com/cli/v11/commands/npm-approve-scripts
   */
  private renderNpmAllowScripts() {
    if (this.allowedScripts.size === 0) {
      return undefined;
    }

    return Object.fromEntries(
      [...this.allowedScripts].sort().map((pkg) => [pkg, true]),
    );
  }

  /**
   * Renders the native bun `trustedDependencies` field from the
   * `allowScripts` allowlist.
   *
   * @see https://bun.com/docs/pm/lifecycle
   */
  private renderBunTrustedDependencies() {
    if (this.allowedScripts.size === 0) {
      return undefined;
    }

    return [...this.allowedScripts].sort();
  }

  private renderPeerDependenciesMeta() {
    const names = Object.keys(this.peerDependenciesMeta);
    if (names.length === 0) {
      return undefined;
    }

    const missing = names.filter(
      (name) => !this.project.deps.tryGetDependency(name, DependencyType.PEER),
    );
    if (missing.length > 0) {
      throw new Error(
        `"peerDependenciesMeta" contains packages that are not peer dependencies: ${missing.join(", ")}. ` +
          "Add them with `peerDeps` or `addPeerDeps()`, or remove them from `peerDependenciesMeta`.",
      );
    }

    return Object.fromEntries(
      names.sort().map((name) => [name, this.peerDependenciesMeta[name]]),
    );
  }

  /**
   * Renders the native yarn berry per-package script allowlist via
   * `dependenciesMeta.<pkg>.built = true`. Combined with the global
   * `enableScripts: false` yarnrc setting (set in `configureYarnBerry`),
   * this allows install scripts to run only for the listed packages.
   *
   * @see https://yarnpkg.com/configuration/manifest#dependenciesMeta.built
   * @see https://yarnpkg.com/features/security#postinstalls
   */
  private renderYarnBerryDependenciesMeta() {
    if (this.allowedScripts.size === 0) {
      return undefined;
    }

    return Object.fromEntries(
      [...this.allowedScripts].sort().map((pkg) => [pkg, { built: true }]),
    );
  }

  /**
   * Validates and configures the `allowScripts` allowlist for the resolved
   * package manager, throwing a descriptive error for package managers that
   * have no native way to allowlist install scripts per-dependency.
   */
  private configureAllowScripts() {
    if (this.allowedScripts.size === 0) {
      return;
    }

    switch (this.packageManager) {
      case NodePackageManager.NPM:
      case NodePackageManager.BUN:
        // handled via the `allowScripts` / `trustedDependencies` manifest fields
        return;

      case NodePackageManager.YARN2:
      case NodePackageManager.YARN_BERRY:
        // handled via `dependenciesMeta.<pkg>.built` + `enableScripts: false`
        // in `renderYarnBerryDependenciesMeta` and `configureYarnBerry`
        return;

      case NodePackageManager.PNPM:
        // handled via `configurePnpm`
        return;

      default:
        throw new Error(
          `"allowScripts" is not supported for packageManager "${this.packageManager}". ` +
            "Switch to a modern package manager that supports this option.",
        );
    }
  }

  /**
   * Configures the `PnpmWorkspaceYaml` component, merging `onlyBuiltDependencies`
   * from `allowScripts` and any explicit `pnpmOptions.workspaceYamlOptions`.
   * The merge is resolved lazily (at synthesis time), so calls to
   * `addAllowedScripts`/`removeAllowedScripts` made after this runs are
   * still reflected. The file is only written if it ends up with actual
   * content (see `omitEmpty`), so this is safe to call unconditionally for
   * every pnpm project.
   */
  private configurePnpm(project: Project, options: NodePackageOptions) {
    const { workspaceYamlOptions = {} } = options.pnpmOptions ?? {};

    const renderOnlyBuiltDependencies = () => {
      const merged = new Set([
        ...this.allowedScripts,
        ...(workspaceYamlOptions.onlyBuiltDependencies ?? []),
      ]);
      return merged.size > 0 ? [...merged].sort() : undefined;
    };

    new PnpmWorkspaceYaml(project, {
      ...workspaceYamlOptions,
      // `onlyBuiltDependencies` is typed as `string[]`, but defining it as a
      // getter lets us resolve the merged allowlist lazily (at synthesis
      // time), so `addAllowedScripts`/`removeAllowedScripts` calls made
      // after this runs are still reflected.
      get onlyBuiltDependencies(): string[] | undefined {
        return renderOnlyBuiltDependencies();
      },
    });
  }

  private renderPublishConfig() {
    // When npm provenance is enabled, we need to always render the public access
    // But when npmAccess is the set to the default, we prefer to omit it
    const shouldOmitAccess =
      !this.npmProvenance &&
      this.npmAccess === defaultNpmAccess(this.packageName);

    // omit values if they are the same as the npm defaults
    return resolveJson(
      {
        registry:
          this.npmRegistryUrl !== DEFAULT_NPM_REGISTRY_URL
            ? this.npmRegistryUrl
            : undefined,
        access: shouldOmitAccess ? undefined : this.npmAccess,
      },
      { omitEmpty: true },
    );
  }

  private renderKeywords() {
    const kwds = Array.from(this.keywords);
    return sorted(kwds.sort());
  }

  private renderEngines() {
    return sorted(this.engines);
  }

  private renderDevEngines(): DevEngines | undefined {
    const autoAdd =
      this._options.addPackageManagerToDevEngines !== false &&
      this._packageManagerExplicit;

    const base: DevEngines = autoAdd
      ? { packageManager: this.packageManagerToDevEngine() }
      : {};

    const merged = {
      ...base,
      ...this._options.devEngines,
      ...this.mergePackageManagerOnFail(base, this._options.devEngines),
    };
    return Object.keys(merged).length > 0 ? merged : undefined;
  }

  /**
   * Allows `onFail` to be overridden without restating the auto-populated
   * `devEngines.packageManager` entry.
   */
  private mergePackageManagerOnFail(
    base: DevEngines,
    overrides?: DevEngines,
  ): DevEngines {
    const auto = base.packageManager;
    const custom = overrides?.packageManager;
    if (!auto || !custom || Array.isArray(auto) || Array.isArray(custom)) {
      return {};
    }
    if (auto.name !== custom.name || !custom.onFail) {
      return {};
    }
    return { packageManager: { ...auto, ...custom } };
  }

  private deleteOrphanedLockFiles() {
    const ownLockFile = join(this.project.outdir, this.lockFile);
    if (!existsSync(ownLockFile)) {
      return;
    }

    const allLockFiles = [
      "yarn.lock",
      "package-lock.json",
      "pnpm-lock.yaml",
      "bun.lockb",
    ];
    for (const lf of allLockFiles) {
      if (lf === this.lockFile) {
        continue;
      }
      const path = join(this.project.outdir, lf);
      if (existsSync(path)) {
        this.project.logger.info(`Deleting orphaned lockfile: ${lf}`);
        unlinkSync(path);
      }
    }
  }

  private autoDiscoverBinaries() {
    const binrel = "bin";
    const bindir = join(this.project.outdir, binrel);
    if (existsSync(bindir)) {
      for (const file of readdirSync(bindir)) {
        try {
          accessSync(join(bindir, file), constants.X_OK);

          const binPath = join(binrel, file);
          const normalizedPath = normalizePersistedPath(binPath);

          this.bin[file] = normalizedPath;
        } catch (e) {
          // not executable, skip
        }
      }
    }
  }

  private renderAuthor(options: NodePackageOptions) {
    let author;
    if (options.authorName) {
      author = {
        name: options.authorName,
        email: options.authorEmail,
        url: options.authorUrl,
        organization: options.authorOrganization ?? false,
      };
    } else {
      if (
        options.authorEmail ||
        options.authorUrl ||
        options.authorOrganization !== undefined
      ) {
        throw new Error(
          '"authorName" is required if specifying "authorEmail" or "authorUrl"',
        );
      }
    }
    return author;
  }

  private renderBin() {
    const entries = Object.entries(this.bin);

    // Yarn Berry rewrites `"bin": {"name": "./path"}` to `"bin": "./path"`
    // when the key matches the package name, causing anti-tamper failures.
    // Render the string form directly to avoid this.
    // See: https://github.com/yarnpkg/berry/issues/6184
    const { name: binName } = parsePackageName(this.packageName);
    if (isYarnBerry(this.packageManager) && entries.length === 1) {
      const [key, value] = entries[0];
      if (key === binName) {
        return value;
      }
    }

    return sorted(this.bin);
  }

  private renderScripts() {
    // Validate the `allowScripts` allowlist lazily (at synthesis time, since
    // `scripts` is always resolved regardless of package manager), so
    // `addAllowedScripts` calls made after construction are also checked.
    this.configureAllowScripts();

    const result: any = {};
    const tasks = this.project.tasks.all
      .filter(
        (t) =>
          // Must remove to prevent overriding built-in npm command (which would loop)
          t.name !== this.installTask.name &&
          t.name !== this.installCiTask.name,
      )
      .sort((x, y) => x.name.localeCompare(y.name));

    const scriptCommand = this.resolveScriptCommand();
    for (const task of tasks) {
      if (this.scriptsToBeRemoved.has(task.name)) {
        continue;
      }
      result[task.name] = `${scriptCommand} ${task.name}`;
    }

    return {
      ...result,
      ...this.scripts,
    };
  }

  /**
   * Determines the command to use for projen in package.json scripts.
   *
   * Since `node_modules/.bin` is always on PATH in npm scripts, we can use
   * bare `projen` unless the user has set a custom `projenCommand`.
   */
  private resolveScriptCommand(): string {
    const cmd = this.project.projenCommand;
    const isDefault = [
      // NodeProject sets projenCommand based on the package manager
      execCommand(this.packageManager, "projen"),
      // Plain Project always defaults to "npx projen" regardless of package manager
      "npx projen",
    ].includes(cmd);
    return isDefault ? "projen" : cmd;
  }

  private readPackageJson() {
    const file = join(this.project.outdir, "package.json");
    if (!existsSync(file)) {
      return undefined;
    }

    return JSON.parse(readFileSync(file, "utf-8"));
  }

  /**
   * Runs the install or install:ci task. Does not log — the caller is
   * responsible for informing the user before calling this method.
   *
   * @param _trigger the reason for the install, available for subclasses to act on.
   */
  protected installDependencies(_trigger: InstallTrigger) {
    const taskToRun = this.isAutomatedBuild
      ? this.installCiTask
      : this.installTask;
    this.project.tasks.runTask(taskToRun.name);
  }

  /**
   * Sets the `packageManager` field in `package.json` for corepack-managed
   * package managers (yarn berry and pnpm).
   */
  private configureCorepack() {
    if (isYarnBerry(this.packageManager)) {
      this.addField("packageManager", `yarn@${this._yarnBerryVersion}`);
    } else if (this.packageManager === NodePackageManager.PNPM) {
      this.addField("packageManager", `pnpm@${this._pnpmVersion}`);
    }
  }

  /**
   * Maps the current package manager to a `DevEngineDependency`.
   */
  private packageManagerToDevEngine(): DevEngineDependency {
    const onFail = "ignore";
    switch (this.packageManager) {
      case NodePackageManager.YARN:
      case NodePackageManager.YARN_CLASSIC:
        return {
          name: "yarn",
          version: DEFAULT_YARN_CLASSIC_VERSION,
          onFail,
        };
      case NodePackageManager.YARN2:
      case NodePackageManager.YARN_BERRY:
        return {
          name: "yarn",
          version:
            this._options.yarnBerryOptions?.version ??
            `>=${semver.major(this._yarnBerryVersion)}`,
          onFail,
        };
      case NodePackageManager.NPM:
        return { name: "npm", onFail };
      case NodePackageManager.PNPM:
        return {
          name: "pnpm",
          version:
            this._options.pnpmVersion ?? `>=${semver.major(this._pnpmVersion)}`,
          onFail,
        };
      case NodePackageManager.BUN:
        return { name: "bun", onFail };
    }
  }

  private configureYarnBerry(project: Project, options: NodePackageOptions) {
    const { yarnRcOptions = {}, zeroInstalls = false } =
      options.yarnBerryOptions || {};
    this.checkForConflictingYarnOptions(yarnRcOptions);

    this.configureYarnBerryGitignore(zeroInstalls);

    // When an allowlist is provided, disable scripts globally so that only
    // the packages explicitly marked via `dependenciesMeta.<pkg>.built` are
    // allowed to run their install scripts. Resolved lazily (at synthesis
    // time, via a getter) so that later calls to
    // `addAllowedScripts`/`removeAllowedScripts` are reflected. Has no
    // effect if the user set `enableScripts` explicitly.
    const nodePackage = this;
    new Yarnrc(project, {
      get enableScripts(): boolean | undefined {
        return nodePackage.allowedScripts.size > 0 ? false : undefined;
      },
      ...yarnRcOptions,
    });
  }

  private checkForConflictingYarnOptions(yarnRcOptions: YarnrcOptions) {
    if (
      this.npmAccess &&
      yarnRcOptions.npmPublishAccess &&
      this.npmAccess.toString() !== yarnRcOptions.npmPublishAccess.toString()
    ) {
      throw new Error(
        `Cannot set npmAccess (${this.npmAccess}) and yarnRcOptions.npmPublishAccess (${yarnRcOptions.npmPublishAccess}) to different values.`,
      );
    }

    if (
      this.npmRegistryUrl &&
      yarnRcOptions.npmRegistryServer &&
      this.npmRegistryUrl !== yarnRcOptions.npmRegistryServer
    ) {
      throw new Error(
        `Cannot set npmRegistryUrl (${this.npmRegistryUrl}) and yarnRcOptions.npmRegistryServer (${yarnRcOptions.npmRegistryServer}) to different values.`,
      );
    }
  }

  /** See https://yarnpkg.com/getting-started/qa#which-files-should-be-gitignored */
  private configureYarnBerryGitignore(zeroInstalls: boolean) {
    const { gitignore } = this.project;

    // These patterns are the same whether or not you're using zero-installs
    gitignore.exclude(".yarn/*");
    gitignore.include(
      ".yarn/patches",
      ".yarn/plugins",
      ".yarn/releases",
      ".yarn/sdks",
      ".yarn/versions",
    );

    if (zeroInstalls) {
      gitignore.include("!.yarn/cache");
    } else {
      gitignore.exclude(".pnp.*");
    }
  }
}

/**
 * Additional information about how a peer dependency is used.
 *
 * @see https://docs.npmjs.com/cli/v11/configuring-npm/package-json#peerdependenciesmeta
 */
export interface PeerDependencyMeta {
  /**
   * Marks the peer dependency as optional. Package managers will not
   * install it or warn if it is missing.
   *
   * @default false
   */
  readonly optional?: boolean;
}

export interface PeerDependencyOptions {
  /**
   * Automatically add a pinned dev dependency.
   * @default true
   */
  readonly pinnedDevDependency?: boolean;
}

/**
 * The node package manager to use.
 */
export enum NodePackageManager {
  /**
   * Use `yarn` as the package manager.
   *
   * @deprecated For `yarn` 1.x use `YARN_CLASSIC` for `yarn` >= 2 use `YARN_BERRY`. Currently, `NodePackageManager.YARN` means `YARN_CLASSIC`. In the future, we might repurpose it to mean `YARN_BERRY`.
   */
  YARN = "yarn",

  /**
   * Use `yarn` versions >= 2 as the package manager.
   *
   * @deprecated use YARN_BERRY instead
   */
  YARN2 = "yarn2",

  /**
   * Use `yarn` 1.x as the package manager.
   */
  YARN_CLASSIC = "yarn_classic",

  /**
   * Use `yarn` versions >= 2 as the package manager.
   */
  YARN_BERRY = "yarn_berry",

  /**
   * Use `npm` as the package manager.
   */
  NPM = "npm",

  /**
   * Use `pnpm` as the package manager.
   */
  PNPM = "pnpm",

  /**
   * Use `bun` as the package manager
   */
  BUN = "bun",
}

/**
 * Npm package access level
 */
export enum NpmAccess {
  /**
   * Package is public.
   */
  PUBLIC = "public",

  /**
   * Package can only be accessed with credentials.
   */
  RESTRICTED = "restricted",
}

/**
 * Configure Yarn Berry
 */
export interface YarnBerryOptions {
  /**
   * A fully specified version to use for yarn (e.g., x.x.x)
   *
   * @default - 4.13.0
   */
  readonly version?: string;

  /**
   * The yarnrc configuration.
   *
   * @default - a blank Yarn RC file
   */
  readonly yarnRcOptions?: YarnrcOptions;

  /**
   * Should zero-installs be enabled?
   * Learn more at: https://yarnpkg.com/features/caching#zero-installs
   *
   * @default false
   */
  readonly zeroInstalls?: boolean;

  /**
   * Packages to deduplicate when the `dedupe` task runs.
   *
   * This will prevent multiple versions of the same package from being
   * installed in the lock file, if a single version could satisfy all requested
   * version ranges. This will prevent version proliferation and reduce the size
   * of the dependency tree.
   *
   * Setting this implies `dedupeDeps: true` on the project, which will run
   * `yarn dedupe` after every mutating install. Set `dedupeDeps: false`
   * explicitly to disable the task.
   *
   * Supports glob patterns, e.g. `@aws-sdk/*`.
   *
   * @default - all packages are deduplicated
   */
  readonly dedupePackages?: string[];
}

/**
 * Configure pnpm
 */
export interface PnpmOptions {
  /**
   * The `pnpm-workspace.yaml` configuration.
   *
   * @default - a blank pnpm-workspace.yaml file
   */
  readonly workspaceYamlOptions?: PnpmWorkspaceYamlOptions;
}

interface NpmDependencies {
  readonly dependencies: Record<string, string>;
  readonly devDependencies: Record<string, string>;
  readonly peerDependencies: Record<string, string>;
}

/**
 * Why a dependency install was triggered during synthesis.
 */
export enum InstallReason {
  /** The node_modules directory does not exist. */
  NO_NODE_MODULES = "node_modules is missing",
  /** The package.json file was modified during synthesis. */
  PACKAGE_JSON_CHANGED = "package.json has changed",
  /** Wildcard dependency versions were resolved to concrete ranges. */
  DEPS_RESOLVED = "resolved dependency versions changed",
}

/**
 * Describes why dependencies need to be installed.
 */
export interface InstallTrigger {
  /** The reason for the install. */
  readonly reason: InstallReason;

  /**
   * A unified diff of the package.json changes.
   * Only present when reason is `PACKAGE_JSON_CHANGED`.
   */
  readonly diff?: string[];

  /**
   * Human-readable descriptions of resolved dependency version changes.
   * Only present when reason is `DEPS_RESOLVED`.
   */
  readonly resolutions?: string[];
}

/**
 * Determines if an npm package is "scoped" (i.e. it starts with "xxx@").
 */
function isScoped(packageName: string) {
  return packageName.startsWith("@");
}

function parsePackageName(packageName: string): {
  scope?: string;
  name: string;
} {
  if (isScoped(packageName)) {
    const [scope, name] = packageName.split("/");
    return { scope, name };
  }
  return { name: packageName };
}

function defaultNpmAccess(packageName: string) {
  return isScoped(packageName) ? NpmAccess.RESTRICTED : NpmAccess.PUBLIC;
}

export function defaultNpmToken(
  npmToken: string | undefined,
  registry: string | undefined,
) {
  // if we are publishing to AWS CodeArtifact, no NPM_TOKEN used (will be requested using AWS CLI later).
  if (isAwsCodeArtifactRegistry(registry)) {
    return undefined;
  }

  // if we are publishing to GitHub Packages, default to GITHUB_TOKEN.
  const isGitHubPackages = registry === GITHUB_PACKAGES_REGISTRY;
  return (
    npmToken ??
    (isGitHubPackages ? DEFAULT_GITHUB_TOKEN_SECRET : DEFAULT_NPM_TOKEN_SECRET)
  );
}

function determineLockfile(packageManager: NodePackageManager) {
  switch (packageManager) {
    case NodePackageManager.YARN:
    case NodePackageManager.YARN_CLASSIC:
    case NodePackageManager.YARN2:
    case NodePackageManager.YARN_BERRY:
      return "yarn.lock";
    case NodePackageManager.NPM:
      return "package-lock.json";
    case NodePackageManager.PNPM:
      return "pnpm-lock.yaml";
    case NodePackageManager.BUN:
      return "bun.lockb";
    default:
      throw new Error(`unsupported package manager ${packageManager}`);
  }
}

/**
 * Maps a package manager name (as used in package.json `packageManager` and
 * `devEngines.packageManager` fields) to a `NodePackageManager` enum value.
 */
function packageManagerNameToEnum(
  name: string,
  majorVersion?: number,
): NodePackageManager | undefined {
  switch (name) {
    case "npm":
      return NodePackageManager.NPM;
    case "pnpm":
      return NodePackageManager.PNPM;
    case "bun":
      return NodePackageManager.BUN;
    case "yarn":
      if (majorVersion !== undefined && majorVersion >= 2) {
        return NodePackageManager.YARN_BERRY;
      }
      return NodePackageManager.YARN_CLASSIC;
    default:
      return undefined;
  }
}

/**
 * Infers the `NodePackageManager` from an existing `package.json`.
 *
 * Checks in order:
 * 1. `packageManager` field (corepack, e.g. `"yarn@4.1.0"`)
 * 2. `devEngines.packageManager` field (single entry only; arrays are
 *    ambiguous and skipped unless a lockfile disambiguates)
 *
 * @returns the inferred package manager, or `undefined`
 */
function inferPackageManagerFromPkgJson(
  prev: Record<string, any> | undefined,
  outdir: string,
): NodePackageManager | undefined {
  if (!prev) {
    return undefined;
  }

  // 1. Corepack packageManager field: "yarn@4.1.0"
  const corepack: string | undefined = prev.packageManager;
  if (corepack) {
    const match = corepack.match(/^(\w+)@(\d+)/);
    if (match) {
      const result = packageManagerNameToEnum(match[1], Number(match[2]));
      if (result) {
        return result;
      }
    }
  }

  // 2. devEngines.packageManager
  const devEnginesPm = prev.devEngines?.packageManager;
  if (devEnginesPm) {
    if (!Array.isArray(devEnginesPm)) {
      // Single entry
      return packageManagerNameToEnum(devEnginesPm.name);
    }
    if (devEnginesPm.length === 1) {
      return packageManagerNameToEnum(devEnginesPm[0].name);
    }
    // Multiple entries — try to disambiguate with lockfile
    if (devEnginesPm.length > 1) {
      const fromLockfile = inferPackageManagerFromLockfile(outdir);
      if (fromLockfile) {
        return fromLockfile;
      }
    }
  }

  return undefined;
}

/**
 * Infers the `NodePackageManager` from the presence of a lockfile.
 */
function inferPackageManagerFromLockfile(
  outdir: string,
): NodePackageManager | undefined {
  if (existsSync(join(outdir, "pnpm-lock.yaml"))) {
    return NodePackageManager.PNPM;
  }
  if (existsSync(join(outdir, "bun.lockb"))) {
    return NodePackageManager.BUN;
  }
  if (existsSync(join(outdir, "yarn.lock"))) {
    return NodePackageManager.YARN_CLASSIC;
  }
  if (existsSync(join(outdir, "package-lock.json"))) {
    return NodePackageManager.NPM;
  }
  return undefined;
}
