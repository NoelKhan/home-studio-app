'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeEthicsPage() {
  const principles = [
    { principle: 'Welfare first', meaning: 'Animal comfort > photo' },
    { principle: 'No baiting', meaning: 'Don\'t lure animals' },
    { principle: 'Distance', meaning: 'Never crowd subjects' },
    { principle: 'No calls', meaning: 'Don\'t play recordings' },
    { principle: 'Leave no trace', meaning: 'Protect habitat' }
  ];

  const donts = [
    { dont: 'Flush wildlife', harm: 'Stress, energy loss' },
    { dont: 'Approach nests', harm: 'Abandonment risk' },
    { dont: 'Feed animals', harm: 'Behavioral change' },
    { dont: 'Use flash', harm: 'Startles, blinds' },
    { dont: 'Share locations', harm: 'Crowds, disturbance' }
  ];

  const tips = [
    'Animal welfare first',
    'Long lens, not close',
    'Never bait wildlife',
    'Respect nesting',
    'Stay on trails',
    'Don\'t share exact spots',
    'Report violations',
    'Be an advocate'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌱 Wildlife Ethics</h1>
        <p className="text-gray-400 mb-8">Responsible photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">✅ Principles</h2>
            {principles.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.principle}</span>
                <span className="text-gray-500">{p.meaning}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">❌ Don&apos;ts</h2>
            {donts.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.dont}</span>
                <span className="text-gray-500">{d.harm}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Ethics Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}