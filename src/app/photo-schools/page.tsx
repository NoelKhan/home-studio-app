'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoSchoolsPage() {
  const programs = [
    { school: 'Brooks Institute', type: 'BFA Photography' },
    { school: 'RISD', type: 'Fine Art MFA' },
    { school: 'SVA', type: 'BFA/MFA' },
    { school: 'RIT', type: 'BS Photographic Sciences' },
    { school: 'Art Center', type: 'BFA' }
  ];

  const considerations = [
    { factor: 'Cost', range: '$20k-60k/year' },
    { factor: 'Duration', range: '2-4 years' },
    { factor: 'Location', range: 'Major cities best' },
    { factor: 'Faculty', range: 'Working pros ideal' },
    { factor: 'Facilities', range: 'Studios, labs' }
  ];

  const tips = [
    'Visit campuses',
    'Talk to alumni',
    'Review curriculum',
    'Consider ROI',
    'Portfolio required',
    'Scholarship options',
    'Networking value',
    'Not required but beneficial'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏫 Photo Schools</h1>
        <p className="text-gray-400 mb-8">Formal photography education</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎓 Programs</h2>
            {programs.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.school}</span>
                <span className="text-gray-500">{p.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⚖️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.factor}</span>
                <span className="text-gray-500">{c.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 School Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}