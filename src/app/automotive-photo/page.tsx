'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AutomotivePhotoPage() {
  const techniques = [
    { tech: 'Rolling shots', desc: 'Car-to-car, motion blur BG' },
    { tech: 'Rig shots', desc: 'Camera mounted, long exposure' },
    { tech: 'Static hero', desc: 'Classic 3/4 angle' },
    { tech: 'Detail shots', desc: 'Badges, wheels, interior' },
    { tech: 'Light painting', desc: 'Night, multiple exposures' }
  ];

  const lighting = [
    { setup: 'Golden hour', effect: 'Warm, dramatic' },
    { setup: 'Overcast', effect: 'Even, no harsh reflections' },
    { setup: 'Studio', effect: 'Controlled, commercial' },
    { setup: 'Night', effect: 'City lights, drama' },
    { setup: 'Garage', effect: 'Workshop aesthetic' }
  ];

  const tips = [
    'Clean the car first',
    'Polarizer removes reflections',
    'Low angle = power',
    'Include environment',
    'Details matter',
    'Scout locations',
    'Rolling shots take practice',
    'Golden hour is magic'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚗 Automotive Photography</h1>
        <p className="text-gray-400 mb-8">Cars as art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-red-400">{t.tech}</div>
                <div className="text-gray-500">{t.desc}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">💡 Lighting</h2>
            {lighting.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{l.setup}</span>
                <span className="text-gray-500">{l.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Automotive Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}