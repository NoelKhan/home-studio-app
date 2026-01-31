'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CardRecoveryPage() {
  const software = [
    { app: 'PhotoRec', cost: 'Free' },
    { app: 'Recuva', cost: 'Free' },
    { app: 'Stellar Photo Recovery', cost: '$50' },
    { app: 'R-Studio', cost: '$80' }
  ];

  const prevention = [
    { tip: 'Multiple smaller cards', why: 'Reduce risk' },
    { tip: 'Format in-camera', why: 'Proper structure' },
    { tip: 'Eject safely', why: 'Complete writes' },
    { tip: 'Don\'t fill completely', why: 'Buffer space' }
  ];

  const tips = [
    'Stop using card immediately',
    'Don\'t format failed card',
    'Try different reader',
    'PhotoRec often works',
    'Pro recovery expensive',
    'Prevention is best',
    'Backup immediately after shoot',
    'Label failed cards'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔄 Card Recovery</h1>
        <p className="text-gray-400 mb-8">Rescue lost photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🛠️ Recovery Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.app}</span>
                <span className="text-gray-400">{s.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🛡️ Prevention</h2>
            {prevention.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{p.tip}</span>
                <span className="text-gray-400">{p.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Recovery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}