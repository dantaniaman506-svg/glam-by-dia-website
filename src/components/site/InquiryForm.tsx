import { useEffect, useRef, useState, type FormEvent } from "react";
import type { CountryCode } from "libphonenumber-js";
import type { BookingInput } from "@/lib/booking.types";
import { submitForm } from "@/lib/submit-form";
import { InternationalPhoneInput } from "@/components/site/InternationalPhoneInput";
import { DEFAULT_PHONE_COUNTRY, getPhoneDetails } from "@/lib/phone";
import { playBridalChime } from "@/lib/bridal-chime";

const inputClass = "field-input";

export function InquiryForm() {
  const [form, setForm] = useState<Partial<BookingInput>>({
    formType: "message",
    phoneCountryCode: DEFAULT_PHONE_COUNTRY,
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const submissionInProgress = useRef(false);
  const successMessageRef = useRef<HTMLDivElement>(null);

  const update = (values: Partial<BookingInput>) =>
    setForm((current) => ({ ...current, ...values }));

  useEffect(() => {
    if (!isSubmitted) return;

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    successMessageRef.current?.scrollIntoView?.({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
    successMessageRef.current?.focus({ preventScroll: true });
  }, [isSubmitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;
    setError("");
    if (
      !form.fullName?.trim() ||
      !form.phone?.trim() ||
      !form.email?.trim() ||
      !form.notes?.trim()
    ) {
      setError("Please add your name, phone, email and message.");
      return;
    }
    const phoneDetails = getPhoneDetails(
      form.phone,
      form.phoneCountryCode ?? DEFAULT_PHONE_COUNTRY,
    );
    if (!phoneDetails) {
      setError("Please enter a valid phone number for your selected country.");
      return;
    }
    if (!form.agreedTerms) {
      setError("Please confirm that you agree to be contacted.");
      return;
    }
    submissionInProgress.current = true;
    setIsSubmitting(true);
    void submitForm("New Contact Message - Glam by Dia", {
      "Full Name": form.fullName,
      Phone: phoneDetails.phone,
      email: form.email,
      "Preferred Contact Method": form.contactMethod ?? "",
      Message: form.notes,
      "Agrees to Be Contacted": form.agreedTerms ?? false,
    })
      .then((success) => {
        if (success) {
          playBridalChime();
          setForm({ formType: "message", phoneCountryCode: DEFAULT_PHONE_COUNTRY });
          setIsSubmitted(true);
        } else {
          setError("Something went wrong. Please try again.");
        }
      })
      .finally(() => {
        submissionInProgress.current = false;
        setIsSubmitting(false);
      });
  }

  if (isSubmitted) {
    return (
      <div
        ref={successMessageRef}
        tabIndex={-1}
        className="glass-panel animate-in fade-in-0 slide-in-from-bottom-2 px-6 py-10 text-center duration-500 motion-reduce:animate-none sm:px-9"
        role="status"
        aria-live="polite"
      >
        <h3 className="heading-display text-2xl">Thank you for choosing Glam by Dia!</h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          Your enquiry or booking request has been successfully received. We appreciate your
          interest and will be in touch with you as soon as possible to assist you further.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80">
          For faster assistance or any urgent enquiries, please feel free to contact us directly on{" "}
          <a
            className="font-medium text-primary underline underline-offset-4"
            href="tel:0478666466"
          >
            0478 666 466
          </a>{" "}
          or via{" "}
          <a
            className="font-medium text-primary underline underline-offset-4"
            href="mailto:glambydia.hmua@gmail.com"
          >
            email
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-4 p-5 sm:p-8">
      <div>
        <label className="field-label" htmlFor="inquiry-name">
          Your name *
        </label>
        <input
          id="inquiry-name"
          className={inputClass}
          autoComplete="name"
          value={form.fullName ?? ""}
          onChange={(event) => update({ fullName: event.target.value })}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="inquiry-phone">
            Phone *
          </label>
          <InternationalPhoneInput
            id="inquiry-phone"
            countryCode={form.phoneCountryCode ?? DEFAULT_PHONE_COUNTRY}
            value={form.phone ?? ""}
            onCountryChange={(phoneCountryCode: CountryCode) => update({ phoneCountryCode })}
            onValueChange={(phone) => update({ phone })}
          />
        </div>
        <div>
          <label className="field-label" htmlFor="inquiry-email">
            Email *
          </label>
          <input
            id="inquiry-email"
            className={inputClass}
            type="email"
            autoComplete="email"
            value={form.email ?? ""}
            onChange={(event) => update({ email: event.target.value })}
          />
        </div>
      </div>
      <div>
        <span className="field-label">Best way to reach you?</span>
        <div className="flex flex-wrap gap-2">
          {(["Phone", "Email"] as const).map((method) => (
            <button
              key={method}
              type="button"
              data-checked={form.contactMethod === method}
              className="choice-pill"
              onClick={() => update({ contactMethod: method })}
            >
              {method === "Phone" ? "Phone call" : "Email"}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="inquiry-message">
          How can we help? *
        </label>
        <textarea
          id="inquiry-message"
          className="field-textarea"
          rows={5}
          value={form.notes ?? ""}
          onChange={(event) => update({ notes: event.target.value })}
        />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-foreground/85">
        <input
          type="checkbox"
          className="mt-0.5 h-4.5 w-4.5 accent-[var(--color-primary)]"
          checked={form.agreedTerms ?? false}
          onChange={(event) => update({ agreedTerms: event.target.checked })}
        />
        <span>I agree to be contacted about my message.</span>
      </label>
      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={isSubmitting} className="btn-primary min-h-11 w-full">
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
      <p className="text-center text-xs text-muted-foreground">
        Your information is used to respond to your enquiry.
      </p>
    </form>
  );
}
