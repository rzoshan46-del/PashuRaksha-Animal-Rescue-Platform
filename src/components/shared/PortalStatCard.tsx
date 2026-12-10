import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface PortalStatCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'forest' | 'coral';
}

export function PortalStatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = 'forest',
}: PortalStatCardProps) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="font-display text-2xl font-bold text-forest-900">{value}</p>
          <p className="text-xs text-muted-foreground">{detail}</p>
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
            tone === 'coral'
              ? 'bg-coral-50 text-coral-600'
              : 'bg-forest-50 text-forest-700'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}
