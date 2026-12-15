/**
 * `fetchpriority` for <img>, spelled so React 18 passes it through untouched.
 *
 * React 18 doesn't know the camelCase `fetchPriority` prop: it logs a warning
 * during the prerender and drops the attribute from the HTML. The lowercase
 * name goes through as a plain attribute, which is what browsers read.
 * Drop this helper and use `fetchPriority` directly after moving to React 19.
 */
export const fetchPriority = (value: 'high' | 'low' | 'auto') =>
  ({ fetchpriority: value }) as Record<string, string>;
