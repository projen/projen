/**
 * Library to invoke commit-and-tag-version
 */
import { promises as fs } from "fs";
import * as path from "node:path";
import type { Config } from "conventional-changelog-config-spec";
import * as logging from "../logging";
import { git, node, npx } from "../util/exec";
import type { AsyncTool, Tool } from "../util/exec";

const DEFAULT_CATV_SPEC = "commit-and-tag-version@^13";

export interface CommitAndTagOptions {
  readonly tagPrefix?: string;
  readonly versionFile: string;
  readonly changelogFile?: string;
  readonly prerelease?: string;
  readonly configOptions?: Config;
}

export interface InvokeOptions {
  readonly releaseAs?: string;
  readonly dryRun?: boolean;
  /** Avoid updating the version files */
  readonly skipBump?: boolean;
  readonly skipChangelog?: boolean;
  readonly capture?: boolean;
}

export class CommitAndTagVersion {
  private readonly tool: Tool | AsyncTool;
  private readonly args: string[];

  constructor(
    packageSpec: string | undefined,
    private readonly cwd: string,
    private readonly options: CommitAndTagOptions,
  ) {
    let resolvedCli: string | undefined;
    if (!packageSpec) {
      // If no packageSpec is given, try and resolve the CATV binary
      // from devDependencies. This will speed up execution a lot.
      try {
        resolvedCli = require.resolve("commit-and-tag-version/bin/cli.js");
      } catch {
        // not installed locally; fall back to npx below
      }
    }

    if (resolvedCli) {
      // Run the resolved CLI directly with node - fully shell-free.
      this.tool = node;
      this.args = [resolvedCli];
    } else {
      // npx is a Windows `.cmd` shim, so it runs via the cross-platform helper.
      this.tool = npx;
      this.args = [packageSpec ?? DEFAULT_CATV_SPEC];
    }
  }

  /**
   * Invoke the `commit-and-tag` package
   */
  public async invoke<A extends InvokeOptions>(
    options: A,
  ): Promise<A extends { capture: true } ? string : void> {
    const configOptions: CommitAndTagConfig = this.options.configOptions ?? {};
    const versionFile = { filename: this.options.versionFile, type: "json" };
    const catvConfig: CommitAndTagConfig = {
      commitAll: false,
      infile: this.options.changelogFile,
      prerelease: this.options.prerelease,
      header: "",
      skip: {
        commit: true,
        tag: true,
        bump: options.skipBump,
        changelog: options.skipChangelog,
      },
      tagPrefix: this.options.tagPrefix
        ? `${this.options.tagPrefix}v`
        : undefined,
      releaseAs: options.releaseAs,
      dryRun: options.dryRun,
      ...configOptions,
      packageFiles: this.mergeFiles(versionFile, configOptions.packageFiles),
      bumpFiles: this.mergeFiles(versionFile, configOptions.bumpFiles),
    };
    logging.debug(`.versionrc.json: ${JSON.stringify(catvConfig)}`);

    // Generate a temporary config file, then execute the package and remove the
    // config file again.
    const rcfile = path.join(this.cwd, ".versionrc.json");
    await fs.writeFile(rcfile, JSON.stringify(catvConfig, undefined, 2));
    try {
      let ret: any;
      if (options.capture) {
        ret = await this.tool.capture(this.args, { cwd: this.cwd });
      } else {
        await this.tool.run(this.args, { cwd: this.cwd });
      }
      return ret;
    } finally {
      await fs.unlink(rcfile);
    }
  }

  /**
   * Keep the version file first, since CATV reads the current version from the first package file.
   */
  private mergeFiles(
    versionFile: CommitAndTagFile,
    files: CommitAndTagFile[] = [],
  ): CommitAndTagFile[] {
    const merged = [versionFile];
    const seen = new Set([path.resolve(this.cwd, versionFile.filename)]);
    for (const file of files) {
      const resolved = path.resolve(this.cwd, file.filename);
      if (!seen.has(resolved)) {
        seen.add(resolved);
        merged.push(file);
      }
    }
    return merged;
  }

  /**
   * Regenerate the most recent change log
   *
   * Do this by deleting the most recent tag, running CATV, then
   * restoring the tag.
   *
   * We do this combined with skipping the bump to make CATV regenerate the
   * changelog of the most recent release (if we left the tag, the changelog
   * would be empty).
   */
  public async regeneratePreviousChangeLog(version: string, latestTag: string) {
    // For annotated tags this is the tag object, not the commit.
    // Restoring the ref to it brings back the tag exactly as it was.
    const oldRef = git.capture(["rev-parse", `refs/tags/${latestTag}`], {
      cwd: this.cwd,
    });

    git.run(["tag", "--delete", latestTag], { cwd: this.cwd });
    try {
      await this.invoke({
        releaseAs: version,
        skipBump: true,
      });
    } finally {
      git.run(["update-ref", `refs/tags/${latestTag}`, oldRef], {
        cwd: this.cwd,
      });
    }
  }

  /**
   * Invoke CATV and return the version it would have bumped to
   *
   * CATV will always at least perform a patch bump, even if there aren't any
   * commits to look at.
   *
   * We have to do this by parsing the output string, which is pretty bad
   * but I don't see that we have another way.
   */
  public async dryRun(): Promise<string> {
    const output = stripAnsi(
      await this.invoke({
        capture: true,
        dryRun: true,
        skipChangelog: true,
      }),
    );
    const re = /bumping version.*from ([0-9a-z.+-]+) to ([0-9a-z.+-]+)/im;
    const m = re.exec(output);
    if (!m) {
      throw new Error(`Could not match ${re} in ${output}`);
    }

    return m[2];
  }
}

/**
 * An entry in the CATV `packageFiles` or `bumpFiles` arrays
 */
interface CommitAndTagFile {
  filename: string;
  type?: string;
  updater?: string;
}

/**
 * Modeling the CATV config file
 */
interface CommitAndTagConfig extends Config {
  packageFiles?: CommitAndTagFile[];
  bumpFiles?: CommitAndTagFile[];
  commitAll?: boolean;
  infile?: string;
  prerelease?: string;
  skip?: {
    commit?: boolean;
    tag?: boolean;
    bump?: boolean;
    changelog?: boolean;
  };
  firstRelease?: boolean;
  tagPrefix?: string;
  releaseAs?: string;
  dryRun?: boolean;
  path?: string;
}

/**
 * Strips ANSI escape codes from a string
 *
 * Need to use this because the `--no-colors` argument to CATV is sometimes
 * respected and sometimes not and it's driving me crazy.
 */
function stripAnsi(str: string): string {
  // Pattern matches all ANSI escape sequences including colors, cursor movement, etc
  const pattern = [
    "[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)",
    "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))",
  ].join("|");
  return str.replace(new RegExp(pattern, "g"), "");
}
