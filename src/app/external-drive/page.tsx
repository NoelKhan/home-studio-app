'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExternalDrivePage() {
  const driveTypes = [
    { type: 'HDD', pros: 'Cheap, high capacity', cons: 'Slower, fragile' },
    { type: 'SSD', pros: 'Fast, durable', cons: 'More expensive' },
    { type: 'NVMe', pros: 'Very fast', cons: 'Most expensive' },
    { type: 'RAID', pros: 'Redundancy', cons: 'Complex, costly' }
  ];

  const recommended = [
    { brand: 'Samsung T7', type: 'Portable SSD' },
    { brand: 'WD My Passport', type: 'Portable HDD' },
    { brand: 'LaCie Rugged', type: 'Durable SSD' },
    { brand: 'Synology NAS', type: 'Network storage' },
    { brand: 'G-Drive', type: 'Desktop HDD' }
  ];

  const tips = [
    'Buy from reputable brands',
    'Replace drives every 3-5 years',
    'Don\'t fill drives completely',
    'Store in cool, dry place',
    'Eject drives properly',
    'Label drives clearly',
    'Test drive health regularly',
    'Keep multiple copies'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💾 External Drive</h1>
        <p className="text-gray-400 mb-8">Local backup storage options</p>

        <h2 className="text-2xl font-bold mb-4">📀 Drive Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {driveTypes.map((d, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{d.type}</h3>
              <p className="text-sm text-green-400">+ {d.pros}</p>
              <p className="text-xs text-red-400">- {d.cons}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⭐ Recommended</h2>
            {recommended.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{r.brand}</span>
                <span className="text-gray-400">{r.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Drive Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}