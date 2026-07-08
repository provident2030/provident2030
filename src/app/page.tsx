import Link from "next/link";
import { services, stats, processSteps, testimonials, site } from "@/lib/site";
import { ButtonLink, Section, SectionHeading, Eyebrow } from "@/components/ui";
import { ServiceIcon, ArrowRightIcon, CheckIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
        <div
          className="absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-brand-600/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[-20%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
          <div className="max-w-3xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-100 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              Trusted advisory for ambitious organizations
            </span>

            <h1 className="animate-fade-up animate-delay-1 mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              Consulting that turns
              <span className="text-accent-400"> strategy into results.</span>
            </h1>

            <p className="animate-fade-up animate-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-brand-100/85">
              {site.name} partners with leaders to solve their hardest problems —
              across strategy, operations, technology, and talent. Practical
              advice, delivered shoulder-to-shoulder, measured by outcomes.
            </p>

            <div className="animate-fade-up animate-delay-3 mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" withArrow className="!bg-accent-500 !text-brand-950 hover:!bg-accent-400">
                Book a consultation
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="ghost"
                className="!text-white ring-1 ring-white/20 hover:ring-white/40"
              >
                Explore our services
              </ButtonLink>
            </div>
          </div>

          {/* Stat strip */}
          <dl className="animate-fade-up animate-delay-3 mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-sm leading-snug text-brand-100/70">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <Section id="services">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Four practices, one team on your side"
            intro="Most challenges don't respect neat boundaries. We bring an integrated bench so the strategy, the operating model, the systems, and the people all pull in the same direction."
          />
          <ButtonLink href="/services" variant="secondary" withArrow className="shrink-0">
            All services
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.slug}
              className="group relative flex flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-800 group-hover:text-white">
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-brand-900">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {s.summary}
              </p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-brand-800">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------- Why us ---------- */}
      <section className="bg-brand-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Why Provident"
                title="Advisors who stay until it works"
                intro="Plenty of firms will hand you a diagnosis. We're built to help you act on it — and to leave your team stronger than we found it."
              />
              <div className="mt-8 space-y-6">
                {differentiators.map((d) => (
                  <div key={d.title} className="flex gap-4">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-brand-700 shadow-sm ring-1 ring-brand-100">
                      <CheckIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-900">{d.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {d.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl bg-brand-900 p-8 text-white shadow-[var(--shadow-soft)] sm:p-10">
                <Eyebrow>
                  <span className="text-accent-400">Our promise</span>
                </Eyebrow>
                <blockquote className="mt-5 font-serif text-2xl font-medium leading-snug sm:text-[1.7rem]">
                  &ldquo;We measure our work the way you do — by the results that
                  show up in your business, not the thickness of the report.&rdquo;
                </blockquote>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                  <div>
                    <p className="font-serif text-3xl font-semibold text-accent-400">
                      6 wks
                    </p>
                    <p className="mt-1 text-sm text-brand-100/70">
                      Typical time to first measurable win
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-semibold text-accent-400">
                      100%
                    </p>
                    <p className="mt-1 text-sm text-brand-100/70">
                      Senior practitioners on every engagement
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="A simple, disciplined path from problem to proof"
          intro="No mystery, no bloated timelines. Four stages designed to build momentum early and hand you lasting capability at the end."
        />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-brand-100 bg-white p-6 shadow-[var(--shadow-card)]"
            >
              <span className="font-serif text-4xl font-semibold text-brand-100">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-serif text-lg font-semibold text-brand-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- Testimonials ---------- */}
      <section className="bg-brand-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="In their words"
            title="Results our clients felt"
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <div className="flex gap-0.5 text-accent-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-brand-800">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-brand-100 pt-4">
                  <p className="font-semibold text-brand-900">{t.name}</p>
                  <p className="text-sm text-muted">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
          <div
            className="absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-500/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Let&rsquo;s talk about what&rsquo;s next for your business
            </h2>
            <p className="mt-4 text-lg text-brand-100/85">
              A 30-minute conversation is usually enough to know whether we can
              help. No pressure, no jargon — just a clear next step.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink
                href="/contact"
                withArrow
                className="!bg-accent-500 !text-brand-950 hover:!bg-accent-400"
              >
                Book a consultation
              </ButtonLink>
              <Link
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:ring-white/40"
              >
                Email us directly
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

const differentiators = [
  {
    title: "Senior people, in the room",
    body: "You work directly with experienced practitioners — not a rotating cast of juniors learning on your budget.",
  },
  {
    title: "Bias for execution",
    body: "We're happiest when the plan is live. We help you implement, measure, and course-correct in the real world.",
  },
  {
    title: "Vendor-neutral advice",
    body: "No hidden incentives. Our only stake is the recommendation that's genuinely best for you.",
  },
  {
    title: "Capability, not dependency",
    body: "We transfer skills and tools so your team can sustain the gains long after we've gone.",
  },
];

function Star() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  );
}
