'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraHistoryPage() {
  const evolution = [
    { camera: 'Camera obscura', era: 'Ancient-1800s' },
    { camera: 'Daguerreotype', era: '1839' },
    { camera: 'Box cameras', era: '1888' },
    { camera: 'Twin lens reflex', era: '1920s' },
    { camera: 'SLR', era: '1936' }
  ];

  const modern = [
    { camera: 'Leica M3', era: '1954' },
    { camera: 'Nikon F', era: '1959' },
    { camera: 'Canon AE-1', era: '1976' },
    { camera: 'Nikon D1', era: '1999' },
    { camera: 'Sony A7', era: '2013' }
  ];

  const tips = [
    'Cameras evolved rapidly',
    'Each era had champions',
    'Film refined over decades',
    'Digital changed everything',
    'Mirrorless is now dominant',
    'Smartphones disrupted',
    'Computational emerging',
    'AI changing capture'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Camera History</h1>
        <p className="text-gray-400 mb-8">Evolution of the camera</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📜 Early Cameras</h2>
            {evolution.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{e.camera}</span>
                <span className="text-gray-500">{e.era}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🔄 Modern Era</h2>
            {modern.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{m.camera}</span>
                <span className="text-gray-500">{m.era}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Camera Evolution</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}