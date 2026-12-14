import type { IConstruct } from "constructs";
import type { FileBaseOptions, IResolver } from "./file";
import { FileBase } from "./file";

/**
 * Options for `TextFile`.
 */
export interface TextFileOptions extends FileBaseOptions {
  /**
   * The contents of the text file. You can use `addLine()` to append lines.
   *
   * @default [] empty file
   */
  readonly lines?: string[];

  /**
   * Prepend the projen marker using `markerCommentPrefix`.
   *
   * The marker is omitted when this is false or the project is ejected.
   *
   * @default false
   */
  readonly marker?: boolean;

  /**
   * Single-line comment prefix for the projen marker.
   *
   * Choose a prefix that matches the file format, such as `#` or `//`. A space
   * is added between the prefix and the marker; an empty string writes the bare
   * marker. Only used when `marker` is true and the project is not ejected.
   *
   * @default "#"
   * @example "//"
   */
  readonly markerCommentPrefix?: string;
}

/**
 * A text file.
 */
export class TextFile extends FileBase {
  private readonly lines: string[];
  private readonly markerCommentPrefix: string;

  /**
   * Defines a text file.
   *
   * @param project The project
   * @param filePath File path
   * @param options Options
   */
  constructor(
    scope: IConstruct,
    filePath: string,
    options: TextFileOptions = {},
  ) {
    super(scope, filePath, { ...options, marker: options.marker ?? false });

    this.lines = [...(options.lines ?? [])];
    this.markerCommentPrefix = options.markerCommentPrefix ?? "#";
  }

  /**
   * Adds a line to the text file.
   * @param line the line to add (can use tokens)
   */
  public addLine(line: string) {
    this.lines.push(line);
  }

  protected synthesizeContent(resolver: IResolver): string | undefined {
    const lines: string[] = resolver.resolve(this.lines);
    const marker = this.marker;
    if (marker) {
      const markerLine = this.markerCommentPrefix
        ? `${this.markerCommentPrefix} ${marker}`
        : marker;
      return [markerLine, ...lines].join("\n");
    }
    return lines.join("\n");
  }
}
