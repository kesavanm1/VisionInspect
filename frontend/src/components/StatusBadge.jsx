import { CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function StatusBadge({ status = 'PENDING', size = 'sm' }) {
  const normalized = String(status).toUpperCase();
  const isPass = normalized === 'PASS';
  const isFail = normalized === 'FAIL';

  const sizeClass =
    size === 'lg'
      ? 'px-3 py-1 text-xs gap-1.5'
      : 'px-2 py-0.5 text-[11px] gap-1';

  if (isPass) {
    return (
      <span
        className={`inline-flex items-center rounded font-mono font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 shadow-glow-green ${sizeClass}`}
      >
        <CheckCircle2 className={size === 'lg' ? 'h-3.5 w-3.5' : 'h-3 w-3'} />
        PASS
      </span>
    );
  }

  if (isFail) {
    return (
      <span
        className={`inline-flex items-center rounded font-mono font-bold uppercase tracking-wider bg-red-500/15 text-red-400 border border-red-500/40 shadow-glow-red ${sizeClass}`}
      >
        <XCircle className={size === 'lg' ? 'h-3.5 w-3.5' : 'h-3 w-3'} />
        FAIL
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded font-mono font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/35 ${sizeClass}`}
    >
      <Clock className={size === 'lg' ? 'h-3.5 w-3.5' : 'h-3 w-3'} />
      {normalized}
    </span>
  );
}
