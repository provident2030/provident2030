import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-950 text-white">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      <div
        className="absolute -top-32 right-[-8%] h-96 w-96 rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          {eyebrow && (
            <div className="[&_span]:text-brand-200">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 text-lg leading-relaxed text-brand-100/85">
              {intro}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
