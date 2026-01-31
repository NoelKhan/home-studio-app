'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WardrobeStylingPage() {
  const guidelines = [
    { rule: 'Solid Colors', reason: 'Clean, timeless look' },
    { rule: 'Avoid Logos', reason: 'Dates the image' },
    { rule: 'Layer Pieces', reason: 'Visual interest, options' },
    { rule: 'Coordinate', reason: 'Match group members' },
    { rule: 'Texture Variety', reason: 'Adds depth to photos' }
  ];

  const avoid = [
    { item: 'Busy Patterns', why: 'Distracting, moiré' },
    { item: 'All Black', why: 'Loses detail' },
    { item: 'All White', why: 'Overexposure issues' },
    { item: 'Brand Logos', why: 'Dates photos' },
    { item: 'Neon Colors', why: 'Color cast on skin' }
  ];

  const tips = [
    'Send style guide to clients',
    'Bring backup outfit options',
    'Iron/steam before shoot',
    'Consider location colors',
    'Mix textures not patterns',
    'Accessories add interest',
    'Outfit changes extend shoot value',
    'Classic styles age better'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👔 Wardrobe Styling</h1>
        <p className="text-gray-400 mb-8">Guide clients on what to wear</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✅ Guidelines</h2>
            {guidelines.map((g, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{g.rule}</span>
                <p className="text-xs text-gray-400">{g.reason}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Avoid</h2>
            {avoid.map((a, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400 font-semibold">{a.item}</span>
                <p className="text-xs text-gray-400">{a.why}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Styling Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}