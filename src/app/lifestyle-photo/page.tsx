'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LifestylePhotoPage() {
  const elements = [
    { element: 'Setting', purpose: 'Context and environment' },
    { element: 'Props', purpose: 'Support the story' },
    { element: 'Model/Hands', purpose: 'Human connection' },
    { element: 'Lighting', purpose: 'Mood and atmosphere' },
    { element: 'Color Palette', purpose: 'Brand alignment' }
  ];

  const scenarios = [
    { scenario: 'In Use', example: 'Coffee being poured into mug' },
    { scenario: 'Daily Life', example: 'Product on bedside table' },
    { scenario: 'Travel', example: 'Bag on hotel bed' },
    { scenario: 'Work', example: 'Laptop at café' },
    { scenario: 'Social', example: 'Friends using product together' }
  ];

  const tips = [
    'Product should be hero, not lost',
    'Match target audience lifestyle',
    'Natural looking, not staged',
    'Consistent brand aesthetic',
    'Consider user journey moments',
    'Balance product vs environment',
    'Use real locations when possible',
    'Capture genuine interactions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 Lifestyle Photography</h1>
        <p className="text-gray-400 mb-8">Show products in real-world context</p>

        <h2 className="text-2xl font-bold mb-4">🎨 Key Elements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {elements.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{e.element}</h3>
              <p className="text-sm text-gray-400">{e.purpose}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📍 Common Scenarios</h2>
            {scenarios.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{s.scenario}</span>
                <p className="text-xs text-gray-400">{s.example}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lifestyle Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}