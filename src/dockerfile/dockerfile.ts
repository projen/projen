import type { IConstruct } from "constructs";
import type { DockerfileStageOptions } from "./stage";
import { DockerfileStage } from "./stage";
import type { FileBaseOptions, IResolver } from "../file";
import { FileBase } from "../file";

/**
 * Options for `Dockerfile`.
 */
export interface DockerfileOptions extends FileBaseOptions {
  /**
   * Dockerfile frontend image, rendered as the `# syntax=<syntax>` parser directive on the first line.
   * Needed for features of newer or labs frontends, such as `RUN --security`.
   *
   * @example "docker/dockerfile:1-labs"
   * @default - the frontend built into BuildKit
   */
  readonly syntax?: string;

  /**
   * Stages of the Dockerfile, in build order.
   *
   * @default []
   */
  readonly stages?: DockerfileStageOptions[];
}

/**
 * A Dockerfile with one or more build stages.
 */
export class Dockerfile extends FileBase {
  private readonly _stages: DockerfileStage[] = [];
  private readonly syntax?: string;

  /**
   * @param scope The parent construct
   * @param filePath Path of the Dockerfile, relative to the project
   * @param options Options
   */
  constructor(
    scope: IConstruct,
    filePath: string,
    options: DockerfileOptions = {},
  ) {
    super(scope, filePath, options);
    this.syntax = options.syntax;
    for (const stage of options.stages ?? []) {
      this.addStage(stage);
    }
  }

  /**
   * Adds a build stage. Stages are rendered in the order they are added.
   *
   * @returns The new stage
   */
  public addStage(options: DockerfileStageOptions): DockerfileStage {
    return new DockerfileStage(this, options);
  }

  /**
   * Finds a stage by its `id`, or by its position when given a number.
   *
   * @param id The stage `id`, or the zero-based index of the stage
   * @returns The stage, or `undefined` if there is none
   */
  public tryFindStage(id: string | number): DockerfileStage | undefined {
    if (typeof id === "number") {
      return this._stages[id];
    }
    return this._stages.find((s) => s.id === id);
  }

  protected synthesizeContent(resolver: IResolver): string | undefined {
    const lines: string[] = [];
    if (this.syntax !== undefined) {
      lines.push(`# syntax=${this.syntax}`);
    }
    if (this.marker) {
      lines.push(`# ${this.marker}`);
    }
    for (const stage of this._stages) {
      lines.push(...stage._render(), "");
    }
    return resolver.resolve(lines).join("\n");
  }

  /**
   * @internal
   */
  public _registerStage(stage: DockerfileStage) {
    if (stage.id !== undefined && this.tryFindStage(stage.id)) {
      throw new Error(
        `A stage with id '${stage.id}' already exists in ${this.path}. Use a unique 'id' for each stage.`,
      );
    }
    this._stages.push(stage);
  }

  /**
   * Throws unless `index` refers to a stage before `stage`.
   *
   * @internal
   */
  public _checkStageIndex(stage: DockerfileStage, index: number) {
    const earlier = this._stages.indexOf(stage);
    if (!Number.isInteger(index) || index < 0 || index >= earlier) {
      const range = earlier === 0 ? "there is none" : `0 to ${earlier - 1}`;
      throw new Error(
        `'from: ${index}' does not refer to an earlier stage in ${this.path}. ` +
          `Set 'from' to the index of an earlier stage (${range}), a stage 'id' or an image name.`,
      );
    }
  }
}
