'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DarktablePage() {
  const features = [
    { feature: 'RAW processing', quality: 'Excellent' },
    { feature: 'Masking', quality: 'Advanced' },
    { feature: 'Color management', quality: 'ICC profiles' },
    { feature: 'Tethering', quality: 'Supported' }
  ];

  const modules = [
    { module: 'Filmic RGB', does: 'Tone mapping' },
    { module: 'Color Balance RGB', does: 'Color grading' },
    { module: 'Denoise (profiled)', does: 'Noise reduction' },
    { module: 'Diffuse/sharpen', does: 'Clarity' }
  ];

  const tips = [
    'Free and open source',
    'Scene-referred workflow',
    'Steep learning curve',
    'Module order matters',
    'Use presets as start',
    'Masks are powerful',
    'History stack saves',
    'Sidecar XMP files'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖥️ Darktable</h1>
        <p className="text-gray-400 mb-8">Free Lightroom alternative</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔧 Key Modules</h2>
            {modules.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{m.module}</span>
                <span className="text-gray-400">{m.does}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Darktable Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}