import * as posixPath from "node:path/posix";
import type { Task } from "..";
import { Component } from "../component";
import type { GitIdentity, workflows } from "../github";
import {
  CheckoutSubmodules,
  GitHub,
  GithubWorkflow,
  WorkflowSteps,
} from "../github";
import {
  BUILD_ARTIFACT_NAME,
  DEFAULT_GITHUB_ACTIONS_USER,
  PERMISSION_BACKUP_FILE,
} from "../github/constants";
import { projectPathRelativeToRepoRoot } from "../github/private/util";
import { WorkflowActions } from "../github/workflow-actions";
import type {
  Job,
  JobPermissions,
  JobStep,
  Tools,
  Triggers,
} from "../github/workflows-model";
import { JobPermission } from "../github/workflows-model";
import { NodeProject } from "../javascript";
import type { Project } from "../project";
import type { GroupRunnerOptions } from "../runner-options";
import { filteredRunsOnOptions } from "../runner-options";
import {
  ARTIFACT_ID_OUTPUT,
  BUILD_JOBID,
  DEFAULT_ARTIFACTS_DIRECTORY,
  PULL_REQUEST_REF,
  PULL_REQUEST_REPOSITORY,
  PULL_REQUEST_SHA,
  SELF_MUTATION_CONDITION,
  SELF_MUTATION_HAPPENED_OUTPUT,
  SELF_MUTATION_PATCH_FILE,
  SELF_MUTATION_STEP,
  UPLOAD_ARTIFACT_STEP,
} from "./private/consts";
import { workflowNameForProject } from "../util/name";
import { ensureNotHiddenPath } from "../util/path";

export interface BuildWorkflowCommonOptions {
  /**
   * Name of the buildfile (e.g. "build" becomes "build.yml").
   *
   * @default "build"
   */
  readonly name?: string;

  /**
   * Steps to execute before the build.
   * @default []
   */
  readonly preBuildSteps?: JobStep[];

  /**
   * Name of the artifact uploaded when the build changes files.
   *
   * The self-mutation workflow only applies the artifact named `repo.patch`.
   * @default "repo.patch"
   */
  readonly mutationPatchArtifactName?: string;

  /**
   * Build workflow triggers
   * @default "{ pullRequest: {}, workflowDispatch: {} }"
   */
  readonly workflowTriggers?: Triggers;

  /**
   * Permissions granted to the build job
   * To limit job permissions for `contents`, the desired permissions have to be explicitly set, e.g.: `{ contents: JobPermission.NONE }`
   * @default `{ contents: JobPermission.WRITE }`
   */
  readonly permissions?: JobPermissions;

  /**
   * Build environment variables.
   * @default {}
   */
  readonly env?: { [key: string]: string };
}

export interface BuildWorkflowOptions extends BuildWorkflowCommonOptions {
  /**
   * The task to execute in order to build the project.
   */
  readonly buildTask: Task;

  /**
   * A name of a directory that includes build artifacts.
   * @default "dist"
   */
  readonly artifactsDirectory?: string;

  /**
   * The container image to use for builds.
   * @default - the default workflow container
   */
  readonly containerImage?: string;

  /**
   * Automatically push files modified during builds to pull request branches.
   * This means that any files synthesized by projen or e.g. test snapshots will
   * always be up-to-date before a PR is merged.
   *
   * A build that modifies files still fails. A separate `self-mutation`
   * workflow then pushes the changes to the pull request branch using the
   * projen credentials, which starts a new build.
   *
   * @default true
   */
  readonly mutableBuild?: boolean;

  /**
   * Options for pushing files modified during builds back to pull request
   * branches. Only used if `mutableBuild` is enabled.
   *
   * @default - default options
   */
  readonly mutableBuildOptions?: MutableBuildOptions;

  /**
   * Perform a mutable (non-frozen) install during builds. This will update the
   * package lockfile during installs, which is useful when build steps modify
   * dependencies. Set to `false` to use frozen lockfile installs even when
   * `mutableBuild` is enabled.
   *
   * @default - value of `mutableBuild`
   */
  readonly mutableInstall?: boolean;

  /**
   * Steps to execute after build.
   * @default []
   */
  readonly postBuildSteps?: JobStep[];

  /**
   * Git identity to use for the workflow.
   * @default - default GitHub Actions user
   */
  readonly gitIdentity?: GitIdentity;

  /**
   * Github Runner selection labels
   * @default ["ubuntu-latest"]
   * @description Defines a target Runner by labels
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly runsOn?: string[];

  /**
   * Github Runner selection labels
   * @default - runsOn
   * @description Defines a target Runner by labels for just the build job
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly buildRunsOn?: string[];

  /**
   * Github Runner Group selection options
   * @description Defines a target Runner Group by name and/or labels
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly runsOnGroup?: GroupRunnerOptions;
}

/**
 * Options for pushing files modified during builds back to pull request branches.
 */
export interface MutableBuildOptions {
  /**
   * Also push changes back to pull requests from forks.
   *
   * The changes are produced by the fork's build and pushed to the fork's
   * branch using the projen credentials. This requires the pull request to
   * allow edits from maintainers and credentials that can push to the fork.
   *
   * The fork author controls the content of these commits, which can change
   * any file. Review them like the rest of the pull request, even though they
   * are authored by the automation user. Their builds also run without the
   * approval GitHub requires for workflow runs from first-time contributors.
   *
   * @default false
   */
  readonly allowFromForks?: boolean;
}

export class BuildWorkflow extends Component {
  /**
   * Name of generated github workflow
   */
  public readonly name: string;

  /**
   * The underlying GitHub Actions workflow
   */
  public readonly workflow: GithubWorkflow;

  private readonly postBuildSteps: JobStep[];
  private readonly preBuildSteps: JobStep[];
  private readonly gitIdentity: GitIdentity;
  private readonly buildTask: Task;
  private readonly github: GitHub;
  private readonly artifactsDirectory: string;

  private readonly _postBuildJobs: string[] = [];

  constructor(project: Project, options: BuildWorkflowOptions) {
    super(project);

    const github = GitHub.of(this.project.root);
    if (!github) {
      throw new Error(
        "BuildWorkflow is currently only supported for GitHub projects",
      );
    }

    this.github = github;
    this.preBuildSteps = options.preBuildSteps ?? [];
    this.postBuildSteps = [...(options.postBuildSteps ?? [])];
    this.gitIdentity = options.gitIdentity ?? DEFAULT_GITHUB_ACTIONS_USER;
    this.buildTask = options.buildTask;
    this.artifactsDirectory =
      options.artifactsDirectory ?? DEFAULT_ARTIFACTS_DIRECTORY;
    ensureNotHiddenPath(this.artifactsDirectory, "artifactsDirectory");
    this.name = options.name ?? workflowNameForProject("build", this.project);
    const mutableBuilds = options.mutableBuild ?? true;

    this.workflow = new GithubWorkflow(github, this.name);
    this.workflow.on(
      options.workflowTriggers ?? {
        pullRequest: {},
        workflowDispatch: {}, // allow manual triggering
      },
    );

    this.addBuildJob(options);

    if (mutableBuilds) {
      this.addSelfMutationWorkflow(options);
    }

    if (project instanceof NodeProject) {
      project.addPackageIgnore(PERMISSION_BACKUP_FILE);
    }
  }

  private addBuildJob(options: BuildWorkflowOptions) {
    const projectPathRelativeToRoot = projectPathRelativeToRepoRoot(
      this.project,
    );
    const jobConfig: workflows.Job = {
      ...filteredRunsOnOptions(
        options.buildRunsOn ?? options.runsOn,
        options.runsOnGroup,
      ),
      container: options.containerImage
        ? { image: options.containerImage }
        : undefined,
      env: {
        CI: "true",
        ...options.env,
      },
      permissions: {
        contents: JobPermission.WRITE,
        ...options.permissions,
      },
      defaults: this.project.parent // is subproject,
        ? {
            run: {
              workingDirectory: projectPathRelativeToRoot,
            },
          }
        : undefined,
      steps: (() =>
        this.renderBuildSteps(
          projectPathRelativeToRoot,
          options.mutationPatchArtifactName,
        )) as any,
      outputs: {
        [SELF_MUTATION_HAPPENED_OUTPUT]: {
          stepId: SELF_MUTATION_STEP,
          outputName: SELF_MUTATION_HAPPENED_OUTPUT,
        },
      },
    };

    this.workflow.addJob(BUILD_JOBID, jobConfig);
  }

  /**
   * Returns a list of job IDs that are part of the build.
   */
  public get buildJobIds(): string[] {
    return [BUILD_JOBID, ...this._postBuildJobs];
  }

  /**
   * Adds steps that are executed after the build.
   * @param steps The job steps
   */
  public addPostBuildSteps(...steps: JobStep[]): void {
    this.postBuildSteps.push(...steps);
  }

  /**
   * Adds another job to the build workflow which is executed after the build
   * job succeeded.
   *
   * Jobs are executed _only_ if the build did NOT self mutate. If the build
   * self-mutate, the branch will either be updated or the build will fail (in
   * forks), so there is no point in executing the post-build job.
   *
   * @param id The id of the new job
   * @param job The job specification
   */
  public addPostBuildJob(id: string, job: Job) {
    const steps = [];

    steps.push(
      WorkflowSteps.downloadArtifact({
        name: "Download build artifacts",
        with: {
          artifactIds: [
            `\${{ needs.${BUILD_JOBID}.outputs.${ARTIFACT_ID_OUTPUT} }}`,
          ],
          path: this.artifactsDirectory,
        },
      }),
      {
        name: "Restore build artifact permissions",
        continueOnError: true,
        run: [
          `cd ${this.artifactsDirectory} && setfacl --restore=${PERMISSION_BACKUP_FILE}`,
        ].join("\n"),
      },
    );

    steps.push(...(job.steps ?? []));

    this.workflow.addJob(id, {
      needs: [BUILD_JOBID],
      // only run if build did not self-mutate
      if: `\${{ !${SELF_MUTATION_CONDITION} }}`,
      ...job,
      steps: steps,
    });

    // add to the list of build job IDs
    this._postBuildJobs.push(id);

    // add artifact_id output to the build job (only needed when post-build jobs exist)
    const buildJob = this.workflow.getJob(BUILD_JOBID) as Job;
    if (buildJob.outputs && !buildJob.outputs[ARTIFACT_ID_OUTPUT]) {
      (buildJob.outputs as Record<string, unknown>)[ARTIFACT_ID_OUTPUT] = {
        stepId: UPLOAD_ARTIFACT_STEP,
        outputName: "artifact-id",
      };
    }
  }

  /**
   * Run a task as a job within the build workflow which is executed after the
   * build job succeeded.
   *
   * The job will have access to build artifacts and will install project
   * dependencies in order to be able to run any commands used in the tasks.
   *
   * Jobs are executed _only_ if the build did NOT self mutate. If the build
   * self-mutate, the branch will either be updated or the build will fail (in
   * forks), so there is no point in executing the post-build job.
   *
   * @param options Specify tools and other options
   */
  public addPostBuildJobTask(
    task: Task,
    options: AddPostBuildJobTaskOptions = {},
  ) {
    this.addPostBuildJobCommands(
      `post-build-${task.name}`,
      [`${this.project.projenCommand} ${task.name}`],
      {
        checkoutRepo: true,
        installDeps: true,
        tools: options.tools,
        ...filteredRunsOnOptions(options.runsOn, options.runsOnGroup),
      },
    );
  }

  /**
   * Run a sequence of commands as a job within the build workflow which is
   * executed after the build job succeeded.
   *
   * Jobs are executed _only_ if the build did NOT self mutate. If the build
   * self-mutate, the branch will either be updated or the build will fail (in
   * forks), so there is no point in executing the post-build job.
   *
   * @param options Specify tools and other options
   */
  public addPostBuildJobCommands(
    id: string,
    commands: string[],
    options?: AddPostBuildJobCommandsOptions,
  ) {
    const steps = [];

    if (options?.checkoutRepo) {
      steps.push(
        WorkflowSteps.checkout({
          with: {
            ref: PULL_REQUEST_SHA,
            repository: PULL_REQUEST_REPOSITORY,
            ...(this.github.downloadLfs ? { lfs: true } : {}),
            ...(this.github.checkoutSubmodules !== CheckoutSubmodules.DISABLED
              ? { submodules: this.github.checkoutSubmodules }
              : {}),
          },
        }),
      );
    }

    if (
      options?.checkoutRepo &&
      options?.installDeps &&
      this.project instanceof NodeProject
    ) {
      steps.push({
        name: "Install dependencies",
        run: `${this.project.package.installCommand}`,
      });
    }

    steps.push({ run: commands.join("\n") });

    this.addPostBuildJob(id, {
      permissions: {
        contents: JobPermission.READ,
      },
      tools: options?.tools,
      ...filteredRunsOnOptions(options?.runsOn, options?.runsOnGroup),
      steps,
    });
  }

  private addSelfMutationWorkflow(options: BuildWorkflowOptions) {
    const workflow = this.github.addWorkflow(
      workflowNameForProject("self-mutation", this.project),
    );
    workflow.on({
      workflowRun: {
        workflows: [this.workflow.name],
        types: ["completed"],
      },
    });

    const run = "github.event.workflow_run";
    const commitMessage = "chore: self mutation";
    const sameRepo = `${run}.head_repository.full_name == github.repository`;
    const notDefaultBranch = `${run}.head_branch != github.event.repository.default_branch`;
    const conditions = [
      `${run}.conclusion == 'failure'`,
      `${run}.event == 'pull_request'`,
      // skip builds of a self-mutation commit to prevent push loops
      `!startsWith(${run}.head_commit.message, '${commitMessage}')`,
    ];
    // never push to the default branch of this repository
    if (options.mutableBuildOptions?.allowFromForks) {
      conditions.push(`(!(${sameRepo}) || ${notDefaultBranch})`);
    } else {
      conditions.push(sameRepo, notDefaultBranch);
    }

    const checkJobId = "check";
    const findPatchStepId = "find_patch";
    const hasPatchOutput = "has_patch";

    // the build only uploads a patch if files were changed
    workflow.addJob(checkJobId, {
      ...filteredRunsOnOptions(options.runsOn, options.runsOnGroup),
      permissions: {
        actions: JobPermission.READ,
      },
      if: conditions.join(" && "),
      outputs: {
        [hasPatchOutput]: {
          stepId: findPatchStepId,
          outputName: hasPatchOutput,
        },
      },
      steps: [
        {
          id: findPatchStepId,
          name: "Find patch",
          env: {
            GH_TOKEN: "${{ github.token }}",
            RUN_ID: `\${{ ${run}.id }}`,
          },
          run: `echo "${hasPatchOutput}=$(gh api "repos/$GITHUB_REPOSITORY/actions/runs/$RUN_ID/artifacts?name=${SELF_MUTATION_PATCH_FILE}" --jq '.total_count > 0')" >> $GITHUB_OUTPUT`,
        },
      ],
    });

    const credentials = workflow.projenCredentials;
    workflow.addJob("self-mutation", {
      ...filteredRunsOnOptions(options.runsOn, options.runsOnGroup),
      permissions: {
        actions: JobPermission.READ,
      },
      needs: [checkJobId],
      if: `needs.${checkJobId}.outputs.${hasPatchOutput} == 'true'`,
      environment: credentials.environment,
      steps: [
        WorkflowSteps.downloadArtifact({
          name: "Download patch",
          with: {
            name: SELF_MUTATION_PATCH_FILE,
            path: "${{ runner.temp }}",
            runId: `\${{ ${run}.id }}`,
            token: "${{ github.token }}",
          },
        }),
        ...credentials.setupSteps,
        WorkflowSteps.checkout({
          with: {
            // we need to use a PAT so that our push will trigger the build workflow
            token: credentials.tokenRef,
            ref: `\${{ ${run}.head_sha }}`,
            repository: `\${{ ${run}.head_repository.full_name }}`,
            lfs: this.github.downloadLfs,
            // the job only applies the patch, nothing from the fork is executed
            allowUnsafePrCheckout: options.mutableBuildOptions?.allowFromForks,
          },
        }),
        {
          name: "Apply patch",
          run: `git apply \${{ runner.temp }}/${SELF_MUTATION_PATCH_FILE}`,
        },
        WorkflowSteps.setupGitIdentity({ gitIdentity: this.gitIdentity }),
        {
          name: "Push changes",
          env: {
            HEAD_BRANCH: `\${{ ${run}.head_branch }}`,
            HEAD_SHA: `\${{ ${run}.head_sha }}`,
          },
          // the lease rejects the push if the branch was deleted or has moved since the build
          run: [
            "git add .",
            `git commit -s -m "${commitMessage}"`,
            'git push --force-with-lease="refs/heads/$HEAD_BRANCH:$HEAD_SHA" origin "HEAD:refs/heads/$HEAD_BRANCH"',
          ].join("\n"),
        },
      ],
    });
  }

  /**
   * Called (lazily) during synth to render the build job steps.
   */
  private renderBuildSteps(
    projectPathRelativeToRoot: string,
    mutationPatchArtifactName?: string,
  ): JobStep[] {
    return [
      WorkflowSteps.checkout({
        with: {
          ref: PULL_REQUEST_REF,
          repository: PULL_REQUEST_REPOSITORY,
          ...(this.github.downloadLfs ? { lfs: true } : {}),
          ...(this.github.checkoutSubmodules
            ? { submodules: this.github.checkoutSubmodules }
            : {}),
        },
      }),

      ...this.preBuildSteps,

      {
        name: this.buildTask.name,
        run: this.github.project.runTaskCommand(this.buildTask),
      },

      ...this.postBuildSteps,

      // check for mutations and upload a git patch file as an artifact
      ...WorkflowActions.uploadGitPatch({
        stepId: SELF_MUTATION_STEP,
        outputName: SELF_MUTATION_HAPPENED_OUTPUT,
        patchFile: SELF_MUTATION_PATCH_FILE,
        artifactName: mutationPatchArtifactName,
        mutationError:
          "Files were changed during build (see build log). If this was triggered from a fork, you will need to update your branch.",
      }),

      // upload the build artifact only if we have post-build jobs (otherwise, there's no point)
      ...(this._postBuildJobs.length == 0
        ? []
        : [
            {
              name: "Backup artifact permissions",
              continueOnError: true,
              run: `cd ${this.artifactsDirectory} && getfacl -R . > ${PERMISSION_BACKUP_FILE}`,
            },
            WorkflowSteps.uploadArtifact({
              id: UPLOAD_ARTIFACT_STEP,
              with: {
                name: BUILD_ARTIFACT_NAME,
                path: this.project.parent
                  ? posixPath.join(
                      projectPathRelativeToRoot,
                      this.artifactsDirectory,
                    )
                  : this.artifactsDirectory,
              },
            }),
          ]),
    ];
  }
}

/**
 * Options for `BuildWorkflow.addPostBuildJobTask`
 */
export interface AddPostBuildJobTaskOptions {
  /**
   * Tools that should be installed before the task is run.
   */
  readonly tools?: Tools;

  /**
   * Github Runner selection labels
   * @default ["ubuntu-latest"]
   * @description Defines a target Runner by labels
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly runsOn?: string[];

  /**
   * Github Runner Group selection options
   * @description Defines a target Runner Group by name and/or labels
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly runsOnGroup?: GroupRunnerOptions;
}

/**
 * Options for `BuildWorkflow.addPostBuildJobCommands`
 */
export interface AddPostBuildJobCommandsOptions {
  /**
   * Tools that should be installed before the commands are run.
   */
  readonly tools?: Tools;

  /**
   * Check out the repository at the pull request branch before commands are
   * run.
   *
   * @default false
   */
  readonly checkoutRepo?: boolean;

  /**
   * Install project dependencies before running commands. `checkoutRepo` must
   * also be set to true.
   *
   * Currently only supported for `NodeProject`.
   *
   * @default false
   */
  readonly installDeps?: boolean;

  /**
   * Github Runner selection labels
   * @default ["ubuntu-latest"]
   * @description Defines a target Runner by labels
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly runsOn?: string[];

  /**
   * Github Runner Group selection options
   * @description Defines a target Runner Group by name and/or labels
   * @throws {Error} if both `runsOn` and `runsOnGroup` are specified
   */
  readonly runsOnGroup?: GroupRunnerOptions;
}
