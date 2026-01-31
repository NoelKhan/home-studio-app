'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ZoneSystemPage() {
  const zones = [
    { zone: 'Zone 0', description: 'Pure black' },
    { zone: 'Zone III', description: 'Dark with detail' },
    { zone: 'Zone V', description: 'Middle gray (18%)' },
    { zone: 'Zone VII', description: 'Light with detail' },
    { zone: 'Zone X', description: 'Pure white' }
  ];

  const application = [
    { step: 'Previsualize', action: 'See final result' },
    { step: 'Meter shadows', action: 'Zone III placement' },
    { step: 'Expose for shadows', action: 'Protect detail' },
    { step: 'Develop for highlights', action: 'Control contrast' },
    { step: 'Print/process', action: 'Final interpretation' }
  ];

  const tips = [
    'Spot meter essential',
    'Practice visualization',
    'Understand dynamic range',
    'Applies to digital',
    'RAW gives flexibility',
    'ETTR related concept',
    'Foundation for exposure',
    'Ansel Adams developed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📊 Zone System</h1>
        <p className="text-gray-400 mb-8">Precise exposure control</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-400">⬛ Zones</h2>
            {zones.map((z, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{z.zone}</span>
                <span className="text-gray-500">{z.description}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">📋 Application</h2>
            {application.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{a.step}</span>
                <span className="text-gray-500">{a.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-slate-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Zone Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}