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
              <Link href="/research-guides" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
                Research Guides
              </Link>
              <Link href="/research-methodology" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition">
                How We Score
              </Link>
            </nav>

            {/* Desktop Primary CTA — Restored to /compare-formulas */}
            <div className="hidden items-center md:flex">
              <Link
                href="/compare-formulas"
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-md shadow-sm transition"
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
                  <Link href="/compare-formulas" className="text-xs font-semibold text-center py-2.5 bg-emerald-600 text-white rounded-lg shadow-sm">
                    All Formulas
                  </Link>
                </div>
              </div>
            </details>
          </div>
        </header>
