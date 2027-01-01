import type { Metadata } from 'next';
import Link from 'next/link';
import { Glp1SpokeLayout } from '@/components/glp1/spoke-layout';
import { QuickPickGuide } from '@/components/glp1/quick-pick-guide';
import { SkuOfferLink } from '@/components/glp1/sku-offer-link';
import {
  getGlp1SkusByCategory,
  calcCostPerServing,
  calcProteinPer100Kcal,
  calcCostPer25gProtein,
} from '@/lib/glp1-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'RTD Protein Shakes for GLP-1 Nutrition: Label & Cost Comparison | NutriDupe',
  description:
    'Compare ready-to-drink protein shakes by protein per 100 kcal, grams of protein per bottle, fiber, added sugar, sodium, and exact cost per 25 g of protein.',
  alternates: {
    canonical: '/glp-1/shakes',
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
  // Collapse double-wrapped trailing parens like "Chocolate (11 fl oz))" or "(Chocolate (11 fl oz))"
  return trimmed.replace(/^\((.+)\)$/, '$1').replace(/\(\s*([^()]+?)\s*\(\s*([^()]+?)\s*\)\s*\)/g, '$1 · $2');
};

export default async function Glp1ShakesPage() {
  const skus = await getGlp1SkusByCategory('shakes');

  const ranked = [...skus].sort((a, b) => {
    const densityA = calcProteinPer100Kcal(a.nutrients.protein_g, a.nutrients.calories);
    const densityB = calcProteinPer100Kcal(b.nutrients.protein_g, b.nutrients.calories);
    return densityB - densityA;
  });

  return (
    <Glp1SpokeLayout
      spokeNumber={2}
      title="RTD Protein Shakes Compared"
      subtitle="Ranked by protein per 100 kcal alongside protein per bottle, calories, fiber, added sugar, sodium, and exact cost per 25 g of protein."
      breadcrumbLabel="RTD Protein Shakes"
      canonicalPath="/glp-1/shakes"
      prevLink={{ href: '/glp-1/protein-powders', label: 'Protein Powders' }}
      nextLink={{ href: '/glp-1/fiber', label: 'Fiber Supplements' }}
      methodology={
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-slate-900">
              1. Protein per 100 kcal (Lean Density Score)
            </p>
            <p className="mt-0.5">
              Formula:{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] font-mono text-slate-800">
                (protein_g / calories) * 100
              </code>
            </p>
            <p className="mt-1 text-slate-500">
              Example: A ready-to-drink bottle with 30 g protein and 150 kcal scores (30 / 150) * 100 ={' '}
              <strong>20.0 g</strong> of protein per 100 kcal. Higher values mean leaner protein density per calorie consumed.
            </p>
          </div>

          <div>
            <p className="font-semibold text-slate-900">
              2. Cost per 25 g of Protein (Normalized Price)
            </p>
            <p className="mt-0.5">
              Formula:{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] font-mono text-slate-800">
                (retail_price / bottles_per_pack) * (25 / protein_g)
              </code>
            </p>
            <p className="mt-1 text-slate-500">
              This normalizes different bottle sizes, pack counts, and protein doses onto one fair apples-to-apples benchmark. All prices reflect baseline retail snapshots stored in the NutriDupe database.
            </p>
          </div>
        </div>
      }
    >
      <section className="space-y-4">
        <QuickPickGuide
          categoryLabel="RTD shake"
          primaryMetricLabel="$ / 25 g protein"
        />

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
          <table
            aria-label="RTD Protein Shakes comparison table"
            className="min-w-full divide-y divide-slate-200 text-left text-sm tabular-nums"
          >
            <caption className="sr-only">
              Ready-to-drink protein shakes ranked by protein per 100 kcal with pack price, servings, and cost per 25 g protein.
            </caption>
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
                <th scope="col" className="px-4 py-3 text-right">Pack &amp; Servings</th>
                <th scope="col" className="px-4 py-3 text-right">$ / 25 g Protein</th>
                <th scope="col" className="px-4 py-3 text-right">Offer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ranked.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-4 py-8 text-center text-sm text-slate-500">
                    No active RTD shake SKUs found yet.
                  </td>
                </tr>
              ) : (
                ranked.map((item) => {
                  const proteinG = item.nutrients.protein_g ?? 0;
                  const calories = item.nutrients.calories ?? 0;
                  const fiberG = item.nutrients.fiber_g ?? 0;
                  const addedSugarG = item.nutrients.added_sugar_g ?? 0;
                  const sodiumMg = item.nutrients.sodium_mg ?? 0;
                  const density = calcProteinPer100Kcal(proteinG, calories);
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
                  const costPer25g = calcCostPer25gProtein(costPerServing, proteinG);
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
                        {item.nutrients.base_type ?? 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-emerald-700 whitespace-nowrap">
                        {density.toFixed(1)} g
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{proteinG} g</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{calories} kcal</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{fiberG} g</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{addedSugarG} g</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">{sodiumMg} mg</td>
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
                      <td className="px-4 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">
                        {formatCurrency(costPer25g)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <SkuOfferLink
                          href={item.affiliate_url}
                          priceCheckedAt={item.price_checked_at}
                          productName={`${item.brand} ${item.product_name}`}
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
