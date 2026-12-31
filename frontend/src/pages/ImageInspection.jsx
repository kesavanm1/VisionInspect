import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ScanSearch,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ServerOff,
  Ruler,
  Eye,
  Cpu,
  ArrowRight,
} from 'lucide-react';
import ImageUpload from '../components/ImageUpload';
import { useInspection } from '../hooks/useInspection';
import { inspectBoltImage, API_BASE_URL } from '../services/api';

export default function ImageInspection() {
  const navigate = useNavigate();
  const {
    uploadedFile,
    previewUrl,
    latestResult,
    lastError,
    selectImage,
    clearInspection,
    setLatestResult,
    setLastError,
  } = useInspection();

  const [isInspecting, setIsInspecting] = useState(false);

  const handleInspect = async () => {
    if (!uploadedFile) return;

    setIsInspecting(true);
    setLastError(null);
    setLatestResult(null);

    try {
      const data = await inspectBoltImage(uploadedFile);
      setLatestResult(data);
    } catch (err) {
      setLastError({
        message: err.message || 'An unexpected error occurred during inspection.',
        code: err.code || 'API_ERROR',
      });
    } finally {
      setIsInspecting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload & action card */}
        <div className="vi-card p-5 sm:p-6 lg:col-span-7 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Upload Bolt Image
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Supports single or multi-bolt images. Local preview works immediately in your browser.
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 text-[11px] font-medium text-blue-600 dark:text-cyan-400">
              POST /api/inspect
            </span>
          </div>

          <ImageUpload
            file={uploadedFile}
            previewUrl={previewUrl}
            onFileSelect={selectImage}
            onClear={clearInspection}
            disabled={isInspecting}
            isInspecting={isInspecting}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              API URL:{' '}
              <code className="font-mono text-cyan-600 dark:text-cyan-400">
                {API_BASE_URL}
              </code>
            </p>
            <button
              type="button"
              onClick={handleInspect}
              disabled={!uploadedFile || isInspecting}
              className="vi-btn-primary min-w-[160px]"
            >
              {isInspecting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Inspecting...
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" />
                  Inspect Bolt
                </>
              )}
            </button>
          </div>
        </div>

        {/* Inspection status panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="vi-card p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-500" />
              Inspection Status
            </h3>

            {/* Idle state */}
            {!isInspecting && !lastError && !latestResult && (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-navy-700 bg-slate-50 dark:bg-navy-900/50 p-5 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {uploadedFile ? 'Ready to inspect' : 'Awaiting image upload'}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {uploadedFile
                    ? 'Click "Inspect Bolt" to send this image to the configured Python + OpenCV + YOLO backend.'
                    : 'Upload a bolt image on the left to preview it and prepare it for backend inspection.'}
                </p>
              </div>
            )}

            {/* Loading state */}
            {isInspecting && (
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-5 flex items-start gap-3">
                <Loader2 className="h-5 w-5 text-cyan-500 animate-spin shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                    Running inspection request...
                  </p>
                  <p className="mt-1 text-xs text-cyan-700/80 dark:text-cyan-300/80">
                    Contacting <code className="font-mono">{API_BASE_URL}/api/inspect</code> for bolt detection, classification, and measurement.
                  </p>
                </div>
              </div>
            )}

            {/* Error state (honest — no fake results) */}
            {!isInspecting && lastError && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-5 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  {lastError.code === 'BACKEND_OFFLINE' ? (
                    <ServerOff className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">
                      {lastError.code === 'BACKEND_OFFLINE'
                        ? 'Backend Not Connected'
                        : 'Inspection Request Failed'}
                    </p>
                    <p className="mt-1 text-xs text-rose-700/90 dark:text-rose-300/90 leading-relaxed">
                      {lastError.message}
                    </p>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 border-t border-rose-500/20 pt-2.5">
                  No fake AI results are generated. Connect your Python backend to receive live detections, dimensions, and defects.
                </p>
              </div>
            )}

            {/* Success state (only when real backend responds) */}
            {!isInspecting && latestResult && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      Inspection Complete — {latestResult.status}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-700/80 dark:text-emerald-300/80">
                      Live results received from backend.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/results')}
                  className="vi-btn-primary w-full !py-2"
                >
                  View Full Results
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Expected backend outputs */}
          <div className="vi-card p-5 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Backend Pipeline Outputs
            </h4>
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-2.5">
                <Eye className="h-4 w-4 text-cyan-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800 dark:text-slate-100">Detection &amp; View:</strong>{' '}
                  YOLO bounding boxes, individual crops, and Top / Side / Bottom classification.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Ruler className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800 dark:text-slate-100">Dimensions:</strong>{' '}
                  Outer Diameter (OD), Inner Diameter (ID), Hex across flats, and length (when calibrated).
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-800 dark:text-slate-100">Defect Analysis:</strong>{' '}
                  Thread damage, head deformation, corrosion, and tolerance violations.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
