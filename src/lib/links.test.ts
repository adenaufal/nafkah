import { describe, expect, it } from "vitest";

import { CORRECTION_FORM_URL, ISSUES_URL, REPO_URL, repoFileUrl } from "./links";

describe("public contribution links", () => {
  it("keeps the correction form on the live Airtable page", () => {
    expect(CORRECTION_FORM_URL).toBe(
      "https://airtable.com/appri285d7CNF5mqc/pagbuVQAdt3s9mEaV/form",
    );
  });

  it("points the repository and issue links at GitLab", () => {
    expect(REPO_URL).toBe("https://gitlab.com/adenaufal/nafkah");
    expect(ISSUES_URL).toBe("https://gitlab.com/adenaufal/nafkah/-/issues");
  });

  it("builds GitLab file links on the main branch", () => {
    expect(repoFileUrl("docs/community-data.md")).toBe(
      "https://gitlab.com/adenaufal/nafkah/-/blob/main/docs/community-data.md",
    );
  });
});
