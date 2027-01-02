import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import './globals.css';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-VQ0V4PDYKE';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nutridupe.com'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'NutriDupe: Compare & Find Affordable Supplement Alternatives',
    template: '%s | NutriDupe',
  },
  description:
    'Research-driven supplement comparison platform. Compare active ingredient dosages, cGMP compliance, third-party testing, and price per serving.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.nutridupe.com',
    siteName: 'NutriDupe',
    title: 'NutriDupe: Compare & Find Affordable Supplement Alternatives',
    description:
      'Independent supplement comparison platform providing active ingredient analysis, match scoring, and value-per-serving breakdowns.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NutriDupe: Compare & Find Affordable Supplement Alternatives',
    description:
      'Independent supplement comparison platform providing active ingredient analysis, match scoring, and value-per-serving breakdowns.',
  },
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.nutridupe.com/#organization',
      name: 'NutriDupe',
      url: 'https://www.nutridupe.com',
      logo: 'https://www.nutridupe.com/nutridupe-logo.svg',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.nutridupe.com/#website',
      url: 'https://www.nutridupe.com',
      name: 'NutriDupe',
      publisher: { '@id': 'https://www.nutridupe.com/#organization' },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-gray-900 min-h-screen flex flex-col">
        {/* Sitewide Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />

        {/* Top Header */}
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-lg">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Logo (Links to Home) */}
            <Link href="/" className="flex items-center transition-opacity hover:opacity-85 py-1">
              <Image
                src="/nutridupe-logo.svg"
                alt="NutriDupe Research Platform"
                width={160}
                height={36}
                priority
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 md:flex">
              <Link href="/compare" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
                Compare
              </Link>
              <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
                Categories
              </Link>
              <Link href="/glp-1" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition">
                GLP-1 Hub
              </Link>
              <Link href="/research-guides" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
                Research Guides
              </Link>
              <Link href="/research-methodology" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
                How We Score
              </Link>
            </nav>

            {/* Desktop Primary CTA */}
            <div className="hidden items-center md:flex">
              <Link
                href="/compare-formulas"
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md shadow-sm transition"
              >
                All Formulas
              </Link>
            </div>

            {/* Native Mobile Menu Toggle */}
            <details className="md:hidden">
              <summary className="flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 cursor-pointer list-none focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </summary>
              <div className="fixed left-0 right-0 top-16 w-full bg-white border-b border-gray-200 shadow-2xl p-5 flex flex-col gap-3 z-50 animate-in fade-in slide-in-from-top-2">
                <Link href="/compare" className="text-sm font-semibold text-gray-800 hover:text-emerald-600 py-2 border-b border-gray-100">
                  Compare
                </Link>
                <Link href="/categories" className="text-sm font-semibold text-gray-800 hover:text-emerald-600 py-2 border-b border-gray-100">
                  Categories
                </Link>
                <Link href="/glp-1" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 py-2 border-b border-gray-100">
                  GLP-1 Hub
                </Link>
                <Link href="/research-guides" className="text-sm font-semibold text-gray-800 hover:text-emerald-600 py-2 border-b border-gray-100">
                  Research Guides
                </Link>
                <Link href="/research-methodology" className="text-sm font-semibold text-gray-800 hover:text-emerald-600 py-2 border-b border-gray-100">
                  How We Score
                </Link>
                <Link href="/about" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 py-2">
                  About
                </Link>
                <div className="pt-3 flex flex-col gap-2">
                  <Link href="/compare-formulas" className="text-xs font-semibold text-center py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg shadow-sm">
                    All Formulas
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow">{children}</main>

        {/* Global Footer */}
        <footer className="bg-gray-900 text-gray-400 text-xs py-12 border-t border-gray-800 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Brand Summary */}
              <div className="space-y-3">
                <Link href="/" className="inline-block py-1">
                  <Image
                    src="/nutridupe-logo.svg"
                    alt="NutriDupe"
                    width={140}
                    height={32}
                    className="h-8 w-auto object-contain"
                  />
                </Link>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Independent supplement comparison platform providing active ingredient analysis, match scoring, and value breakdowns.
                </p>
              </div>

              {/* Platform Links */}
              <div>
                <h4 className="text-white font-semibold mb-3">Platform</h4>
                <ul className="space-y-2">
                  <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                  <li><Link href="/compare" className="hover:text-white transition">Compare</Link></li>
                  <li><Link href="/categories" className="hover:text-white transition">Categories</Link></li>
                  <li><Link href="/glp-1" className="hover:text-white transition">GLP-1 Hub</Link></li>
                  <li><Link href="/research-guides" className="hover:text-white transition">Research Guides</Link></li>
                  <li><Link href="/research-methodology" className="hover:text-white transition">How We Score</Link></li>
                  <li><Link href="/author" className="hover:text-white transition">Author &amp; Editorial</Link></li>
                  <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                </ul>
              </div>

              {/* Legal & Support Links */}
              <div>
                <h4 className="text-white font-semibold mb-3">Legal &amp; Support</h4>
                <ul className="space-y-2">
                  <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
                  <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                  <li><Link href="/disclosure" className="hover:text-white transition">Affiliate Disclosure</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
                </ul>
              </div>
            </div>

            {/* Mandatory FDA & Legal Disclaimers */}
            <div className="border-t border-gray-800 pt-6 text-[11px] text-gray-400 space-y-3 leading-relaxed">
              <p>
                <strong>FDA Disclaimer:</strong> Statements made on this website have not been evaluated by the Food and Drug Administration. Products discussed are not intended to diagnose, treat, cure, or prevent any disease. Always consult with a qualified healthcare professional before starting any supplement regimen.
              </p>
              <p>
                <strong>Affiliate Disclosure:</strong> NutriDupe is an independent research platform. We may earn a commission from purchases made through our links, at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.
              </p>
              <p>© {new Date().getFullYear()} NutriDupe. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
