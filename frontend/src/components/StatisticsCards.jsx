import { ScanSearch, CheckCircle2, XCircle, Gauge } from 'lucide-react';
import { TOP_STATS } from '../services/mockData';

const CARDS = [
  {
    key: 'total',
    label: 'Total Bolts Detected',
    value: TOP_STATS.totalDetected.toLocaleString(),
    delta: TOP_STATS.deltas.total,
    icon: ScanSearch,
    accentText: 'text-orange-400',
    accentBorder: 'border-l-orange-500',
    iconBox: 'bg-orange-500/15 border-orange-500/30 text-orange-400',
  },
  {
    key: 'pass',
    label: 'PASS Count',
    value: TOP_STATS.passCount.toLocaleString(),
    delta: TOP_STATS.deltas.pass,
    icon: CheckCircle2,
    accentText: 'text-emerald-400',
    accentBorder: 'border-l-emerald-500',
    iconBox: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
  },
  {
    key: 'fail',
    label: 'FAIL Count',
    value: TOP_STATS.failCount.toLocaleString(),
    delta: TOP_STATS.deltas.fail,
    icon: XCircle,
    accentText: 'text-red-400',
    accentBorder: 'border-l-red-500',
    iconBox: 'bg-red-500/15 border-red-500/30 text-red-400',
  },
  {
    key: 'accuracy',
    label: 'Accuracy Percentage',
    value: `${TOP_STATS.accuracy.toFixed(1)}%`,
    delta: TOP_STATS.deltas.accuracy,
    icon: Gauge,
    accentText: 'text-amber-400',
    accentBorder: 'border-l-amber-400',
    iconBox: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
  },
];

export default function StatisticsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {CARDS.map(({ key, label, value, delta, icon: Icon, accentText, accentBorder, iconBox }) => (
        <div
          key={key}
          className={`vi-panel border-l-[3px] ${accentBorder} px-3.5 py-3 flex items-center justify-between gap-3 hover:border-orange-500/50 transition-colors`}
        >
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 truncate">
              {label}
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className={`text-2xl font-bold font-mono tracking-tight ${accentText}`}>
                {value}
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                {delta}
              </span>
            </div>
            <p className="mt-0.5 text-[10px] text-zinc-500">Sample UI data</p>
          </div>
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${iconBox}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      ))}
    </div>
  );
}
