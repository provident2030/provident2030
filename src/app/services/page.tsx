import type { Metadata } from "next";
import { services, processSteps } from "@/lib/site";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { ServiceIcon, CheckIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Strategy & growth, operations & efficiency, technology advisory, and talent & organization consulting from Provident Global Services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Consulting built around your outcomes"
        intro="Engage a single practice or the whole team. Either way, you get senior practitioners focused on the results that matter to your business."
      />

      <Section>
        <div className="grid gap-8">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-24 gap-8 rounded-2xl border border-brand-100 bg-white p-8 shadow-[var(--shadow-card)] md:grid-cols-[auto_1fr] sm:p-10"
            >
              <div className="flex md:flex-col md:items-start">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-800 text-white">
                  <ServiceIcon name={s.icon} className="h-7 w-7" />
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-400">
                  0{i + 1} — Practice
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-900">
                  {s.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                  {s.summary}
                </p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-sm text-brand-800"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Engagement process */}
      <section className="bg-brand-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="How an engagement runs"
            title="What working together looks like"
          />
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-brand-100 bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <span className="font-serif text-4xl font-semibold text-brand-100">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-brand-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <ButtonLink href="/contact" withArrow>
              Start a conversation
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
