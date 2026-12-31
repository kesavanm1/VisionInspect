import { useLocation, Link } from 'react-router-dom';
import { ScanSearch, History } from 'lucide-react';
import ResultDisplay from '../components/ResultDisplay';
import { useInspection } from '../hooks/useInspection';
import { SAMPLE_INSPECTION_HISTORY } from '../services/mockData';

export default function InspectionResults() {
  const location = useLocation();
  const { latestResult, previewUrl } = useInspection();

  const selectedRecord = location.state?.record;
  const isFromHistory = Boolean(selectedRecord);

  // Priority:
  // 1. Live result from backend inspection
  // 2. Record selected from Inspection History / Dashboard
  // 3. First sample record fallback so the layout can be previewed clearly tagged as Sample
  const activeResult = latestResult || selectedRecord || null;
  const isSample = !latestResult && isFromHistory;

  const handleLoadSamplePreview = SAMPLE_INSPECTION_HISTORY[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Inspection Report Details
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {latestResult
              ? 'Displaying live inspection output returned by the backend API.'
              : isFromHistory
                ? 'Displaying selected record from sample inspection history.'
                : 'No live inspection result has been returned yet.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/history" className="vi-btn-secondary !py-2">
            <History className="h-4 w-4" />
            Browse History
          </Link>
          <Link to="/inspect" className="vi-btn-primary !py-2">
            <ScanSearch className="h-4 w-4" />
            New Inspection
          </Link>
        </div>
      </div>

      {activeResult ? (
        <ResultDisplay
          result={activeResult}
          previewUrl={latestResult ? previewUrl : null}
          isSample={isSample}
        />
      ) : (
        <div className="space-y-4">
          <ResultDisplay result={null} />
          <div className="flex justify-center">
            <Link
              to="/results"
              state={{ record: handleLoadSamplePreview, isSample: true }}
              className="vi-btn-secondary text-xs"
            >
              Preview Results Layout with Sample Record
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
