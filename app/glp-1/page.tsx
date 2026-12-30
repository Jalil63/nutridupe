import type { Metadata } from 'next';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { ProteinCalculator } from '@/components/glp1/protein-calculator';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'GLP-1 Nutrition: Protein, Fiber & Electrolyte Comparisons',
  description:
    'Nutrition while your appetite is reduced. Compare protein powders, RTD shakes, fiber, electrolytes, and micronutrients by label math and cost per serving.',
  alternates: {
    canonical: '/glp-1',
  },
};

const TOPIC_TABLES = [
  {
    title: 'Protein Powders',
    categoryKey: 'protein-powders',
    slug: '/glp-1/protein-powders',
    fallbackCount: 2,
    metric: 'Ranked by protein per 100 kcal & $ per 25 g protein',
    highlight: 'Best for lean scoop density',
    status: 'Live',
  },
  {
    title: 'RTD Protein Shakes',
    categoryKey: 'shakes',
    slug: '/glp-1/shakes',
    fallbackCount: 2,
    metric: 'Compared by bottle volume (ml), kcal, & $ per 25 g protein',
    highlight: 'Grab-and-go appetite backup',
    status: 'Live',
  },
  {
    title: 'Fiber Supplements',
    categoryKey: 'fiber',
    slug: '/glp-1/fiber',
    fallbackCount: 2,
    metric: 'Compared by fiber type, solubility, & $ per 5 g fiber',
    highlight: 'GI & regularity support',
    status: 'Live',
  },
  {
    title: 'Electrolytes',
    categoryKey: 'electrolytes',
    slug: '/glp-1/electrolytes',
    fallbackCount: 2,
    metric: 'Compared by sodium/potassium mg & $ per 500 mg sodium',
    highlight: 'Hydration when intake drops',
    status: 'Live',
  },
  {
    title: 'Micronutrients',
    categoryKey: 'micronutrients',
    slug: '/glp-1/micronutrients',
    fallbackCount: 2,
    metric: 'Compared by nutrients at >=50% NRV, form quality, & $/serving',
    highlight: 'Daily gap coverage',
    status: 'Live',
  },
] as const;

const hubJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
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
      ],
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.nutridupe.com/glp-1#page',
      url: 'https://www.nutridupe.com/glp-1',
      name: 'GLP-1 Nutrition: Protein, Fiber & Electrolyte Comparisons',
      description:
        'Food-first nutrition comparisons for protein, fiber, electrolytes, and micronutrients while appetite is reduced.',
      hasPart: {
        '@type': 'ItemList',
        itemListElement: TOPIC_TABLES.map((t, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: t.title,
          url: `https://www.nutridupe.com${t.slug}`,
        })),
      },
    },
  ],
};

async function getSpokeCounts(): Promise> {
  const counts = new Map<string, number>();

  try {
    const { data, error } = await supabase
      .from('glp1_skus')
      .select('category')
      .eq('is_active', true);

    if (!error && data) {
      for (const row of data) {
        if (!row.category) continue;
        counts.set(row.category, (counts.get(row.category) ?? 0) + 1);
      }
    }
  } catch (err) {
    console.warn('GLP-1 hub count fallback:', err);
  }

  return counts;
}

export default async function Glp1HubPage() {
  const liveCounts = await getSpokeCounts();
  const hasLiveCounts = liveCounts.size > 0;
  const totalAuditedSkus = TOPIC_TABLES.reduce(
    (sum, topic) => sum + (liveCounts.get(topic.categoryKey) ?? topic.fallbackCount),
    0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav className="text-xs font-medium text-gray-500">
        <Link href="/" className="hover:text-emerald-600 transition">
          Home
        </Link>{' '}
        / <span className="text-gray-900">GLP-1 Nutrition</span>
      </nav>

      {/* Above-the-fold disclosure & prescriber note */}
      <div className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-[11px] text-slate-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <span>
          <strong>Nutrition information, not medical advice.</strong> Talk to your prescriber before starting any supplement.
        </span>
        <span>
          Contains affiliate links.{' '}
          <Link href="/disclosure" className="underline hover:text-slate-900">
            Disclosure
          </Link>
        </span>
      </div>

      {/* Hero Header */}
      <header className="rounded-2xl bg-gradient-to-r from-emerald-950 to-slate-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          GLP-1 Nutrition Hub
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Nutrition while your appetite is reduced
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-100/80 leading-relaxed">
          When daily calorie intake drops, every gram of protein, fiber, and sodium counts.
          We audit commodity nutrition labels (no proprietary blends and no drug-replacement claims), ranked by measurable density and cost per serving.
        </p>
      </header>

      {/* Interactive Protein Target Mini-Calculator + Clear Visitor Guidance */}
      <section className="space-y-3">
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-5 py-4 text-xs text-slate-700 leading-relaxed">
          <h2 className="text-sm font-bold text-slate-900 mb-1">
            How to use the Protein Target Calculator
          </h2>
          <p>
            Enter your body weight (in lbs or kg) and current daily protein intake to estimate a reference daily range (1.2 to 1.6 g/kg) and the gap to close. Use that gap to pick how many scoops or bottles you need in the{' '}
            <Link href="/glp-1/protein-powders" className="font-semibold text-emerald-700 underline underline-offset-2">
              Protein Powders
            </Link>{' '}
            or{' '}
            <Link href="/glp-1/shakes" className="font-semibold text-emerald-700 underline underline-offset-2">
              RTD Shakes
            </Link>{' '}
            tables below.
          </p>
        </div>

        <ProteinCalculator />

        <p className="text-[11px] text-slate-500 leading-relaxed px-1">
          <strong>Where the emailed table goes:</strong> Submitting &ldquo;Send Table&rdquo; sends your calculated target and protein reference summary to the email address you enter in the box (not to a public inbox). Check spam/promotions if it does not arrive within a few minutes.
        </p>
      </section>

      {/* 5 Topic Table Directory (Clickable comparison cards) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Five Nutrition Comparison Tables</h2>
            <p className="text-xs text-slate-500">
              {totalAuditedSkus} SKUs currently published across 5 audited tables (expanding in batches as labels are verified).
            </p>
          </div>
          <Link
            href="/compare-formulas"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
          >
            Browse All Formulas catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOPIC_TABLES.map((topic) => {
            const count = hasLiveCounts
              ? liveCounts.get(topic.categoryKey) ?? 0
              : topic.fallbackCount;

            return (
              <Link
                key={topic.slug}
                href={topic.slug}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-emerald-700">
                      {count} {count === 1 ? 'SKU' : 'SKUs'} audited
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      {topic.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition">
                    {topic.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{topic.metric}</p>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">{topic.highlight}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                  <span>Open comparison table</span>
                  <span aria-hidden="true">-&gt;</span>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed">
          <strong>Why these 5 tables are separate from All Formulas:</strong> Main{' '}
          <Link href="/compare-formulas" className="underline hover:text-slate-700">
            All Formulas
          </Link>{' '}
          cards track 1:1 dupe match percentages from the core catalog, while GLP-1 spokes use dedicated label-density and normalized-cost formulas (such as protein per 100 kcal and cost per 25 g protein).
        </p>
      </section>

      {/* FDA & Medical Disclaimer */}
      <footer className="border-t border-slate-200 pt-6 text-[11px] text-slate-500 leading-relaxed">
        Statements on this page have not been evaluated by the Food and Drug Administration.
        Products referenced in NutriDupe comparison tables are not intended to diagnose, treat, cure, or prevent any disease.
      </footer>
    </div>
  );
}
