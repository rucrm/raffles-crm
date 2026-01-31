import { clsx } from 'clsx';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'primary' | 'accent';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-success/15 text-success border-success/30',
  warning: 'bg-warning/15 text-warning border-warning/30',
  danger: 'bg-danger/15 text-danger border-danger/30',
  neutral: 'bg-surface-700 text-text-secondary border-surface-600',
  primary: 'bg-primary/15 text-primary border-primary/30',
  accent: 'bg-accent/15 text-accent border-accent/30',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
  lg: 'text-base px-3 py-1.5',
};

export function Badge({ variant, children, size = 'md', dot = false, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 font-medium rounded-full border',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={clsx(
            'w-2 h-2 rounded-full animate-pulse',
            variant === 'success' && 'bg-success',
            variant === 'warning' && 'bg-warning',
            variant === 'danger' && 'bg-danger',
            variant === 'neutral' && 'bg-text-muted',
            variant === 'primary' && 'bg-primary',
            variant === 'accent' && 'bg-accent'
          )}
        />
      )}
      {children}
    </span>
  );
}

// Specialized badge for SLA status
interface SLABadgeProps {
  status: 'safe' | 'at_risk' | 'breached';
}

export function SLABadge({ status }: SLABadgeProps) {
  const config = {
    safe: { variant: 'success' as const, label: 'Safe' },
    at_risk: { variant: 'warning' as const, label: 'At Risk' },
    breached: { variant: 'danger' as const, label: 'Breached' },
  };

  const { variant, label } = config[status];

  return (
    <Badge variant={variant} dot>
      {label}
    </Badge>
  );
}

// Priority badge
interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = {
    low: { variant: 'neutral' as const, label: 'Low' },
    medium: { variant: 'primary' as const, label: 'Medium' },
    high: { variant: 'warning' as const, label: 'High' },
    critical: { variant: 'danger' as const, label: 'Critical' },
  };

  const { variant, label } = config[priority];

  return (
    <Badge variant={variant} size="sm">
      {label}
    </Badge>
  );
}

// Stage badge
interface StageBadgeProps {
  stage: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
}

export function StageBadge({ stage }: StageBadgeProps) {
  const config = {
    new: { variant: 'accent' as const, label: 'New' },
    contacted: { variant: 'primary' as const, label: 'Contacted' },
    qualified: { variant: 'primary' as const, label: 'Qualified' },
    proposal: { variant: 'warning' as const, label: 'Proposal' },
    negotiation: { variant: 'warning' as const, label: 'Negotiation' },
    closed_won: { variant: 'success' as const, label: 'Closed Won' },
    closed_lost: { variant: 'danger' as const, label: 'Closed Lost' },
  };

  const { variant, label } = config[stage];

  return (
    <Badge variant={variant}>
      {label}
    </Badge>
  );
}
