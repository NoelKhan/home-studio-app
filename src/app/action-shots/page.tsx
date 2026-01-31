'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ActionShotsPage() {
  const techniques = [
    { tech: 'Freeze action', shutter: '1/1000s+' },
    { tech: 'Motion blur', shutter: '1/30-1/125s' },
    { tech: 'Panning', shutter: '1/60-1/250s' },
    { tech: 'Peak action', shutter: 'Variable, timing' },
    { tech: 'Burst mode', shutter: 'High-speed continuous' }
  ];

  const moments = [
    { moment: 'Ball contact', sport: 'All ball sports' },
    { moment: 'Jump apex', sport: 'Basketball, skating' },
    { moment: 'Celebration', sport: 'All sports' },
    { moment: 'Collision', sport: 'Contact sports' },
    { moment: 'Finish line', sport: 'Racing' }
  ];

  const tips = [
    'Anticipate, don\'t react',
    'Know peak moments',
    'Pre-focus technique',
    'Shoot through action',
    'Buffer depth matters',
    'Review and adjust',
    'Study the athletes',
    'Multiple angles'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Action Shots</h1>
        <p className="text-gray-400 mb-8">Peak moment capture</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.tech}</span>
                <span className="text-gray-500">{t.shutter}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎯 Key Moments</h2>
            {moments.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{m.moment}</span>
                <span className="text-gray-500">{m.sport}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Action Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}