import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us | NutriDupe',
  description:
    'Contact NutriDupe to report Supplement Facts updates, pricing discrepancies, or general inquiries.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Contact NutriDupe
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Have a label correction, updated retail serving count, or partnership inquiry for NutriDupe? Use the details below.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-slate-700 leading-relaxed">
        <p>
          <strong>Website:</strong> https://www.nutridupe.com
        </p>
        <p>
          <strong>Corrections &amp; Support:</strong> Include the product brand, exact variant or container size, and the URL of the comparison table you reviewed.
        </p>
      </section>

      <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
        <Link href="/disclosure" className="text-slate-600 hover:text-slate-900 underline underline-offset-4">
          Affiliate Disclosure
        </Link>
        <Link href="/glp-1" className="font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4">
          Back to GLP-1 Hub
        </Link>
      </div>
    </div>
  );
}
