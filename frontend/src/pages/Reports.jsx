import { FileBarChart2, Download, Printer } from 'lucide-react';
import { INSPECTION_HISTORY_DATA, TOP_STATS } from '../services/mockData';
import QualityOverview from '../components/QualityOverview';

export default function Reports() {
  const handleExportCsv = () => {
    const header = ['Inspection ID', 'Image', 'View', 'Result', 'OD (mm)', 'ID (mm)', 'Hex (mm)', 'Time'];
    const rows = INSPECTION_HISTORY_DATA.map((r) => [
      r.id,
      r.image,
      r.view,
      r.result,
      r.od,
      r.idDim,
      r.hex,
      r.time,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'boltmetrix-ai-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="vi-panel px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="vi-panel-title">
            <FileBarChart2 className="h-3.5 w-3.5 text-orange-400" />
            Inspection Quality Reports (Sample Data)
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Export summary records in CSV format or print the dashboard report.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleExportCsv} className="vi-btn-orange">
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button type="button" onClick={() => window.print()} className="vi-btn-dark">
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-7 vi-panel p-4 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Batch Summary Metrics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: 'Total Detected', val: TOP_STATS.totalDetected.toLocaleString(), color: 'text-orange-400' },
              { label: 'PASS', val: TOP_STATS.passCount.toLocaleString(), color: 'text-emerald-400' },
              { label: 'FAIL', val: TOP_STATS.failCount.toLocaleString(), color: 'text-red-400' },
              { label: 'Accuracy', val: `${TOP_STATS.accuracy}%`, color: 'text-amber-400' },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded border border-industrial-700 bg-industrial-950 p-3 text-center"
              >
                <p className="text-[10px] uppercase text-zinc-500">{m.label}</p>
                <p className={`mt-1 text-lg font-bold font-mono ${m.color}`}>{m.val}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            This report reflects sample UI metrics only. Once the Python + OpenCV + YOLO backend is connected, live inspection batches and dimensional tolerances will populate this summary automatically.
          </p>
        </div>
        <div className="lg:col-span-5">
          <QualityOverview />
        </div>
      </div>
    </div>
  );
}
