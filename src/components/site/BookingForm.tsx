import { useEffect, useRef, useState } from "react";
import { format, isValid, parseISO } from "date-fns";
import { CalendarDays } from "lucide-react";
import type { BookingInput } from "@/lib/booking.types";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { submitForm } from "@/lib/submit-form";
import { HeartIcon } from "@/components/site/icons";
import { InternationalPhoneInput } from "@/components/site/InternationalPhoneInput";
import { playBridalChime } from "@/lib/bridal-chime";
import { formatDateForEmail } from "@/lib/date-format";
import { SITE } from "@/lib/site";
import { DEFAULT_PHONE_COUNTRY, getPhoneDetails } from "@/lib/phone";

type Pill = { value: string; label: string };

export type BookingFormConfig = {
  formType: "beauty" | "class";
  services: string[];
  customerTypes?: Pill[];
  skinQuestion?: boolean;
  skillsQuestion?: string;
  askAdditionalPeople?: boolean;
};

const CONTACT_METHODS: Pill[] = [
  { value: "Phone", label: "Phone call" },
  { value: "Email", label: "Email" },
];

const LOCATIONS: Pill[] = [
  { value: "Mobile", label: "Mobile — at my location" },
  { value: "Studio", label: "Studio in Clayton South" },
];

const inputCls = "field-input";
const labelCls = "field-label";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

function Pills({
  options,
  value,
  onChange,
}: {
  options: readonly Pill[];
  value: string | undefined;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          data-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className="choice-pill"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function BookingForm({
  config,
  selectedService,
  onServiceChange,
}: {
  config: BookingFormConfig;
  selectedService?: string | undefined;
  onServiceChange?: (service: string) => void;
}) {
  const [state, setState] = useState<Partial<BookingInput>>(() =>
    selectedService
      ? { service: selectedService, phoneCountryCode: DEFAULT_PHONE_COUNTRY }
      : { phoneCountryCode: DEFAULT_PHONE_COUNTRY },
  );
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const submissionInProgress = useRef(false);
  const successMessageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedService && config.services.includes(selectedService)) {
      setState((current) => ({ ...current, service: selectedService }));
    }
  }, [config.services, selectedService]);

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

  const set = (patch: Partial<BookingInput>) => setState((s) => ({ ...s, ...patch }));
  const isClassForm = config.formType === "class";
  const parsedPreferredDate = state.preferredDate ? parseISO(state.preferredDate) : undefined;
  const selectedDate =
    parsedPreferredDate && isValid(parsedPreferredDate) ? parsedPreferredDate : undefined;

  const fullNameField = (
    <Field label="Full name *">
      <input
        className={inputCls}
        placeholder="Your name"
        value={state.fullName ?? ""}
        onChange={(e) => set({ fullName: e.target.value })}
      />
    </Field>
  );
  const phoneField = (
    <Field label="Phone *">
      <InternationalPhoneInput
        id="booking-phone"
        countryCode={state.phoneCountryCode ?? DEFAULT_PHONE_COUNTRY}
        value={state.phone ?? ""}
        onCountryChange={(phoneCountryCode) => set({ phoneCountryCode })}
        onValueChange={(phone) => set({ phone })}
      />
    </Field>
  );

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submissionInProgress.current) return;
    setError(null);
    if (config.services.length > 0 && !state.service?.trim()) {
      setError("Please choose a service before continuing.");
      return;
    }
    if (!state.fullName?.trim() || !state.phone?.trim() || !state.email?.trim()) {
      setError("Please fill in your name, phone and email so we can get back to you.");
      return;
    }
    const phoneDetails = getPhoneDetails(
      state.phone,
      state.phoneCountryCode ?? DEFAULT_PHONE_COUNTRY,
    );
    if (!phoneDetails) {
      setError("Please enter a valid phone number for your selected country.");
      return;
    }
    if (!state.agreedTerms) {
      setError("Please confirm that you agree to be contacted.");
      return;
    }
    if (
      config.askAdditionalPeople &&
      state.wantsAdditionalPeople &&
      (!Number.isInteger(state.additionalPeopleCount) || (state.additionalPeopleCount ?? 0) < 1)
    ) {
      setError("Please enter how many additional people you would like to add.");
      return;
    }
    const data: BookingInput = {
      formType: config.formType,
      service: state.service,
      customerType: state.customerType,
      preferredDate: state.preferredDate,
      preferredTime: state.preferredTime,
      locationPreference: state.locationPreference,
      locationAddress: state.locationAddress,
      fullName: state.fullName,
      ...phoneDetails,
      email: state.email,
      contactMethod: state.contactMethod,
      hasSkinConditions: state.hasSkinConditions,
      skinDetails: state.skinDetails,
      notes: state.notes,
      agreedTerms: state.agreedTerms,
      wantsPromotions: state.wantsPromotions,
      skillsRequested: state.skillsRequested,
      wantsAdditionalPeople: state.wantsAdditionalPeople,
      additionalPeopleCount: state.additionalPeopleCount,
    };
    const locationPreferenceLabel =
      LOCATIONS.find((location) => location.value === data.locationPreference)?.label ??
      data.locationPreference ??
      "";
    const fields = {
      "Full Name": data.fullName,
      Phone: data.phone,
      email: data.email,
      Service: data.service ?? "",
      "Event Date": formatDateForEmail(data.preferredDate),
      "Preferred Time": data.preferredTime ?? "",
      "Location Preference": locationPreferenceLabel,
      "Location Address": data.locationPreference === "Mobile" ? (data.locationAddress ?? "") : "",
      "Preferred Contact Method": data.contactMethod ?? "",
      ...(config.customerTypes ? { "Customer Type": data.customerType ?? "" } : {}),
      ...(config.skinQuestion
        ? {
            "Skin Sensitivities":
              data.hasSkinConditions === undefined ? "" : data.hasSkinConditions ? "Yes" : "No",
            "Skin Sensitivity Details": data.hasSkinConditions ? (data.skinDetails ?? "") : "",
          }
        : {}),
      ...(config.skillsQuestion ? { "Skills to Learn": data.skillsRequested ?? "" } : {}),
      ...(config.askAdditionalPeople
        ? {
            "Wants Additional People":
              data.wantsAdditionalPeople === undefined
                ? ""
                : data.wantsAdditionalPeople
                  ? "Yes"
                  : "No",
            "Additional People Count": data.wantsAdditionalPeople
              ? (data.additionalPeopleCount ?? "")
              : "",
          }
        : {}),
      ...(config.formType === "beauty" ? { Message: data.notes ?? "" } : {}),
      "Agrees to Be Contacted": data.agreedTerms ?? false,
      "Wants Promotional Updates": data.wantsPromotions ?? false,
    };

    submissionInProgress.current = true;
    setIsSubmitting(true);
    const success = await submitForm(
      isClassForm
        ? "New Self-Makeup Class Enquiry - Glam by Dia"
        : "New Booking Enquiry - Glam by Dia",
      fields,
    );
    if (success) {
      playBridalChime();
      setState({ phoneCountryCode: DEFAULT_PHONE_COUNTRY });
      setIsSubmitted(true);
    } else {
      setError("Something went wrong. Please try again.");
    }
    submissionInProgress.current = false;
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div
        ref={successMessageRef}
        tabIndex={-1}
        className="glass-panel mx-auto max-w-xl animate-in fade-in-0 slide-in-from-bottom-2 px-8 py-12 text-center duration-500 motion-reduce:animate-none"
        role="status"
        aria-live="polite"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush text-primary">
          <HeartIcon className="h-9 w-9" />
        </span>
        <h2 className="heading-display mt-5 text-3xl">Thank you for choosing Glam by Dia!</h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80">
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
    <form
      id="booking-request-form"
      onSubmit={submit}
      className="glass-panel mx-auto max-w-2xl scroll-mt-28 px-5 py-8 sm:px-10 sm:py-10"
    >
      {config.customerTypes ? (
        <div className="mb-5">
          <span className={labelCls}>Who is this for?</span>
          <Pills
            options={config.customerTypes}
            value={state.customerType}
            onChange={(v) => set({ customerType: v })}
          />
        </div>
      ) : null}

      {config.services.length > 0 ? (
        <Field label="Which service would you like? *" className="mb-5">
          <select
            aria-label="Which service would you like?"
            aria-required="true"
            className="field-select"
            value={state.service ?? ""}
            onChange={(e) => {
              set({ service: e.target.value });
              onServiceChange?.(e.target.value);
            }}
          >
            <option value="">Select a service…</option>
            {config.services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      ) : null}

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Preferred date">
          <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="Choose preferred date"
                className={`${inputCls} flex w-full items-center justify-between text-left font-normal`}
              >
                <span className={selectedDate ? "" : "text-muted-foreground"}>
                  {selectedDate ? format(selectedDate, "dd/MM/yyyy") : "DD/MM/YYYY"}
                </span>
                <CalendarDays aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-auto p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  set({ preferredDate: date ? format(date, "yyyy-MM-dd") : undefined });
                  if (date) setDatePickerOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </Field>
        <Field label="Preferred time">
          <input
            type="time"
            className={inputCls}
            value={state.preferredTime ?? ""}
            onChange={(e) => set({ preferredTime: e.target.value })}
          />
        </Field>
      </div>

      <div className="mb-5">
        <span className={labelCls}>Where would you like your appointment?</span>
        <Pills
          options={LOCATIONS}
          value={state.locationPreference}
          onChange={(v) => set({ locationPreference: v })}
        />
        {state.locationPreference === "Mobile" ? (
          <input
            className={`${inputCls} mt-3`}
            placeholder="Your address or venue (suburb is fine)"
            value={state.locationAddress ?? ""}
            onChange={(e) => set({ locationAddress: e.target.value })}
          />
        ) : null}
      </div>

      <div
        className={`mb-5 grid grid-cols-1 gap-4 ${isClassForm ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}
      >
        {isClassForm ? phoneField : fullNameField}
        {isClassForm ? fullNameField : phoneField}
      </div>

      <Field label="Email *" className="mb-5">
        <input
          type="email"
          className={inputCls}
          placeholder="you@example.com"
          value={state.email ?? ""}
          onChange={(e) => set({ email: e.target.value })}
        />
      </Field>

      <div className="mb-5">
        <span className={labelCls}>Best way to reach you?</span>
        <Pills
          options={CONTACT_METHODS}
          value={state.contactMethod}
          onChange={(v) => set({ contactMethod: v as "Phone" | "Email" })}
        />
      </div>

      {config.skinQuestion ? (
        <div className="mb-5">
          <span className={labelCls}>
            Any allergies or skin sensitivities we should know about?
          </span>
          <Pills
            options={[
              { value: "no", label: "No" },
              { value: "yes", label: "Yes — I'll describe below" },
            ]}
            value={
              state.hasSkinConditions === true
                ? "yes"
                : state.hasSkinConditions === false
                  ? "no"
                  : ""
            }
            onChange={(v) => set({ hasSkinConditions: v === "yes" })}
          />
          {state.hasSkinConditions ? (
            <textarea
              className={`${inputCls} field-textarea mt-3`}
              rows={3}
              placeholder="Tell us about any allergies or sensitive areas"
              value={state.skinDetails ?? ""}
              onChange={(e) => set({ skinDetails: e.target.value })}
            />
          ) : null}
        </div>
      ) : null}

      {config.skillsQuestion ? (
        <Field label={config.skillsQuestion} className="mb-5">
          <textarea
            className="field-textarea"
            rows={3}
            placeholder="e.g. everyday looks, eye makeup, contouring…"
            value={state.skillsRequested ?? ""}
            onChange={(e) => set({ skillsRequested: e.target.value })}
          />
        </Field>
      ) : null}

      {config.askAdditionalPeople ? (
        <div className="mb-5">
          <span className={labelCls}>Would you like to add more people to the booking?</span>
          <Pills
            options={[
              { value: "no", label: "No" },
              { value: "yes", label: "Yes" },
            ]}
            value={
              state.wantsAdditionalPeople === undefined
                ? ""
                : state.wantsAdditionalPeople
                  ? "yes"
                  : "no"
            }
            onChange={(value) => {
              const wantsAdditionalPeople = value === "yes";
              set({
                wantsAdditionalPeople,
                additionalPeopleCount: wantsAdditionalPeople
                  ? state.additionalPeopleCount
                  : undefined,
              });
            }}
          />
          {state.wantsAdditionalPeople ? (
            <Field label="How many additional people? *" className="mt-3">
              <input
                type="number"
                min={1}
                step={1}
                aria-required="true"
                inputMode="numeric"
                className={inputCls}
                value={state.additionalPeopleCount ?? ""}
                onChange={(event) =>
                  set({
                    additionalPeopleCount: event.target.value
                      ? Number(event.target.value)
                      : undefined,
                  })
                }
              />
            </Field>
          ) : null}
        </div>
      ) : null}

      {config.formType === "beauty" ? (
        <Field label="Anything else we should know?" className="mb-6">
          <textarea
            className="field-textarea"
            rows={3}
            placeholder="Wedding party size, timings, inspiration links…"
            value={state.notes ?? ""}
            onChange={(e) => set({ notes: e.target.value })}
          />
        </Field>
      ) : null}

      <label className="mb-3 flex cursor-pointer items-start gap-3 text-sm text-foreground/85">
        <input
          type="checkbox"
          className="mt-0.5 h-4.5 w-4.5 accent-[var(--color-primary)]"
          checked={state.agreedTerms ?? false}
          onChange={(e) => set({ agreedTerms: e.target.checked })}
        />
        <span>
          I agree to be contacted about my booking. The booking is confirmed only after Dia confirms
          availability.
        </span>
      </label>
      <label className="mb-6 flex cursor-pointer items-start gap-3 text-sm text-foreground/85">
        <input
          type="checkbox"
          className="mt-0.5 h-4.5 w-4.5 accent-[var(--color-primary)]"
          checked={state.wantsPromotions ?? false}
          onChange={(e) => set({ wantsPromotions: e.target.checked })}
        />
        <span>Keep me posted about offers and updates (optional).</span>
      </label>

      {error ? (
        <p
          role="alert"
          className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}{" "}
          <a className="font-semibold underline underline-offset-2" href={SITE.phoneHref}>
            Call {SITE.phoneDisplay}
          </a>{" "}
          or{" "}
          <a className="font-semibold underline underline-offset-2" href={SITE.emailHref}>
            email Dia
          </a>
        </p>
      ) : null}

      <button type="submit" disabled={isSubmitting} className="btn-primary min-h-11 w-full">
        {isSubmitting ? "Sending..." : "Send enquiry"}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        No payment now — we confirm availability with you first.
      </p>
    </form>
  );
}
