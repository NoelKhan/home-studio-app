'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SSDStoragePage() {
  const internal = [
    { drive: 'Samsung 990 Pro', speed: '7450 MB/s' },
    { drive: 'WD Black SN850X', speed: '7300 MB/s' },
    { drive: 'Crucial P5 Plus', speed: '6600 MB/s' },
    { drive: 'Sabrent Rocket 4', speed: '7100 MB/s' }
  ];

  const use = [
    { purpose: 'OS + Apps', ssd: 'Fast NVMe 500GB+' },
    { purpose: 'Working files', ssd: 'Fast NVMe 1-2TB' },
    { purpose: 'Lightroom cache', ssd: 'Any SSD 500GB' },
    { purpose: 'Video scratch', ssd: 'Fast NVMe 1TB+' }
  ];

  const tips = [
    'NVMe much faster than SATA',
    'Gen4 faster than Gen3',
    'Keep 20% free space',
    'Great for editing',
    'Archive to HDD after',
    'Heat management important',
    'Check endurance rating',
    'Prices keep dropping'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ SSD Storage</h1>
        <p className="text-gray-400 mb-8">Solid state speed</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔥 Top Internal SSDs</h2>
            {internal.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{i.drive}</span>
                <span className="text-gray-400">{i.speed}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📊 Use Cases</h2>
            {use.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{u.purpose}</span>
                <span className="text-gray-400">{u.ssd}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 SSD Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}