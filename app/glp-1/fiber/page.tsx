import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fiber Supplements for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare fiber supplements by fiber source, soluble vs. insoluble type, grams of fiber per serving, added sugar, and exact cost per 5 g of fiber.',
  alternates: {
    canonical: '/glp-1/fiber',
  },
};

interface FiberRow {
  brand: string;
  product: string;
  fiberSource: 'Psyllium Husk' | 'Wheat Dextrin' | 'Acacia Fiber' | 'Methylcellulose' | 'Inulin / Chicory Root';
  fiberType: 'Mostly Soluble' | 'Soluble' | 'Prebiotic Soluble';
  format: 'Powder' | 'Capsules';
  fiberPerServingG: number;
  calories: number;
  addedSugarG: number;
  retailPrice: number;
  servingsPerContainer: number;
}

// Starter reference rows; replace with verified Supabase query once your fiber SKU table is seeded.
const FIBER_SUPPLEMENTS: FiberRow[] = [
  {
    brand: 'Metamucil',
    product: 'Daily Fiber Powder (Unflavored / Sugar-Free)',
    fiberSource: 'Psyllium Husk',
    fiberType: 'Mostly Soluble',
    format: 'Powder',
    fiberPerServingG: 6,
    calories: 30,
    addedSugarG: 0,
    retailPrice: 19.99,
    servingsPerContainer: 57,
  },
  {
    brand: 'Benefiber',
    product: 'Original Prebiotic Fiber Powder (Unflavored)',
    fiberSource: 'Wheat Dextrin',
    fiberType: 'Prebiotic Soluble',
    format: 'Powder',
    fiberPerServingG: 3,
    calories: 15,
    addedSugarG: 0,
    retailPrice: 21.99,
    servingsPerContainer: 125,
  },
  {
    brand: 'NOW Foods',
    product: 'Organic Acacia Fiber Powder',
    fiberSource: 'Acacia Fiber',
    fiberType: 'Prebiotic Soluble',
    format: 'Powder',
    fiberPerServingG: 6,
    calories: 15,
    addedSugarG: 0,
    retailPrice: 16.99,
    servingsPerContainer: 52,
  },
  {
    brand: 'Citrucel',
    product: 'Fiber Therapy (Orange / Sugar-Free)',
    fiberSource: 'Methylcellulose',
    fiberType: 'Soluble',
    format: 'Powder',
    fiberPerServingG: 2,
    calories: 25,
    addedSugarG: 0,
    retailPrice: 18.49,
    servingsPerContainer: 40,
  },
  {
    brand: 'Yerba Prima',
    product: 'Psyllium Husks Powder (Unflavored)',
    fiberSource: 'Psyllium Husk',
    fiberType: 'Mostly Soluble',
    format: 'Powder',
    fiberPerServingG: 5,
    calories: 20,
    addedSugarG: 0,
    retailPrice: 15.99,
    servingsPerContainer: 68,
  },
];

const formatCurrency = (val: number) => `$${val.toFixed(2)}`;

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
      name: 'Fiber Supplements',
      item: 'https://www.nutridupe.com/glp-1/fiber',
    },
  ],
};

export default function Glp1FiberPage() {
  const ranked = [...FIBER_SUPPLEMENTS].sort((a, b) => {
    const costPer5gA = (a.retailPrice / a.servingsPerContainer / a.fiberPerServingG) * 5;
    const costPer5gB = (b.retailPrice / b.servingsPerContainer / b.fiberPerServingG) * 5;
    return costPer5gA - costPer5gB;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav className="text-xs font-medium text-gray-500">
        <Link href="/" className="hover:text-emerald-600 transition">
          Home
        </Link>{' '}
        /{' '}
        <Link href="/glp-1" className="hover:text-emerald-600 transition">
          GLP-1 Nutrition
        </Link>{' '}
        / <span className="text-gray-900">Fiber Supplements</span>
      </nav>

      {/* Above-the-fold disclosure & prescriber note */}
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

      {/* Header */}
      <header className="rounded-2xl bg-gradient-to-r from-emerald-950 to-slate-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          Spoke Table 3 of 5
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Fiber Supplements Compared
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-100/80 leading-relaxed">
          Ranked by cost per 5 g of fiber so you can compare psyllium, wheat dextrin, acacia, and methylcellulose labels on equal terms, with added sugar and calories clearly listed.
        </p>
      </header>

      {/* Semantic Comparison Table */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Fiber Source &amp; Cost Table
            </h2>
            <p className="text-xs text-slate-500">
              Sorted lowest to highest by cost per 5 g of dietary fiber. Always verify the Supplement Facts panel on the exact container size and flavor you buy.
            </p>
          </div>
          <Link
            href="/glp-1"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
          >
            Back to Protein Target Calculator
          </Link>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3">Product</th>
                <th scope="col" className="px-4 py-3">Fiber Source</th>
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3 text-right">Fiber / Serving</th>
                <th scope="col" className="px-4 py-3 text-right">Calories</th>
                <th scope="col" className="px-4 py-3 text-right">Added Sugar</th>
                <th scope="col" className="px-4 py-3 text-right">$ / 5 g Fiber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.map((item) => {
                const costPerServing = item.retailPrice / item.servingsPerContainer;
                const costPer5gFiber = (costPerServing / item.fiberPerServingG) * 5;

                return (
                  <tr key={`${item.brand}-${item.product}`} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{item.brand}</div>
                      <div className="text-xs text-slate-500">
                        {item.product} ({item.format})
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.fiberSource}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.fiberType}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {item.fiberPerServingG} g
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.calories} kcal</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.addedSugarG} g</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700 whitespace-nowrap">
                      {formatCurrency(costPer5gFiber)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Methodology note */}
      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-600 space-y-2 leading-relaxed">
        <h3 className="text-sm font-bold text-slate-900">How these metrics are calculated</h3>
        <p>
          <strong>Cost per 5 g of fiber</strong> normalizes different tub sizes and scoop counts using baseline retail pricing, making it easier to compare concentrated unflavored powders against flavored blends.
        </p>
        <p>
          <strong>Label note:</strong> Different fiber sources behave differently in water and digestion. Check total fluid directions on the product label, and consult your healthcare provider or pharmacist if you take oral medications alongside fiber supplements.
        </p>
      </section>

      {/* Cross-link navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs font-medium">
        <Link href="/glp-1/shakes" className="text-slate-600 hover:text-emerald-700 transition">
          Previous: RTD Protein Shakes
        </Link>
        <Link href="/glp-1/electrolytes" className="text-emerald-700 hover:text-emerald-800 font-semibold transition">
          Next: Electrolytes
        </Link>
      </nav>

      {/* FDA Disclaimer */}
      <footer className="border-t border-slate-200 pt-6 text-[11px] text-slate-500 leading-relaxed">
        Statements on this page have not been evaluated by the Food and Drug Administration.
        Products referenced in NutriDupe comparison tables are not intended to diagnose, treat, cure, or prevent any disease.
      </footer>
    </div>
  );
}
