'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmScanningPage() {
  const methods = [
    { method: 'Flatbed scanner', quality: 'Good, affordable' },
    { method: 'Dedicated film scanner', quality: 'Excellent, expensive' },
    { method: 'DSLR scanning', quality: 'Excellent, fast' },
    { method: 'Lab scanning', quality: 'Variable, convenient' },
    { method: 'Drum scanning', quality: 'Best, very expensive' }
  ];

  const software = [
    { app: 'Negative Lab Pro', use: 'Color negative conversion' },
    { app: 'SilverFast', use: 'Professional scanning' },
    { app: 'VueScan', use: 'Universal scanner support' },
    { app: 'Epson Scan', use: 'Bundled, basic' },
    { app: 'Grain2Pixel', use: 'DSLR scanning workflow' }
  ];

  const tips = [
    'Clean negatives carefully',
    'Use film holders',
    'Scan at high DPI',
    'Color correct after scan',
    'Remove dust in post',
    'Calibrate your scanner',
    'DSLR scanning is fast',
    'Archive RAW scans'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Film Scanning</h1>
        <p className="text-gray-400 mb-8">Digitizing film</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🔧 Scanning Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{m.method}</span>
                <span className="text-gray-500">{m.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">💻 Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.app}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Scanning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}