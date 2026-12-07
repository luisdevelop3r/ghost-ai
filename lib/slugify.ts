/**
 * Builds a URL-safe slug from a project name: accents removed, lowercase,
 * each run of other characters becomes one hyphen, edge hyphens trimmed.
 * Returns an empty string when nothing usable is left (for example "!!!").
 * shortcut: letters outside Latin script are dropped, upgrade when other scripts are needed.
 */
export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
