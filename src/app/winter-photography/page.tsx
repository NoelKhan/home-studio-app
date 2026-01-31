'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WinterPhotographyPage() {
  const subjects = [
    { subject: 'Snow landscapes', timing: 'After fresh snow' },
    { subject: 'Frost patterns', timing: 'Early morning' },
    { subject: 'Ice formations', timing: 'Cold snaps' },
    { subject: 'Holiday lights', timing: 'December' }
  ];

  const exposure = [
    { scene: 'Snow', adjustment: '+1 to +2 EV' },
    { scene: 'Night lights', adjustment: 'Bracket exposures' },
    { scene: 'Frost macro', adjustment: '+0.5 to +1 EV' },
    { scene: 'Blue hour', adjustment: 'Normal' }
  ];

  const tips = [
    'Overexpose for snow',
    'Keep batteries warm',
    'Acclimate gear slowly',
    'Protect from moisture',
    'Layer your clothing',
    'Shoot blue hour',
    'Look for minimalism',
    'Carry lens cloths'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">❄️ Winter Photography</h1>
        <p className="text-gray-400 mb-8">Embrace the cold</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌨️ Winter Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.subject}</span>
                <span className="text-gray-400">{s.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⚙️ Exposure Tips</h2>
            {exposure.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.scene}</span>
                <span className="text-gray-400">{e.adjustment}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Winter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}