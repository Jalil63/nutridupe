interface SkuOfferLinkProps {
  href: string | null;
  productName: string;
  priceCheckedAt?: string | null;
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
}: SkuOfferLinkProps) {
  const formattedDate = formatSnapshotDate(priceCheckedAt);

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

  return (
    <div className="text-right leading-tight">
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        aria-label={`Check ${productName} price (affiliate link)`}
        className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
      >
        Check price -&gt;
      </a>
      <div className="text-[10px] text-slate-500">
        Affiliate link{formattedDate ? ` · ${formattedDate}` : ''}
      </div>
    </div>
  );
}
