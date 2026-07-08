import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const text = variant === "light" ? "text-white" : "text-brand-900";
  const sub = variant === "light" ? "text-brand-100/80" : "text-muted";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} — home`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-800 text-white shadow-sm ring-1 ring-brand-900/20 transition-transform group-hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 2 3 6v6c0 5 3.8 8.4 9 10 5.2-1.6 9-5 9-10V6l-9-4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m8.5 12 2.5 2.5L16 9"
            fill="none"
            stroke="var(--color-accent-400)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.05rem] font-semibold tracking-tight ${text}`}>
          Provident
        </span>
        <span className={`text-[0.62rem] font-medium uppercase tracking-[0.18em] ${sub}`}>
          Global Services
        </span>
      </span>
    </Link>
  );
}
