'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SDCardRecoveryPage() {
  const software = [
    { name: 'PhotoRec', cost: 'Free', platform: 'All' },
    { name: 'Recuva', cost: 'Free', platform: 'Windows' },
    { name: 'Disk Drill', cost: 'Free/Paid', platform: 'Mac/Windows' },
    { name: 'R-Studio', cost: 'Paid', platform: 'All' }
  ];

  const doNots = [
    'Don\'t write new data to card',
    'Don\'t format the card',
    'Don\'t use the card further',
    'Don\'t panic - files may be recoverable'
  ];

  const steps = [
    { step: '1', action: 'Stop using the card immediately' },
    { step: '2', action: 'Connect card to computer via reader' },
    { step: '3', action: 'Run recovery software' },
    { step: '4', action: 'Select card as source' },
    { step: '5', action: 'Scan and preview files' },
    { step: '6', action: 'Recover to different drive' }
  ];

  const prevention = [
    'Always eject card properly',
    'Use quality card readers',
    'Back up immediately after shoots',
    'Replace old cards regularly',
    'Avoid extreme temperatures'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔄 SD Card Recovery</h1>
        <p className="text-gray-400 mb-8">Recover lost or deleted photos</p>

        <h2 className="text-2xl font-bold mb-4">📋 Recovery Steps</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <span className="text-2xl font-bold text-purple-400">{s.step}</span>
              <p className="text-sm text-gray-400 mt-2">{s.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ Recovery Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.name}</span>
                <span className="text-green-400">{s.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ What NOT to Do</h2>
            {doNots.map((d, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{d}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Prevention</h2>
            {prevention.map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{p}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}