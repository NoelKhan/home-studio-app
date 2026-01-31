'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SkiingPhotoPage() {
  const conditions = [
    { condition: 'Bluebird day', advantage: 'Sharp shadows, blue sky' },
    { condition: 'Powder day', advantage: 'Snow spray, dramatic' },
    { condition: 'Overcast', advantage: 'Even light, no shadows' },
    { condition: 'Golden hour', advantage: 'Warm, dramatic' },
    { condition: 'Snowfall', advantage: 'Atmosphere, challenge' }
  ];

  const shots = [
    { shot: 'Big air/jumps', technique: 'Pre-focus landing zone' },
    { shot: 'Powder turns', technique: 'Spray capture' },
    { shot: 'Speed/racing', technique: 'Panning, motion' },
    { shot: 'Park features', technique: 'Rail angles' },
    { shot: 'Mountain landscapes', technique: 'Wide, context' }
  ];

  const tips = [
    'Protect gear from cold',
    'Extra batteries (cold drain)',
    'Contrast subjects vs snow',
    'Overexpose for snow',
    'Goggles reflection shots',
    'Action + scenery mix',
    'Follow skier line',
    'Safety on slopes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⛷️ Skiing Photography</h1>
        <p className="text-gray-400 mb-8">Mountain action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">❄️ Conditions</h2>
            {conditions.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{c.condition}</span>
                <span className="text-gray-500">{c.advantage}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Shot Types</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.shot}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Skiing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}