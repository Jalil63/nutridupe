import Link from 'next/link';
import { getCategories, getBenchmarks } from '@/lib/data';
import { HomeSearch } from '@/components/home/home-search';
import { CategoryPills } from '@/components/home/category-pills';
import { BenchmarkCard } from '@/components/home/benchmark-card';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import HowWeScoreBox from '@/components/HowWeScoreBox';
import EmailSignupBox from '@/components/EmailSignupBox';
import { ShieldCheck, FlaskConical, DollarSign, TrendingDown } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let categories = [];
  let benchmarks = [];

  try {
    const [fetchedCategories, fetchedBenchmarks] = await Promise.all([
      getCategories(),
      getBenchmarks(),
    ]);
    categories = fetchedCategories || [];
    benchmarks = fetchedBenchmarks || [];
  } catch (error) {
    console.warn('Database not fully ready, rendering page safely with fallback data:', error);
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-sage">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" />
              Free Label-Match &amp; Price-per-Serving Audits (No Paywall)
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Compare <span className="text-primary">supplement labels</span> &amp; pay less per serving
            </h1>
            <p className="mt-6 text-balance text-lg text-muted-foreground">
              Side-by-side audits of premium wellness brands vs. affordable alternatives, comparing active ingredients, doses, brand testing claims, and exact cost per serving.
            </p>
            <div className="mt-8">
              <HomeSearch />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <Link
                href="/compare"
                className="font-semibold text-primary underline underline-offset-4 hover:opacity-80"
              >
                Browse all comparisons →
              </Link>
              <Link
                href="/research-methodology"
                className="font-medium hover:text-foreground transition"
              >
                How we score (research-only)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      {categories.length > 0 && (
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Browse by Category
            </h2>
            <CategoryPills categories={categories} />
          </div>
        </section>
      )}

      {/* Stats Bar */}
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          <StatCard icon={ShieldCheck} label="cGMP Claims" value="Reviewed" />
          <StatCard icon={FlaskConical} label="Testing Claims" value="Reviewed" />
          <StatCard icon={TrendingDown} label="Active Match" value="78%–100%" />
          <StatCard icon={DollarSign} label="Cost per Serving" value="From $0.17" />
        </div>
      </section>

      {/* Benchmark Products */}
      {benchmarks.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Featured Comparisons
              </h2>
              <p className="mt-2 text-muted-foreground">
                Click a premium product below to see its label-audited alternatives side-by-side.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benchmarks.map((product) => (
              <BenchmarkCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Research-Only Methodology Trust Box */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <HowWeScoreBox />
      </section>

      {/* Ad Slot */}
      <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <AdSlot label="Advertisement" />
      </section>

      {/* Interactive How It Works & Modal Section */}
      <HowItWorksSection />

      {/* Email Signup Box */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <EmailSignupBox source="homepage" />
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-lg font-bold">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function AdSlot({ label }: { label: string }) {
  return (
    <div className="flex min-h-[90px] items-center justify-center rounded-lg border border-dashed border-border bg-muted/50">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">
        {label} · Google AdSense
      </span>
    </div>
  );
}
