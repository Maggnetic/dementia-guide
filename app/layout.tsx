import "@fontsource/andika/400.css";
import "@fontsource/andika/700.css";
import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { TextSize } from "@/components/text-size";
import { allowSearchEngines, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description:
    "Support for people living with dementia and their carers in Warwickshire. Compiled by Robert Maggs.",
  robots: { index: allowSearchEngines, follow: allowSearchEngines },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body>
        <Script src="/text-size.js" strategy="beforeInteractive" />
        <a href="#main" className="skip-link">
          Skip to the main content
        </a>
        <header className="site-header">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
            <Link href="/" className="site-name">
              {siteName}
            </Link>
            <TextSize />
          </div>
          <nav aria-label="Main" className="site-nav">
            <div className="wrap flex flex-wrap gap-x-8">
              <Link href="/">Home</Link>
              <Link href="/phone-numbers">Phone numbers</Link>
            </div>
          </nav>
        </header>
        <main id="main" tabIndex={-1} className="wrap py-8 sm:py-10">
          {children}
        </main>
        <footer className="site-footer">
          <div className="wrap grid gap-4 py-8">
            <p>
              <strong>In an emergency, ring 999.</strong>
            </p>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-8">
              <Link href="/">Home</Link>
              <Link href="/phone-numbers">Phone numbers</Link>
              <Link href="/websites">Useful websites</Link>
              <Link href="/about">About this guide</Link>
            </nav>
            <p>
              Compiled by Robert Maggs, from things he has found useful. Being
              listed here is not a guarantee of any group, service or website.
              This is general information, not legal or financial advice.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
