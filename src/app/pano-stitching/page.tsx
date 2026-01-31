'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanoStitchingPage() {
  const methods = [
    { method: 'Handheld rotate', overlap: '30-50%' },
    { method: 'Pano head', overlap: '25-30%' },
    { method: 'Nodal point', overlap: 'Parallax-free' },
    { method: 'Multi-row', overlap: '30% both axes' }
  ];

  const software = [
    { app: 'Lightroom', best: 'Quick merge' },
    { app: 'PTGui', best: 'Professional' },
    { app: 'Hugin', best: 'Free option' },
    { app: 'Autopano', best: 'Easy workflow' }
  ];

  const tips = [
    'Overlap 30% minimum',
    'Manual exposure',
    'Lock white balance',
    'Find nodal point',
    'Avoid moving subjects',
    'Level your tripod',
    'Portrait orientation',
    'Shoot quickly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Pano Stitching</h1>
        <p className="text-gray-400 mb-8">Wide view assembly</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{m.method}</span>
                <span className="text-gray-400">{m.overlap}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">💻 Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.app}</span>
                <span className="text-gray-400">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Stitching Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}