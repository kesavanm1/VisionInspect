import { useState } from 'react';
import StatisticsCards from '../components/StatisticsCards';
import ImageInspectionPanel from '../components/ImageInspectionPanel';
import BoltDetailsPanel from '../components/BoltDetailsPanel';
import InspectionHistory from '../components/InspectionHistory';
import QualityOverview from '../components/QualityOverview';
import { useInspection } from '../hooks/useInspection';
import { inspectBoltImage } from '../services/api';
import {
  PLACEHOLDER_BOLT_SAMPLES,
  INSPECTION_HISTORY_DATA,
} from '../services/mockData';

export default function Dashboard() {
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

  // Use live bolts from backend if available; otherwise clearly labelled placeholder preview
  const liveBolts = Array.isArray(latestResult?.bolts) ? latestResult.bolts : [];
  const hasLiveBolts = liveBolts.length > 0;
  const displayedBolts = hasLiveBolts ? liveBolts : PLACEHOLDER_BOLT_SAMPLES;
  const liveDetections = Array.isArray(latestResult?.detections)
    ? latestResult.detections
    : [];

  return (
    <div className="space-y-3">
      {/* Row 1: Top Statistics Cards */}
      <StatisticsCards />

      {/* Row 2: Main Uploaded Image Panel (left) + Bolt Details Panel (right) */}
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
            detections={liveDetections}
          />
        </div>
        <div className="xl:col-span-4">
          <BoltDetailsPanel
            bolts={displayedBolts}
            selectedIndex={selectedBoltIndex}
            onSelectIndex={setSelectedBoltIndex}
            isPlaceholder={!hasLiveBolts}
          />
        </div>
      </div>

      {/* Row 3: Inspection History (bottom left) + Quality Overview (bottom right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3 items-stretch">
        <div className="xl:col-span-8">
          <InspectionHistory
            records={INSPECTION_HISTORY_DATA}
            compact
            showControls
            showViewAll
          />
        </div>
        <div className="xl:col-span-4">
          <QualityOverview />
        </div>
      </div>
    </div>
  );
}
