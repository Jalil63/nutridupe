import Link from 'next/link';

interface QuickPickGuideProps {
  primaryMetricLabel: string;
  categoryLabel: string;
}

export function QuickPickGuide({
  primaryMetricLabel,
  categoryLabel,
}: QuickPickGuideProps) {
  return (
    <aside
      aria-label="How to pick in 30 seconds"
      className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs text-slate-700"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h2 className="text-sm font-bold text-slate-900">
          How to pick a {categoryLabel} in 30 seconds
        </h2>
        <span className="text-[11px] font-medium text-emerald-800">
          Label-math first, not hype
        </span>
      </div>

      <ul className="space-y-1.5 leading-relaxed list-disc pl-4">
        <li>
          <strong>Safety &amp; tolerance first:</strong> Check allergens, added sugar,
          stimulants, and third-party testing badges, and confirm fit with your
          prescriber or dietitian.
        </li>
        <li>
          <strong>Match the job, not just the label:</strong> Use label-match notes
          (such as 90% Label Match cues) as a starting filter, then verify the
          exact Supplement Facts panel on the container you buy.
        </li>
        <li>
          <strong>Compare normalized cost:</strong> Scan <strong>{primaryMetricLabel}</strong>{' '}
          across rows so tub sizes and scoop counts stay apples-to-apples.
        </li>
      </ul>

      <div className="mt-3 pt-2.5 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
        <span>
          Spot a reformulation or price change?{' '}
          <Link href="/contact" className="font-semibold text-emerald-700 underline">
            Send a label update
          </Link>
        </span>
        <Link href="/disclosure" className="underline hover:text-slate-900">
          Affiliate disclosure
        </Link>
      </div>
    </aside>
  );
}
