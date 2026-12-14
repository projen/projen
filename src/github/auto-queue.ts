import type { IConstruct } from "constructs";
import { GitHub } from "./github";
import type { GithubCredentials } from "./github-credentials";
import * as workflows from "./workflows-model";
import { Component } from "../component";
import type { RunsOnOptions } from "../runner-options";
import { DEFAULT_BRANCH_NAME } from "./github-project";

/**
 * The merge method used to add the PR to the merge queue
 *
 * Behavior can be further configured in repository settings.
 */
export enum MergeMethod {
  SQUASH = "squash",
  MERGE = "merge",
  REBASE = "rebase",
}

/**
 * The event that triggers the auto-queue workflow.
 */
export enum AutoQueueTrigger {
  /**
   * Trigger on `pull_request_target` events.
   */
  PULL_REQUEST_TARGET = "pull_request_target",

  /**
   * Trigger on `workflow_run` completed events, looking up the PR by head SHA,
   * skipping fork PRs, and passing `--match-head-commit` to `gh pr merge`.
   */
  WORKFLOW_RUN = "workflow_run",
}

/**
 * Options for 'AutoQueue'
 */
export interface AutoQueueOptions extends RunsOnOptions {
  /**
   * The event that triggers the auto-queue workflow.
   *
   * @default AutoQueueTrigger.PULL_REQUEST_TARGET
   */
  readonly trigger?: AutoQueueTrigger;

  /**
   * Workflow names to trigger on when `trigger` is `AutoQueueTrigger.WORKFLOW_RUN`.
   *
   * @default - any workflow
   */
  readonly workflowRunWorkflows?: string[];

  /**
   * Only pull requests authored by these Github usernames will have auto-queue enabled.
   * @default - pull requests from all users are eligible for auto-queuing
   */
  readonly allowedUsernames?: string[];

  /**
   * Only pull requests with one of this labels will have auto-queue enabled.
   * @default - all pull requests are eligible for auto-queueing
   */
  readonly labels?: string[];

  /**
   * Choose a method for authenticating with GitHub to enable auto-queue on pull requests.
   *
   * The workflow cannot use a default github token. Queuing a PR
   * with the default token will not trigger any merge queue workflows,
   * which results in the PR just not getting merged at all.
   *
   * @see https://projen.io/docs/integrations/github/
   * @default - uses credentials from the GitHub component
   */
  readonly projenCredentials?: GithubCredentials;

  /**
   * The method used to add the PR to the merge queue
   * Any branch protection rules must allow this merge method.
   * @default MergeMethod.SQUASH
   */
  readonly mergeMethod?: MergeMethod;

  /**
   * The branch names that we should auto-queue for
   *
   * This set of branches should be a subset of `MergeQueueOptions.targetBranches`.
   *
   * > [!IMPORTANT]
   * > Be sure not to enable `autoQueue` for branches that don't have branch rules
   * > with merge requirements set up, otherwise new PRs will be merged
   * > immediately after creating without a chance for review. Even worse, if you
   * > have any PRs that get merged without human review, like dependency upgrades,
   * > an attacker can have quickly automerge their own PR into the automerged
   * > dependency upgrade PR!
   *
   * ## Automatically merging a set of Stacked PRs
   *
   * If you set this to `['main']` (the default) you can automatically merge a
   * set of Stacked PRs in the right order. It works like this:
   *
   * - Create PR #1 from branch `a`, targeting `main`.
   * - Create PR #2 from branch `b`, targeting branch `a`.
   * - Create PR #3 from branch `c`, targeting branch `b`.
   *
   * Initially, PR #1 will be set to auto-merge, PRs #2 and #3 will not.
   *
   * Once PR #1 passes all of its requirements it will merge. That will delete
   * branch `a` and change  the target branch of PR #2 change to `main`. At that
   * point, auto-queueing will switch on for PR #2 and it gets merged, etc.
   *
   * > [!IMPORTANT]
   * > This component will never disable AutoMerge, only enable it. So if a PR is
   * > initially targeted at one of the branches in this list, and then
   * > subsequently retargeted to another branch, *AutoMerge is not
   * > automatically turned off*.
   *
   * @default ['main']
   */
  readonly targetBranches?: string[];
}

/**
 * Automatically add pull requests to the merge queue
 * PRs will be merged once they pass required checks.
 */
export class AutoQueue extends Component {
  constructor(scope: IConstruct, options: AutoQueueOptions = {}) {
    super(scope);

    const branches = options.targetBranches ?? [DEFAULT_BRANCH_NAME];

    if (branches.length === 0) {
      throw new Error(
        'AutoQueue: an empty targetBranches list means "all branches" which is unsafe. Specify at least one target branch.',
      );
    }

    const workflowEngine = GitHub.of(this.project);
    if (!workflowEngine) {
      throw new Error(
        `Cannot add ${
          new.target.name
        } to project without GitHub enabled. Please enable GitHub for this project.`,
      );
    }

    const labels = options.labels ?? [];
    const usernames = options.allowedUsernames ?? [];

    const conditions: string[] = [];
    if (labels.length > 0) {
      conditions.push(
        "(" +
          labels
            .map(
              (l) =>
                `contains(github.event.pull_request.labels.*.name, '${l}')`,
            )
            .join(" || ") +
          ")",
      );
    }
    if (usernames.length > 0) {
      conditions.push(
        "(" +
          usernames
            .map((u) => `github.event.pull_request.user.login == '${u}'`)
            .join(" || ") +
          ")",
      );
    }

    // Branch conditions on the events.
    //
    // We trigger on a number of events; we want to run this code on every event
    // type, except when the event is `edited` for anything else than the base branch
    // changing.
    //
    // - Someone changes the base branch from `xxx` to `main`: the workflow runs and
    //   turns on AutoQueue.
    // - Someone changes the base branch from `main` to `xxx`: GitHub automatically
    //   disables AutoQueue (verified experimentally), and our workflow doesn't run.
    conditions.push(
      `(github.event.action != 'edited' || github.event.changes.base)`,
    );

    const credentials =
      options.projenCredentials ?? workflowEngine.projenCredentials;
    const mergeMethod = options.mergeMethod ?? MergeMethod.SQUASH;

    // The merge method is interpolated into a shell command below. Even though the
    // type system restricts this to `MergeMethod`, that guarantee does not hold for
    // consumers in other jsii languages or plain JavaScript, so validate explicitly.
    const validMergeMethods = Object.values(MergeMethod);
    if (!validMergeMethods.includes(mergeMethod)) {
      const allowed = Object.entries(MergeMethod)
        .map(([name, value]) => `MergeMethod.${name} ("${value}")`)
        .join(", ");
      throw new Error(
        `Invalid mergeMethod "${mergeMethod}" in AutoQueueOptions. ` +
          `Set 'mergeMethod' to one of: ${allowed}, or leave it unset to default to MergeMethod.SQUASH.`,
      );
    }

    const trigger = options.trigger ?? AutoQueueTrigger.PULL_REQUEST_TARGET;
    const workflow = workflowEngine.addWorkflow("auto-queue");

    if (trigger === AutoQueueTrigger.WORKFLOW_RUN) {
      const queueWorkflowRunScript = [
        "set -euo pipefail",
        'PR_JSON="$(gh pr list --repo "$GH_REPO" --state open --search "$HEAD_SHA" --json number,isCrossRepository,headRefOid,baseRefName,labels,author)"',
        'PR_NUMBER="$(node -e \'',
        "const prs = JSON.parse(process.argv[1]);",
        "const sha = process.env.HEAD_SHA;",
        "const branches = process.env.TARGET_BRANCHES.split(\",\").filter(Boolean);",
        "const labels = process.env.ALLOWED_LABELS ? process.env.ALLOWED_LABELS.split(\",\") : [];",
        "const users = process.env.ALLOWED_USERS ? process.env.ALLOWED_USERS.split(\",\") : [];",
        "const pr = prs.find((p) => p.headRefOid === sha && !p.isCrossRepository && branches.includes(p.baseRefName) && (labels.length === 0 || labels.some((l) => p.labels.some((pl) => pl.name === l))) && (users.length === 0 || users.includes(p.author?.login)));",
        "if (pr) console.log(pr.number);",
        '\' "$PR_JSON")"',
        'if [ -n "$PR_NUMBER" ]; then',
        `  gh pr merge --auto --${mergeMethod} --match-head-commit "$HEAD_SHA" "$PR_NUMBER" --repo "$GH_REPO"`,
        "fi",
      ].join("\n");

      const autoQueueJob: workflows.Job = {
        name: "Set AutoQueue on PR",
        ...workflowEngine.runsOnConfig(options),
        permissions: {
          pullRequests: workflows.JobPermission.WRITE,
          contents: workflows.JobPermission.WRITE,
        },
        if: "github.event.workflow_run.conclusion == 'success' && github.event.workflow_run.event == 'pull_request'",
        environment: credentials.environment,
        steps: [
          ...credentials.setupSteps,
          {
            id: "auto-queue-pr",
            run: queueWorkflowRunScript,
            env: {
              GH_TOKEN: credentials.tokenRef,
              GH_REPO: "${{ github.repository }}",
              HEAD_SHA: "${{ github.event.workflow_run.head_sha }}",
              TARGET_BRANCHES: branches.join(","),
              ALLOWED_LABELS: labels.join(","),
              ALLOWED_USERS: usernames.join(","),
            },
          },
        ],
      };

      workflow.on({
        workflowRun: {
          types: ["completed"],
          ...(options.workflowRunWorkflows
            ? { workflows: options.workflowRunWorkflows }
            : {}),
          branches,
        },
      });
      workflow.addJobs({ enableAutoQueue: autoQueueJob });
      return;
    }

    const autoQueueJob: workflows.Job = {
      name: "Set AutoQueue on PR #${{ github.event.number }}",
      ...workflowEngine.runsOnConfig(options),
      permissions: {
        pullRequests: workflows.JobPermission.WRITE,
        contents: workflows.JobPermission.WRITE,
      },
      if: conditions.length ? conditions.join(" && ") : undefined,
      environment: credentials.environment,
      steps: [
        ...credentials.setupSteps,
        {
          id: "auto-queue-pr",
          run: `gh pr merge --auto --${mergeMethod} "$PR_NUMBER" --repo "$GH_REPO"`,
          env: {
            GH_TOKEN: credentials.tokenRef,
            GH_REPO: "${{ github.repository }}",
            PR_NUMBER: "${{ github.event.number }}",
          },
        },
      ],
    };

    workflow.on({
      // The 'pull request' event gives the workflow 'read-only' permissions on some
      // pull requests (such as the ones from dependabot) when using the `GITHUB_TOKEN`
      // security token. This prevents the workflow from approving these pull requests.
      // Github has placed this guard so as to prevent security attacks by simply opening
      // a pull request and triggering a workflow on a commit that was not vetted to make
      // unintended changes to the repository.
      //
      // Instead use the 'pull request target' event here that gives the Github workflow
      // 'read-write' permissions. This is safe because, this event, unlike the 'pull request'
      // event references the BASE commit of the pull request and not the HEAD commit.
      //
      // We only enable auto-queue when a PR is opened, reopened or moving from Draft to Ready,
      // or retargeted to a different branch. Specifically, if a user disables auto-queue we try very hard to avoid
      // accidentally re-enabling it.
      //
      // The 'edited' trigger is only used to detect base branch changes.
      pullRequestTarget: {
        types: ["opened", "reopened", "ready_for_review", "edited"],
        branches,
      },
    });
    workflow.addJobs({ enableAutoQueue: autoQueueJob });
  }
}
