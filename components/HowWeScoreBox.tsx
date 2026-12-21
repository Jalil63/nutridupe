import Link from 'next/link';

export default function HowWeScoreBox() {
  return (
    <div className="my-8 rounded-xl border border-border bg-secondary/30 p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          How We Score (Research-Only Methodology)
        </h3>
        <Link
          href="/research-methodology"
          className="text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80"
        >
          Read full methodology →
        </Link>
      </div>
      <div className="mt-4 grid gap-4 text-sm leading-relaxed text-muted-foreground sm:grid-cols-3">
        <div>
          <span className="font-semibold text-foreground">1. Label-Match Math:</span>{' '}
          We compare active ingredients and dosages directly from Supplement Facts panels.
        </div>
        <div>
          <span className="font-semibold text-foreground">2. Price per Serving:</span>{' '}
          Listed retail price divided by total servings on the label—no marketing hype.
        </div>
        <div>
          <span className="font-semibold text-foreground">3. No Physical Lab Assays:</span>{' '}
          We do not buy or lab-test bottles. Look for brand-published NSF, USP, or third-party
          certifications before buying.
        </div>
      </div>
    </div>
  );
}
