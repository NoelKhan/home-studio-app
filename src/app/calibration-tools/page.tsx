'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CalibrationToolsPage() {
  const monitor = [
    { tool: 'Datacolor Spyder', level: 'Consumer to pro' },
    { tool: 'X-Rite i1Display', level: 'Professional' },
    { tool: 'ColorMunki', level: 'Mid-range' },
    { tool: 'Built-in tools', level: 'Basic adjustment' }
  ];

  const lens = [
    { tool: 'FoCal', type: 'Software AF fine-tune' },
    { tool: 'LensAlign', type: 'Physical target' },
    { tool: 'Reikan FoCal', type: 'Automated' },
    { tool: 'DIY target', type: 'Ruler method' }
  ];

  const tips = [
    'Calibrate monthly',
    'Warm up monitor first',
    'Room lighting matters',
    'Profile for each paper',
    'Check lens focus per body',
    'Front/back focus fix',
    'Document calibration date',
    'Recalibrate after OS updates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Calibration Tools</h1>
        <p className="text-gray-400 mb-8">Accuracy matters</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🖥️ Monitor Calibration</h2>
            {monitor.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{m.tool}</span>
                <span className="text-gray-400">{m.level}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔭 Lens Calibration</h2>
            {lens.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{l.tool}</span>
                <span className="text-gray-400">{l.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Calibration Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}