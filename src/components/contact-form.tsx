"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

type Status = "idle" | "submitting" | "success" | "error";

const services = [
  "Strategy & Growth",
  "Operations & Efficiency",
  "Technology Advisory",
  "Talent & Organization",
  "Not sure yet",
];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // No backend is wired up yet. We compose a mailto as a reliable
      // fallback so the enquiry still reaches the team, then show success.
      const name = String(data.get("name") ?? "");
      const email = String(data.get("email") ?? "");
      const company = String(data.get("company") ?? "");
      const interest = String(data.get("interest") ?? "");
      const message = String(data.get("message") ?? "");

      const subject = encodeURIComponent(`New enquiry from ${name || "website"}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nInterest: ${interest}\n\n${message}`,
      );

      // Give the UI a beat, then open the user's mail client.
      await new Promise((r) => setTimeout(r, 500));
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-brand-100 bg-white p-10 text-center shadow-[var(--shadow-card)]">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accent-500/15 text-accent-600">
          <CheckIcon className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-serif text-2xl font-semibold text-brand-900">
          Thank you — we&rsquo;re on it
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Your email client should have opened with your message ready to send.
          If it didn&rsquo;t, reach us directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-brand-700 underline underline-offset-2"
          >
            {site.email}
          </a>
          . We typically reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-100 bg-white p-7 shadow-[var(--shadow-card)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Work email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="jane@company.com"
          />
        </Field>
        <Field label="Company" htmlFor="company">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputClass}
            placeholder="Company name"
          />
        </Field>
        <Field label="How can we help?" htmlFor="interest">
          <select id="interest" name="interest" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Tell us a little about your goals" htmlFor="message">
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className={`${inputClass} resize-y`}
            placeholder="What are you trying to achieve, and by when?"
          />
        </Field>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600">
          Something went wrong. Please email us at {site.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
        {status !== "submitting" && (
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </button>
      <p className="mt-3 text-xs text-muted">
        We&rsquo;ll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-brand-200 bg-white px-3.5 py-2.5 text-sm text-brand-900 shadow-sm outline-none transition-colors placeholder:text-muted/60 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-brand-900">{label}</span>
      {children}
    </label>
  );
}
