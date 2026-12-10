import { Badge } from '@/components/ui/badge';

interface StatusPillProps {
  configured: boolean;
  configuredLabel?: string;
  unconfiguredLabel?: string;
}

export function StatusPill({
  configured,
  configuredLabel = 'Configured',
  unconfiguredLabel = 'Not configured',
}: StatusPillProps) {
  return (
    <Badge variant={configured ? 'success' : 'coral'}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          configured ? 'bg-forest-600' : 'bg-coral-500'
        }`}
        aria-hidden="true"
      />
      {configured ? configuredLabel : unconfiguredLabel}
    </Badge>
  );
}
