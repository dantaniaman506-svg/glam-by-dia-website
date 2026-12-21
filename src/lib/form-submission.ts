import type { BookingInput } from "@/lib/booking.types";

export type FormSubmission = BookingInput;
export type SheetCell = string | number | boolean;

export const SUBMISSION_SHEETS = {
  beauty: "Beauty Bookings",
  class: "Self-Makeup Classes",
  message: "Contact Enquiries",
} as const;

export const SUBMISSION_HEADERS = {
  beauty: [
    "Submitted At",
    "Form Type",
    "Customer Type",
    "Full Name",
    "Email",
    "Phone",
    "Phone Country",
    "Phone Calling Code",
    "Preferred Contact",
    "Service",
    "Preferred Date",
    "Preferred Time",
    "Location Preference",
    "Location Address",
    "Has Skin Conditions",
    "Skin Details",
    "Wants Additional People",
    "Additional People Count",
    "Special Notes",
    "Contact and Storage Consent",
    "Promotional Updates Consent",
  ],
  class: [
    "Submitted At",
    "Form Type",
    "Customer Type",
    "Full Name",
    "Email",
    "Phone",
    "Phone Country",
    "Phone Calling Code",
    "Preferred Contact",
    "Class Selected",
    "Preferred Date",
    "Preferred Time",
    "Location Preference",
    "Location Address",
    "Skills Requested",
    "Wants Additional People",
    "Additional People Count",
    "Special Notes",
    "Contact and Storage Consent",
    "Promotional Updates Consent",
  ],
  message: [
    "Submitted At",
    "Form Type",
    "Full Name",
    "Email",
    "Phone",
    "Phone Country",
    "Phone Calling Code",
    "Preferred Contact",
    "Message",
    "Contact and Storage Consent",
  ],
} as const;

const text = (value: string | undefined) => value ?? "";

function yesNo(value: boolean | undefined): string {
  if (value === true) return "Yes";
  if (value === false) return "No";
  return "";
}

export function getSubmissionSheet(formType: FormSubmission["formType"]): string {
  return SUBMISSION_SHEETS[formType];
}

export function submissionRow(submission: FormSubmission, submittedAt: string): SheetCell[] {
  if (submission.formType === "beauty") {
    return [
      submittedAt,
      "Beauty booking",
      text(submission.customerType),
      submission.fullName,
      submission.email,
      submission.phone,
      submission.phoneCountryCode,
      submission.phoneCallingCode,
      text(submission.contactMethod),
      text(submission.service),
      text(submission.preferredDate),
      text(submission.preferredTime),
      text(submission.locationPreference),
      text(submission.locationAddress),
      yesNo(submission.hasSkinConditions),
      text(submission.skinDetails),
      yesNo(submission.wantsAdditionalPeople),
      submission.additionalPeopleCount ?? "",
      text(submission.notes),
      yesNo(submission.agreedTerms),
      yesNo(submission.wantsPromotions),
    ];
  }

  if (submission.formType === "class") {
    return [
      submittedAt,
      "Self-makeup class",
      text(submission.customerType),
      submission.fullName,
      submission.email,
      submission.phone,
      submission.phoneCountryCode,
      submission.phoneCallingCode,
      text(submission.contactMethod),
      text(submission.service),
      text(submission.preferredDate),
      text(submission.preferredTime),
      text(submission.locationPreference),
      text(submission.locationAddress),
      text(submission.skillsRequested),
      yesNo(submission.wantsAdditionalPeople),
      submission.additionalPeopleCount ?? "",
      text(submission.notes),
      yesNo(submission.agreedTerms),
      yesNo(submission.wantsPromotions),
    ];
  }

  return [
    submittedAt,
    "Contact enquiry",
    submission.fullName,
    submission.email,
    submission.phone,
    submission.phoneCountryCode,
    submission.phoneCallingCode,
    text(submission.contactMethod),
    text(submission.notes),
    yesNo(submission.agreedTerms),
  ];
}

export async function saveFormSubmission(submission: FormSubmission): Promise<void> {
  let response: Response;

  try {
    response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
  } catch {
    throw new Error("We couldn't reach the form service.");
  }

  if (!response.ok) {
    throw new Error("We couldn't save your request.");
  }
}
