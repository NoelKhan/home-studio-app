'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoTransitionsPage() {
  const basic = [
    { transition: 'Cut', use: 'Standard, invisible' },
    { transition: 'Dissolve', use: 'Time passage, soft' },
    { transition: 'Fade', use: 'Scene start/end' },
    { transition: 'Wipe', use: 'Stylized, retro' },
    { transition: 'L/J cut', use: 'Audio overlap' }
  ];

  const advanced = [
    { transition: 'Match cut', effect: 'Visual similarity' },
    { transition: 'Whip pan', effect: 'Energy, speed' },
    { transition: 'Morph', effect: 'Transform subjects' },
    { transition: 'Zoom', effect: 'Focus shift' },
    { transition: 'Invisible', effect: 'Mask-based seamless' }
  ];

  const tips = [
    'Cut is king',
    'Match on action',
    'Use sparingly',
    'Serve the story',
    'L-cuts smooth audio',
    'J-cuts build anticipation',
    'Match cuts are powerful',
    'Avoid cheesy effects'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">➡️ Video Transitions</h1>
        <p className="text-gray-400 mb-8">Moving between shots</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Basic</h2>
            {basic.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{b.transition}</span>
                <span className="text-gray-500">{b.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🔧 Advanced</h2>
            {advanced.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{a.transition}</span>
                <span className="text-gray-500">{a.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Transition Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}