import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure | NutriDupe',
  description:
    'How NutriDupe evaluates supplement labels, calculates comparison metrics, and discloses affiliate links.',
  alternates: {
    canonical: '/disclosure',
  },
};

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Affiliate Disclosure
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          NutriDupe is an independent supplement research and comparison platform. Some links on this site, including links inside GLP-1 nutrition guides and comparison tables, may be affiliate links.
        </p>
      </div>

      <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
        <p>
          If you click an affiliate link and complete a purchase, NutriDupe may earn a commission at no additional cost to you. As an Amazon Associate, NutriDupe earns from qualifying purchases.
        </p>
        <p>
          Affiliate relationships do not alter our formula-based calculations, serving-size normalizations, or label-density rankings. Always verify the Supplement Facts panel on the exact product container you purchase.
        </p>
        <p>
          Statements made on this website have not been evaluated by the Food and Drug Administration. Products referenced are not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </section>

      <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
        <Link href="/glp-1" className="font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4">
          Back to GLP-1 Hub
        </Link>
        <Link href="/contact" className="text-slate-600 hover:text-slate-900 underline underline-offset-4">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
