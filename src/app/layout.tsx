import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://providentglobalservices.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Provident Global Services — Consulting & Professional Services",
    template: "%s | Provident Global Services",
  },
  description:
    "Provident Global Services helps organizations grow with strategy, operations, technology, and talent consulting. Practical advice, measurable outcomes.",
  keywords: [
    "consulting",
    "professional services",
    "business strategy",
    "operations consulting",
    "technology advisory",
    "Provident Global Services",
  ],
  openGraph: {
    title: "Provident Global Services",
    description:
      "Strategy, operations, technology, and talent consulting that delivers measurable outcomes.",
    url: siteUrl,
    siteName: "Provident Global Services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Provident Global Services",
    description:
      "Strategy, operations, technology, and talent consulting that delivers measurable outcomes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
