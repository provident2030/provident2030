import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { MailIcon, PhoneIcon, MapPinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation with Provident Global Services. Tell us about your goals and we'll get back to you within one business day.",
};

const details = [
  {
    icon: MailIcon,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: MapPinIcon,
    label: "Where we work",
    value: site.cityRegion,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's start a conversation"
        intro="Tell us where you're headed and what's in the way. We'll come back with a clear, no-pressure view on whether and how we can help."
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            {/* Left: details */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-brand-900">
                Prefer to reach out directly?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                We&rsquo;re happy to talk however suits you. Use the form, drop us
                an email, or give us a call.
              </p>

              <ul className="mt-8 space-y-5">
                {details.map((d) => {
                  const Icon = d.icon;
                  const content = (
                    <div className="flex items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-400">
                          {d.label}
                        </p>
                        <p className="mt-0.5 text-brand-900">{d.value}</p>
                      </div>
                    </div>
                  );
                  return (
                    <li key={d.label}>
                      {d.href ? (
                        <a href={d.href} className="block transition-opacity hover:opacity-80">
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50/60 p-6">
                <p className="text-sm leading-relaxed text-brand-800">
                  <span className="font-semibold">Response time:</span>{" "}
                  we reply to every enquiry within one business day. Urgent? Call
                  us and we&rsquo;ll do our best to connect you the same day.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
