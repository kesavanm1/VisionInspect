import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Ruler,
  Crosshair,
  Info,
} from 'lucide-react';
import StatusBadge from './StatusBadge';

const VIEWS = ['Top View', 'Side View', 'Bottom View'];

function BoltViewIcon({ view, active }) {
  const stroke = active ? '#fb923c' : '#71717a';
  if (view === 'Top View') {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11">
        <polygon
          points="32,8 52,20 52,44 32,56 12,44 12,20"
          fill="none"
          stroke={stroke}
          strokeWidth="2.5"
        />
        <circle cx="32" cy="32" r="11" fill="none" stroke={stroke} strokeWidth="2" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (view === 'Side View') {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11">
        <rect x="10" y="20" width="14" height="24" rx="2" fill="none" stroke={stroke} strokeWidth="2.5" />
        <rect x="24" y="25" width="30" height="14" rx="1" fill="none" stroke={stroke} strokeWidth="2.5" />
        <line x1="32" y1="25" x2="32" y2="39" stroke={stroke} strokeWidth="1.5" />
        <line x1="38" y1="25" x2="38" y2="39" stroke={stroke} strokeWidth="1.5" />
        <line x1="44" y1="25" x2="44" y2="39" stroke={stroke} strokeWidth="1.5" />
        <line x1="50" y1="25" x2="50" y2="39" stroke={stroke} strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11">
      <circle cx="32" cy="32" r="20" fill="none" stroke={stroke} strokeWidth="2.5" />
      <circle cx="32" cy="32" r="12" fill="none" stroke={stroke} strokeWidth="2" />
      <circle cx="32" cy="32" r="4" fill={stroke} />
    </svg>
  );
}

export default function BoltDetailsPanel({
  bolts = [],
  selectedIndex = 0,
  onSelectIndex,
  isPlaceholder = true,
}) {
  const [activeView, setActiveView] = useState('Top View');
  const current = bolts[selectedIndex];
  const hasMultiple = bolts.length > 1;

  const handlePrev = () => {
    if (!bolts.length) return;
    onSelectIndex?.((selectedIndex - 1 + bolts.length) % bolts.length);
  };

  const handleNext = () => {
    if (!bolts.length) return;
    onSelectIndex?.((selectedIndex + 1) % bolts.length);
  };

  return (
    <div className="vi-panel flex flex-col h-full">
      <div className="vi-panel-header">
        <h3 className="vi-panel-title">
          <Crosshair className="h-3.5 w-3.5 text-amber-400" />
          Bolt Details
        </h3>
        {isPlaceholder ? (
          <span className="rounded bg-amber-500/15 border border-amber-500/35 px-1.5 py-0.5 text-[10px] font-mono text-amber-400">
            PLACEHOLDER
          </span>
        ) : (
          <span className="rounded bg-emerald-500/15 border border-emerald-500/35 px-1.5 py-0.5 text-[10px] font-mono text-emerald-400">
            LIVE
          </span>
        )}
      </div>

      {!current ? (
        <div className="flex-1 flex items-center justify-center p-6 text-center text-xs text-zinc-500">
          No bolt selected yet.
        </div>
      ) : (
        <div className="flex-1 p-3.5 flex flex-col justify-between gap-3">
          {/* Selected Bolt Preview Box */}
          <div className="rounded-md border border-industrial-700 bg-industrial-950 p-3 flex items-center gap-3">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded border border-industrial-700/80 bg-industrial-900">
              {current.cropUrl ? (
                <img
                  src={current.cropUrl}
                  alt={current.name || current.id}
                  className="h-full w-full object-contain rounded"
                />
              ) : (
                <BoltViewIcon view={activeView} active />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-orange-400 truncate">
                  {current.id}
                </span>
                <StatusBadge status={current.status} size="sm" />
              </div>
              <p className="text-xs font-semibold text-zinc-100 truncate">
                {current.name}
              </p>
              <p className="text-[11px] text-zinc-400 font-mono">
                View: <span className="text-zinc-200">{current.view || activeView}</span>
              </p>
            </div>
          </div>

          {/* Dimension Grid */}
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
              <Ruler className="h-3 w-3 text-orange-400" />
              Measured Dimensions
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Outer Diameter (OD)', value: `${current.od} mm` },
                { label: 'Inner Diameter (ID)', value: `${current.idDim} mm` },
                { label: 'Hex Side', value: `${current.hexSide} mm` },
                { label: 'Tolerance Range', value: current.tolerance },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-md border border-industrial-700/90 bg-industrial-950/90 px-2.5 py-2"
                >
                  <p className="text-[10px] text-zinc-500 truncate">{item.label}</p>
                  <p className="mt-0.5 text-sm font-bold font-mono text-zinc-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* View Thumbnails */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
              Orientation Views
            </p>
            <div className="grid grid-cols-3 gap-2">
              {VIEWS.map((view) => {
                const active = activeView === view;
                return (
                  <button
                    key={view}
                    type="button"
                    onClick={() => setActiveView(view)}
                    className={`flex flex-col items-center justify-center rounded-md border p-2 transition-all ${
                      active
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-industrial-700 bg-industrial-950 hover:border-industrial-600'
                    }`}
                  >
                    <BoltViewIcon view={view} active={active} />
                    <span
                      className={`mt-1 text-[10px] font-medium ${
                        active ? 'text-orange-400' : 'text-zinc-400'
                      }`}
                    >
                      {view.replace(' View', '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          {current.notes && (
            <div className="flex items-start gap-2 rounded-md border border-industrial-700/80 bg-industrial-850/70 px-2.5 py-2 text-[11px] text-zinc-400">
              <Info className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{current.notes}</span>
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-industrial-700/80">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!hasMultiple}
              className="vi-btn-dark flex-1"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev Bolt
            </button>
            <span className="font-mono text-[11px] text-zinc-400 px-1.5 whitespace-nowrap">
              {selectedIndex + 1} / {bolts.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={!hasMultiple}
              className="vi-btn-dark flex-1"
            >
              Next Bolt
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
