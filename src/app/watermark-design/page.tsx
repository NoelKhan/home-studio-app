'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WatermarkDesignPage() {
  const watermarkTypes = [
    { type: 'Logo', pros: 'Brand recognition', cons: 'Can be distracting' },
    { type: 'Text', pros: 'Simple, clear', cons: 'Less distinctive' },
    { type: 'Signature', pros: 'Personal touch', cons: 'May not scale well' },
    { type: 'Icon', pros: 'Subtle, modern', cons: 'Less info conveyed' }
  ];

  const placements = [
    { position: 'Bottom Right', use: 'Most common, natural eye flow' },
    { position: 'Bottom Left', use: 'Alternative to right' },
    { position: 'Center', use: 'Maximum protection, more intrusive' },
    { position: 'Corner Diagonal', use: 'Harder to crop out' }
  ];

  const tips = [
    'Keep opacity 30-50% for subtlety',
    'Use consistent placement',
    'Size appropriately (not too big)',
    'Test on both light and dark images',
    'Create light and dark versions',
    'Consider no watermark for clients'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Watermark Design</h1>
        <p className="text-gray-400 mb-8">Protect and brand your images</p>

        <h2 className="text-2xl font-bold mb-4">🎨 Watermark Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {watermarkTypes.map((w, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{w.type}</h3>
              <p className="text-sm text-green-400">+ {w.pros}</p>
              <p className="text-xs text-red-400">- {w.cons}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📍 Placement Options</h2>
            {placements.map((p, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{p.position}</span>
                <p className="text-sm text-gray-400">{p.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Design Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}