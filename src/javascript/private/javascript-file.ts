import type { IConstruct } from "constructs";
import type { IResolver } from "../../file";
import type { TextFileOptions } from "../../textfile";
import { TextFile } from "../../textfile";

export class JavaScriptFile extends TextFile {
  constructor(
    scope: IConstruct,
    filePath: string,
    options: TextFileOptions = {},
  ) {
    super(scope, filePath, { ...options, marker: options.marker ?? true });
  }

  protected override synthesizeContent(resolver: IResolver) {
    const content = super.synthesizeContent(resolver);
    const marker = this.marker;
    if (marker && content !== undefined) {
      return `// ${marker}\n${content}`;
    }
    return content;
  }
}
