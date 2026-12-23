import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Micronutrients for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare multivitamins and targeted micronutrient formulas by key vitamins and minerals, format, testing claims, and exact cost per serving.',
  alternates: {
    canonical: '/glp-1/micronutrients',
  },
};

interface MicronutrientRow {
  brand: string;
  product: string;
  format: 'Tablet' | 'Capsule' | 'Chewable' | 'Liquid';
  focus: string;
  vitaminD3Mcg: number;
  b12Mcg: number;
  ironMg: number;
  testingClaim: string;
  retailPrice: number;
  servingsPerContainer: number;
}

// Starter reference rows; replace with verified Supabase query once your micronutrient SKU table is seeded.
const MICRONUTRIENTS: MicronutrientRow[] = [
  {
    brand: 'Thorne',
    product: 'Basic Nutrients 2/Day',
    format: 'Capsule',
    focus: 'Broad multivitamin (2-capsule serving)',
    vitaminD3Mcg: 50,
    b12Mcg: 600,
    ironMg: 0,
    testingClaim: 'NSF Certified for Sport',
    retailPrice: 36.0,
    servingsPerContainer: 30,
  },
  {
    brand: 'Nature Made',
    product: 'Multi for Him or Her (No Iron)',
    format: 'Tablet',
    focus: 'Daily baseline multivitamin',
    vitaminD3Mcg: 25,
    b12Mcg: 10,
    ironMg: 0,
    testingClaim: 'USP Verified',
    retailPrice: 17.99,
    servingsPerContainer: 130,
  },
  {
    brand: 'Ritual',
    product: 'Essential for Women 18+ (Delayed Release)',
    format: 'Capsule',
    focus: 'Targeted 9-nutrient formula',
    vitaminD3Mcg: 50,
    b12Mcg: 8,
    ironMg: 18,
    testingClaim: 'USP Verified / Traceable',
    retailPrice: 33.0,
    servingsPerContainer: 30,
  },
  {
    brand: 'Bariatric Advantage',
    product: 'Ultra Solo Chewable (With Iron)',
    format: 'Chewable',
    focus: 'High-potency chewable multi',
    vitaminD3Mcg: 75,
    b12Mcg: 500,
    ironMg: 45,
    testingClaim: 'Verify brand COA',
    retailPrice: 39.99,
    servingsPerContainer: 60,
  },
  {
    brand: 'Pure Encapsulations',
    product: 'O.N.E. Multivitamin',
    format: 'Capsule',
    focus: 'Once-daily comprehensive multi',
    vitaminD3Mcg: 50,
    b12Mcg: 1000,
    ironMg: 0,
    testingClaim: 'Hypoallergenic / Brand QA',
    retailPrice: 44.8,
    servingsPerContainer: 60,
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
      name: 'Micronutrients',
      item: 'https://www.nutridupe.com/glp-1/micronutrients',
    },
  ],
};

export default function Glp1MicronutrientsPage() {
  const ranked = [...MICRONUTRIENTS].sort((a, b) => {
    const costA = a.retailPrice / a.servingsPerContainer;
    const costB = b.retailPrice / b.servingsPerContainer;
    return costA - costB;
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
        / <span className="text-gray-900">Micronutrients</span>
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
          Spoke Table 5 of 5
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Micronutrients Compared
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-emerald-100/80 leading-relaxed">
          Compare multivitamin and targeted micronutrient labels across vitamin D3, vitamin B12, iron, testing claims, and cost per serving.
        </p>
      </header>

      {/* Semantic Comparison Table */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Label Snapshot &amp; Cost Table
            </h2>
            <p className="text-xs text-slate-500">
              Sorted lowest to highest by cost per serving. Always verify the Supplement Facts panel on the exact SKU you buy.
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
                <th scope="col" className="px-4 py-3">Format</th>
                <th scope="col" className="px-4 py-3 text-right">Vitamin D3</th>
                <th scope="col" className="px-4 py-3 text-right">Vitamin B12</th>
                <th scope="col" className="px-4 py-3 text-right">Iron</th>
                <th scope="col" className="px-4 py-3">Testing Claim</th>
                <th scope="col" className="px-4 py-3 text-right">$ / Serving</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.map((item) => {
                const costPerServing = item.retailPrice / item.servingsPerContainer;

                return (
                  <tr key={`${item.brand}-${item.product}`} className="hover:bg-slate-50/80 transition">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{item.brand}</div>
                      <div className="text-xs text-slate-500">
                        {item.product} ({item.focus})
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.format}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.vitaminD3Mcg} mcg</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">{item.b12Mcg} mcg</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                      {item.ironMg} mg
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap">{item.testingClaim}</td>
                    <td className="px-4 py-3 text-right font-bold text-emerald-700 whitespace-nowrap">
                      {formatCurrency(costPerServing)}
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
          <strong>Iron and overlap check:</strong> Iron-containing multivitamins are not right for everyone, and overlapping doses across standalone supplements can exceed daily needs. Confirm lab work and supplement choices with your prescriber.
        </p>
        <p>
          <strong>Cost per serving</strong> divides baseline retail bottle pricing by the full serving count listed on the label.
        </p>
      </section>

      {/* Cross-link navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs font-medium">
        <Link href="/glp-1/electrolytes" className="text-slate-600 hover:text-emerald-700 transition">
          Previous: Electrolytes
        </Link>
        <Link href="/glp-1" className="text-emerald-700 hover:text-emerald-800 font-semibold transition">
          Return to GLP-1 Hub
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
