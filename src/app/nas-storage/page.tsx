'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NASStoragePage() {
  const options = [
    { brand: 'Synology', model: 'DS920+', bays: '4-bay' },
    { brand: 'QNAP', model: 'TS-453D', bays: '4-bay' },
    { brand: 'Asustor', model: 'Nimbustor 4', bays: '4-bay' },
    { brand: 'Synology', model: 'DS1621+', bays: '6-bay' }
  ];

  const raids = [
    { level: 'RAID 1', benefit: 'Mirror, 50% usable' },
    { level: 'RAID 5', benefit: '1 drive failure OK' },
    { level: 'RAID 6', benefit: '2 drive failures OK' },
    { level: 'SHR', benefit: 'Synology flexible RAID' }
  ];

  const tips = [
    'Start with 4-bay minimum',
    'RAID 5 or SHR recommended',
    'Buy quality drives',
    'NAS-rated drives (Red/Ironwolf)',
    '10GbE for speed',
    'Enable snapshots',
    'Remote backup too',
    'UPS protection important'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖥️ NAS Storage</h1>
        <p className="text-gray-400 mb-8">Network attached storage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📦 Popular Options</h2>
            {options.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{o.brand} {o.model}</span>
                <span className="text-gray-400">{o.bays}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔄 RAID Levels</h2>
            {raids.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{r.level}</span>
                <span className="text-gray-400">{r.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 NAS Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}