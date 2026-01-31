'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhoneCameraTipsPage() {
  const settings = [
    { setting: 'HDR', when: 'High contrast scenes', benefit: 'Balanced exposure' },
    { setting: 'Night mode', when: 'Low light', benefit: 'Brighter, less noise' },
    { setting: 'Portrait mode', when: 'Subject isolation', benefit: 'Blur background' },
    { setting: 'Pro/Manual', when: 'Creative control', benefit: 'RAW, manual settings' },
    { setting: 'Grid overlay', when: 'Always', benefit: 'Better composition' }
  ];

  const techniques = [
    { technique: 'Volume button shutter', benefit: 'Steadier shots' },
    { technique: 'AE/AF lock', benefit: 'Lock exposure/focus' },
    { technique: 'Burst mode', benefit: 'Action shots' },
    { technique: 'Timer', benefit: 'Self-portraits, stability' },
    { technique: 'Panorama', benefit: 'Wide scenes' }
  ];

  const tips = [
    'CLEAN YOUR LENS',
    'Use both hands',
    'Brace against objects',
    'Tap subject to focus',
    'Slide to adjust exposure',
    'Use 1x lens when possible',
    'Avoid flash indoors',
    'Golden hour = best light'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Phone Camera Tips</h1>
        <p className="text-gray-400 mb-8">Get better phone photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⚙️ Key Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{s.setting}</div>
                <div className="text-gray-500">{s.when} → {s.benefit}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">🎯 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{t.technique}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Essential Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}