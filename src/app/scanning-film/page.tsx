'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ScanningFilmPage() {
  const scanners = [
    { scanner: 'Epson V600', type: 'Flatbed', price: '$250', quality: 'Good hobbyist' },
    { scanner: 'Plustek 8200i', type: 'Dedicated 35mm', price: '$400', quality: 'Excellent 35mm' },
    { scanner: 'Epson V850', type: 'Flatbed pro', price: '$800', quality: 'MF excellent' },
    { scanner: 'Noritsu/Frontier', type: 'Lab scanner', price: 'Lab service', quality: 'Professional' }
  ];

  const settings = [
    { setting: 'Resolution', value: '2400-4800 DPI', note: 'For 35mm' },
    { setting: 'Bit depth', value: '48-bit color', note: '16-bit B&W' },
    { setting: 'File format', value: 'TIFF uncompressed', note: 'Or DNG' },
    { setting: 'ICE/Digital ICE', value: 'Dust removal', note: 'Not for B&W' }
  ];

  const tips = [
    'Clean negatives carefully',
    'Use film holders properly',
    'Anti-Newton glass helps',
    'Scan raw, edit later',
    'Batch scan for efficiency',
    'Negative Lab Pro for color',
    'DSLR scanning is fast',
    'Archive your scans'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📠 Scanning Film</h1>
        <p className="text-gray-400 mb-8">Digitizing negatives</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Scanners</h2>
            {scanners.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{s.scanner}</div>
                <div className="text-gray-500">{s.type} • {s.price} • {s.quality}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-sky-400">{s.setting}: {s.value}</div>
                <div className="text-gray-500">{s.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Scanning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}