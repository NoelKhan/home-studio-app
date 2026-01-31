'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AwardsCompetitionsPage() {
  const orgs = [
    { org: 'WPPI', focus: 'Wedding/portrait' },
    { org: 'PPA', focus: 'Professional photographers' },
    { org: 'ASMP', focus: 'Commercial' },
    { org: 'IPA', focus: 'International professional' },
    { org: 'PDN', focus: 'Photo industry' }
  ];

  const levels = [
    { level: 'Local', value: 'Start building' },
    { level: 'Regional', value: 'Growing recognition' },
    { level: 'National', value: 'Major credibility' },
    { level: 'International', value: 'Top tier status' },
    { level: 'Industry specific', value: 'Niche authority' }
  ];

  const tips = [
    'Start with local awards',
    'Build award portfolio',
    'Display proudly',
    'Use in marketing',
    'Update website',
    'Thank judges publicly',
    'Network at ceremonies',
    'Aim higher each year'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎖️ Awards & Competitions</h1>
        <p className="text-gray-400 mb-8">Industry recognition</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🏛️ Organizations</h2>
            {orgs.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{o.org}</span>
                <span className="text-gray-500">{o.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📈 Award Levels</h2>
            {levels.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{l.level}</span>
                <span className="text-gray-500">{l.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Award Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}