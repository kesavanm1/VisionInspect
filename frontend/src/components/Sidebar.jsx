import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ScanLine,
  Database,
  ShieldAlert,
  History,
  FileBarChart2,
  Settings,
  X,
  Cpu,
} from 'lucide-react';
import { API_BASE_URL } from '../services/api';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/live', label: 'Live Inspection', icon: ScanLine },
  { to: '/bolts', label: 'Bolt Database', icon: Database },
  { to: '/defects', label: 'Defect Detection', icon: ShieldAlert },
  { to: '/history', label: 'Inspection History', icon: History },
  { to: '/reports', label: 'Reports', icon: FileBarChart2 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-56 shrink-0 flex-col border-r border-industrial-700/90 bg-industrial-900 transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between px-4 border-b border-industrial-700/80 lg:hidden">
          <span className="text-sm font-bold text-white">
            BoltMetrix <span className="text-orange-400">AI</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-zinc-400 hover:bg-industrial-800 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-2.5 py-3 overflow-y-auto">
          <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
            Inspection Menu
          </p>

          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500/20 to-amber-500/5 text-orange-400 border border-orange-500/40 shadow-glow-orange'
                    : 'text-zinc-400 border border-transparent hover:bg-industrial-800/90 hover:text-zinc-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-orange-400" />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive
                        ? 'text-orange-400'
                        : 'text-zinc-500 group-hover:text-amber-400'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom engine status box */}
        <div className="p-3 border-t border-industrial-700/80">
          <div className="rounded-md border border-industrial-700 bg-industrial-950 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                <Cpu className="h-3.5 w-3.5 text-amber-400" />
                CV Engine
              </span>
              <span className="text-[10px] font-mono font-semibold text-amber-400">
                API READY
              </span>
            </div>
            <p className="text-[10px] font-mono text-zinc-500 truncate" title={API_BASE_URL}>
              {API_BASE_URL}
            </p>
            <div className="h-1 w-full rounded-full bg-industrial-800 overflow-hidden">
              <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
