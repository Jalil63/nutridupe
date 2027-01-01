import { formatRetailerLabel, type Glp1Retailer } from '@/lib/glp1-data';

interface SkuOfferLinkProps {
  href: string | null;
  productName: string;
  priceCheckedAt?: string | null;
  retailer?: Glp1Retailer | null;
}

function formatSnapshotDate(value?: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return trimmed;
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function SkuOfferLink({
  href,
  productName,
  priceCheckedAt,
  retailer,
}: SkuOfferLinkProps) {
  const formattedDate = formatSnapshotDate(priceCheckedAt);
  const retailerLabel = formatRetailerLabel(retailer);

  if (!href) {
    return (
      <div className="text-right leading-tight">
        <span className="text-[11px] text-slate-400">Label snapshot</span>
        {formattedDate ? (
          <div className="text-[10px] text-slate-400">{formattedDate}</div>
        ) : null}
      </div>
    );
  }

  const metaLabel = retailerLabel ? `${retailerLabel} · Affiliate` : 'Affiliate link';

  return (
    <div className="text-right leading-tight">
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        aria-label={
          retailerLabel
            ? `Check ${productName} price at ${retailerLabel} (affiliate link)`
            : `Check ${productName} price (affiliate link)`
        }
        className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
      >
        {retailerLabel ? `Check at ${retailerLabel} ->` : 'Check price ->'}
      </a>
      <div className="text-[10px] text-slate-500">
        {metaLabel}
        {formattedDate ? ` · ${formattedDate}` : ''}
      </div>
    </div>
  );
}
