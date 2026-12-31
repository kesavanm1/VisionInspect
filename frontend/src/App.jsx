import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import LiveInspection from './pages/LiveInspection';
import BoltDatabase from './pages/BoltDatabase';
import DefectDetection from './pages/DefectDetection';
import InspectionHistory from './pages/InspectionHistory';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { InspectionProvider } from './hooks/useInspection';

export default function App() {
  return (
    <InspectionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/live" element={<LiveInspection />} />
            <Route path="/bolts" element={<BoltDatabase />} />
            <Route path="/defects" element={<DefectDetection />} />
            <Route path="/history" element={<InspectionHistory />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </InspectionProvider>
  );
}
