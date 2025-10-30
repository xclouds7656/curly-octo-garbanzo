/**
 * Creates a space-delimited className string from a list of values.
 * Falsy values are ignored which keeps the output compact.
 */
export function classNames(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}
