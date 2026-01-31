'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StudioRentalPage() {
  const types = [
    { type: 'Daylight studio', features: 'Large windows, natural light' },
    { type: 'Blackout studio', features: 'Full light control' },
    { type: 'Cyc wall studio', features: 'Seamless backgrounds' },
    { type: 'Lifestyle spaces', features: 'Furnished interiors' },
    { type: 'Industrial/loft', features: 'Raw, urban aesthetic' }
  ];

  const platforms = [
    { platform: 'Peerspace', focus: 'All venue types' },
    { platform: 'Giggster', focus: 'Film/photo focused' },
    { platform: 'Splacer', focus: 'Unique spaces' },
    { platform: 'Studios local', focus: 'Direct studio rentals' },
    { platform: 'Breather', focus: 'Private workspaces' }
  ];

  const tips = [
    'Book early for popular',
    'Visit before booking',
    'Check included equipment',
    'Ask about assistants',
    'Confirm insurance needs',
    'Understand cancellation',
    'Factor in travel time',
    'Build studio relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏢 Studio Rental</h1>
        <p className="text-gray-400 mb-8">Finding spaces for shoots</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🎨 Studio Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.type}</span>
                <span className="text-gray-500">{t.features}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔍 Find Studios</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.platform}</span>
                <span className="text-gray-500">{p.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rental Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}