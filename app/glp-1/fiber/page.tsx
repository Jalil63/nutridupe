import type { Metadata } from 'next';
import Link from 'next/link';
import { Glp1SpokeLayout } from '@/components/glp1/spoke-layout';
import { QuickPickGuide } from '@/components/glp1/quick-pick-guide';
import { SkuOfferLink } from '@/components/glp1/sku-offer-link';
import {
  getGlp1SkusByCategory,
  calcCostPerServing,
  calcCostPer5gFiber,
} from '@/lib/glp1-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Fiber Supplements for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare fiber supplements by grams of fiber per serving, fiber source, type, added sugar, calories, testing claims, and exact cost per 5 g of fiber.',
  alternates: {
    canonical: '/glp-1/fiber',
  },
};

const formatCurrency = (val: number) => `$${val.toFixed(2)}`;

const formatPackServings = (
  price: number | null | undefined,
  servings: number | null | undefined
): string | null => {
  if (
    typeof price !== 'number' ||
    !Number.isFinite(price) ||
    price <= 0 ||
    typeof servings !== 'number' ||
    !Number.isFinite(servings) ||
    servings <= 0
  ) {
    return null;
  }
  const unit = servings === 1 ? 'serving' : 'servings';
  return `$${price.toFixed(2)} · ${servings} ${unit}`;
};

const formatVariantLabel = (label: string | null) => {
  if (!label) return null;
  const trimmed = label.trim();
  const openCount = (trimmed.match(/\(/g) ?? []).length;
  const closeCount = (trimmed.match(/\)/g) ?? []).length;
  if (closeCount > openCount) {
    return trimmed.replace(/\)+$/, '');
  }
  return trimmed
    .replace(/^\((.+)\)$/, '$1')
    .replace(/\(\s*([^()]+?)\s*\(\s*([^()]+?)\s*\)\s*\)/g, '$1 · $2');
};

export default async function Glp1FiberPage() {
  const skus = await getGlp1SkusByCategory('fiber');

  const ranked = [...skus].sort((a, b) => {
    const costServingA = calcCostPerServing(
      Number(a.retail_price_usd),
      Number(a.servings_per_container)
    );
    const costServingB = calcCostPerServing(
      Number(b.retail_price_usd),
      Number(b.servings_per_container)
    );
    const cost5gA = calcCostPer5gFiber(costServingA, a.nutrients.fiber_g);
    const cost5gB = calcCostPer5gFiber(costServingB, b.nutrients.fiber_g);
    return cost5gA - cost5gB;
  });

  return (
    <Glp1SpokeLayout
      spokeNumber={3}
      title="Fiber Supplements Compared"
      subtitle="Side-by-side label audit of fiber per serving, fiber source, soluble vs. prebiotic type, calories, added sugar, and exact cost per 5 g of fiber."
      breadcrumbLabel="Fiber Supplements"
      canonicalPath="/glp-1/fiber"
      prevLink={{ href: '/glp-1/shakes', label: 'RTD Protein Shakes' }}
      nextLink={{ href: '/glp-1/electrolytes', label: 'Electrolytes' }}
      methodology={
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-slate-900">
              1. Cost per 5 g of Fiber (Normalized Price)
            </p>
            <p className="mt-0.5">
              Formula:{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] font-mono text-slate-800">
                (retail_price / servings_per_container) * (5 / fiber_g)
              </code>
            </p>
            <p className="mt-1 text-slate-500">
              Example: A $15.00 container with 30 servings (5 g fiber each) costs ($15.00 / 30) * (5 / 5) ={' '}
              <strong>$0.50</strong> per 5 g of fiber. This normalizes different tub sizes, scoop weights, and serving counts onto one fair benchmark using baseline retail snapshots in the NutriDupe database.
            </p>
          </div>

          <div>
            <p className="font-semibold text-slate-900">
              2. Fiber Tolerance Note
            </p>
            <p className="mt-0.5 text-slate-500">
              Soluble and prebiotic fibers behave differently during digestion. Introduce supplemental fiber gradually with adequate fluids and confirm dosage with your clinician.
            </p>
          </div>
        </div>
      }
    >
      <section className="space-y-4">
        <QuickPickGuide
          categoryLabel="fiber supplement"
          primaryMetricLabel="$ / 5 g fiber"
        />

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Fiber Source &amp; Cost Table
            </h2>
            <p className="text-xs text-slate-500">
              Sorted lowest to highest by cost per 5 g of fiber. Always verify the Supplement Facts panel on the exact flavor and container size you buy.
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
          <table
            aria-label="Fiber Supplements comparison table"
            className="min-w-full divide-y divide-slate-200 text-left text-sm tabular-nums"
          >
            <caption className="sr-only">
              Fiber supplements ranked by cost per 5 g of fiber with pack price, servings, fiber source, and testing claims.
            </caption>
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3">Product</th>
                <th scope="col" className="px-4 py-3">Source</th>
                <th scope="col" className="px-4 py-3">Type</th>
                <th scope="col" className="px-4 py-3 text-right">Fiber / Serving</th>
                <th scope="col" className="px-4 py-3 text-right">Calories</th>
                <th scope="col" className="px-4 py-3 text-right">Added Sugar</th>
                <th scope="col" className="px-4 py-3">Testing Claim</th>
                <th scope="col" className="px-4 py-3 text-right">Pack &amp; Servings</th>
                <th scope="col" className="px-4 py-3 text-right">$ / 5 g Fiber</th>
                <th scope="col" className="px-4 py-3 text-right">Offer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-sm text-slate-500">
                    No active fiber SKUs found yet.
                  </td>
                </tr>
              ) : (
                ranked.map((item) => {
                  const fiberG = item.nutrients.fiber_g ?? 0;
                  const calories = item.nutrients.calories ?? 0;
                  const addedSugarG = item.nutrients.added_sugar_g ?? 0;
                  const retailPrice =
                    item.retail_price_usd !== null && item.retail_price_usd !== undefined
                      ? Number(item.retail_price_usd)
                      : null;
                  const servingsCount =
                    item.servings_per_container !== null && item.servings_per_container !== undefined
                      ? Number(item.servings_per_container)
                      : null;
                  const packServingsLabel = formatPackServings(retailPrice, servingsCount);
                  const costPerServing = calcCostPerServing(
                    retailPrice ?? 0,
                    servingsCount ?? 0
                  );
                  const costPer5g = calcCostPer5gFiber(costPerServing, fiberG);
                  const cleanVariant = formatVariantLabel(item.variant_label);

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{item.brand}</div>
                        <div className="text-xs text-slate-500">
                          {item.product_name}
                          {cleanVariant ? ` (${cleanVariant})` : ''}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap">
                        {item.nutrients.fiber_source ?? 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap">
                        {item.nutrients.fiber_type ?? 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                        {fiberG} g
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{calories} kcal</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{addedSugarG} g</td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap">
                        {item.testing_claim ?? 'Not disclosed on label'}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {packServingsLabel ? (
                          <span className="font-medium text-slate-900">{packServingsLabel}</span>
                        ) : (
                          <span
                            className="text-slate-400"
                            aria-label="Pack price not yet verified"
                          >
                            —
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-emerald-700 whitespace-nowrap">
                        {formatCurrency(costPer5g)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                       <SkuOfferLink
                        href={item.offer_url}
                        productName={`${item.brand} ${item.product_name}`}
                        priceCheckedAt={item.price_checked_at}
                        retailer={item.retailer}
                       />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Glp1SpokeLayout>
  );
}
