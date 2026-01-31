'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RealEstatePhotoPage() {
  const shotList = [
    { shot: 'Exterior Front', priority: 'Hero shot', notes: 'Best light, staged' },
    { shot: 'Living Room', priority: 'Key interior', notes: 'Wide, inviting' },
    { shot: 'Kitchen', priority: 'Selling point', notes: 'Clean counters' },
    { shot: 'Master Bedroom', priority: 'Important', notes: 'Made bed, minimal' },
    { shot: 'Bathrooms', priority: 'Required', notes: 'Toilet lid down!' }
  ];

  const settings = [
    { setting: 'Focal Length', value: '16-24mm (full frame)' },
    { setting: 'Aperture', value: 'f/8 - f/11' },
    { setting: 'ISO', value: '100-400' },
    { setting: 'White Balance', value: 'Flash or fixed' },
    { setting: 'HDR Brackets', value: '3-5 exposures' }
  ];

  const staging = [
    'Remove personal photos', 'Clear countertops', 'Make all beds',
    'Open blinds/curtains', 'Turn on all lights', 'Hide trash cans',
    'Close toilet lids', 'Remove fridge magnets', 'Fluff pillows'
  ];

  const tips = [
    'Shoot from corners for depth',
    'Camera height at chest level',
    'Two walls visible per shot',
    'Flash balances window light',
    'Deliver quickly (same day ideal)',
    'Virtual staging for empty rooms',
    'Twilight shots for luxury'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏠 Real Estate Photography</h1>
        <p className="text-gray-400 mb-8">Make properties look their best</p>

        <h2 className="text-2xl font-bold mb-4">📋 Shot List</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {shotList.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{s.shot}</h3>
              <p className="text-sm text-cyan-400">{s.priority}</p>
              <p className="text-xs text-gray-400">{s.notes}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-900/30 to-teal-900/30 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🧹 Staging Checklist</h2>
          <div className="grid sm:grid-cols-3 gap-2">
            {staging.map((s, i) => <span key={i} className="text-sm text-gray-300">☐ {s}</span>)}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Real Estate Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}