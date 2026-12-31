import { ShieldAlert } from 'lucide-react';
import { DEFECT_CATEGORIES } from '../services/mockData';

export default function DefectDetection() {
  const maxCount = Math.max(...DEFECT_CATEGORIES.map((d) => d.count));

  return (
    <div className="space-y-3">
      <div className="vi-panel">
        <div className="vi-panel-header">
          <h2 className="vi-panel-title">
            <ShieldAlert className="h-3.5 w-3.5 text-orange-400" />
            Defect Classification Overview (Sample Data)
          </h2>
          <span className="text-[10px] font-mono text-zinc-500">112 TOTAL FLAGS</span>
        </div>

        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEFECT_CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="rounded-md border border-industrial-700 bg-industrial-950 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-100">{cat.name}</span>
                <span className="font-mono text-xs font-bold text-amber-400">
                  {cat.count} cases
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-industrial-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round((cat.count / maxCount) * 100)}%`,
                    backgroundColor: cat.color,
                  }}
                />
              </div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Severity: <span className="text-zinc-300">{cat.severity}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
