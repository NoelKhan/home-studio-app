'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NeonPhotographyPage() {
  const subjects = [
    { subject: 'Signs', approach: 'Isolation, typography' },
    { subject: 'Storefronts', approach: 'Context, atmosphere' },
    { subject: 'Portraits', approach: 'Colored lighting' },
    { subject: 'Reflections', approach: 'Puddles, windows' },
    { subject: 'Details', approach: 'Tubes, glow' }
  ];

  const techniques = [
    { tech: 'Underexpose', effect: 'Saturated colors' },
    { tech: 'Shallow DOF', effect: 'Bokeh neon shapes' },
    { tech: 'Multiple exposure', effect: 'Layered glow' },
    { tech: 'Rain', effect: 'Reflections everywhere' },
    { tech: 'Portraits', effect: 'Face colored by neon' }
  ];

  const tips = [
    'Slight underexposure',
    'Find neon-rich areas',
    'Rain multiplies neon',
    'Neon + portraits = magic',
    'Background bokeh',
    'Complementary colors',
    'Include environment',
    'Asian cities are neon heaven'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💜 Neon Photography</h1>
        <p className="text-gray-400 mb-8">Electric glow</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Neon Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}