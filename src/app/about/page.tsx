import type { Metadata } from "next";
import { stats } from "@/lib/site";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "About",
  description:
    "Provident Global Services is a consulting firm built on senior expertise, execution, and lasting results for the organizations we serve.",
};

const values = [
  {
    title: "Substance over show",
    body: "We'd rather tell you a hard truth than a comfortable one. Our advice is honest, specific, and rooted in evidence.",
  },
  {
    title: "In it with you",
    body: "We work as an extension of your team, sharing accountability for the outcome — not just the recommendation.",
  },
  {
    title: "Built to last",
    body: "Every engagement leaves your organization more capable. We measure success by what continues after we leave.",
  },
  {
    title: "Independent by design",
    body: "No kickbacks, no hidden agendas. Our guidance answers to one thing only: what's best for you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A consulting partner that earns its seat at the table"
        intro="Provident Global Services was founded on a simple idea: great advice is worthless unless it gets implemented. We exist to close the gap between the plan and the result."
      />

      {/* Story */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-muted">
            <SectionHeading eyebrow="Our story" title="Why we started" />
            <p>
              We spent years inside large organizations and global consultancies
              watching brilliant strategies gather dust. The analysis was sound;
              the follow-through wasn&rsquo;t. Too often the senior experts who
              won the work were nowhere to be found once it began.
            </p>
            <p>
              Provident Global Services was built to fix that. We keep teams
              small and senior, stay engaged through delivery, and hold ourselves
              to the same metrics our clients live by. The result is advice you
              can act on and outcomes you can measure.
            </p>
            <p>
              Today we support organizations across dozens of industries —
              from fast-growing companies finding their footing to established
              enterprises reinventing how they operate.
            </p>
          </div>

          <aside className="rounded-2xl border border-brand-100 bg-brand-50/60 p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-500">
              At a glance
            </h3>
            <dl className="mt-6 space-y-6">
              {stats.map((s) => (
                <div key={s.label} className="border-b border-brand-100 pb-4 last:border-0 last:pb-0">
                  <dt className="font-serif text-3xl font-semibold text-brand-900">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      {/* Values */}
      <section className="bg-brand-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What we value"
            title="The principles behind every engagement"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-brand-100 bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <h3 className="font-serif text-lg font-semibold text-brand-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Section>
        <div className="rounded-3xl bg-brand-900 px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Curious whether we&rsquo;re a fit?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100/85">
            The best way to find out is a short, no-obligation conversation.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              href="/contact"
              withArrow
              className="!bg-accent-500 !text-brand-950 hover:!bg-accent-400"
            >
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
