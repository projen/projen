import { Component } from "./component";
import { Defer } from "./deferred";
import { DependencyType } from "./dependencies";
import { GithubWorkflow } from "./github/workflows";
import type { Job, JobCallingReusableWorkflow } from "./github/workflows-model";
import { JsonFile } from "./json";
import type { Project } from "./project";

/**
 * Options for Renovatebot
 */
export interface RenovatebotOptions {
  /**
   * How often to check for new versions and raise pull requests.
   *
   * Can be given in CRON or LATER format, and use multiple schedules
   * (e.g. different for weekdays and weekends). Multiple rules are
   * handles as OR.
   *
   * Some normal scheduling values defined in enum `RenovatebotScheduleInterval`.
   *
   * @see https://docs.renovatebot.com/configuration-options/#schedule
   * @default ["at any time"]
   */
  readonly scheduleInterval?: string[];

  /**
   * You can use the `ignore` option to customize which dependencies are updated.
   * The ignore option supports just package name.
   * @default []
   */
  readonly ignore?: string[];

  /**
   * Ignores updates to `projen`.
   *
   * This is required since projen updates may cause changes in committed files
   * and anti-tamper checks will fail.
   *
   * Projen upgrades are covered through the `UpgradeDependencies` component.
   *
   * @default true
   */
  readonly ignoreProjen?: boolean;

  /**
   * List of labels to apply to the created PR's.
   */
  readonly labels?: string[];

  readonly overrideConfig?: any;

  readonly marker?: boolean;

  /**
   * Minimum release age for packages before Renovate will propose an update.
   *
   * This is a supply chain security feature to avoid updating to newly published,
   * potentially malicious versions.
   *
   * @see https://docs.renovatebot.com/configuration-options/#minimumreleaseage
   * @default - no minimum release age
   */
  readonly minimumReleaseAge?: string;

  /**
   * Controls whether a release timestamp is required when using `minimumReleaseAge`.
   *
   * @see https://docs.renovatebot.com/configuration-options/#minimumreleaseagebehaviour
   * @default RenovatebotMinimumReleaseAgeBehaviour.TIMESTAMP_REQUIRED
   */
  readonly minimumReleaseAgeBehaviour?: RenovatebotMinimumReleaseAgeBehaviour;
}

/**
 * How often to check for new versions and raise pull requests for version
 * updates.
 *
 * @see https://docs.renovatebot.com/presets-schedule/
 */
export enum RenovatebotScheduleInterval {
  /**
   * Run at any time
   */
  ANY_TIME = "at any time",

  /**
   * Weekly schedule on early monday mornings
   */
  EARLY_MONDAYS = "before 3am on Monday",

  /**
   * Schedule daily
   */
  DAILY = "before 2am",

  /**
   * Schedule weekly
   */
  WEEKLY = EARLY_MONDAYS,

  /**
   * Schedule monthly
   */
  MONTHLY = "before 3am on the first day of the month",

  /**
   * Schedule quarterly
   */
  QUARTERLY = "every 3 months on the first day of the month",

  /**
   * Schedule for weekends
   */
  WEEKENDS = "every weekend",

  /**
   * Schedule for weekdays
   */
  WEEKDAYS = "every weekday",
}

/**
 * Behaviour when a release timestamp is missing for `minimumReleaseAge`.
 *
 * @see https://docs.renovatebot.com/configuration-options/#minimumreleaseagebehaviour
 */
export enum RenovatebotMinimumReleaseAgeBehaviour {
  /**
   * A release without a timestamp is not treated as stable.
   */
  TIMESTAMP_REQUIRED = "timestamp-required",

  /**
   * A release without a timestamp is treated as stable.
   */
  TIMESTAMP_OPTIONAL = "timestamp-optional",
}

/**
 * Defines renovatebot configuration for projen project.
 *
 * Ignores the versions controlled by Projen.
 */
export class Renovatebot extends Component {
  /**
   * The file holding the renovatebot configuration
   */
  public readonly file: JsonFile;

  private readonly _project: Project;

  private readonly explicitIgnores: string[];

  private readonly scheduleInterval: string[];

  private readonly labels?: string[];

  private readonly marker?: boolean;

  private readonly overrideConfig?: any;

  private readonly minimumReleaseAge?: string;

  private readonly minimumReleaseAgeBehaviour?: RenovatebotMinimumReleaseAgeBehaviour;

  constructor(project: Project, options: RenovatebotOptions = {}) {
    super(project);

    this._project = project;
    this.explicitIgnores = [...(options.ignore ?? [])];
    this.labels = options.labels;
    this.scheduleInterval = options.scheduleInterval ?? [
      RenovatebotScheduleInterval.ANY_TIME,
    ];
    (options.ignoreProjen ?? true) && this.explicitIgnores.push("projen");
    this.overrideConfig = options.overrideConfig ?? {};
    this.marker = options.marker ?? true;
    this.minimumReleaseAge = options.minimumReleaseAge;
    this.minimumReleaseAgeBehaviour = options.minimumReleaseAgeBehaviour;

    this.file = new JsonFile(this._project, "renovate.json5", {
      obj: Defer.objectFrom({
        produce: () => this.createRenovateConfiguration(),
      }),
      committed: true,
      marker: this.marker,
    });
  }

  private createRenovateConfiguration() {
    const renovateIgnore = [
      ...new Set(
        this._project.deps.all
          .filter((dep) => dep.version || dep.type === DependencyType.OVERRIDE)
          .map((dep) => dep.name)
          .concat(this.explicitIgnores),
      ),
    ];

    // Ignore updates to dependencies in generated GitHub workflows.
    const workflows = this._project.components
      .filter(
        (component): component is GithubWorkflow =>
          component instanceof GithubWorkflow && component.file !== undefined,
      )
      .sort((w1, w2) => w1.name.localeCompare(w2.name));
    if (workflows.length > 0) {
      const actions: string[] = workflows
        .flatMap((workflow) => Object.values(workflow.jobs))
        .flatMap((job) => (job as Job).steps)
        .map((step) => step?.uses?.split("@")[0])
        .filter((actionName) => !!actionName) as string[];

      const reusableWorkflows: string[] = workflows
        .flatMap((workflow) => Object.values(workflow.jobs))
        .flatMap((job) => (job as JobCallingReusableWorkflow).uses)
        .map((reusableWorkflow) => reusableWorkflow?.split("@")[0]);

      renovateIgnore.push(...new Set(actions));
      renovateIgnore.push(...new Set(reusableWorkflows));
    }

    const extendsPresets = [
      ":preserveSemverRanges",
      "config:recommended",
      "group:allNonMajor",
      "group:recommended",
      "group:monorepos",
    ];

    // Add Biome custom manager if Biome is configured
    // Lazy require to avoid circular dependency (renovatebot -> biome -> project -> renovatebot)
    const { Biome } = require("./javascript/biome/biome"); // eslint-disable-line @typescript-eslint/no-require-imports
    if (Biome.of(this._project)) {
      extendsPresets.push("customManagers:biomeVersions");
    }

    return {
      labels: this.labels,
      schedule: this.scheduleInterval,
      minimumReleaseAge: this.minimumReleaseAge,
      minimumReleaseAgeBehaviour: this.minimumReleaseAgeBehaviour,
      extends: extendsPresets,
      packageRules: [
        {
          matchDepTypes: ["devDependencies"],
          matchUpdateTypes: ["patch", "minor"],
          groupName: "devDependencies (non-major)",
        },
      ],
      ignoreDeps: renovateIgnore,
      ...this.overrideConfig,
    };
  }
}
