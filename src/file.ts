import { rmSync } from "fs";
import * as path from "path";
import type { IConstruct } from "constructs";
import { resolve } from "./_resolve";
import { PROJEN_MARKER, DEFAULT_PROJEN_RC_JS_FILENAME } from "./common";
import { Component } from "./component";
import { findTokenLeftover } from "./deferred/private/tokens";
import { Token } from "./deferred/token";
import { ProjenrcFile } from "./projenrc";
import {
  assertExecutablePermissions,
  isWritable,
  normalizePersistedPath,
  tryReadFileSync,
  writeFile,
} from "./util";
import { findClosestProject } from "./util/constructs";
import { unifiedDiff } from "./util/diff";

export interface FileBaseOptions {
  /**
   * Indicates whether this file should be committed to git or ignored. By
   * default, all generated files are committed and anti-tamper is used to
   * protect against manual modifications.
   *
   * @default true
   */
  readonly committed?: boolean;

  /**
   * Update the project's .gitignore file
   * @default true
   */
  readonly editGitignore?: boolean;

  /**
   * Whether the generated file should be readonly.
   *
   * @default true
   */
  readonly readonly?: boolean;

  /**
   * Whether the generated file should be marked as executable.
   *
   * @default false
   */
  readonly executable?: boolean;

  /**
   * Adds the projen marker to the file.
   *
   * @default - marker will be included as long as the project is not ejected
   */
  readonly marker?: boolean;
}

export abstract class FileBase extends Component {
  /**
   * The file path, relative to the project's outdir.
   */
  public readonly path: string;

  /**
   * Indicates if the file should be read-only or read-write.
   */
  public readonly: boolean;

  /**
   * Indicates if the file should be marked as executable.
   */
  public executable: boolean;

  /**
   * Indicates if the file will be committed.
   */
  public readonly committed: boolean;

  /**
   * The absolute path of this file.
   */
  public readonly absolutePath: string;

  private _changed?: boolean;
  private _previousContent?: string;
  private _newContent?: string;
  private shouldAddMarker: boolean;

  /**
   * The projen marker, used to identify files as projen-generated.
   *
   * Value is undefined if the project is being ejected.
   */
  public get marker(): string | undefined {
    if (this.project.ejected || !this.shouldAddMarker) {
      return undefined;
    }

    // `marker` is empty if project is being ejected or if explicitly disabled
    const projenrc =
      ProjenrcFile.of(this.project)?.filePath ?? DEFAULT_PROJEN_RC_JS_FILENAME;
    return `${PROJEN_MARKER}. To modify, edit ${projenrc} and run "${this.project.projenCommand}".`;
  }

  constructor(
    scope: IConstruct,
    filePath: string,
    options: FileBaseOptions = {},
  ) {
    if (Token.isUnresolved(filePath)) {
      throw new Error(
        `File paths can't hold tokens: "${filePath}". Call resolve() on the deferred value first.`,
      );
    }
    const project = findClosestProject(scope, new.target.name);
    const root = project.root;
    const normalizedPath = path.normalize(filePath);
    const projectPath = normalizePersistedPath(normalizedPath);
    const absolutePath = path.resolve(project.outdir, projectPath);
    const relativeProjectPath = path.relative(root.outdir, absolutePath);
    const rootProjectPath = normalizePersistedPath(relativeProjectPath);
    const autoId = `${new.target.name}@${projectPath}`;

    // Before actually creating the file, ensure the file path is unique within the full project tree
    // This is required because projects can create files inside their subprojects
    if (root.tryFindFile(absolutePath) || scope.node.tryFindChild(autoId)) {
      throw new Error(`There is already a file under ${rootProjectPath}`);
    }

    super(scope, autoId);
    this.node.addMetadata("type", "file");
    this.node.addMetadata("path", rootProjectPath);

    this.readonly = !project.ejected && (options.readonly ?? true);
    this.executable = options.executable ?? false;
    this.path = projectPath;
    this.absolutePath = absolutePath;
    this.shouldAddMarker = options.marker ?? true;

    const globPattern = `/${this.path}`;
    this.committed = options.committed ?? project.commitGenerated ?? true;
    if (this.committed && filePath !== ".gitattributes") {
      project.annotateGenerated(`/${filePath}`);
    }
    const editGitignore = options.editGitignore ?? true;
    if (editGitignore) {
      this.project.addGitIgnore(`${this.committed ? "!" : ""}${globPattern}`);
    } else {
      if (options.committed != null) {
        throw new Error(
          '"gitignore" is disabled, so it does not make sense to specify "committed"',
        );
      }
    }
  }

  /**
   * Implemented by derived classes and returns the contents of the file to
   * emit.
   * @param resolver Call `resolver.resolve(obj)` on any objects in order to
   * resolve token functions.
   * @returns the content to synthesize or undefined to skip the file
   */
  protected abstract synthesizeContent(resolver: IResolver): string | undefined;

  /**
   * Writes the file to the project's output directory
   */
  public synthesize() {
    const outdir = this.project.outdir;
    const filePath = path.join(outdir, this.path);
    const context = { project: this.project, file: this };
    const resolver: IResolver = {
      resolve: (obj, options) => resolve(obj, options, context),
    };
    const content = this.synthesizeContent(resolver);
    if (content !== undefined) {
      const leftover = findTokenLeftover(content);
      if (leftover !== undefined) {
        throw new Error(
          `Unresolved or broken token in ${this.path}: "...${leftover}...". ` +
            "A token was changed with a string method or math, or this file does not resolve tokens. " +
            "Use the deferred value's operations instead.",
        );
      }
    }
    if (content === undefined) {
      // remove file (if exists) and skip rest of synthesis
      rmSync(filePath, { force: true, recursive: true });
      return;
    }

    // check if the file was changed.
    const prev = tryReadFileSync(filePath);
    this._previousContent = prev;
    this._newContent = content;
    const prevReadonly = !isWritable(filePath);
    const successfulExecutableAssertion = assertExecutablePermissions(
      filePath,
      this.executable,
    );
    if (
      prev !== undefined &&
      content === prev &&
      prevReadonly === this.readonly &&
      successfulExecutableAssertion
    ) {
      this.project.logger.verbose(`no change in ${filePath}`);
      this._changed = false;
      return;
    }

    writeFile(filePath, content, {
      readonly: this.readonly,
      executable: this.executable,
    });

    this.checkForProjenMarker();

    this._changed = true;
  }

  /**
   * For debugging, check whether a file was incorrectly generated with
   * or without the projen marker. The projen marker does not *need* to be
   * included on projen-generated files, but it's recommended since it signals
   * that it probably should not be edited directly.
   */
  private checkForProjenMarker() {
    const filePath = path.join(this.project.outdir, this.path);
    const contents = tryReadFileSync(filePath);
    const containsMarker = contents?.includes(PROJEN_MARKER);
    if (this.marker && !containsMarker) {
      this.project.logger.debug(
        `note: expected ${this.path} to contain marker but found none.`,
      );
    } else if (!this.marker && containsMarker) {
      this.project.logger.debug(
        `note: expected ${this.path} to not contain marker but found one anyway.`,
      );
    }
  }

  /**
   * Indicates if the file has been changed during synthesis. This property is
   * only available in `postSynthesize()` hooks. If this is `undefined`, the
   * file has not been synthesized yet.
   */
  public get changed(): boolean | undefined {
    return this._changed;
  }

  /**
   * Returns a unified diff of the old and new file contents with context lines
   * and hunk headers. Only available after synthesis.
   *
   * This is an expensive operation and should only be used on non time-critical
   * code paths, like debug output.
   *
   * @param colorize Whether to colorize the diff output. @default false
   * @param contextLines Number of context lines around changes. @default 3
   * @returns the diff as an array of lines, or `undefined` if the file was
   * not changed or has not been synthesized yet.
   */
  public diff(colorize = false, contextLines = 3): string[] | undefined {
    if (!this._changed) {
      return undefined;
    }

    return unifiedDiff(
      this._previousContent ?? "",
      this._newContent ?? "",
      colorize,
      contextLines,
    );
  }
}

/**
 * API for resolving tokens when synthesizing file content.
 */
export interface IResolver {
  /**
   * Given a value (object/string/array/whatever, looks up any functions inside
   * the object and returns an object where all functions are called.
   * @param value The value to resolve
   * @package options Resolve options
   */
  resolve(value: any, options?: ResolveOptions): any;
}

/**
 * Resolve options.
 */
export interface ResolveOptions {
  /**
   * Omits empty arrays and objects.
   * @default false
   */
  readonly omitEmpty?: boolean;

  /**
   * Context arguments.
   * @default []
   */
  readonly args?: any[];
}

export interface IResolvable {
  /**
   * Resolves and returns content.
   */
  toJSON(): any;
}
