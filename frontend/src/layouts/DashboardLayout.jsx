import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState('Today');

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-industrial-950 text-zinc-100">
      <Header
        onMenuClick={() => setSidebarOpen(true)}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-y-auto p-3 sm:p-4">
          <div className="mx-auto max-w-[1600px] animate-fade-in">
            <Outlet context={{ dateRange }} />
          </div>
        </main>
      </div>
    </div>
  );
}
