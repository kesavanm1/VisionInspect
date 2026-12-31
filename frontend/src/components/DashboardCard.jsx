import { TrendingUp, TrendingDown } from 'lucide-react';

const ACCENT_MAP = {
  blue: {
    iconBg: 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/25',
    bar: 'from-blue-600 to-blue-400',
  },
  cyan: {
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/25',
    bar: 'from-cyan-600 to-cyan-400',
  },
  emerald: {
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    bar: 'from-emerald-600 to-emerald-400',
  },
  rose: {
    iconBg: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25',
    bar: 'from-rose-600 to-rose-400',
  },
};

export default function DashboardCard({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon: Icon,
  accent = 'blue',
}) {
  const styles = ACCENT_MAP[accent] || ACCENT_MAP.blue;

  return (
    <div className="vi-card-hover relative overflow-hidden p-5 group">
      {/* Subtle top accent line */}
      <div
        className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${styles.bar} opacity-70 group-hover:opacity-100 transition-opacity`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-mono">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${styles.iconBg} transition-transform duration-200 group-hover:scale-105`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 text-xs">
        {trend ? (
          <span
            className={`inline-flex items-center gap-1 font-semibold ${
              trendPositive
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {trendPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {trend}
          </span>
        ) : (
          <span />
        )}
        {subtitle && (
          <span className="text-slate-500 dark:text-slate-400 truncate">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
