'use client';
import DashboardLayout from '@/components/DashboardLayout';
import { LayoutDashboard } from 'lucide-react';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh]">
        <LayoutDashboard size={48} className="mb-4 opacity-20" style={{ color: 'var(--muted2)' }} />
        <h1 className="font-display text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>Dashboard</h1>
        <p className="text-sm" style={{ color: 'var(--muted2)' }}>Coming soon — analytics and overview</p>
      </div>
    </DashboardLayout>
  );
}
