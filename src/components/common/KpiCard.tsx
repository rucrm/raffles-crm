import { clsx } from 'clsx';
import type { TrendDirection } from '../../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  change: number;
  trend: TrendDirection;
  icon?: React.ReactNode;
  prefix?: string;
  suffix?: string;
}

export function KpiCard({ title, value, change, trend, icon, prefix = '', suffix = '' }: KpiCardProps) {
  const trendColors = {
    up: 'text-success',
    down: 'text-danger',
    neutral: 'text-text-muted',
  };

  const trendBgColors = {
    up: 'bg-success/10',
    down: 'bg-danger/10',
    neutral: 'bg-surface-700',
  };

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  const formatValue = (val: string | number): string => {
    if (typeof val === 'number') {
      if (val >= 1000000) {
        return `${(val / 1000000).toFixed(1)}M`;
      }
      if (val >= 1000) {
        return `${(val / 1000).toFixed(1)}K`;
      }
      return val.toString();
    }
    return val;
  };

  return (
    <div className="glass rounded-xl p-6 hover:shadow-glow transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <span className="text-text-secondary text-sm font-medium uppercase tracking-wider">
          {title}
        </span>
        {icon && (
          <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            {icon}
          </div>
        )}
      </div>
      
      <div className="mb-3">
        <span className="text-3xl font-bold text-text-primary">
          {prefix}{formatValue(value)}{suffix}
        </span>
      </div>
      
      <div className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium',
        trendBgColors[trend],
        trendColors[trend]
      )}>
        <TrendIcon className="w-4 h-4" />
        <span>{Math.abs(change)}%</span>
        <span className="text-text-muted text-xs ml-1">vs last month</span>
      </div>
    </div>
  );
}
