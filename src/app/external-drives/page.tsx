'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExternalDrivesPage() {
  const hdds = [
    { drive: 'WD My Passport', capacity: '5TB', type: 'Portable' },
    { drive: 'Seagate Backup Plus', capacity: '5TB', type: 'Portable' },
    { drive: 'WD My Book', capacity: '18TB', type: 'Desktop' },
    { drive: 'LaCie Rugged', capacity: '5TB', type: 'Rugged' }
  ];

  const ssds = [
    { drive: 'Samsung T7', speed: '1050 MB/s' },
    { drive: 'SanDisk Extreme', speed: '1050 MB/s' },
    { drive: 'LaCie Rugged SSD', speed: '1050 MB/s' },
    { drive: 'OWC Envoy Pro', speed: '2800 MB/s' }
  ];

  const tips = [
    'SSD for working files',
    'HDD for archives',
    'USB-C for speed',
    'Rugged for travel',
    'Label drives clearly',
    'Multiple drives = safety',
    'Test drives periodically',
    'Replace every 3-5 years'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💿 External Drives</h1>
        <p className="text-gray-400 mb-8">Portable storage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔵 HDDs</h2>
            {hdds.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{h.drive}</span>
                <span className="text-gray-400">{h.capacity}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚡ SSDs</h2>
            {ssds.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.drive}</span>
                <span className="text-gray-400">{s.speed}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Drive Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}