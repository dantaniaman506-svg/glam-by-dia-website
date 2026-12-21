import { afterEach, describe, expect, it, vi } from "vitest";

import {
  SUBMISSION_HEADERS,
  getSubmissionSheet,
  saveFormSubmission,
  submissionRow,
  type FormSubmission,
} from "@/lib/form-submission";

afterEach(() => {
  vi.unstubAllGlobals();
});

const examples: Array<{ submission: FormSubmission; headerCount: number }> = [
  {
    submission: {
      formType: "beauty",
      fullName: "Example Customer",
      email: "customer@example.invalid",
      phone: "+61400000000",
      phoneCountryCode: "AU",
      phoneCallingCode: "+61",
      service: "Makeup",
      agreedTerms: true,
      hasSkinConditions: false,
    },
    headerCount: SUBMISSION_HEADERS.beauty.length,
  },
  {
    submission: {
      formType: "class",
      fullName: "Example Customer",
      email: "customer@example.invalid",
      phone: "+61400000000",
      phoneCountryCode: "AU",
      phoneCallingCode: "+61",
      service: "Self-Makeup Class",
      skillsRequested: "Everyday looks",
      agreedTerms: true,
    },
    headerCount: SUBMISSION_HEADERS.class.length,
  },
  {
    submission: {
      formType: "message",
      fullName: "Example Customer",
      email: "customer@example.invalid",
      phone: "+61400000000",
      phoneCountryCode: "AU",
      phoneCallingCode: "+61",
      notes: "Example question",
      agreedTerms: true,
    },
    headerCount: SUBMISSION_HEADERS.message.length,
  },
];

describe("Google Sheets form submissions", () => {
  it.each(examples)(
    "maps $submission.formType into the matching tab columns",
    ({ submission, headerCount }) => {
      expect(submissionRow(submission, "2026-12-21T10:00:00.000Z")).toHaveLength(headerCount);
      expect(getSubmissionSheet(submission.formType)).toBeDefined();
    },
  );

  it("sends form submissions to the same-origin backend endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const submission = examples[0]!.submission;

    await saveFormSubmission(submission);

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/submissions",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      }),
    );
  });

  it("reports a failed save instead of silently losing the request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 502 })));

    await expect(saveFormSubmission(examples[0]!.submission)).rejects.toThrow(
      "We couldn't save your request.",
    );
  });
});
