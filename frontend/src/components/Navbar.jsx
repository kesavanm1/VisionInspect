import { Menu, Sun, Moon, Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES = {
  '/': {
    title: 'Dashboard Overview',
    subtitle: 'Real-time overview of BoltMetrix AI quality control metrics',
  },
  '/inspect': {
    title: 'Image Inspection',
    subtitle: 'Upload a bolt image for AI-powered detection and dimension analysis',
  },
  '/results': {
    title: 'Inspection Results',
    subtitle: 'Detailed PASS/FAIL verdict, measurements, and defect diagnostics',
  },
  '/history': {
    title: 'Inspection History',
    subtitle: 'Searchable archive of previous bolt inspection records',
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Appearance preferences, API configuration, and project information',
  },
};

export default function Navbar({ onMenuClick, theme, onToggleTheme }) {
  const { pathname } = useLocation();
  const meta = PAGE_TITLES[pathname] || PAGE_TITLES['/'];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 dark:border-navy-700/80 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md px-4 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white truncate">
            {meta.title}
          </h2>
          <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 truncate">
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
          OpenCV + YOLO Ready
        </span>

        <button
          onClick={onToggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40 hover:text-cyan-500 transition-colors"
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40 hover:text-cyan-500 transition-colors"
          aria-label="Notifications"
          title="System ready"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-500" />
        </button>
      </div>
    </header>
  );
}
