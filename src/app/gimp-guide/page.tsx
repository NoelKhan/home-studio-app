'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GimpGuidePage() {
  const features = [
    { feature: 'Layer system', matches: 'Photoshop' },
    { feature: 'Plugins', matches: 'Extensible' },
    { feature: 'RAW (via plugins)', matches: 'RawTherapee/DT' },
    { feature: 'Selection tools', matches: 'Pro-level' }
  ];

  const plugins = [
    { plugin: 'G\'MIC', adds: 'Filters/effects' },
    { plugin: 'Resynthesizer', adds: 'Content-aware fill' },
    { plugin: 'Wavelet Decompose', adds: 'Frequency sep' },
    { plugin: 'BIMP', adds: 'Batch processing' }
  ];

  const tips = [
    'Completely free!',
    'Linux/Mac/Windows',
    'Learning curve exists',
    'Customize workspace',
    'Single-window mode',
    'Export vs Save',
    'Community tutorials',
    'Script-Fu for automation'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦊 GIMP Guide</h1>
        <p className="text-gray-400 mb-8">Free open-source editor</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-400">{f.matches}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔌 Plugins</h2>
            {plugins.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{p.plugin}</span>
                <span className="text-gray-400">{p.adds}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 GIMP Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}