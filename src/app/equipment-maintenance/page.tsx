'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EquipmentMaintenancePage() {
  const schedule = [
    { item: 'Sensor Cleaning', frequency: 'Monthly or as needed' },
    { item: 'Lens Cleaning', frequency: 'Before each shoot' },
    { item: 'Contact Cleaning', frequency: 'Monthly' },
    { item: 'Firmware Updates', frequency: 'Check quarterly' },
    { item: 'Battery Health', frequency: 'Check monthly' },
    { item: 'Strap Check', frequency: 'Before each shoot' }
  ];

  const warnings = [
    { sign: 'Focusing Issues', action: 'Calibrate or service' },
    { sign: 'Error Messages', action: 'Check manual, reset' },
    { sign: 'Battery Drain', action: 'Replace battery' },
    { sign: 'Shutter Lag', action: 'Professional service' },
    { sign: 'Lens Fungus', action: 'Immediate cleaning' }
  ];

  const tips = [
    'Store gear in dry, cool place',
    'Use silica gel in storage',
    'Cap lenses when not in use',
    'Keep spare batteries charged',
    'Service professionally yearly',
    'Document maintenance schedule'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Equipment Maintenance</h1>
        <p className="text-gray-400 mb-8">Keep your gear in top condition</p>

        <h2 className="text-2xl font-bold mb-4">📅 Maintenance Schedule</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {schedule.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.item}</h3>
              <p className="text-sm text-gray-400">{s.frequency}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Warning Signs</h2>
            {warnings.map((w, i) => (
              <div key={i} className="mb-3">
                <span className="text-yellow-400 font-semibold">{w.sign}</span>
                <p className="text-sm text-gray-400">Action: {w.action}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Maintenance Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}