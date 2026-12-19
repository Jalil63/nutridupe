import type { Metadata } from 'next';
import Link from 'next/link';

const PAGE_URL = 'https://www.nutridupe.com/research-guides/9-supplement-pairs-compared';
const COVER_IMAGE = '/images/9-supplement-pairs-compared-cover.jpeg';
const TITLE = '9 Supplement Pairs Compared: Up to 89% Cheaper per Serving';
const DESCRIPTION =
  'Compare 9 supplement pairs across 16 products on NutriDupe using label match scores, price per serving, and brand quality and testing claims.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'article',
    publishedTime: '2026-11-25',
    modifiedTime: '2026-12-18',
    images: [
      {
        url: COVER_IMAGE,
        width: 1920,
        height: 1080,
        alt: 'Matched Formulas. Up to 89% Less per Serving.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [COVER_IMAGE],
  },
};

export default function SupplementPairsArticlePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          9 Supplement Pairs Compared: Up to 89% Cheaper per Serving
        </h1>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
          <span>Published: November 25, 2026</span>
          <span>Updated: December 18, 2026</span>
        </div>
      </header>

      <div className="mb-8 overflow-hidden rounded-xl border border-border shadow-sm">
        <img
          src={COVER_IMAGE}
          alt="Matched Formulas. Up to 89% Less per Serving."
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="mb-6 rounded-lg border border-border bg-secondary/40 p-4 text-xs leading-relaxed text-muted-foreground">
        NutriDupe earns commissions on qualifying purchases made through links in this article. As an
        Amazon Associate I earn from qualifying purchases.
      </div>

      <div className="space-y-4 text-base leading-relaxed text-foreground">
        <p>
          BulkSupplements creatine costs $0.20 a serving. Thorne&apos;s costs $0.49. At one serving
          a day, that is about $106 a year for a 100% match on the label.
        </p>
        <p>
          That is one of 9 pairs on NutriDupe, which lists 16 products (7 benchmarks and 9
          alternatives). The biggest saving is 89%, but that pair is an 88% match, not an
          identical formula, so check the ingredients before you switch.
        </p>
        <p>
          See them all:{' '}
          <Link href="/compare" className="font-medium text-primary underline">
            nutridupe.com/compare
          </Link>
        </p>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">How we compare</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed">
          <li>
            <strong>Benchmark:</strong> the premium brand we measure alternatives against.
          </li>
          <li>
            <strong>Price per serving:</strong> the listed price divided by the servings on the
            Supplement Facts label.
          </li>
          <li>
            <strong>Match score:</strong> how closely an alternative&apos;s active ingredients and
            doses line up with the benchmark. It compares labels, not how a product was made or
            tested.
          </li>
          <li>
            <strong>Our sources:</strong> labels, brand quality and testing claims, and listed
            prices. We do not buy or lab-test every product.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">The pairs</h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          Prices as of Dec 18, 2026
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-relaxed">
          <li>
            <strong>Creatine:</strong> Thorne Creatine Monohydrate ($0.49) → BulkSupplements
            Creatine Monohydrate ($0.20, 100% match, 59% cheaper) and Nutricost Creatine Monohydrate
            ($0.22, 100% match, 55% cheaper).
          </li>
          <li>
            <strong>Probiotics:</strong> Seed DS-01 Daily Synbiotic ($2.00) → NOW Probiotic-10 (25
            Billion CFU) ($0.23, 88% match, 89% cheaper) and Renew Life Ultimate Flora Extra Care 30B
            ($0.67, 84% match, 67% cheaper).
          </li>
          <li>
            <strong>Greens:</strong> Athletic Greens AG1 ($2.83) → Bloom Greens &amp; Superfoods
            ($1.17, 78% match, 59% cheaper). Organifi Green Juice ($1.81) → Amazing Grass Greens
            Blend ($0.80, 94% match, 56% cheaper).
          </li>
          <li>
            <strong>Collagen:</strong> Vital Proteins Collagen Peptides ($1.14) → Sports Research
            Collagen Peptides ($0.80, 95% match, 30% cheaper).
          </li>
          <li>
            <strong>Multivitamin:</strong> Thorne Basic Nutrients 2/Day ($1.20) → Pure Encapsulations
            O.N.E. Multivitamin ($0.83, 96% match, 31% cheaper).
          </li>
          <li>
            <strong>Metabolic:</strong> Pendulum Metabolic Daily ($2.00) → Integrative Therapeutics
            Berberine ($0.55, 90% label match, 73% cheaper). Different active ingredients: Pendulum
            is a probiotic blend and Integrative Therapeutics is berberine, so compare labels
            closely.
          </li>
        </ul>
        <p className="mt-4 text-base leading-relaxed">
          A lower match score means bigger differences in ingredients or doses, so read the Supplement
          Facts label before you switch.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">What we fixed</h2>
        <p className="mt-3 text-base leading-relaxed">
          Some product buttons used to send you to search results instead of the product page. We
          fixed that and hid 11 listings without a working product link. 16 products are left on the
          site.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight">What&apos;s next</h2>
        <p className="mt-3 text-base leading-relaxed">
          We have no pairs yet for Sleep, Stress/Cortisol, Nootropics or Longevity. Which should we
          check first? Reply with one word.
        </p>
        <p className="mt-4 text-base leading-relaxed">
          Full list:{' '}
          <Link href="/compare" className="font-medium text-primary underline">
            nutridupe.com/compare
          </Link>
        </p>
      </section>
    </article>
  );
}
