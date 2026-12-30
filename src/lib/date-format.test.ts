import { describe, expect, it } from "vitest";

import { formatDateForEmail } from "./date-format";

describe("formatDateForEmail", () => {
  it("formats an ISO date as day/month/year", () => {
    expect(formatDateForEmail("2027-02-01")).toBe("01/02/2027");
    expect(formatDateForEmail("2026-12-30")).toBe("30/12/2026");
  });

  it("returns an empty value without throwing when no date was selected", () => {
    expect(formatDateForEmail("")).toBe("");
    expect(formatDateForEmail(undefined)).toBe("");
  });
});
