'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SlideshowCreationPage() {
  const software = [
    { software: 'ProShow', best: 'Professional features' },
    { software: 'Lightroom', best: 'Quick, integrated' },
    { software: 'Animoto', best: 'Easy, templates' },
    { software: 'Pic-Time', best: 'Client delivery' }
  ];

  const elements = [
    { element: 'Music selection', impact: 'Emotional tone' },
    { element: 'Pacing', impact: 'Viewer engagement' },
    { element: 'Transitions', impact: 'Smooth flow' },
    { element: 'Title cards', impact: 'Context, branding' }
  ];

  const tips = [
    'Match music to mood',
    'Vary image timing',
    'Simple transitions work',
    'Don\'t overload',
    'Include highlights first',
    'Consider aspect ratio',
    'Test on target device',
    'Deliver in HD'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Slideshow Creation</h1>
        <p className="text-gray-400 mb-8">Bring photos to life</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🛠️ Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.software}</span>
                <span className="text-gray-400">{s.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎵 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-400">{e.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Slideshow Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}