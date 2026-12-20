import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#eef1f6] p-3 sm:p-5 lg:p-8 font-sans text-slate-900">
      <div className="max-w-[1400px] mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <Navbar />
        <main className="p-4 sm:p-6 space-y-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}