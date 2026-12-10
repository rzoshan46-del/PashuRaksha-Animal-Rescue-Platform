import { cn } from '@/utils/cn';

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
}

/**
 * PashuRaksha primary brand mark pairing forest green trust with coral warmth.
 */
export function BrandLogo({ className, showTagline = false }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-forest-700 text-cream-50 shadow-sm"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 21s-7-4.35-7-10.2V5.8L12 3l7 2.8v5C19 16.65 12 21 12 21Z" />
          <circle cx="9.5" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="12" cy="8.5" r="0.9" fill="currentColor" stroke="none" />
          <path
            d="M9.6 13.3c0-1.1 1.05-1.9 2.4-1.9s2.4.8 2.4 1.9c0 .9-.8 1.5-2.4 1.5s-2.4-.6-2.4-1.5Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-cream-100 bg-coral-500" />
      </span>
      <div className="flex flex-col">
        <span className="font-display text-lg font-bold leading-none tracking-tight text-forest-800">
          Pashu<span className="text-coral-600">Raksha</span>
        </span>
        {showTagline ? (
          <span className="mt-0.5 text-[11px] font-medium tracking-wide text-muted-foreground">
            Rescue &middot; Welfare &middot; Adoption
          </span>
        ) : null}
      </div>
    </div>
  );
}
