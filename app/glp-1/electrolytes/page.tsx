import type { Metadata } from 'next';
import Link from 'next/link';
import { Glp1SpokeLayout } from '@/components/glp1/spoke-layout';
import { QuickPickGuide } from '@/components/glp1/quick-pick-guide';
import { SkuOfferLink } from '@/components/glp1/sku-offer-link';
import {
  getGlp1SkusByCategory,
  calcCostPerServing,
} from '@/lib/glp1-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Electrolytes for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare electrolyte powders and stick packs by sodium, potassium, magnesium, added sugar, sweetener, testing claims, and exact cost per serving.',
  alternates: {
    canonical: '/glp-1/electrolytes',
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

export default async function Glp1ElectrolytesPage() {
  const skus = await getGlp1SkusByCategory('electrolytes');

  const ranked = [...skus].sort((a, b) => {
    const costA = calcCostPerServing(
      Number(a.retail_price_usd),
      Number(a.servings_per_container)
    );
    const costB = calcCostPerServing(
      Number(b.retail_price_usd),
      Number(b.servings_per_container)
    );
    return costA - costB;
  });

  return (
    <Glp1SpokeLayout
      spokeNumber={4}
      title="Electrolytes Compared"
      subtitle="Side-by-side label audit of sodium, potassium, magnesium, added sugar, sweetener type, testing claims, and exact cost per serving."
      breadcrumbLabel="Electrolytes"
      canonicalPath="/glp-1/electrolytes"
      prevLink={{ href: '/glp-1/fiber', label: 'Fiber Supplements' }}
      nextLink={{ href: '/glp-1/micronutrients', label: 'Micronutrients' }}
      methodology={
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-slate-900">
              1. Cost per Serving (Normalized Price)
            </p>
            <p className="mt-0.5">
              Formula:{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] font-mono text-slate-800">
                retail_price / servings_per_container
              </code>
            </p>
            <p className="mt-1 text-slate-500">
              Example: A $30.00 box with 30 stick packs costs $30.00 / 30 ={' '}
              <strong>$1.00</strong> per serving. All prices reflect baseline retail snapshots stored in the NutriDupe database.
            </p>
          </div>

          <div>
            <p className="font-semibold text-slate-900">
              2. Sodium and Blood Pressure Check
            </p>
            <p className="mt-0.5 text-slate-500">
              Electrolyte blends vary widely from low-sodium daily mixes (55 mg) to high-sodium formulas (1,000 mg). Confirm electrolyte targets with your prescriber, especially if you manage blood pressure or kidney health.
            </p>
          </div>
        </div>
      }
    >
      <section className="space-y-4">
        <QuickPickGuide
          categoryLabel="electrolyte"
          primaryMetricLabel="$ / 500 mg sodium"
        />

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Electrolyte Ratio &amp; Cost Table
            </h2>
            <p className="text-xs text-slate-500">
              Sorted lowest to highest by cost per serving. Always verify the Supplement Facts panel on the exact flavor and pack size you buy.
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
            aria-label="Electrolytes comparison table"
            className="min-w-full divide-y divide-slate-200 text-left text-sm tabular-nums"
          >
            <caption className="sr-only">
              Electrolyte supplements ranked by cost per serving with pack price, servings, sodium, potassium, magnesium, and sweetener.
            </caption>
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3">Product</th>
                <th scope="col" className="px-4 py-3">Format</th>
                <th scope="col" className="px-4 py-3 text-right">Sodium</th>
                <th scope="col" className="px-4 py-3 text-right">Potassium</th>
                <th scope="col" className="px-4 py-3 text-right">Magnesium</th>
                <th scope="col" className="px-4 py-3 text-right">Added Sugar</th>
                <th scope="col" className="px-4 py-3">Sweetener</th>
                <th scope="col" className="px-4 py-3 text-right">Pack &amp; Servings</th>
                <th scope="col" className="px-4 py-3 text-right">$ / Serving</th>
                <th scope="col" className="px-4 py-3 text-right">Offer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-sm text-slate-500">
                    No active electrolyte SKUs found yet.
                  </td>
                </tr>
              ) : (
                ranked.map((item) => {
                  const sodiumMg = item.nutrients.sodium_mg ?? 0;
                  const potassiumMg = item.nutrients.potassium_mg ?? 0;
                  const magnesiumMg = item.nutrients.magnesium_mg ?? 0;
                  const addedSugarG = item.nutrients.added_sugar_g ?? 0;
                  const sweetener = item.nutrients.sweetener ?? 'N/A';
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
                        {item.format ?? 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                        {sodiumMg} mg
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{potassiumMg} mg</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{magnesiumMg} mg</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{addedSugarG} g</td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap">{sweetener}</td>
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
                        {formatCurrency(costPerServing)}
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
