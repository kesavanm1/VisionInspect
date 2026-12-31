import { useState } from 'react';
import { ServerOff } from 'lucide-react';
import ImageInspectionPanel from '../components/ImageInspectionPanel';
import BoltDetailsPanel from '../components/BoltDetailsPanel';
import { useInspection } from '../hooks/useInspection';
import { inspectBoltImage, API_BASE_URL } from '../services/api';
import { PLACEHOLDER_BOLT_SAMPLES } from '../services/mockData';

export default function LiveInspection() {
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
  const [selectedBoltIndex, setSelectedBoltIndex] = useState(0);

  const handleInspect = async () => {
    if (!uploadedFile) return;
    setIsInspecting(true);
    setLastError(null);
    setLatestResult(null);

    try {
      const data = await inspectBoltImage(uploadedFile);
      setLatestResult(data);
      setSelectedBoltIndex(0);
    } catch (err) {
      setLastError({
        message: err.message || 'Backend API unreachable.',
        code: err.code || 'API_ERROR',
      });
    } finally {
      setIsInspecting(false);
    }
  };

  const liveBolts = Array.isArray(latestResult?.bolts) ? latestResult.bolts : [];
  const hasLiveBolts = liveBolts.length > 0;

  return (
    <div className="space-y-3">
      <div className="vi-panel px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-white">Live Inspection Station</h2>
          <p className="text-xs text-zinc-400">
            Upload a bolt image and send it to <code className="font-mono text-amber-400">{API_BASE_URL}/api/inspect</code>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-[10px] font-mono font-semibold text-amber-400">
          <ServerOff className="h-3.5 w-3.5" />
          OPEN-CV / YOLO BACKEND STANDBY
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3 items-stretch">
        <div className="xl:col-span-8">
          <ImageInspectionPanel
            file={uploadedFile}
            previewUrl={previewUrl}
            onFileSelect={selectImage}
            onClear={clearInspection}
            onInspect={handleInspect}
            isInspecting={isInspecting}
            error={lastError?.message}
            detections={latestResult?.detections || []}
          />
        </div>
        <div className="xl:col-span-4">
          <BoltDetailsPanel
            bolts={hasLiveBolts ? liveBolts : PLACEHOLDER_BOLT_SAMPLES}
            selectedIndex={selectedBoltIndex}
            onSelectIndex={setSelectedBoltIndex}
            isPlaceholder={!hasLiveBolts}
          />
        </div>
      </div>
    </div>
  );
}
