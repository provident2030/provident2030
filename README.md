# Provident Global Services — Website

Marketing website for **Provident Global Services**, a consulting &
professional-services firm (strategy, operations, technology, and talent).

Built with [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript,
and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command          | Description                |
| ---------------- | ------------------------- |
| `npm run dev`    | Start the dev server      |
| `npm run build`  | Production build          |
| `npm run start`  | Serve the production build |
| `npx eslint src` | Lint the source           |

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts, metadata, header/footer
    page.tsx          Home page (hero, services, why-us, process, testimonials, CTA)
    services/         Services page
    about/            About page
    contact/          Contact page + form
    sitemap.ts        SEO sitemap
    robots.ts         robots.txt
    globals.css       Design tokens (brand palette, typography, helpers)
  components/         Header, footer, logo, icons, UI primitives, contact form
  lib/site.ts         Central content: nav, services, stats, testimonials, contact info
```

## Editing content

Most copy lives in `src/lib/site.ts` — company details, services, stats, and
testimonials. Update it there and every page stays in sync.

## Notes

- **Contact form:** currently opens the visitor's email client (mailto) with a
  pre-filled message as a reliable fallback. Wire it to an email/CRM provider
  (e.g. Resend, Formspree, or a Next.js route handler) when ready — see
  `src/components/contact-form.tsx`.
- **Branding:** the color palette and fonts are defined in `src/app/globals.css`
  under the `@theme` block. Adjust the `--color-brand-*` and `--color-accent-*`
  tokens to rebrand.
