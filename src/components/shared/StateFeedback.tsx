import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

interface StateBoxProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function LoadingState({
  title = 'Loading workspace data',
  description = 'Preparing the requested view...',
  className,
}: Partial<StateBoxProps>) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center',
        className
      )}
    >
      <Loader2 className="h-7 w-7 animate-spin text-forest-600" aria-hidden="true" />
      <p className="mt-3 text-sm font-semibold text-forest-900">{title}</p>
      <p className="mt-1 max-w-md text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: StateBoxProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-cream-50 px-6 py-12 text-center',
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-200 text-forest-700">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-3 text-sm font-semibold text-forest-900">{title}</p>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
        {description}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

interface ErrorStateProps extends StateBoxProps {
  onRetry?: () => void;
}

export function ErrorState({
  title,
  description,
  onRetry,
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-coral-200 bg-coral-50/70 px-6 py-10 text-center',
        className
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-100 text-coral-700">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-3 text-sm font-semibold text-forest-900">{title}</p>
      <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
        {description}
      </p>
      {onRetry ? (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
