'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ThermalImagingPage() {
  const applications = [
    { app: 'Building inspection', detects: 'Heat loss, moisture' },
    { app: 'Wildlife', detects: 'Animal detection at night' },
    { app: 'Industrial', detects: 'Overheating components' },
    { app: 'Medical', detects: 'Inflammation, circulation' },
    { app: 'Security', detects: 'Intrusion detection' }
  ];

  const factors = [
    { factor: 'Emissivity', affect: 'Material heat radiation' },
    { factor: 'Distance', affect: 'Accuracy decreases' },
    { factor: 'Environment', affect: 'Ambient temperature' },
    { factor: 'Resolution', affect: 'Detail level' },
    { factor: 'Sensitivity', affect: 'Temperature difference' }
  ];

  const tips = [
    'Understand emissivity',
    'Calibrate regularly',
    'Steady platforms',
    'Consider ambient temp',
    'Know material properties',
    'Fusion with visible',
    'Color palette choice',
    'Document conditions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌡️ Thermal Imaging</h1>
        <p className="text-gray-400 mb-8">Heat visualization</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Applications</h2>
            {applications.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{a.app}</span>
                <span className="text-gray-500">{a.detects}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚙️ Key Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{f.factor}</span>
                <span className="text-gray-500">{f.affect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Thermal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}