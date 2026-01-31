'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SunrisePhotoPage() {
  const advantages = [
    { adv: 'Less crowds', benefit: 'Pristine scenes' },
    { adv: 'Calm air', benefit: 'Still water, sharp shots' },
    { adv: 'Fog/mist', benefit: 'Atmospheric conditions' },
    { adv: 'Wildlife activity', benefit: 'Animals more active' },
    { adv: 'Fresh dew', benefit: 'Macro opportunities' }
  ];

  const planning = [
    { step: 'Check sunrise time', tool: 'Weather/photo apps' },
    { step: 'Scout location', tool: 'Day before ideally' },
    { step: 'Arrive 45min early', tool: 'Blue hour capture' },
    { step: 'Plan composition', tool: 'Foreground elements' },
    { step: 'Check weather', tool: 'Clouds = better colors' }
  ];

  const tips = [
    'Set alarm (early!)',
    'Pack gear night before',
    'Bring headlamp',
    'Layer clothing',
    'Coffee thermos',
    'Stay past sunrise',
    'Capture blue hour too',
    'Worth the early wake'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌄 Sunrise Photography</h1>
        <p className="text-gray-400 mb-8">Early morning magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">✨ Sunrise Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{a.adv}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Planning</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{p.step}</span>
                <span className="text-gray-500">{p.tool}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sunrise Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}