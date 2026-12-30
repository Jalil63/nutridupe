import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Editorial Team & Author',
  description:
    'Who maintains NutriDupe, how we audit supplement labels, and how our research-only scoring methodology works.',
  alternates: {
    canonical: '/author',
  },
};

export default function AuthorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <nav className="text-xs font-medium text-gray-500">
        <Link href="/" className="hover:text-emerald-600 transition">
          Home
        </Link>{' '}
        / <span className="text-gray-900">Author</span>
      </nav>

      <header className="space-y-3 border-b border-gray-200 pb-6">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Editorial Transparency
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
          NutriDupe Editorial Team
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed">
          NutriDupe is an independent, research-driven supplement comparison platform built to make label math, active ingredient dosages, and normalized cost per serving transparent and verifiable.
        </p>
      </header>

      <section className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <h2 className="text-lg font-bold text-gray-900">How We Audit Products</h2>
        <p>
          We do not run physical lab assays or publish paid brand reviews. Every comparison table is compiled from publicly available Supplement Facts panels, Nutrition Facts labels, brand-stated cGMP and third-party testing disclosures, and point-in-time retail price snapshots.
        </p>
        <p>
          Where a product is not a direct 1:1 substitute, such as comparing botanical options against a probiotic reference benchmark, we mark it as a category pair rather than claiming equivalence.
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-gray-700">
        <h2 className="text-base font-bold text-gray-900">More Transparency Links</h2>
        <ul className="space-y-2 text-emerald-700 font-medium">
          <li>
            <Link href="/research-methodology" className="hover:underline">
              Research Methodology &amp; How We Score →
            </Link>
          </li>
          <li>
            <Link href="/disclosure" className="hover:underline">
              Affiliate Disclosure →
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:underline">
              Contact &amp; Corrections →
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
