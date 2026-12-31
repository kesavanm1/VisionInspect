import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { History, Search, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function InspectionHistory({
  records = [],
  compact = false,
  showControls = true,
  showViewAll = false,
}) {
  const [search, setSearch] = useState('');
  const [resultFilter, setResultFilter] = useState('ALL');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      const matchResult = resultFilter === 'ALL' || r.result === resultFilter;
      const matchSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.view.toLowerCase().includes(q) ||
        r.image.toLowerCase().includes(q) ||
        (r.boltType || '').toLowerCase().includes(q);
      return matchResult && matchSearch;
    });
  }, [records, search, resultFilter]);

  const rows = compact ? filtered.slice(0, 6) : filtered;

  return (
    <div className="vi-panel flex flex-col h-full">
      <div className="vi-panel-header flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h3 className="vi-panel-title">
            <History className="h-3.5 w-3.5 text-orange-400" />
            Inspection History
          </h3>
          <span className="rounded bg-industrial-950 border border-industrial-700 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
            {filtered.length} records
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {showControls && (
            <>
              <div className="relative">
                <Search className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID / view..."
                  className="vi-input-dark !py-1 !pl-6 !w-36 sm:!w-44"
                />
              </div>
              <select
                value={resultFilter}
                onChange={(e) => setResultFilter(e.target.value)}
                aria-label="Filter inspection result"
                className="vi-input-dark !py-1 !w-auto cursor-pointer"
              >
                <option value="ALL">All Results</option>
                <option value="PASS">PASS</option>
                <option value="FAIL">FAIL</option>
              </select>
            </>
          )}
          {showViewAll && (
            <Link
              to="/history"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-400 hover:text-amber-300 transition-colors"
            >
              View All
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-industrial-700/80 bg-industrial-950/60 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              <th className="py-2.5 px-3">Inspection ID</th>
              <th className="py-2.5 px-3">Image</th>
              <th className="py-2.5 px-3">View</th>
              <th className="py-2.5 px-3">Result</th>
              <th className="py-2.5 px-3 text-right">OD (mm)</th>
              <th className="py-2.5 px-3 text-right">ID (mm)</th>
              <th className="py-2.5 px-3 text-right">Hex (mm)</th>
              <th className="py-2.5 px-3 text-right">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-industrial-800 text-xs">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-zinc-500">
                  No matching inspection records found.
                </td>
              </tr>
            ) : (
              rows.map((rec) => (
                <tr
                  key={rec.id}
                  className="hover:bg-industrial-800/60 transition-colors"
                >
                  <td className="py-2.5 px-3 font-mono font-semibold text-amber-400 whitespace-nowrap">
                    {rec.id}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded border border-industrial-700 bg-industrial-950 text-zinc-500">
                        <ImageIcon className="h-3.5 w-3.5" />
                      </span>
                      {rec.image}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-zinc-300 whitespace-nowrap">
                    {rec.view}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <StatusBadge status={rec.result} />
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-zinc-200 whitespace-nowrap">
                    {rec.od}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-zinc-200 whitespace-nowrap">
                    {rec.idDim}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-zinc-200 whitespace-nowrap">
                    {rec.hex}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-zinc-400 whitespace-nowrap">
                    {rec.time}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
