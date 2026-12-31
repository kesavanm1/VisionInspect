import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';
import { TOP_STATS, INSPECTION_TREND_DATA } from '../services/mockData';

function TrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded border border-industrial-700 bg-industrial-900 px-2.5 py-1.5 text-[11px] shadow-lg">
      <p className="font-mono font-semibold text-zinc-200 mb-1">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-3">
          <span className="text-zinc-400">{entry.name}:</span>
          <span className="font-mono font-bold" style={{ color: entry.color }}>
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function QualityOverview() {
  const { passCount, failCount, totalDetected } = TOP_STATS;
  const passPct = totalDetected ? ((passCount / totalDetected) * 100).toFixed(1) : '0.0';

  const donutData = [
    { name: 'PASS', value: passCount, color: '#22c55e' },
    { name: 'FAIL', value: failCount, color: '#ef4444' },
  ];

  return (
    <div className="vi-panel flex flex-col h-full">
      <div className="vi-panel-header">
        <h3 className="vi-panel-title">
          <PieIcon className="h-3.5 w-3.5 text-amber-400" />
          Quality Overview
        </h3>
        <span className="text-[10px] font-mono text-zinc-500">SAMPLE</span>
      </div>

      <div className="p-3.5 space-y-4 flex-1 flex flex-col justify-between">
        {/* Circular Progress Donut + Counts */}
        <div className="flex items-center gap-4">
          <div className="relative h-28 w-28 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  dataKey="value"
                  innerRadius={38}
                  outerRadius={50}
                  startAngle={90}
                  endAngle={-270}
                  stroke="none"
                >
                  {donutData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base font-bold font-mono text-emerald-400 leading-none">
                {passPct}%
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400 mt-0.5">
                PASS
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-2">
            <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-emerald-400">PASS Count</span>
              <span className="font-mono text-sm font-bold text-white">
                {passCount.toLocaleString()}
              </span>
            </div>
            <div className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-red-400">FAIL Count</span>
              <span className="font-mono text-sm font-bold text-white">
                {failCount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Trend Area Chart */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
            Inspection Trend
          </p>
          <div className="h-[135px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={INSPECTION_TREND_DATA}
                margin={{ top: 4, right: 4, left: -24, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="passGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(255,255,255,0.06)"
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 10 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 10 }}
                />
                <Tooltip content={<TrendTooltip />} />
                <Area
                  type="monotone"
                  dataKey="pass"
                  name="PASS"
                  stroke="#f97316"
                  strokeWidth={2}
                  fill="url(#passGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="fail"
                  name="FAIL"
                  stroke="#ef4444"
                  strokeWidth={1.5}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
