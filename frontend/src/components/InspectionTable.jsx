import { CheckCircle2, XCircle, Eye } from 'lucide-react';

export default function InspectionTable({
  records = [],
  compact = false,
  onSelectRecord,
}) {
  if (!records.length) {
    return (
      <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
        No inspection records match your current search or filter.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-navy-700/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <th className="py-3 px-4">Inspection ID</th>
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4">Bolt Type</th>
            {!compact && <th className="py-3 px-4">View</th>}
            <th className="py-3 px-4">Dimensions</th>
            <th className="py-3 px-4">Status</th>
            {onSelectRecord && <th className="py-3 px-4 text-right">Action</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/70 dark:divide-navy-800 text-sm">
          {records.map((rec) => {
            const isPass = rec.status === 'PASS';
            return (
              <tr
                key={rec.id}
                className="hover:bg-slate-50 dark:hover:bg-navy-800/60 transition-colors"
              >
                <td className="py-3 px-4 font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400 whitespace-nowrap">
                  {rec.id}
                </td>
                <td className="py-3 px-4 text-xs font-mono text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  {rec.date}
                </td>
                <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-100 whitespace-nowrap">
                  {rec.boltType}
                </td>
                {!compact && (
                  <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {rec.view}
                  </td>
                )}
                <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  {rec.dimensions}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <span className={isPass ? 'vi-badge-pass' : 'vi-badge-fail'}>
                    {isPass ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {rec.status}
                  </span>
                </td>
                {onSelectRecord && (
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => onSelectRecord(rec)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-blue-600 dark:text-cyan-400 hover:bg-blue-500/10 dark:hover:bg-cyan-500/10 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
