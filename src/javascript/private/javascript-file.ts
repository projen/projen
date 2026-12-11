import type { IConstruct } from "constructs";
import type { TextFileOptions } from "../../textfile";
import { TextFile } from "../../textfile";

export class JavaScriptFile extends TextFile {
  constructor(
    scope: IConstruct,
    filePath: string,
    options: TextFileOptions = {},
  ) {
    super(scope, filePath, {
      ...options,
      marker: options.marker ?? true,
      markerCommentPrefix: options.markerCommentPrefix ?? "//",
    });
  }
}
