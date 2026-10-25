/** Public contribution channels; no credentials or write API are used by the app. */
export const CORRECTION_FORM_URL =
  "https://airtable.com/appri285d7CNF5mqc/pagbuVQAdt3s9mEaV/form";

/** Public source repository (moved from GitHub to GitLab in October 2026). */
export const REPO_URL = "https://gitlab.com/adenaufal/nafkah";

/** Feature ideas and bug reports; GitLab has no Discussions, so Issues fill that role. */
export const ISSUES_URL = `${REPO_URL}/-/issues`;

/** Link to a file on the repository's main branch, e.g. `docs/community-data.md`. */
export function repoFileUrl(path: string): string {
  return `${REPO_URL}/-/blob/main/${path}`;
}
