'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InCameraCreativePage() {
  const techniques = [
    { technique: 'Zoom burst', how: 'Zoom during exposure' },
    { technique: 'Rotation', how: 'Rotate camera' },
    { technique: 'Panning', how: 'Track subject' },
    { technique: 'Rack focus', how: 'Change focus mid-shot' }
  ];

  const effects = [
    { effect: 'Motion blur', shutter: 'Slow (1/15-1 sec)' },
    { effect: 'Light trails', shutter: 'Long (5-30 sec)' },
    { effect: 'Lens flare', technique: 'Shoot into sun' },
    { effect: 'Bokeh shapes', technique: 'DIY bokeh filter' }
  ];

  const tips = [
    'No Photoshop needed!',
    'Experiment freely',
    'Happy accidents',
    'Slow shutter key',
    'Manual mode control',
    'Preview and adjust',
    'Embrace imperfection',
    'Practice constantly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 In-Camera Creative</h1>
        <p className="text-gray-400 mb-8">No post-processing needed</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🎬 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.technique}</span>
                <span className="text-gray-400">{t.how}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">✨ Effects</h2>
            {effects.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{e.effect}</span>
                <span className="text-gray-400">{e.shutter || e.technique}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 In-Camera Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}