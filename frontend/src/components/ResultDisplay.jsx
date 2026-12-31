import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Ruler,
  ShieldCheck,
  Image as ImageIcon,
  Info,
} from 'lucide-react';

export default function ResultDisplay({ result, previewUrl, isSample = false }) {
  if (!result) {
    return (
      <div className="vi-card p-10 text-center flex flex-col items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-400 mb-4">
          <ImageIcon className="h-7 w-7" />
        </div>
        <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          No inspection result available yet
        </h3>
        <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Upload a bolt image and run inspection once the Python + OpenCV + YOLO backend is connected to view live PASS/FAIL verdicts, dimensions, and defects here.
        </p>
      </div>
    );
  }

  const isPass = result.status === 'PASS';
  const confidenceValue = Number(result.confidence ?? 0);
  const defects = Array.isArray(result.defects) ? result.defects : [];

  const dimensionRows = [
    { label: 'Outer Diameter (OD)', value: result.outerDiameter || result.dimensions?.outerDiameterMm },
    { label: 'Inner Diameter (ID)', value: result.innerDiameter || result.dimensions?.innerDiameterMm },
    { label: 'Hex Across Flats', value: result.hexWidth || result.dimensions?.hexWidthMm },
    { label: 'Overall Length', value: result.length || result.dimensions?.lengthMm },
  ].filter((row) => row.value !== undefined && row.value !== null && row.value !== '');

  return (
    <div className="space-y-6 animate-fade-in">
      {isSample && (
        <div className="flex items-start gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-xs text-cyan-700 dark:text-cyan-300">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            Viewing a <span className="font-semibold">sample history record</span> ({result.id}) to demonstrate the results layout. Live AI results appear here automatically when the backend returns an inspection response.
          </p>
        </div>
      )}

      {/* Verdict banner */}
      <div
        className={`vi-card p-5 sm:p-6 border-l-4 ${
          isPass
            ? 'border-l-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/5'
            : 'border-l-rose-500 bg-rose-500/5 dark:bg-rose-500/5'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                isPass
                  ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                  : 'bg-rose-500/15 text-rose-500 border border-rose-500/30'
              }`}
            >
              {isPass ? (
                <CheckCircle2 className="h-6 w-6" />
              ) : (
                <XCircle className="h-6 w-6" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {isPass ? 'PASS' : 'FAIL'}
                </span>
                <span className={isPass ? 'vi-badge-pass' : 'vi-badge-fail'}>
                  {isPass ? 'Within Specification' : 'Rejected by QC'}
                </span>
                {isSample && <span className="vi-badge-sample">Sample Record</span>}
              </div>
              <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                ID: {result.id || result.inspectionId || '—'} · Bolt: {result.boltType || 'Unknown'} · View: {result.view || 'Unclassified'}
              </p>
            </div>
          </div>

          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Confidence Score
            </p>
            <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
              {confidenceValue.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Main grid: Image + Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Image preview */}
        <div className="vi-card p-5 lg:col-span-5 flex flex-col">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-cyan-500" />
            Inspected Bolt Image
          </h3>
          <div className="flex-1 rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-100 dark:bg-navy-950/80 flex items-center justify-center min-h-[240px] overflow-hidden">
            {previewUrl || result.annotatedImageUrl ? (
              <img
                src={result.annotatedImageUrl || previewUrl}
                alt="Inspected bolt"
                className="max-h-[340px] w-full object-contain"
              />
            ) : (
              <div className="text-center p-6 text-slate-400 dark:text-slate-500">
                <ImageIcon className="h-10 w-10 mx-auto mb-2 opacity-60" />
                <p className="text-xs">No image attached to this record</p>
              </div>
            )}
          </div>
        </div>

        {/* Dimensions + Defects + Confidence */}
        <div className="lg:col-span-7 space-y-6">
          {/* Dimensions */}
          <div className="vi-card p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Ruler className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
              Detected Dimensions
            </h3>
            {dimensionRows.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dimensionRows.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-900/70 px-4 py-3"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
                    <p className="mt-1 text-base font-semibold font-mono text-slate-900 dark:text-white">
                      {typeof item.value === 'number' ? `${item.value} mm` : item.value}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No dimensional measurements reported.
              </p>
            )}
          </div>

          {/* Confidence progress bar */}
          <div className="vi-card p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-cyan-500" />
                Model Confidence
              </h3>
              <span className="text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-400">
                {confidenceValue.toFixed(1)}%
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-navy-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(0, confidenceValue))}%` }}
              />
            </div>
          </div>

          {/* Defect Information */}
          <div className="vi-card p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Defect Information
            </h3>
            {defects.length === 0 ? (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>No structural or surface defects detected.</span>
              </div>
            ) : (
              <ul className="space-y-2">
                {defects.map((defect, idx) => {
                  const label = typeof defect === 'string' ? defect : defect.type || defect.description;
                  return (
                    <li
                      key={`${label}-${idx}`}
                      className="flex items-center gap-2.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-700 dark:text-rose-300"
                    >
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="vi-card p-5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
          Inspection Summary
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {result.summary || 'No summary provided by backend.'}
        </p>
      </div>
    </div>
  );
}
