import { Info } from 'lucide-react';
import { DEMO_DATA_NOTICE } from '@/data/demoData';
import { cn } from '@/utils/cn';

interface DemoNoticeBannerProps {
  message?: string;
  className?: string;
}

export function DemoNoticeBanner({
  message = DEMO_DATA_NOTICE,
  className,
}: DemoNoticeBannerProps) {
  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-2.5 rounded-xl border border-coral-200 bg-coral-50/70 px-4 py-3 text-xs leading-relaxed text-forest-900',
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-coral-600" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
