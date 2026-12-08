/**
 * Renders an array in exec form (a JSON array) and a string in shell form.
 */
export function shellOrExec(args: string | string[]): string {
  return typeof args === "string" ? args : JSON.stringify(args);
}

/**
 * Renders key-value arguments. Record values are JSON-quoted.
 */
export function keyValues(
  args: string | string[] | Record<string, string | number>,
): string {
  if (typeof args === "string") {
    return args;
  }
  if (Array.isArray(args)) {
    return args.join(" ");
  }
  return Object.entries(args)
    .map(([key, value]) => `${key}=${JSON.stringify(value)}`)
    .join(" ");
}

/**
 * Renders the arguments of a `COPY` or `ADD` instruction.
 * Several sources use the JSON array form.
 */
export function sourcesAndDest(
  flags: string[],
  src: string | string[],
  dest: string,
): string {
  const paths = Array.isArray(src)
    ? [JSON.stringify([...src, dest])]
    : [src, dest];
  return [...flags, ...paths].join(" ");
}

/**
 * Renders `--name=value`, or nothing when the value is undefined.
 */
export function flag(name: string, value?: string | number): string[] {
  return value === undefined ? [] : [`--${name}=${value}`];
}
