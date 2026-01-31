'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CalibrationPrintingPage() {
  const devices = [
    { device: 'Datacolor SpyderX', type: 'Monitor', price: '$150-270', level: 'Consumer/Pro' },
    { device: 'X-Rite i1Display', type: 'Monitor', price: '$200-300', level: 'Pro standard' },
    { device: 'X-Rite i1Studio', type: 'Monitor+Printer', price: '$450', level: 'Complete solution' },
    { device: 'X-Rite i1Photo Pro', type: 'Full suite', price: '$1500', level: 'Professional' }
  ];

  const process = [
    { step: 'Monitor calibration', action: 'Accurate display colors' },
    { step: 'Soft proofing', action: 'Preview print colors on screen' },
    { step: 'ICC profile', action: 'Paper-specific color mapping' },
    { step: 'Test print', action: 'Verify against screen' },
    { step: 'Adjust workflow', action: 'Fine-tune as needed' }
  ];

  const tips = [
    'Calibrate monthly minimum',
    'Control ambient light',
    'Use D50/D65 white point',
    'Let monitor warm up 30min',
    'Get lab ICC profiles',
    'View prints in proper light',
    'Print evaluation lighting',
    'Document your settings'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Calibration & Printing</h1>
        <p className="text-gray-400 mb-8">Color accuracy guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📊 Calibration Devices</h2>
            {devices.map((d, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-yellow-400">{d.device}</div>
                <div className="text-gray-500">{d.type} • {d.price} • {d.level}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Process</h2>
            {process.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{i+1}. {p.step}</span>
                <span className="text-gray-500">{p.action}</span>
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