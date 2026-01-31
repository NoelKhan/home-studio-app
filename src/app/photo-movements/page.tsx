'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoMovementsPage() {
  const historical = [
    { movement: 'Pictorialism', era: '1880-1920' },
    { movement: 'Straight Photography', era: '1904-1930' },
    { movement: 'Surrealism', era: '1920-1940' },
    { movement: 'Documentary', era: '1930-present' },
    { movement: 'New Topographics', era: '1975' }
  ];

  const contemporary = [
    { movement: 'Street photography', influence: 'Global' },
    { movement: 'Conceptual art', influence: 'Fine art' },
    { movement: 'Fashion photography', influence: 'Commercial' },
    { movement: 'Photojournalism', influence: 'News' },
    { movement: 'Fine art print', influence: 'Galleries' }
  ];

  const tips = [
    'Movements shape vision',
    'Challenge conventions',
    'Technical + conceptual',
    'Respond to society',
    'Influence each other',
    'Study art history',
    'Find your movement',
    'Create new paths'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Photo Movements</h1>
        <p className="text-gray-400 mb-8">Artistic movements</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📜 Historical</h2>
            {historical.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{h.movement}</span>
                <span className="text-gray-500">{h.era}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🌟 Contemporary</h2>
            {contemporary.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.movement}</span>
                <span className="text-gray-500">{c.influence}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Movement Insights</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}