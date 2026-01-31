'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MountingOptionsPage() {
  const methods = [
    { method: 'Dry Mount', desc: 'Heat adhesive', permanent: 'Yes' },
    { method: 'Hinge Mount', desc: 'Archival hinges', permanent: 'No' },
    { method: 'Corner Mount', desc: 'Photo corners', permanent: 'No' },
    { method: 'Float Mount', desc: 'Suspended look', permanent: 'No' },
    { method: 'Spray Adhesive', desc: 'Budget option', permanent: 'Yes' }
  ];

  const substrates = [
    { material: 'Foam Board', weight: 'Light', use: 'Temporary display' },
    { material: 'Gator Board', weight: 'Medium', use: 'Durable display' },
    { material: 'Dibond', weight: 'Heavy', use: 'Professional' },
    { material: 'Sintra PVC', weight: 'Medium', use: 'Outdoor' }
  ];

  const tips = [
    'Archival = removable later',
    'Dry mount is permanent',
    'Hinge mount for valuable art',
    'Use photo corners for albums',
    'Foam board warps over time',
    'Gator board more stable',
    'Dibond for large prints',
    'Consider frame depth'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Mounting Options</h1>
        <p className="text-gray-400 mb-8">Print mounting methods</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{m.method}</span>
                <p className="text-xs text-gray-400">{m.desc} | Permanent: {m.permanent}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🪵 Substrates</h2>
            {substrates.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-orange-400 font-semibold">{s.material}</span>
                <p className="text-xs text-gray-400">{s.weight} | {s.use}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mounting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}