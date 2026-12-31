import { useState } from 'react';
import { Server, Cpu, CheckCircle2, XCircle, Loader2, Info } from 'lucide-react';
import { API_BASE_URL, checkBackendHealth } from '../services/api';

export default function Settings() {
  const [health, setHealth] = useState(null);
  const [checking, setChecking] = useState(false);

  const testConnection = async () => {
    setChecking(true);
    setHealth(null);
    try {
      const res = await checkBackendHealth();
      setHealth({ ok: true, msg: res?.message || 'Backend API connected.' });
    } catch (err) {
      setHealth({ ok: false, msg: err.message || 'Backend unreachable.' });
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="space-y-3 max-w-4xl">
      <div className="vi-panel">
        <div className="vi-panel-header">
          <h2 className="vi-panel-title">
            <Server className="h-3.5 w-3.5 text-orange-400" />
            Backend API Configuration
          </h2>
          <button
            type="button"
            onClick={testConnection}
            disabled={checking}
            className="vi-btn-dark"
          >
            {checking ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Checking...
              </>
            ) : (
              'Test Connection'
            )}
          </button>
        </div>
        <div className="p-4 space-y-3">
          <div className="rounded border border-industrial-700 bg-industrial-950 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
            <span className="text-zinc-400">VITE_API_BASE_URL</span>
            <code className="font-mono font-semibold text-amber-400">{API_BASE_URL}</code>
          </div>
          {health && (
            <div
              className={`flex items-center gap-2 rounded border px-3.5 py-2.5 text-xs ${
                health.ok
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-400'
                  : 'border-red-500/35 bg-red-500/10 text-red-400'
              }`}
            >
              {health.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{health.msg}</span>
            </div>
          )}
        </div>
      </div>

      <div className="vi-panel">
        <div className="vi-panel-header">
          <h2 className="vi-panel-title">
            <Cpu className="h-3.5 w-3.5 text-amber-400" />
            System Information
          </h2>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          {[
            { k: 'System Name', v: 'BoltMetrix AI' },
            { k: 'Purpose', v: 'Machine Vision Bolt Dimension Inspection' },
            { k: 'Frontend', v: 'React.js · Vite · Tailwind CSS' },
            { k: 'Charts & Icons', v: 'Recharts · Lucide React' },
            { k: 'CV Backend Target', v: 'Python · OpenCV · YOLO' },
            { k: 'Mode', v: 'Frontend UI (No Database)' },
          ].map((item) => (
            <div
              key={item.k}
              className="rounded border border-industrial-700 bg-industrial-950 px-3 py-2.5"
            >
              <p className="text-[10px] uppercase text-zinc-500">{item.k}</p>
              <p className="mt-0.5 font-semibold text-zinc-100">{item.v}</p>
            </div>
          ))}
        </div>
        <div className="mx-4 mb-4 flex items-start gap-2 rounded border border-amber-500/25 bg-amber-500/10 px-3 py-2.5 text-[11px] text-amber-300">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          <span>
            No fake AI inspection results or fake bounding boxes are generated on uploaded images. Placeholder records are strictly for UI preview.
          </span>
        </div>
      </div>
    </div>
  );
}
