import { useRef, useState } from 'react';
import {
  Upload,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Scan,
  Trash2,
  Loader2,
  AlertCircle,
  X,
} from 'lucide-react';

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'];

export default function ImageInspectionPanel({
  file,
  previewUrl,
  onFileSelect,
  onClear,
  onInspect,
  isInspecting = false,
  error = null,
  detections = [],
}) {
  const inputRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fileError, setFileError] = useState('');

  const handleCandidate = (candidate) => {
    setFileError('');
    if (!candidate) return;
    if (!ACCEPTED.includes(candidate.type)) {
      setFileError('Supported formats: JPG, PNG, WEBP, BMP.');
      return;
    }
    setZoom(1);
    onFileSelect?.(candidate);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleCandidate(e.dataTransfer.files?.[0]);
  };

  const zoomIn = () => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))));
  const fitScreen = () => setZoom(1);

  const detectedCount = Array.isArray(detections) ? detections.length : 0;

  return (
    <>
      <div className="vi-panel flex flex-col h-full">
        {/* Panel Header */}
        <div className="vi-panel-header flex-wrap">
          <div className="flex items-center gap-2.5">
            <h3 className="vi-panel-title">
              <Scan className="h-3.5 w-3.5 text-orange-400" />
              Uploaded Image Inspection
            </h3>
            <span className="rounded bg-industrial-950 border border-industrial-700 px-2 py-0.5 text-[10px] font-mono text-amber-400">
              Detected: <strong>{detectedCount}</strong> {detectedCount === 1 ? 'bolt' : 'bolts'}
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED.join(',')}
              className="hidden"
              onChange={(e) => handleCandidate(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="vi-btn-dark"
            >
              <Upload className="h-3.5 w-3.5 text-orange-400" />
              Upload
            </button>
            <button
              type="button"
              onClick={zoomOut}
              disabled={!previewUrl || zoom <= 0.5}
              className="vi-btn-dark !px-2"
              title="Zoom Out"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[44px] text-center font-mono text-[11px] text-zinc-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={zoomIn}
              disabled={!previewUrl || zoom >= 3}
              className="vi-btn-dark !px-2"
              title="Zoom In"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={fitScreen}
              disabled={!previewUrl}
              className="vi-btn-dark"
              title="Fit to screen"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Fit</span>
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              disabled={!previewUrl}
              className="vi-btn-dark !px-2"
              title="Full-screen preview"
              aria-label="Full-screen preview"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
            {previewUrl && (
              <button
                type="button"
                onClick={() => {
                  if (inputRef.current) inputRef.current.value = '';
                  setZoom(1);
                  onClear?.();
                }}
                className="vi-btn-dark !px-2 hover:!border-red-500/60 hover:!text-red-400"
                title="Remove image"
                aria-label="Remove image"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Viewport */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          className={`relative flex-1 min-h-[340px] max-h-[460px] overflow-auto bg-[#07080a] flex items-center justify-center transition-colors ${
            isDragging ? 'ring-2 ring-inset ring-orange-500 bg-orange-500/5' : ''
          }`}
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          {!previewUrl ? (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex flex-col items-center justify-center text-center p-8 rounded-lg border-2 border-dashed border-industrial-700 hover:border-orange-500/60 bg-industrial-900/60 transition-all max-w-sm mx-4"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500/15 border border-orange-500/35 text-orange-400 mb-3">
                <Upload className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-zinc-100">
                Drop bolt image here or click to upload
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Supports single or multi-bolt images (JPG, PNG, WEBP, BMP)
              </p>
              <p className="mt-2.5 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                No fake detection overlays will be generated
              </p>
            </button>
          ) : (
            <div className="p-3 flex items-center justify-center min-w-full min-h-full">
              <div
                className="relative inline-block transition-transform duration-150 origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                <img
                  src={previewUrl}
                  alt="Uploaded bolt inspection target"
                  className="max-h-[410px] w-auto object-contain rounded border border-industrial-700/80 select-none"
                  draggable={false}
                />

                {/* Render detection bounding boxes ONLY when real backend detection data exists */}
                {detectedCount > 0 &&
                  detections.map((det, idx) => {
                    if (!det?.bboxPercent) return null;
                    const { left, top, width, height } = det.bboxPercent;
                    const isPass = det.status === 'PASS';
                    return (
                      <div
                        key={det.id || idx}
                        style={{
                          left: `${left}%`,
                          top: `${top}%`,
                          width: `${width}%`,
                          height: `${height}%`,
                        }}
                        className={`absolute border-2 pointer-events-none ${
                          isPass ? 'border-emerald-400' : 'border-red-500'
                        }`}
                      >
                        <span
                          className={`absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-mono font-bold text-zinc-950 whitespace-nowrap ${
                            isPass ? 'bg-emerald-400' : 'bg-red-500 text-white'
                          }`}
                        >
                          {det.label || `Bolt ${idx + 1}`} · {det.status}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {isInspecting && (
            <div className="absolute inset-0 bg-black/65 backdrop-blur-[1px] flex flex-col items-center justify-center gap-2 z-10">
              <Loader2 className="h-7 w-7 animate-spin text-orange-400" />
              <span className="text-xs font-mono text-amber-300">
                Sending image to OpenCV / YOLO backend...
              </span>
            </div>
          )}
        </div>

        {/* Footer action bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 border-t border-industrial-700/80 bg-industrial-850/70 rounded-b-lg">
          <div className="text-[11px] font-mono text-zinc-400 truncate max-w-[60%]">
            {fileError ? (
              <span className="text-red-400">{fileError}</span>
            ) : error ? (
              <span className="inline-flex items-center gap-1.5 text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {error}
              </span>
            ) : file ? (
              <span>
                File: <strong className="text-zinc-200">{file.name}</strong>
              </span>
            ) : (
              <span>Awaiting image input · Ready for backend API</span>
            )}
          </div>

          <button
            type="button"
            onClick={onInspect}
            disabled={!previewUrl || isInspecting}
            className="vi-btn-orange"
          >
            {isInspecting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Inspecting...
              </>
            ) : (
              <>
                <Scan className="h-3.5 w-3.5" />
                Run Inspection
              </>
            )}
          </button>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && previewUrl && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between pb-3 border-b border-industrial-700">
            <span className="text-xs font-mono text-amber-400">
              FULLSCREEN PREVIEW — {file?.name || 'Uploaded Image'}
            </span>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="vi-btn-dark"
            >
              <X className="h-4 w-4" />
              Close
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center overflow-auto p-4">
            <img
              src={previewUrl}
              alt="Fullscreen bolt preview"
              className="max-h-full max-w-full object-contain rounded border border-industrial-700"
            />
          </div>
        </div>
      )}
    </>
  );
}
