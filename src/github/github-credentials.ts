import * as Case from "case";
import { ActionRefs } from "./actions.const";
import type { JobStep, AppPermissions } from "./workflows-model";

/**
 * Options for `GithubCredentials.fromPersonalAccessToken`
 */
export interface GithubCredentialsPersonalAccessTokenOptions {
  /**
   * The name of the secret that holds the GitHub personal access token.
   *
   * @default "PROJEN_GITHUB_TOKEN"
   */
  readonly secret?: string;

  /**
   * The GitHub Actions environment the secrets is added to.
   *
   * This can be used to add explicit approval steps to access the secret.
   *
   * @default - no environment used
   */
  readonly environment?: string;
}

/**
 * Options for `GithubCredentials.fromApp`
 */
export interface GithubCredentialsAppOptions {
  /**
   * The secret containing the GitHub App ID
   *
   * When `clientIdSecret` is also set, this is used only as a fallback while
   * that secret is empty. When only this is set, it is passed as `client-id`
   * and the workflow logs a warning to set `clientIdSecret`.
   *
   * @default - "PROJEN_APP_ID", unless `clientIdSecret` is set
   * @deprecated `actions/create-github-app-token` has deprecated the App ID in
   * favor of the Client ID. Add the App's Client ID as a secret and use
   * `clientIdSecret` instead.
   */
  readonly appIdSecret?: string;

  /**
   * The secret containing the GitHub App's Client ID
   *
   * The token step passes it as `client-id`. The Client ID is shown on the
   * App's settings page (e.g. `Iv23li...`) and is a different value from the
   * App ID.
   *
   * When neither this nor `appIdSecret` is set, the default secret names are
   * used, and the App ID is passed in its place while the Client ID secret is
   * empty, with a warning, so a repo switches to the Client ID as soon as the
   * secret is added. When both are set, the same fallback applies to the
   * names given. When only this is set, there is no fallback.
   *
   * @default - "PROJEN_APP_CLIENT_ID", unless `appIdSecret` is set
   */
  readonly clientIdSecret?: string;

  /**
   * The secret containing the GitHub App private key
   *
   * Escaped newlines (\\n) will be automatically replaced with actual newlines.
   *
   * @default "PROJEN_APP_PRIVATE_KEY"
   */
  readonly privateKeySecret?: string;

  /**
   * The owner of the GitHub App installation
   *
   * @default - if empty, defaults to the current repository owner
   */
  readonly owner?: string;

  /**
   * List of repositories to grant access to
   *
   * @default - if owner is set and repositories is empty, access will be scoped to all repositories in the provided repository owner's installation.
   * If owner and repositories are empty, access will be scoped to only the current repository.
   */
  readonly repositories?: string[];

  /**
   * The permissions granted to the token.
   *
   * @default - all permissions granted to the app
   */
  readonly permissions?: AppPermissions;

  /**
   * The GitHub Actions environment the secrets are added to.
   *
   * This can be used to add explicit approval steps to access the secrets.
   *
   * @default - no environment used
   */
  readonly environment?: string;
}

/**
 * Represents a method of providing GitHub API access for projen workflows.
 */
export class GithubCredentials {
  /**
   * Provide API access through a GitHub personal access token.
   *
   * The token must be added as a secret to the GitHub repo, and the name of the
   * secret can be specified here.
   *
   * @see https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token
   * @default - a secret named "PROJEN_GITHUB_TOKEN"
   */
  public static fromPersonalAccessToken(
    options: GithubCredentialsPersonalAccessTokenOptions = {},
  ) {
    return new GithubCredentials({
      setupSteps: [],
      tokenRef: `\${{ secrets.${options.secret ?? "PROJEN_GITHUB_TOKEN"} }}`,
      environment: options.environment,
    });
  }

  /**
   * Provide API access through a GitHub App.
   *
   * The GitHub App must be installed on the GitHub repo, and its Client ID and
   * a private key must be added as secrets to the repo. Until the Client ID
   * secret is added, the App ID secret is used in its place. The name of the
   * secrets can be specified here.
   *
   * @see https://docs.github.com/en/developers/apps/building-github-apps/creating-a-github-app
   * @see https://projen.io/docs/integrations/github/#github-app
   * @default - client id stored in "PROJEN_APP_CLIENT_ID" (falling back to the app id stored in "PROJEN_APP_ID") and private key stored in "PROJEN_APP_PRIVATE_KEY" with all permissions attached to the app
   */
  public static fromApp(options: GithubCredentialsAppOptions = {}) {
    // The default names are a pair for one App. A name the user set is never
    // paired with the other default, which may belong to a different App.
    const customised =
      options.clientIdSecret !== undefined || options.appIdSecret !== undefined;
    const clientIdSecret = customised
      ? options.clientIdSecret
      : "PROJEN_APP_CLIENT_ID";
    const appIdSecret = customised ? options.appIdSecret : "PROJEN_APP_ID";
    const privateKeySecret =
      options.privateKeySecret ?? "PROJEN_APP_PRIVATE_KEY";

    // a secret that is not set evaluates to an empty string, so with both
    // names this uses the App ID until the Client ID secret is added
    const clientIdRef = [clientIdSecret, appIdSecret]
      .filter((name): name is string => name !== undefined)
      .map((name) => `secrets.${name}`)
      .join(" || ");

    const setupSteps: JobStep[] = [];
    if (clientIdSecret && appIdSecret) {
      setupSteps.push({
        name: "Check GitHub App credentials",
        env: {
          // secrets cannot be used in a step's `if`, so the check reads them
          // through the environment
          HAS_CLIENT_ID: `\${{ secrets.${clientIdSecret} != '' }}`,
        },
        shell: "bash",
        run: `[ "$HAS_CLIENT_ID" = "true" ] || echo "::warning title=GitHub App ID is deprecated::Add the App Client ID as the ${clientIdSecret} secret."`,
      });
    } else if (appIdSecret) {
      setupSteps.push({
        name: "Check GitHub App credentials",
        shell: "bash",
        run: `echo "::warning title=GitHub App ID is deprecated::Set clientIdSecret in GithubCredentials.fromApp() and add the App Client ID as that secret, in place of ${appIdSecret}."`,
      });
    }

    const actionConfig: Record<string, string> = {
      "client-id": `\${{ ${clientIdRef} }}`,
      "private-key": `\${{ secrets.${privateKeySecret} }}`,
    };

    if (options.owner) {
      actionConfig.owner = options.owner;
    }
    if (options.repositories) {
      actionConfig.repositories = options.repositories.join(",");
    }

    const permissions = Object.entries(options.permissions ?? {}).reduce<
      Record<string, string>
    >((map, [name, val]) => {
      map[`permission-${Case.kebab(name)}`] = val;
      return map;
    }, {});

    return new GithubCredentials({
      setupSteps: [
        ...setupSteps,
        {
          name: "Generate token",
          id: "generate_token",
          uses: ActionRefs.ACTIONS_CREATE_GITHUB_APP_TOKEN,
          with: {
            ...actionConfig,
            ...permissions,
          },
        },
      ],
      tokenRef: "${{ steps.generate_token.outputs.token }}",
      environment: options.environment,
    });
  }

  private constructor(private readonly options: GithubCredentialsOptions) {}

  /**
   * Setup steps to obtain GitHub credentials.
   */
  public get setupSteps(): JobStep[] {
    return [...this.options.setupSteps];
  }

  /**
   * The value to use in a workflow when a GitHub token is expected. This
   * typically looks like "${{ some.path.to.a.value }}".
   */
  public get tokenRef(): string {
    return this.options.tokenRef;
  }

  /**
   * The GitHub Actions environment the credentials have been added to.
   */
  public get environment(): string | undefined {
    return this.options.environment;
  }
}

interface GithubCredentialsOptions {
  readonly setupSteps: JobStep[];
  readonly tokenRef: string;
  readonly environment?: string;
}
