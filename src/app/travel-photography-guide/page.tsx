'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelPhotographyGuidePage() {
  const essentials = [
    { item: 'Camera body', priority: 'Essential' },
    { item: 'Versatile zoom', priority: 'Essential' },
    { item: 'Wide angle', priority: 'Recommended' },
    { item: 'Fast prime', priority: 'Recommended' }
  ];

  const planning = [
    { task: 'Research destinations', when: '1-2 months before' },
    { task: 'Scout locations', when: '2-4 weeks before' },
    { task: 'Check weather', when: 'Week before' },
    { task: 'Plan golden hours', when: 'Day before' }
  ];

  const tips = [
    'Travel light when possible',
    'Backup photos daily',
    'Respect local customs',
    'Wake early for light',
    'Stay for blue hour',
    'Document the journey',
    'Capture authentic moments',
    'Tell a story'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✈️ Travel Photography Guide</h1>
        <p className="text-gray-400 mb-8">Master travel shooting</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🎒 Gear Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.item}</span>
                <span className="text-gray-400">{e.priority}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📅 Planning</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{p.task}</span>
                <span className="text-gray-400">{p.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Travel Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}