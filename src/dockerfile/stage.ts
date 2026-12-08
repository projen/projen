import type { Dockerfile } from "./dockerfile";
import { flag, keyValues, shellOrExec, sourcesAndDest } from "./private/format";

/**
 * A raw Dockerfile instruction.
 */
export interface DockerfileInstruction {
  /**
   * The instruction keyword, for example `RUN` or `COPY`.
   */
  readonly command: string;

  /**
   * Everything after the keyword, written as given.
   */
  readonly arguments: string;
}

/**
 * Options for a Dockerfile build stage.
 */
export interface DockerfileStageOptions {
  /**
   * The base image of the stage, or the `id` of an earlier stage.
   *
   * @example "node:22-slim"
   */
  readonly fromImage: string;

  /**
   * Name of the stage, rendered as `FROM <image> AS <id>`.
   * Later stages can refer to it in `copy({ from })`.
   *
   * @default - the stage is only referenced by its index
   */
  readonly id?: string;

  /**
   * Platform of the base image, rendered as `--platform=<platform>`.
   *
   * @example "linux/amd64"
   * @default - the platform of the build
   */
  readonly platform?: string;

  /**
   * Instructions to start the stage with.
   *
   * @default []
   */
  readonly instructions?: DockerfileInstruction[];
}

/**
 * Network mode of a `RUN` instruction.
 */
export enum DockerfileRunNetwork {
  /** Run in the default network. */
  DEFAULT = "default",
  /** Run with no network access. */
  NONE = "none",
  /** Run in the host's network. */
  HOST = "host",
}

/**
 * Security mode of a `RUN` instruction.
 */
export enum DockerfileRunSecurity {
  /**
   * Run without sandboxing. Requires the `security.insecure` entitlement
   * and a labs frontend, see `DockerfileOptions.syntax`.
   */
  INSECURE = "insecure",
  /** Run in the default sandbox. */
  SANDBOX = "sandbox",
}

/**
 * Options for a `RUN` instruction.
 */
export interface DockerfileRunOptions {
  /**
   * The command. A string uses the shell form and is written as given.
   * An array uses the exec form.
   */
  readonly command: string | string[];

  /**
   * Values for `--mount` flags.
   *
   * @example ["type=cache,target=/root/.npm"]
   * @default - no mounts
   */
  readonly mounts?: string[];

  /**
   * Value for the `--network` flag.
   *
   * @default - not set
   */
  readonly network?: DockerfileRunNetwork;

  /**
   * Value for the `--security` flag.
   *
   * @default - not set
   */
  readonly security?: DockerfileRunSecurity;
}

/**
 * Options shared by `COPY` and `ADD`.
 */
interface AddCopyOptions {
  /**
   * Source path or paths. Several sources use the JSON array form.
   */
  readonly src: string | string[];

  /**
   * Destination path.
   */
  readonly dest: string;

  /**
   * Value for the `--chown` flag, as `<user>[:<group>]`.
   *
   * @default - not set
   */
  readonly chown?: string;

  /**
   * Value for the `--chmod` flag, for example `755`.
   *
   * @default - not set
   */
  readonly chmod?: string;

  /**
   * Adds the `--link` flag.
   *
   * @default false
   */
  readonly link?: boolean;
}

/**
 * Options for a `COPY` instruction.
 */
export interface DockerfileCopyOptions extends AddCopyOptions {
  /**
   * Value for the `--from` flag: a stage `id`, an image or build context name,
   * or the index of an earlier stage.
   *
   * @default - copy from the build context
   */
  readonly from?: string | number;
}

/**
 * Options for an `ADD` instruction.
 */
export interface DockerfileAddOptions extends AddCopyOptions {
  /**
   * Adds the `--keep-git-dir` flag, to keep `.git` when `src` is a Git repository.
   *
   * @default false
   */
  readonly keepGitDir?: boolean;

  /**
   * Value for the `--checksum` flag, as `sha256:<hash>`.
   *
   * @default - not set
   */
  readonly checksum?: string;
}

/**
 * Options for a `HEALTHCHECK` instruction.
 */
export interface DockerfileHealthcheckOptions {
  /**
   * The check command. A string uses the shell form and an array the exec form.
   * Required unless `disable` is `true`.
   *
   * @default - none
   */
  readonly command?: string | string[];

  /**
   * Value for the `--interval` flag, for example `30s`.
   *
   * @default - not set
   */
  readonly interval?: string;

  /**
   * Value for the `--timeout` flag, for example `5s`.
   *
   * @default - not set
   */
  readonly timeout?: string;

  /**
   * Value for the `--retries` flag.
   *
   * @default - not set
   */
  readonly retries?: number;

  /**
   * Value for the `--start-period` flag, for example `40s`.
   *
   * @default - not set
   */
  readonly startPeriod?: string;

  /**
   * Value for the `--start-interval` flag, for example `5s`.
   *
   * @default - not set
   */
  readonly startInterval?: string;

  /**
   * Renders `HEALTHCHECK NONE`, disabling a healthcheck inherited from the base image.
   *
   * @default false
   */
  readonly disable?: boolean;
}

/**
 * A build stage of a `Dockerfile`. Create it with `Dockerfile.addStage()`.
 */
export class DockerfileStage {
  /**
   * The name of the stage.
   */
  public readonly id?: string;

  private readonly fromImage: string;
  private readonly platform?: string;
  private readonly instructions: DockerfileInstruction[];
  private readonly dockerfile: Dockerfile;

  /**
   * Adds a new stage to the end of `dockerfile`. Same as `dockerfile.addStage(options)`.
   *
   * @param dockerfile The Dockerfile the stage belongs to
   * @param options Options
   */
  constructor(dockerfile: Dockerfile, options: DockerfileStageOptions) {
    this.id = options.id;
    this.fromImage = options.fromImage;
    this.platform = options.platform;
    this.instructions = [...(options.instructions ?? [])];
    this.dockerfile = dockerfile;
    dockerfile._registerStage(this);
  }

  /**
   * Adds a `RUN` instruction.
   *
   * @example
   * stage.run({ command: "npm ci", mounts: ["type=cache,target=/root/.npm"] });
   * // RUN --mount=type=cache,target=/root/.npm npm ci
   */
  public run(options: DockerfileRunOptions): DockerfileStage {
    const flags = (options.mounts ?? []).map((mount) => `--mount=${mount}`);
    flags.push(...flag("network", options.network));
    flags.push(...flag("security", options.security));
    return this.push("RUN", [...flags, shellOrExec(options.command)].join(" "));
  }

  /**
   * Adds a `COPY` instruction.
   *
   * @example
   * stage.copy({ from: "builder", src: "dist", dest: "/app/", chown: "node:node" });
   * // COPY --chown=node:node --from=builder dist /app/
   */
  public copy(options: DockerfileCopyOptions): DockerfileStage {
    if (typeof options.from === "number") {
      this.dockerfile._checkStageIndex(this, options.from);
    }
    const flags = [
      ...flag("chown", options.chown),
      ...flag("chmod", options.chmod),
      ...flag("from", options.from),
      ...(options.link ? ["--link"] : []),
    ];
    return this.push("COPY", sourcesAndDest(flags, options.src, options.dest));
  }

  /**
   * Adds an `ADD` instruction.
   *
   * @example
   * stage.add({ src: "https://example.com/app.tar.gz", dest: "/app/", checksum: "sha256:..." });
   * // ADD --checksum=sha256:... https://example.com/app.tar.gz /app/
   */
  public add(options: DockerfileAddOptions): DockerfileStage {
    const flags = [
      ...(options.keepGitDir ? ["--keep-git-dir"] : []),
      ...flag("checksum", options.checksum),
      ...flag("chown", options.chown),
      ...flag("chmod", options.chmod),
      ...(options.link ? ["--link"] : []),
    ];
    return this.push("ADD", sourcesAndDest(flags, options.src, options.dest));
  }

  /**
   * Adds an `ENV` instruction. Record values are written as JSON strings.
   *
   * @param args `KEY=value` pairs, or a record of names and values
   */
  public env(
    args: string | string[] | Record<string, string | number>,
  ): DockerfileStage {
    return this.push("ENV", keyValues(args));
  }

  /**
   * Adds an `ARG` instruction.
   *
   * @param args Argument names, each optionally with a default as `name=value`
   */
  public arg(args: string | string[]): DockerfileStage {
    return this.push("ARG", keyValues(args));
  }

  /**
   * Adds a `LABEL` instruction. Record values are written as JSON strings.
   *
   * @param args `key=value` pairs, or a record of keys and values
   */
  public label(
    args: string | string[] | Record<string, string | number>,
  ): DockerfileStage {
    return this.push("LABEL", keyValues(args));
  }

  /**
   * Adds a `HEALTHCHECK` instruction.
   *
   * @example
   * stage.healthcheck({ command: ["curl", "-f", "http://localhost/"], interval: "30s" });
   * // HEALTHCHECK --interval=30s CMD ["curl","-f","http://localhost/"]
   */
  public healthcheck(options: DockerfileHealthcheckOptions): DockerfileStage {
    const flags = [
      ...flag("interval", options.interval),
      ...flag("timeout", options.timeout),
      ...flag("retries", options.retries),
      ...flag("start-period", options.startPeriod),
      ...flag("start-interval", options.startInterval),
    ];

    if (options.disable) {
      if (options.command !== undefined) {
        throw new Error(
          "Only one of 'disable' or 'command' may be specified, not both.",
        );
      }
      if (flags.length > 0) {
        throw new Error(
          "Remove 'interval', 'timeout', 'retries', 'startPeriod' and 'startInterval' when 'disable' is true.",
        );
      }
      return this.push("HEALTHCHECK", "NONE");
    }

    const command = options.command;
    if (
      command === undefined ||
      (typeof command === "string"
        ? command.trim() === ""
        : command.every((part) => part.trim() === ""))
    ) {
      throw new Error(
        "Set 'command' to a non-empty string or array, or set 'disable: true'.",
      );
    }

    return this.push(
      "HEALTHCHECK",
      [...flags, `CMD ${shellOrExec(command)}`].join(" "),
    );
  }

  /**
   * Adds a `SHELL` instruction.
   *
   * @param args The shell executable followed by its arguments
   */
  public shell(args: string[]): DockerfileStage {
    return this.push("SHELL", shellOrExec(args));
  }

  /**
   * Adds a `VOLUME` instruction. Several paths use the JSON array form.
   */
  public volume(mountpoints: string | string[]): DockerfileStage {
    return this.push("VOLUME", shellOrExec(mountpoints));
  }

  /**
   * Adds a `WORKDIR` instruction.
   */
  public workdir(path: string): DockerfileStage {
    return this.push("WORKDIR", path);
  }

  /**
   * Adds a `USER` instruction.
   *
   * @param user `<user>[:<group>]` or `<uid>[:<gid>]`
   */
  public user(user: string): DockerfileStage {
    return this.push("USER", user);
  }

  /**
   * Adds a `STOPSIGNAL` instruction.
   *
   * @param signal A signal name such as `SIGTERM`, or its number
   */
  public stopsignal(signal: string | number): DockerfileStage {
    return this.push("STOPSIGNAL", `${signal}`);
  }

  /**
   * Adds a `CMD` instruction. A string uses the shell form and an array the exec form.
   */
  public cmd(args: string | string[]): DockerfileStage {
    return this.push("CMD", shellOrExec(args));
  }

  /**
   * Adds an `ENTRYPOINT` instruction. A string uses the shell form and an array the exec form.
   */
  public entrypoint(args: string | string[]): DockerfileStage {
    return this.push("ENTRYPOINT", shellOrExec(args));
  }

  /**
   * Adds an `EXPOSE` instruction.
   *
   * @param ports Ports, each optionally with a protocol, for example `8080` or `"53/udp"`
   */
  public expose(
    ports: number | string | Array<number | string>,
  ): DockerfileStage {
    return this.push(
      "EXPOSE",
      (Array.isArray(ports) ? ports : [ports]).join(" "),
    );
  }

  /**
   * Adds a comment. Each line of `comment` becomes a comment line.
   */
  public comment(comment: string): DockerfileStage {
    for (const line of comment.split("\n")) {
      this.push("#", line);
    }
    return this;
  }

  /**
   * Adds an instruction as given, for instructions this class has no method for.
   */
  public instruction(instruction: DockerfileInstruction): DockerfileStage {
    this.instructions.push(instruction);
    return this;
  }

  /**
   * Renders the stage as Dockerfile lines.
   *
   * @internal
   */
  public _render(): string[] {
    const from = [
      ...flag("platform", this.platform),
      this.fromImage,
      ...(this.id !== undefined ? [`AS ${this.id}`] : []),
    ];
    return [
      `FROM ${from.join(" ")}`,
      ...this.instructions.map((i) => `${i.command} ${i.arguments}`),
    ];
  }

  private push(command: string, args: string): DockerfileStage {
    this.instructions.push({ command, arguments: args });
    return this;
  }
}
