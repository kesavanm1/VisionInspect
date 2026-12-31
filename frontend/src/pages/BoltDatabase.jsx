import { Database, Search } from 'lucide-react';
import { useState } from 'react';
import { BOLT_STANDARDS_DB } from '../services/mockData';

export default function BoltDatabase() {
  const [query, setQuery] = useState('');
  const filtered = BOLT_STANDARDS_DB.filter(
    (b) =>
      b.code.toLowerCase().includes(query.toLowerCase()) ||
      b.standard.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <div className="vi-panel">
        <div className="vi-panel-header flex-wrap gap-2">
          <h2 className="vi-panel-title">
            <Database className="h-3.5 w-3.5 text-orange-400" />
            Bolt Specification Database (ISO Reference)
          </h2>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search M6, M10, ISO..."
              className="vi-input-dark !py-1 !pl-6 !w-48"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-industrial-700/80 bg-industrial-950/60 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                <th className="py-2.5 px-4">Bolt Size</th>
                <th className="py-2.5 px-4">Standard</th>
                <th className="py-2.5 px-4 text-right">Outer Dia (OD)</th>
                <th className="py-2.5 px-4 text-right">Inner Dia (ID)</th>
                <th className="py-2.5 px-4 text-right">Hex Across Flats</th>
                <th className="py-2.5 px-4 text-right">Hex Side</th>
                <th className="py-2.5 px-4 text-right">Tolerance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-industrial-800 text-xs">
              {filtered.map((row) => (
                <tr key={row.code} className="hover:bg-industrial-800/60 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-orange-400">{row.code}</td>
                  <td className="py-3 px-4 text-zinc-300">{row.standard}</td>
                  <td className="py-3 px-4 text-right font-mono text-zinc-200">{row.od}</td>
                  <td className="py-3 px-4 text-right font-mono text-zinc-200">{row.idMin}</td>
                  <td className="py-3 px-4 text-right font-mono text-zinc-200">{row.hexFlats}</td>
                  <td className="py-3 px-4 text-right font-mono text-zinc-200">{row.hexSide}</td>
                  <td className="py-3 px-4 text-right font-mono text-amber-400">{row.tol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
