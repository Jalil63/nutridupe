interface SkuOfferLinkProps {
  href: string | null;
  productName: string;
  priceCheckedAt?: string | null;
}

export function SkuOfferLink({
  href,
  productName,
  priceCheckedAt,
}: SkuOfferLinkProps) {
  if (!href) {
    return (
      <div className="text-right leading-tight">
        <span className="text-[11px] text-slate-400">Label snapshot</span>
        {priceCheckedAt ? (
          <div className="text-[10px] text-slate-400">{priceCheckedAt}</div>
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
        Affiliate link{priceCheckedAt ? ` · ${priceCheckedAt}` : ''}
      </div>
    </div>
  );
}
