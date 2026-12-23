import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'RTD Protein Shakes for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare ready-to-drink (RTD) protein shakes by protein per 100 kcal, grams of protein per bottle, added sugar, sodium, and cost per 25 g of protein.',
  alternates: {
    canonical: '/glp-1/shakes',
  },
};

interface RtdShakeRow {
  brand: string;
  product: string;
  baseType: 'Dairy (Ultra-Filtered)' | 'Dairy (Standard)' | 'Plant Blend' | 'Pea Protein';
  bottleSizeOz: number;
  calories: number;
  proteinG: number;
  addedSugarG: number;
  fiberG: number;
  sodiumMg: number;
  retailPackPrice: number;
  bottlesPerPack: number;
}

// Starter reference rows; replace with verified Supabase query once your RTD SKU table is seeded.
const RTD_SHAKES: RtdShakeRow[] = [
  {
    brand: 'Fairlife',
    product: 'Core Power Elite (Chocolate)',
    baseType: 'Dairy (Ultra-Filtered)',
    bottleSizeOz: 14,
    calories: 230,
    proteinG: 42,
    addedSugarG: 0,
    fiberG: 1,
    sodiumMg: 260,
    retailPackPrice: 44.99,
    bottlesPerPack: 12,
  },
  {
    brand: 'Fairlife',
    product: 'Nutrition Plan (Chocolate)',
    baseType: 'Dairy (Ultra-Filtered)',
    bottleSizeOz: 11.5,
    calories: 150,
    proteinG: 30,
    addedSugarG: 0,
    fiberG: 1,
    sodiumMg: 240,
    retailPackPrice: 36.99,
    bottlesPerPack: 12,
  },
  {
    brand: 'Premier Protein',
    product: 'High Protein Shake (Chocolate)',
    baseType: 'Dairy (Standard)',
    bottleSizeOz: 11,
    calories: 160,
    proteinG: 30,
    addedSugarG: 0,
    fiberG: 3,
    sodiumMg: 180,
    retailPackPrice: 28.99,
    bottlesPerPack: 12,
  },
  {
    brand: 'OWYN',
    product: 'Pro Elite High Protein Shake (Dark Chocolate)',
    baseType: 'Pea Protein',
    bottleSizeOz: 12,
    calories: 200,
    proteinG: 32,
    addedSugarG: 0,
    fiberG: 0,
    sodiumMg: 360,
    retailPackPrice: 39.99,
    bottlesPerPack: 12,
  },
  {
    brand: 'Orgain',
    product: 'Organic Protein Shake (Creamy Chocolate Fudge)',
    baseType: 'Plant Blend',
    bottleSizeOz: 11,
    calories: 140,
    proteinG: 20,
    addedSugarG: 0,
    fiberG: 3,
    sodiumMg: 190,
    retailPackPrice: 29.99,
    bottlesPerPack: 12,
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
      name: 'RTD Protein Shakes',
      item: 'https://www.nutridupe.com/glp-1/shakes',
    },
  ],
};

export default function Glp1ShakesPage() {
  const ranked = [...RTD_SHAKES].sort((a, b) => {
    const densityA = (a.proteinG / a.calories) * 100;
    const densityB = (b.proteinG / b.calories) * 100;
    return densityB - densityA;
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
        / <span className="text-gray-900">RTD Protein Shakes</span>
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
          Spoke Table 2 of 5
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          RTD Protein Shakes Compared
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-100/80 leading-relaxed">
          Ready-to-drink bottles ranked by protein per 100 kcal, alongside calories, fiber, added sugar, sodium, and exact cost per 25 g of protein.
        </p>
      </header>

      {/* Semantic Comparison Table */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Bottle Label Density &amp; Cost Table
            </h2>
            <p className="text-xs text-slate-500">
              Sorted highest to lowest by protein per 100 kcal. Always verify the Nutrition Facts panel on the exact flavor and pack size you buy.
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
                <th scope="col" className="px-4 py-3">Base</th>
                <th scope="col" className="px-4 py-3 text-right">Protein / 100 kcal</th>
                <th scope="col" className="px-4 py-3 text-right">Protein / Bottle</th>
                <th scope="col" className="px-4 py-3 text-right">Calories</th>
                <th scope="col" className="px-4 py-3 text-right">Fiber</th>
                <th scope="col" className="px-4 py-3 text-right">Added Sugar</th>
                <th scope="col" className="px-4 py-3 text-right">Sodium</th>
                <th scope="col" className="px-4 py-3 text-right">$ / 25 g Protein</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.map((item) => {
                const proteinPer100Kcal = (item.proteinG / item.calories) * 100;
                const costPerBottle = item.retailPackPrice / item.bottlesPerPack;
                const costPer25gProtein = (costPerBottle / item.proteinG) * 25;

                return (
                  <tr key={`${item.brand}-${item.product}`} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{item.brand}</div>
                      <div className="text-xs text-slate-500">
                        {item.product} ({item.bottleSizeOz} fl oz)
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.baseType}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700 whitespace-nowrap">
                      {proteinPer100Kcal.toFixed(1)} g
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.proteinG} g</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.calories} kcal</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.fiberG} g</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.addedSugarG} g</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.sodiumMg} mg</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {formatCurrency(costPer25gProtein)}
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
          <strong>Protein per 100 kcal</strong> divides grams of protein per bottle by total calories per bottle, then multiplies by 100. Higher values indicate leaner protein density per calorie consumed.
        </p>
        <p>
          <strong>Cost per 25 g of protein</strong> normalizes different bottle sizes (11 to 14 fl oz) and protein loads (20 to 42 g) using baseline retail case pricing.
        </p>
      </section>

      {/* Cross-link navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs font-medium">
        <Link href="/glp-1/protein-powders" className="text-slate-600 hover:text-emerald-700 transition">
          Previous: Protein Powders
        </Link>
        <Link href="/glp-1/fiber" className="text-emerald-700 hover:text-emerald-800 font-semibold transition">
          Next: Fiber Supplements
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
