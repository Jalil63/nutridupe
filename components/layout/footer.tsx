'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import CardLegendModal from '@/components/CardLegendModal';

export function Footer() {
  const [isLegendOpen, setIsLegendOpen] = useState(false);

  return (
    <footer className="border-t border-border bg-secondary/50">
      {/* Interactive Legend Trigger Banner */}
      <div className="border-b border-emerald-200/60 bg-emerald-50/50 py-3 text-center">
        <button
          onClick={() => setIsLegendOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-white text-emerald-800 text-xs font-semibold rounded-full border border-emerald-300 shadow-sm hover:bg-emerald-100/50 transition"
        >
          <span>💡</span> How to Read Comparisons & Metrics
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Quick Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/compare" className="hover:text-foreground transition-colors">
            Compare
          </Link>
          <Link href="/categories" className="hover:text-foreground transition-colors">
            Categories
          </Link>
          <Link
            href="/glp-1"
            className="font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            GLP-1 Nutrition
          </Link>
          <Link href="/research-guides" className="hover:text-foreground transition-colors">
            Research Guides
          </Link>
          <Link href="/research-methodology" className="hover:text-foreground transition-colors">
            Methodology
          </Link>
          <Link href="/author" className="hover:text-foreground transition-colors">
            Author &amp; Editorial
          </Link>
          <Link href="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="/disclosure" className="hover:text-foreground transition-colors">
            Disclosure
          </Link>
          <Link href="/contact" className="hover:text-foreground transition-colors">
            Contact
          </Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">
            Terms
          </Link>
        </nav>

        {/* Disclaimers Section */}
        <div className="rounded-lg bg-muted p-4 space-y-3">
          <p className="text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">FDA Disclaimer:</strong>{' '}
            These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease. NutriDupe is an independent research and comparison platform and does not provide medical advice. Always consult a qualified healthcare professional before starting any supplement regimen.
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground pt-3 border-t border-border/50">
            <strong className="font-semibold text-foreground">Price & Savings Disclaimer:</strong>{' '}
            Benchmark comparison prices and cost-per-serving metrics are calculated using baseline MSRP. Live prices on third-party retailers (such as Amazon or official brand storefronts) may vary based on active Subscribe & Save discounts, seller promotions, or local taxes.
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NutriDupe. All rights reserved.
        </p>
      </div>

      {/* Render Interactive Demo Modal */}
      <CardLegendModal isOpen={isLegendOpen} onClose={() => setIsLegendOpen(false)} />
    </footer>
  );
}

export default Footer;
