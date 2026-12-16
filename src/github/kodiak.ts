import type { MergeMethod } from "./auto-queue";
import type { GitHub } from "./github";
import { Component } from "../component";
import { TomlFile } from "../toml";
import { snakeCaseKeys } from "../util";

/**
 * Dependency version bump levels eligible for Kodiak auto-merge.
 */
export enum KodiakDependencyVersion {
  /**
   * Major semver updates.
   */
  MAJOR = "major",

  /**
   * Minor semver updates.
   */
  MINOR = "minor",

  /**
   * Patch semver updates.
   */
  PATCH = "patch",
}

/**
 * Merge commit title styles for Kodiak `merge.message.title`.
 */
export enum KodiakMessageTitle {
  /**
   * Use GitHub's default title for the merge method.
   */
  GITHUB_DEFAULT = "github_default",

  /**
   * Use the pull request title.
   */
  PULL_REQUEST_TITLE = "pull_request_title",
}

/**
 * Merge commit body styles for Kodiak `merge.message.body`.
 */
export enum KodiakMessageBody {
  /**
   * Use GitHub's default body, which combines the titles of the pull request's commits.
   */
  GITHUB_DEFAULT = "github_default",

  /**
   * Use the pull request body.
   */
  PULL_REQUEST_BODY = "pull_request_body",

  /**
   * Use an empty body.
   */
  EMPTY = "empty",
}

/**
 * Text formats for Kodiak `merge.message.body_type`.
 */
export enum KodiakMessageBodyType {
  /**
   * Markdown.
   */
  MARKDOWN = "markdown",

  /**
   * Plain text.
   */
  PLAIN_TEXT = "plain_text",

  /**
   * HTML.
   */
  HTML = "html",
}

/**
 * Options for Kodiak `[merge.message]`.
 */
export interface KodiakMergeMessageOptions {
  /**
   * Title of the merge commit.
   *
   * @default KodiakMessageTitle.GITHUB_DEFAULT
   */
  readonly title?: KodiakMessageTitle;

  /**
   * Body of the merge commit.
   *
   * @default KodiakMessageBody.GITHUB_DEFAULT
   */
  readonly body?: KodiakMessageBody;

  /**
   * Add the pull request number to the merge commit title.
   *
   * Only applies when `title` is not `KodiakMessageTitle.GITHUB_DEFAULT`.
   *
   * @default true
   */
  readonly includePrNumber?: boolean;

  /**
   * Format used to render the pull request body in the merge commit.
   *
   * Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.
   *
   * @default KodiakMessageBodyType.MARKDOWN
   */
  readonly bodyType?: KodiakMessageBodyType;

  /**
   * Strip HTML comments from the merge commit body.
   *
   * Only applies when `bodyType` is `KodiakMessageBodyType.MARKDOWN`.
   *
   * @default false
   */
  readonly stripHtmlComments?: boolean;

  /**
   * Add the pull request author as a coauthor of the merge commit.
   *
   * Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.
   *
   * @default false
   */
  readonly includePullRequestAuthor?: boolean;

  /**
   * Add authors of the pull request's commits as coauthors of the merge commit.
   *
   * Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.
   *
   * @default false
   */
  readonly includeCoauthors?: boolean;

  /**
   * Append the pull request URL to the merge commit body.
   *
   * Only applies when `body` is `KodiakMessageBody.PULL_REQUEST_BODY`.
   *
   * @default false
   */
  readonly includePullRequestUrl?: boolean;

  /**
   * Remove all content before this string in the pull request body.
   *
   * Only applies when `bodyType` is `KodiakMessageBodyType.MARKDOWN`.
   *
   * @default - no content is removed
   */
  readonly cutBodyBefore?: string;

  /**
   * Remove all content after this string in the pull request body.
   *
   * Only applies when `bodyType` is `KodiakMessageBodyType.MARKDOWN`.
   *
   * @default - no content is removed
   */
  readonly cutBodyAfter?: string;

  /**
   * Also remove the strings set in `cutBodyBefore` and `cutBodyAfter`.
   *
   * @default false
   */
  readonly cutBodyAndText?: boolean;
}

/**
 * Options for Kodiak `[merge.automerge_dependencies]`.
 */
export interface KodiakAutomergeDependencies {
  /**
   * Restrict auto-merging to specific semver upgrade levels.
   *
   * @default - no dependency upgrade levels are auto-merged
   */
  readonly versions?: KodiakDependencyVersion[];

  /**
   * Restrict dependency auto-merging to specific bot or user logins.
   *
   * @default - no username filter
   */
  readonly usernames?: string[];
}

/**
 * Options for Kodiak `[merge]`.
 */
export interface KodiakMergeOptions {
  /**
   * Label required on a pull request to trigger auto-merge.
   *
   * @default "automerge"
   */
  readonly automergeLabel?: string;

  /**
   * Whether pull requests must have `automergeLabel` to be merged by Kodiak.
   *
   * @default true
   */
  readonly requireAutomergeLabel?: boolean;

  /**
   * Show a status message when the automerge label is required but missing on a pull request.
   *
   * @default true
   */
  readonly showMissingAutomergeLabelMessage?: boolean;

  /**
   * Do not merge pull requests whose title matches this regex.
   *
   * Set to `""` to disable.
   *
   * @default "^WIP:.*"
   */
  readonly blockingTitleRegex?: string;

  /**
   * Do not merge pull requests that have any of these labels.
   *
   * @default - no blocking labels
   */
  readonly blockingLabels?: string[];

  /**
   * Merge strategy used when merging pull requests.
   *
   * @default - the first merge method enabled on the repository (merge, then squash, then rebase)
   */
  readonly method?: MergeMethod;

  /**
   * Automatically delete the head branch after merging.
   *
   * @default false
   */
  readonly deleteBranchOnMerge?: boolean;

  /**
   * Do not merge pull requests when a required check run has a neutral conclusion.
   *
   * @default false
   */
  readonly blockOnNeutralRequiredCheckRuns?: boolean;

  /**
   * Comment on the pull request and remove the automerge label when there is a merge conflict.
   *
   * Only applies when `requireAutomergeLabel` is enabled.
   *
   * @default true
   */
  readonly notifyOnConflict?: boolean;

  /**
   * Update out-of-date pull requests without waiting for running status checks to finish.
   *
   * @default true
   */
  readonly optimisticUpdates?: boolean;

  /**
   * Names of status checks not to wait for when merging.
   *
   * Pull requests with any of these checks still running are skipped.
   *
   * @default - wait for all status checks
   */
  readonly dontWaitOnStatusChecks?: string[];

  /**
   * Label that moves a pull request to the front of the merge queue.
   *
   * @default - no priority label
   */
  readonly priorityMergeLabel?: string;

  /**
   * Merge commit message settings (`[merge.message]`).
   *
   * @default - GitHub's default merge commit message
   */
  readonly message?: KodiakMergeMessageOptions;

  /**
   * Prevent Kodiak from merging pull requests while still allowing updates.
   *
   * @default false
   */
  readonly doNotMerge?: boolean;

  /**
   * Prioritize pull requests that are already up-to-date and passing checks.
   *
   * @default false
   */
  readonly prioritizeReadyToMerge?: boolean;

  /**
   * Configure automatic merging for dependency update bots such as Dependabot or Renovate.
   *
   * @default - dependency auto-merge is not configured
   */
  readonly automergeDependencies?: KodiakAutomergeDependencies;
}

/**
 * Options for Kodiak `[update]`.
 */
export interface KodiakUpdateOptions {
  /**
   * Automatically update out-of-date pull requests rather than waiting until queued for merge.
   *
   * @default false
   */
  readonly always?: boolean;

  /**
   * Only update pull requests that have the automerge label.
   *
   * Only applies when `always` is enabled.
   *
   * @default true
   */
  readonly requireAutomergeLabel?: boolean;

  /**
   * Only update pull requests carrying this label.
   *
   * @default - no label-based auto-update (see `update.always`)
   */
  readonly autoupdateLabel?: string;

  /**
   * Usernames whose pull requests should not be automatically updated.
   *
   * @default - no usernames ignored
   */
  readonly ignoredUsernames?: string[];
}

/**
 * Options for Kodiak `[approve]`.
 */
export interface KodiakApproveOptions {
  /**
   * Automatically approve pull requests opened by these usernames.
   *
   * @default - no usernames auto-approved
   */
  readonly autoApproveUsernames?: string[];

  /**
   * Automatically approve pull requests that have any of these labels.
   *
   * @default - no labels auto-approved
   */
  readonly autoApproveLabels?: string[];
}

/**
 * Configure Kodiak (`.kodiak.toml`).
 *
 * @see https://kodiakhq.com/docs/config-reference
 */
export interface KodiakOptions {
  /**
   * Kodiak configuration format version.
   *
   * @default 1
   */
  readonly version?: number;

  /**
   * GitHub App ID, for self-hosted Kodiak installations.
   *
   * @default - not set
   */
  readonly appId?: string;

  /**
   * Label that disables Kodiak on a pull request.
   *
   * @default "kodiak:disabled"
   */
  readonly disableBotLabel?: string;

  /**
   * Merge settings (`[merge]`).
   *
   * @default - default Kodiak merge behavior
   */
  readonly merge?: KodiakMergeOptions;

  /**
   * Branch update settings (`[update]`).
   *
   * @default - default Kodiak update behavior
   */
  readonly update?: KodiakUpdateOptions;

  /**
   * Auto-approval settings (`[approve]`).
   *
   * @default - no auto-approval rules configured
   */
  readonly approve?: KodiakApproveOptions;
}

/**
 * Configure pull request merging via Kodiak (`.kodiak.toml`).
 *
 * @see https://kodiakhq.com/
 */
export class Kodiak extends Component {
  constructor(github: GitHub, options: KodiakOptions = {}) {
    super(github.project);

    new TomlFile(this.project, ".kodiak.toml", {
      obj: {
        version: options.version ?? 1,
        app_id: options.appId,
        disable_bot_label: options.disableBotLabel,
        ...(options.approve
          ? { approve: snakeCaseKeys(options.approve) }
          : undefined),
        ...(options.merge
          ? { merge: snakeCaseKeys(options.merge) }
          : undefined),
        ...(options.update
          ? { update: snakeCaseKeys(options.update) }
          : undefined),
      },
      // Kodiak reads `.kodiak.toml` from the repository.
      committed: true,
    });
  }
}
