import { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Menu,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import headerCameraBg from '../assets/header-camera-bg.jpg';

const DATE_OPTIONS = ['Today', 'Last 7 Days', 'Last 30 Days', 'All Time'];

function BoltMetrixEyeLogo() {
  return (
    <svg
      viewBox="0 0 64 40"
      className="h-7 w-11 shrink-0 drop-shadow-[0_0_8px_rgba(249,115,22,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bmEyeStroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <radialGradient id="bmLensGrad" cx="40%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="45%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
      </defs>
      {/* Outer eye silhouette */}
      <path
        d="M4 20C11.5 8.5 21.5 4 32 4C42.5 4 52.5 8.5 60 20C52.5 31.5 42.5 36 32 36C21.5 36 11.5 31.5 4 20Z"
        fill="rgba(10,11,13,0.75)"
        stroke="url(#bmEyeStroke)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Camera iris ring */}
      <circle
        cx="32"
        cy="20"
        r="10.5"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeDasharray="6 3"
        opacity="0.9"
      />
      {/* Center lens / pupil */}
      <circle cx="32" cy="20" r="6.5" fill="url(#bmLensGrad)" />
      <circle cx="32" cy="20" r="2.6" fill="#0a0b0d" />
      {/* Optical glint */}
      <circle cx="29.5" cy="17.5" r="1.4" fill="#fff7ed" opacity="0.95" />
    </svg>
  );
}

export default function Header({ onMenuClick, dateRange, onDateRangeChange }) {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="relative sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-industrial-700/90 bg-industrial-950 px-3 sm:px-4 overflow-hidden">
      {/* Full-width industrial machine vision camera background photograph */}
      <img
        src={headerCameraBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[75%_52%] opacity-80 select-none"
      />
      {/* Dark gradient overlay blending camera smoothly into the black header */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,11,13,0.96) 0%, rgba(10,11,13,0.82) 38%, rgba(10,11,13,0.42) 68%, rgba(10,11,13,0.68) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Left: Mobile Menu + Eye Logo + Brand Name & Subtitle */}
      <div className="relative flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-md p-1.5 text-zinc-400 hover:bg-industrial-800 hover:text-orange-400 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <BoltMetrixEyeLogo />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="text-base font-bold tracking-tight text-white whitespace-nowrap">
                BoltMetrix <span className="text-orange-400">AI</span>
              </span>
              <span className="hidden md:inline-block h-3.5 w-px bg-industrial-600/90" />
              <span className="hidden md:inline-block text-xs font-medium text-zinc-300/90 truncate">
                Machine Vision Based Bolt Dimension Inspection System
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: System Online + Date Filter + Admin Profile */}
      <div className="relative flex items-center gap-2 sm:gap-3 shrink-0">
        {/* System Online indicator */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono font-semibold text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-glow-green" />
          </span>
          SYSTEM ONLINE
        </div>

        {/* Date filter */}
        <div className="relative hidden sm:flex items-center">
          <Calendar className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-amber-400" />
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange?.(e.target.value)}
            aria-label="Filter by date range"
            className="h-8 rounded-md border border-industrial-700 bg-industrial-950 pl-8 pr-6 text-xs font-medium text-zinc-200 focus:border-orange-500 focus:outline-none cursor-pointer"
          >
            {DATE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-industrial-900">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Admin profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-md border border-industrial-700 bg-industrial-850 px-2 py-1 hover:border-orange-500/50 transition-colors"
            aria-expanded={profileOpen}
          >
            <div className="flex h-6 w-6 items-center justify-center rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
              <User className="h-3.5 w-3.5" />
            </div>
            <div className="hidden md:block text-left leading-none">
              <p className="text-[11px] font-semibold text-zinc-100">Admin</p>
              <p className="text-[9px] text-zinc-400 font-mono">QC Engineer</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-1.5 w-48 rounded-md border border-industrial-700 bg-industrial-900 shadow-xl py-1 z-50 animate-fade-in">
              <div className="px-3 py-2 border-b border-industrial-700/80">
                <p className="text-xs font-semibold text-white">Inspection Admin</p>
                <p className="text-[11px] text-zinc-400 font-mono flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" />
                  Station #01
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('/settings');
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:bg-industrial-800 hover:text-orange-400 transition-colors"
              >
                <Settings className="h-3.5 w-3.5" />
                System Settings
              </button>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="flex w-full items-center gap-2 px-3 py-2 text-xs text-zinc-400 hover:bg-industrial-800 hover:text-red-400 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
