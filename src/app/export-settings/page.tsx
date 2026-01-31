'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExportSettingsPage() {
  const formats = [
    { format: 'JPEG', use: 'Web, delivery, most uses' },
    { format: 'TIFF', use: 'Retouchers, print prep' },
    { format: 'PSD', use: 'Layered editing' },
    { format: 'DNG', use: 'Archival RAW' }
  ];

  const settings = [
    { setting: 'Quality 80-90%', why: 'Balance quality/size' },
    { setting: 'sRGB color space', why: 'Web compatibility' },
    { setting: 'Resize for use', why: 'Appropriate dimensions' },
    { setting: 'Sharpen for output', why: 'Output-specific' }
  ];

  const tips = [
    'Create export presets',
    'Match output to use',
    'Include metadata selectively',
    'Rename files on export',
    'Organized output folders',
    'sRGB for web',
    'Adobe RGB for print',
    'Test on target device'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📤 Export Settings</h1>
        <p className="text-gray-400 mb-8">Output optimization</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📁 File Formats</h2>
            {formats.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.format}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚙️ Key Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.setting}</span>
                <span className="text-gray-400">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Export Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}