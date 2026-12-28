import { useRef, useState } from "react";
import { Gift, Mail, Sparkles } from "lucide-react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { submitForm } from "@/lib/submit-form";

type GiftCardForm = {
  senderName: string;
  senderEmail: string;
  recipientName: string;
  preferredAmount: string;
  message: string;
};

const initialForm: GiftCardForm = {
  senderName: "",
  senderEmail: "",
  recipientName: "",
  preferredAmount: "",
  message: "",
};

export default function GiftCards() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const submissionInProgress = useRef(false);

  const update = (patch: Partial<GiftCardForm>) => setForm((current) => ({ ...current, ...patch }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionInProgress.current) return;
    setError("");
    submissionInProgress.current = true;
    setIsSubmitting(true);
    const success = await submitForm("New Gift Card Enquiry - Glam by Dia", {
      "Full Name": form.senderName.trim(),
      email: form.senderEmail.trim(),
      "Recipient Name": form.recipientName.trim(),
      "Preferred Amount": form.preferredAmount.trim(),
      "Gift Message": form.message.trim(),
    });
    if (success) {
      setForm(initialForm);
      setIsSubmitted(true);
    } else {
      setError("Something went wrong. Please try again.");
    }
    submissionInProgress.current = false;
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen pb-6">
      <Header />
      <main>
        <PageHero
          eyebrow="A thoughtful gift"
          title="Give the Gift of"
          script="Glam"
          subtitle="A beauty experience for birthdays, celebrations and the people you love."
        />
        <section className="px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <article className="glass-panel flex h-full flex-col justify-center p-6 text-center sm:p-8">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                  <Gift aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <p className="eyebrow mt-5">Glam by Dia</p>
                <h2 className="heading-display mt-2 text-2xl">A little something special</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                  Tell us who the gift is for and your preferred amount. Dia will reply to confirm
                  available gift card options.
                </p>
                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Sparkles aria-hidden="true" className="h-4 w-4" />
                  No payment is taken on this website.
                </div>
              </article>
            </Reveal>
            <Reveal delay={100}>
              {isSubmitted ? (
                <div
                  className="glass-panel px-6 py-10 text-center sm:px-9"
                  role="status"
                  aria-live="polite"
                >
                  <h2 className="heading-display text-2xl">Thank you!</h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    Your message has been sent. We&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  className="glass-panel grid gap-4 p-5 sm:grid-cols-2 sm:p-7"
                >
                  <label className="field-label">
                    Your name *
                    <input
                      className="field-input mt-1.5"
                      autoComplete="name"
                      required
                      value={form.senderName}
                      onChange={(event) => update({ senderName: event.target.value })}
                    />
                  </label>
                  <label className="field-label">
                    Your email *
                    <input
                      type="email"
                      className="field-input mt-1.5"
                      autoComplete="email"
                      required
                      value={form.senderEmail}
                      onChange={(event) => update({ senderEmail: event.target.value })}
                    />
                  </label>
                  <label className="field-label">
                    Recipient name
                    <input
                      className="field-input mt-1.5"
                      value={form.recipientName}
                      onChange={(event) => update({ recipientName: event.target.value })}
                    />
                  </label>
                  <label className="field-label">
                    Preferred amount
                    <input
                      className="field-input mt-1.5"
                      inputMode="decimal"
                      placeholder="For example, $100"
                      value={form.preferredAmount}
                      onChange={(event) => update({ preferredAmount: event.target.value })}
                    />
                  </label>
                  <label className="field-label sm:col-span-2">
                    Gift message
                    <textarea
                      className="field-textarea mt-1.5"
                      rows={3}
                      value={form.message}
                      onChange={(event) => update({ message: event.target.value })}
                    />
                  </label>
                  <div className="sm:col-span-2">
                    {error ? (
                      <p
                        role="alert"
                        className="mb-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      >
                        {error}
                      </p>
                    ) : null}
                    <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                      <Mail aria-hidden="true" className="h-4 w-4" />
                      {isSubmitting ? "Sending..." : "Send gift card enquiry"}
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
