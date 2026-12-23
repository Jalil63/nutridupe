import type { Metadata } from 'next';
import Link from 'next/link';
import { ProteinCalculator } from '@/components/glp1/protein-calculator';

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
    slug: '/glp-1/protein-powders',
    skuTarget: '12 SKUs',
    metric: 'Ranked by protein per 100 kcal & $ per 25 g protein',
    status: 'Next up',
  },
  {
    title: 'RTD Protein Shakes',
    slug: '/glp-1/shakes',
    skuTarget: '10 SKUs',
    metric: 'Compared by bottle volume (ml), kcal, & $ per 25 g protein',
    status: 'Planned',
  },
  {
    title: 'Fiber Supplements',
    slug: '/glp-1/fiber',
    skuTarget: '10 SKUs',
    metric: 'Compared by fiber type, solubility, & $ per 5 g fiber',
    status: 'Planned',
  },
  {
    title: 'Electrolytes',
    slug: '/glp-1/electrolytes',
    skuTarget: '8 SKUs',
    metric: 'Compared by sodium/potassium mg & $ per 500 mg sodium',
    status: 'Planned',
  },
  {
    title: 'Micronutrients',
    slug: '/glp-1/micronutrients',
    skuTarget: '8 SKUs',
    metric: 'Compared by nutrients at ≥50% NRV, form quality, & $/serving',
    status: 'Planned',
  },
];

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

export default function Glp1HubPage() {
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

      {/* Interactive Protein Target Mini-Calculator */}
      <section>
        <ProteinCalculator />
      </section>

      {/* 5 Topic Table Directory (Hub owns links, topic pages own SKU data) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Five Nutrition Comparison Tables</h2>
          <p className="text-xs text-slate-500">
            Each category page compares verified labels side by side and links directly to brand comparison narratives.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOPIC_TABLES.map((topic) => (
            <div
              key={topic.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-emerald-700">{topic.skuTarget}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {topic.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{topic.title}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{topic.metric}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-400">
                  Route: <code>{topic.slug}</code>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FDA & Medical Disclaimer */}
      <footer className="border-t border-slate-200 pt-6 text-[11px] text-slate-500 leading-relaxed">
        Statements on this page have not been evaluated by the Food and Drug Administration.
        Products referenced in NutriDupe comparison tables are not intended to diagnose, treat, cure, or prevent any disease.
      </footer>
    </div>
  );
}
