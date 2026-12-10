import { Badge } from '@/components/ui/badge';
import type {
  AdoptionStatus,
  RescueStatus,
  UrgencyLevel,
} from '@/types/rescue';

const URGENCY_META: Record<
  UrgencyLevel,
  { label: string; variant: 'coral' | 'default' | 'secondary' | 'outline' }
> = {
  critical: { label: 'Critical', variant: 'coral' },
  high: { label: 'High Priority', variant: 'coral' },
  moderate: { label: 'Moderate', variant: 'secondary' },
  low: { label: 'Low', variant: 'outline' },
};

const RESCUE_STATUS_META: Record<
  RescueStatus,
  { label: string; variant: 'coral' | 'success' | 'secondary' | 'outline' }
> = {
  reported: { label: 'Reported', variant: 'coral' },
  dispatched: { label: 'Dispatched', variant: 'secondary' },
  in_treatment: { label: 'In Treatment', variant: 'secondary' },
  stabilized: { label: 'Stabilized', variant: 'success' },
  closed: { label: 'Closed', variant: 'outline' },
};

const ADOPTION_STATUS_META: Record<
  AdoptionStatus,
  { label: string; variant: 'success' | 'coral' | 'secondary' }
> = {
  available: { label: 'Available', variant: 'success' },
  pending_review: { label: 'Application in Review', variant: 'coral' },
  adopted: { label: 'Adopted', variant: 'secondary' },
};

export function UrgencyBadge({ urgency }: { urgency: UrgencyLevel }) {
  const meta = URGENCY_META[urgency];
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}

export function RescueStatusBadge({ status }: { status: RescueStatus }) {
  const meta = RESCUE_STATUS_META[status];
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}

export function AdoptionStatusBadge({ status }: { status: AdoptionStatus }) {
  const meta = ADOPTION_STATUS_META[status];
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}
