import InspectionHistoryPanel from '../components/InspectionHistory';
import { INSPECTION_HISTORY_DATA } from '../services/mockData';

export default function InspectionHistory() {
  return (
    <div className="space-y-3">
      <InspectionHistoryPanel
        records={INSPECTION_HISTORY_DATA}
        compact={false}
        showControls
        showViewAll={false}
      />
    </div>
  );
}
