import type { Metadata } from 'next';
import {
  getBenchmarkBySlug,
  getAllBenchmarks,
  calculateSavings,
  getCostPerServing,
} from '@/lib/data';
import { notFound } from 'next/navigation';
import { DupeCard } from '@/components/compare/dupe-card';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  try {
    const benchmarks = await getAllBenchmarks();
    return (benchmarks || []).map((b) => ({
      slug: b.slug,
    }));
  } catch (error) {
    return [];
  }
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
  const resolvedParams = params instanceof Promise ? await params : params;
  const slug = resolvedParams?.slug;
  const benchmark = slug ? await getBenchmarkBySlug(slug) : null;

  if (!benchmark) {
    return {
      title: 'Comparison Not Found',
      description: 'The requested supplement comparison could not be found.',
    };
  }

  const topDupe = benchmark.dupes?.[0];
  const rawMatch = (topDupe as any)?.match_percentage;
  const hasMatchScore = rawMatch !== null && rawMatch !== undefined && rawMatch !== '';
  const title = hasMatchScore
    ? `${benchmark.name} Alternatives & Formulation-Matched Dupes (Up to ${Number(rawMatch)}% Match)`
    : `${benchmark.name} Category Alternatives & Cost Comparison`;
  const description = `Compare active ingredient alignment, dosage thresholds, and cost per serving for ${benchmark.name}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.nutridupe.com/compare/${slug}`,
      type: 'article',
    },
  };
}

export default async function ComparisonPage({ params }: { params: any }) {
  const resolvedParams = params instanceof Promise ? await params : params;
  const slug = resolvedParams?.slug;
  const benchmark = slug ? await getBenchmarkBySlug(slug) : null;

  if (!benchmark) {
    notFound();
  }

  const benchmarkServingCost =
    getCostPerServing(benchmark.price, benchmark.servings_per_container) ??
    Number(benchmark.price_per_serving || 0);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Above-the-Fold FTC & Methodology Disclosure */}
      <div className="mb-6 rounded-lg bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
        <span className="font-semibold text-slate-900 uppercase tracking-wide block mb-1">
          Editorial & Affiliate Disclosure
        </span>
        <strong className="font-semibold text-slate-800">
          As an Amazon Associate I earn from qualifying purchases.
        </strong>{' '}
        NutriDupe earns commissions from retailers when you purchase through our links at no extra cost to you. Our benchmark criteria and scoring models are defined and published in advance and do not change based on commission rates.{' '}
        <a href="/research-methodology" className="text-emerald-700 underline font-medium hover:text-emerald-800">
          Read our methodology
        </a>
        .
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{benchmark.name} Alternatives</h1>
        <p className="text-gray-600 mt-2">
          Compare active ingredient alignment, cost per serving, and dosage match scores.
        </p>
      </div>

      {/* Reference Benchmark Baseline Card */}
      <div className="mb-8">
        <DupeCard
          type="benchmark"
          data={{
            name: `${benchmark.name} Benchmark Baseline`,
            targetCostPerServing: benchmarkServingCost > 0 ? `$${benchmarkServingCost.toFixed(2)}` : 'N/A',
            clinicalDoseBaseline: 'Matched to peer-reviewed literature & label thresholds',
          }}
        />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-4">Top Formulation Dupes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(benchmark.dupes || []).map((dupe: any) => {
          const hasMatchScore =
            dupe.match_percentage !== null &&
            dupe.match_percentage !== undefined &&
            dupe.match_percentage !== '';
          const matchPct: number | null = hasMatchScore ? Number(dupe.match_percentage) : null;
          const isCategoryPair = matchPct === null;

          const rawBottlePrice = dupe.price ?? dupe.retail_price;
          const bottlePriceNum =
            rawBottlePrice !== undefined && rawBottlePrice !== null && rawBottlePrice !== ''
              ? Number(rawBottlePrice)
              : null;
          const bottlePrice = bottlePriceNum !== null ? bottlePriceNum.toFixed(2) : '29.99';

          const rawServings = dupe.servings_per_container ?? dupe.servings;
          const servingsCount =
            rawServings !== undefined && rawServings !== null && Number(rawServings) > 0
              ? Number(rawServings)
              : 30;

          const dupeServingCost =
            getCostPerServing(bottlePriceNum, servingsCount) ??
            Number(dupe.price_per_serving || 0);
          const costServ = (Math.round((dupeServingCost + Number.EPSILON) * 100) / 100).toFixed(2);

          const computedSavings =
            !isCategoryPair && benchmarkServingCost > 0 && dupeServingCost > 0
              ? calculateSavings(benchmarkServingCost, dupeServingCost).percentage
              : null;

          const savingsVal = isCategoryPair
            ? null
            : computedSavings !== null
              ? String(computedSavings)
              : dupe.savings_percentage !== undefined && dupe.savings_percentage !== null
                ? String(dupe.savings_percentage)
                : '0';

          return (
            <div
              key={dupe.id || dupe.slug}
              className="flex flex-col justify-between bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <DupeCard
                type="dupe"
                data={{
                  brandName: dupe.brand_name || dupe.brand || 'Third-Party Brand',
                  productName: dupe.name || 'Alternative Formula',
                  activeMatchPercentage: matchPct,
                  isCategoryPair,
                  subScores: dupe.sub_scores ?? (
                    matchPct !== null
                      ? {
                          overlap: matchPct,
                          dosageVariance: 0,
                          bioavailabilityGrade: 5,
                        }
                      : null
                  ),
                  costPerServing: costServ,
                  retailPrice: bottlePrice,
                  servings: servingsCount,
                  savingsVsBenchmark: savingsVal,
                }}
              />

              <div className="mt-6 pt-4 border-t border-gray-100">
                <a
                  href={`/go/${dupe.slug}`}
                  target="_blank"
                  rel="sponsored nofollow"
                  className="w-full inline-block text-center bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-2 px-4 rounded-lg transition"
                >
                  View Deal & Details →
                </a>
                <p className="mt-2 text-[11px] text-slate-400 text-center">
                  Affiliate link: NutriDupe earns a commission on qualifying purchases.
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
