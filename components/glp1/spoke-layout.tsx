import Link from 'next/link';
import type { ReactNode } from 'react';

interface Glp1SpokeLayoutProps {
  spokeNumber: number;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  canonicalPath: string;
  prevLink?: { href: string; label: string };
  nextLink?: { href: string; label: string };
  methodology: ReactNode;
  children: ReactNode;
}

export function Glp1SpokeLayout({
  spokeNumber,
  title,
  subtitle,
  breadcrumbLabel,
  canonicalPath,
  prevLink,
  nextLink,
  methodology,
  children,
}: Glp1SpokeLayoutProps) {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.nutridupe.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'GLP-1 Nutrition',
        item: 'https://www.nutridupe.com/glp-1',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: breadcrumbLabel,
        item: `https://www.nutridupe.com${canonicalPath}`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav className="text-xs font-medium text-gray-500">
        <Link href="/" className="hover:text-emerald-600 transition">
          Home
        </Link>{' '}
        /{' '}
        <Link href="/glp-1" className="hover:text-emerald-600 transition">
          GLP-1 Nutrition
        </Link>{' '}
        / <span className="text-gray-900">{breadcrumbLabel}</span>
      </nav>

      <div className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-[11px] text-slate-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <span>
          <strong>Nutrition information, not medical advice.</strong> Talk to your prescriber or registered dietitian before making significant dietary changes.
        </span>
        <span>
          May contain affiliate links.{' '}
          <Link href="/disclosure" className="underline hover:text-slate-900">
            Disclosure
          </Link>
        </span>
      </div>

      <header className="rounded-2xl bg-gradient-to-r from-emerald-950 to-slate-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          Spoke Table {spokeNumber} of 5
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-xs text-slate-600">
        Disclosure: Some links on this page are affiliate links. NutriDupe may earn a commission at no extra cost to you.
      </p>
      </header>

      {children}

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-600 space-y-2 leading-relaxed">
        <h3 className="text-sm font-bold text-slate-900">How these metrics are calculated</h3>
        {methodology}
      </section>

      <nav className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs font-medium">
        {prevLink ? (
          <Link href={prevLink.href} className="text-slate-600 hover:text-emerald-700 transition">
            Previous: {prevLink.label}
          </Link>
        ) : (
          <span />
        )}
        {nextLink ? (
          <Link href={nextLink.href} className="text-emerald-700 hover:text-emerald-800 font-semibold transition">
            Next: {nextLink.label}
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <footer className="border-t border-slate-200 pt-6 text-[11px] text-slate-500 leading-relaxed">
        Statements on this page have not been evaluated by the Food and Drug Administration.
        Products referenced in NutriDupe comparison tables are not intended to diagnose, treat, cure, or prevent any disease.
      </footer>
    </div>
  );
}
