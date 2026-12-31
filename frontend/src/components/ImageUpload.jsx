import { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, Trash2, RefreshCw } from 'lucide-react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'];

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

export default function ImageUpload({
  file,
  previewUrl,
  onFileSelect,
  onClear,
  disabled = false,
  isInspecting = false,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleFile = (candidate) => {
    setValidationError('');
    if (!candidate) return;
    if (!ACCEPTED_TYPES.includes(candidate.type)) {
      setValidationError('Please select a valid image file (JPG, PNG, WEBP, or BMP).');
      return;
    }
    if (candidate.size > 15 * 1024 * 1024) {
      setValidationError('Image file exceeds the 15 MB limit.');
      return;
    }
    onFileSelect(candidate);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    const dropped = e.dataTransfer.files?.[0];
    handleFile(dropped);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        className="hidden"
        disabled={disabled}
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!previewUrl ? (
        <div
          onClick={() => !disabled && inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              !disabled && inputRef.current?.click();
            }
          }}
          className={`group relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 sm:p-14 text-center transition-all duration-200 cursor-pointer ${
            isDragging
              ? 'border-cyan-400 bg-cyan-500/10 shadow-glow'
              : 'border-slate-300 dark:border-navy-600 bg-slate-50/70 dark:bg-navy-900/50 hover:border-cyan-500/60 hover:bg-blue-500/5'
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/15 to-cyan-500/15 border border-blue-500/25 dark:border-cyan-500/30 text-blue-600 dark:text-cyan-400 mb-4 group-hover:scale-105 transition-transform">
            <UploadCloud className="h-7 w-7" />
          </div>
          <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100">
            Drag &amp; drop a bolt image here
          </p>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            or <span className="text-cyan-600 dark:text-cyan-400 font-medium underline underline-offset-2">browse files</span> from your device
          </p>
          <p className="mt-3 text-[11px] font-mono text-slate-400 dark:text-slate-500">
            JPG · PNG · WEBP · BMP — Max 15 MB
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-950 flex items-center justify-center min-h-[280px] max-h-[440px]">
            <img
              src={previewUrl}
              alt="Uploaded bolt preview"
              className="max-h-[440px] w-full object-contain"
            />
            {isInspecting && (
              <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-[2px] flex flex-col items-center justify-center">
                <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-glow animate-scan-line" />
                <div className="rounded-lg bg-navy-900/90 border border-cyan-500/40 px-4 py-2 text-xs font-mono text-cyan-300">
                  Sending image to CV backend...
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-700 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-600 dark:text-cyan-400">
                <ImageIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                  {file?.name || 'Selected image'}
                </p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {formatBytes(file?.size)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={disabled}
                className="vi-btn-secondary !px-3 !py-1.5 !text-xs"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Replace
              </button>
              <button
                type="button"
                onClick={() => {
                  if (inputRef.current) inputRef.current.value = '';
                  onClear();
                }}
                disabled={disabled}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 disabled:opacity-50 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {validationError && (
        <p className="text-xs font-medium text-rose-500 dark:text-rose-400">
          {validationError}
        </p>
      )}
    </div>
  );
}
