'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanoramaGuidePage() {
  const types = [
    { type: 'Horizontal', best: 'Landscapes' },
    { type: 'Vertical', best: 'Tall buildings' },
    { type: 'Multi-row', best: 'High resolution' },
    { type: 'Spherical 360°', best: 'VR, immersive' },
    { type: 'Cylindrical', best: 'Standard panos' }
  ];

  const technique = [
    { step: 'Level tripod', why: 'Straight horizon' },
    { step: 'Manual exposure', why: 'Consistent' },
    { step: 'Manual focus', why: 'No shifting' },
    { step: '30% overlap', why: 'Clean stitching' },
    { step: 'Nodal point', why: 'No parallax' }
  ];

  const tips = [
    'Portrait orientation',
    'Lock exposure/WB',
    'Overlap generously',
    'Level matters',
    'Pan left to right',
    'Include margins',
    'Lightroom stitches well',
    'PTGui for advanced'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌄 Panorama Guide</h1>
        <p className="text-gray-400 mb-8">Wide angle stitched images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-500">{t.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔧 Technique</h2>
            {technique.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.step}</span>
                <span className="text-gray-500">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Panorama Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}