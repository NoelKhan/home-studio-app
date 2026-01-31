'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SilhouettePhotoPage() {
  const elements = [
    { element: 'Strong backlight', role: 'Sun, window, bright sky' },
    { element: 'Recognizable shape', role: 'Clear subject outline' },
    { element: 'Clean edges', role: 'Separation from BG' },
    { element: 'Negative space', role: 'Subject isolation' },
    { element: 'Interesting poses', role: 'Shape tells story' }
  ];

  const settings = [
    { setting: 'Metering', value: 'Spot on bright area' },
    { setting: 'Exposure', value: '-1 to -2 stops' },
    { setting: 'Focus', value: 'On subject' },
    { setting: 'Aperture', value: 'f/8-11 for sharpness' },
    { setting: 'Mode', value: 'Manual preferred' }
  ];

  const tips = [
    'Expose for background',
    'Underexpose subject',
    'Clear subject outline',
    'Avoid merging shapes',
    'Golden/blue hour best',
    'Profile poses work',
    'Space between limbs',
    'Simple backgrounds'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Silhouette Photography</h1>
        <p className="text-gray-400 mb-8">Shape and shadow</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.element}</span>
                <span className="text-gray-500">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Silhouette Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}