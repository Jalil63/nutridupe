import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Protein Powders for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare protein powders by protein per 100 kcal, grams of protein per scoop, added sugar, third-party testing claims, and cost per 25 g of protein.',
  alternates: {
    canonical: '/glp-1/protein-powders',
  },
};

interface ProteinPowderRow {
  brand: string;
  product: string;
  type: 'Whey Isolate' | 'Whey Blend' | 'Casein' | 'Plant Blend' | 'Pea Isolate';
  servingSizeG: number;
  calories: number;
  proteinG: number;
  addedSugarG: number;
  testingClaim: string;
  retailPrice: number;
  servingsPerTub: number;
  compareSlug?: string;
  affiliateSlug?: string;
}

// Replace with verified Supabase query once your protein SKU table is seeded.
const PROTEIN_POWDERS: ProteinPowderRow[] = [
  {
    brand: 'Optimum Nutrition',
    product: 'Gold Standard 100% Whey (Double Rich Chocolate)',
    type: 'Whey Blend',
    servingSizeG: 30.4,
    calories: 120,
    proteinG: 24,
    addedSugarG: 1,
    testingClaim: 'Informed Choice',
    retailPrice: 39.99,
    servingsPerTub: 29,
  },
  {
    brand: 'Dymatize',
    product: 'ISO100 Hydrolyzed Whey Protein Isolate',
    type: 'Whey Isolate',
    servingSizeG: 30,
    calories: 110,
    proteinG: 25,
    addedSugarG: 0,
    testingClaim: 'Informed Choice',
    retailPrice: 36.99,
    servingsPerTub: 20,
  },
  {
    brand: 'Transparent Labs',
    product: '100% Grass-Fed Whey Protein Isolate',
    type: 'Whey Isolate',
    servingSizeG: 32,
    calories: 120,
    proteinG: 28,
    addedSugarG: 0,
    testingClaim: 'Informed Choice / LabDoor',
    retailPrice: 59.99,
    servingsPerTub: 30,
  },
  {
    brand: 'Orgain',
    product: 'Organic Simple Plant Protein',
    type: 'Plant Blend',
    servingSizeG: 40,
    calories: 150,
    proteinG: 20,
    addedSugarG: 0,
    testingClaim: 'USDA Organic (Verify brand COA)',
    retailPrice: 32.99,
    servingsPerTub: 15,
  },
  {
    brand: 'NOW Sports',
    product: 'Unflavored Pea Protein Isolate',
    type: 'Pea Isolate',
    servingSizeG: 33,
    calories: 120,
    proteinG: 24,
    addedSugarG: 0,
    testingClaim: 'Informed Sport',
    retailPrice: 28.99,
    servingsPerTub: 27,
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
      name: 'Protein Powders',
      item: 'https://www.nutridupe.com/glp-1/protein-powders',
    },
  ],
};

export default function Glp1ProteinPowdersPage() {
  const ranked = [...PROTEIN_POWDERS].sort((a, b) => {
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
        / <span className="text-gray-900">Protein Powders</span>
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
          Spoke Table 1 of 5
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Protein Powders Compared
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-100/80 leading-relaxed">
          Ranked by protein per 100 kcal so you can see which formulas deliver the most protein with the fewest extra calories, alongside the exact cost per 25 g of protein.
        </p>
      </header>

      {/* Semantic Comparison Table */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Label Density &amp; Cost Table
            </h2>
            <p className="text-xs text-slate-500">
              Sorted highest to lowest by protein per 100 kcal. Always verify the Supplement Facts panel on the exact flavor you buy.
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
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3 text-right">Protein / 100 kcal</th>
                <th scope="col" className="px-4 py-3 text-right">Protein / Scoop</th>
                <th scope="col" className="px-4 py-3 text-right">Calories</th>
                <th scope="col" className="px-4 py-3 text-right">Added Sugar</th>
                <th scope="col" className="px-4 py-3">Testing Claim</th>
                <th scope="col" className="px-4 py-3 text-right">$ / 25 g Protein</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.map((item) => {
                const proteinPer100Kcal = (item.proteinG / item.calories) * 100;
                const costPerServing = item.retailPrice / item.servingsPerTub;
                const costPer25gProtein = (costPerServing / item.proteinG) * 25;

                return (
                  <tr key={`${item.brand}-${item.product}`} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{item.brand}</div>
                      <div className="text-xs text-slate-500">{item.product}</div>
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.type}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700 whitespace-nowrap">
                      {proteinPer100Kcal.toFixed(1)} g
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      {item.proteinG} g ({item.servingSizeG} g scoop)
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.calories} kcal</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.addedSugarG} g</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.testingClaim}</td>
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
          <strong>Protein per 100 kcal</strong> divides grams of protein per scoop by total calories per scoop, then multiplies by 100. Higher values indicate leaner protein density when total calorie intake is reduced.
        </p>
        <p>
          <strong>Cost per 25 g of protein</strong> normalizes different tub sizes and scoop weights so you can compare value fairly across brands using baseline retail prices.
        </p>
      </section>

      {/* FDA Disclaimer */}
      <footer className="border-t border-slate-200 pt-6 text-[11px] text-slate-500 leading-relaxed">
        Statements on this page have not been evaluated by the Food and Drug Administration.
        Products referenced in NutriDupe comparison tables are not intended to diagnose, treat, cure, or prevent any disease.
      </footer>
    </div>
  );
}
