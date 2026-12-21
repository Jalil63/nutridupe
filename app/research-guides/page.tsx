import React from 'react';
import Link from 'next/link';
import HowWeScoreBox from '@/components/HowWeScoreBox';
import EmailSignupBox from '@/components/EmailSignupBox';

export default function ResearchGuidesIndex() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 text-slate-800">
      <header className="text-center mb-12">
        <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border border-emerald-200">
          Research Guides
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          NutriDupe Research Guides &amp; Scientific Audits
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg">
          Evidence-based breakdowns, active-ingredient audits, and price-per-serving analyses.
        </p>
      </header>

      {/* Featured Article */}
      <div className="mb-12">
        <Link
          href="/research-guides/science-of-supplement-duping"
          className="block bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 hover:border-emerald-500 hover:shadow-lg transition-all group"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-lg text-xs uppercase tracking-wider">
              Featured Article
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                <span>Methodology &amp; Science</span>
                <span>•</span>
                <span>6 Min Read</span>
                <span>•</span>
                <span>November 2026</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-3">
                The Science of Supplement Duping: How to Spot Clinical Equivalents and Stop Overpaying
              </h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Supplement &quot;duping&quot; isn&apos;t about buying cheap knockoffs. It is the systematic process of matching active chemical forms, bioavailable chelates, precise milligram dosages, and third-party certifications (NSF/USP).
              </p>
              <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Full Guide &rarr;
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Grid of Secondary Articles */}
      <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 text-center">
        More Research Guides &amp; Audits
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Latest Guide: 4 Daily Supplements Compared */}
        <Link
          href="/research-guides/4-daily-supplements-compared"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Price &amp; Label Audit</span>
              <span>•</span>
              <span>Dec 11, 2026</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              4 Daily Supplements Compared by Cost Per Serving and Label Match
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Cost per serving and label match breakdowns across probiotics, greens powders, berberine, and daily multivitamins.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Guide: 9 Supplement Pairs Compared */}
        <Link
          href="/research-guides/9-supplement-pairs-compared"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Price &amp; Label Audit</span>
              <span>•</span>
              <span>Nov 25, 2026</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              9 Supplement Pairs Compared: Up to 89% Cheaper per Serving
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Side-by-side label match scores, category pair notes, and per-serving pricing across 16 listed products on NutriDupe.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Article 1: AG1 Audit */}
        <Link
          href="/research-guides/athletic-greens-ag1-audit"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Scientific Audit</span>
              <span>•</span>
              <span>7 Min Read</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              Athletic Greens AG1: Scientific Analysis &amp; Top cGMP Alternatives
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Our active-ingredient audit reveals cGMP alternatives delivering equivalent profiles at half the cost.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Article 2: Magnesium */}
        <Link
          href="/research-guides/magnesium-glycinate-vs-oxide"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Bioavailability Guide</span>
              <span>•</span>
              <span>5 Min Read</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              Magnesium Glycinate vs. Oxide: Bioavailability Breakdown
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Why magnesium oxide absorbs at just 4% while chelated glycinate reaches over 80%.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Article 3: KSM-66 */}
        <Link
          href="/research-guides/ksm-66-ashwagandha"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Ingredient Deep Dive</span>
              <span>•</span>
              <span>6 Min Read</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              KSM-66 Ashwagandha: Sourcing Standards &amp; Equivalents
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Comparing KSM-66 root extraction against generic powders to identify verified alternatives.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Article 4: Creatine */}
        <Link
          href="/research-guides/creatine-monohydrate-vs-hcl"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Scientific Audit</span>
              <span>•</span>
              <span>6 Min Read</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              Creatine Monohydrate vs. HCL: Bioavailability Breakdown
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Comparing solubility, saturation protocols, and price-per-gram delta between Monohydrate and HCL.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Article 5: Omega-3 */}
        <Link
          href="/research-guides/omega-3-fish-oil-triglyceride-vs-ethyl-ester"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Scientific Audit</span>
              <span>•</span>
              <span>7 Min Read</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              Omega-3 Fish Oil: Triglyceride vs. Ethyl Ester &amp; IFOS Standards
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Evaluating rTG bioavailability, oxidation TOTOX limits, and active EPA/DHA ratio auditing.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

        {/* Article 6: Vitamin D3 + K2 */}
        <Link
          href="/research-guides/vitamin-d3-k2-synergy-and-carrier-oils"
          className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-semibold text-emerald-700">Scientific Audit</span>
              <span>•</span>
              <span>6 Min Read</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
              Vitamin D3 + K2: Synergistic Ratios &amp; Fat-Soluble Carriers
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Auditing trans-MK-7 isomer ratios, arterial calcification prevention, and MCT carrier oil uptake.
            </p>
          </div>
          <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read Guide &rarr;
          </span>
        </Link>

      </div>

      {/* Research-Only Methodology Trust Box */}
      <HowWeScoreBox />

      {/* Email Signup Box */}
      <EmailSignupBox source="research-guides" />
    </div>
  );
}
