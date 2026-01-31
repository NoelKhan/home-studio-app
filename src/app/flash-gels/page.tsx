'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FlashGelsPage() {
  const gelTypes = [
    { type: 'CTO (Orange)', effect: 'Warm, tungsten match', use: 'Indoor ambient match' },
    { type: 'CTB (Blue)', effect: 'Cool, daylight match', use: 'Match overcast/shade' },
    { type: 'Green', effect: 'Fluorescent match', use: 'Office lighting' },
    { type: 'Color Effects', effect: 'Creative colors', use: 'Backgrounds, accents' }
  ];

  const strengths = [
    { strength: '1/4 CTO', temp: '+900K', use: 'Subtle warming' },
    { strength: '1/2 CTO', temp: '+1700K', use: 'Moderate warming' },
    { strength: 'Full CTO', temp: '+3200K', use: 'Match tungsten' },
    { strength: '1/2 CTB', temp: '-1700K', use: 'Slight cooling' }
  ];

  const tips = [
    'Gel flash to match ambient',
    'Stack gels for custom effects',
    'Use gel holder for easy changes',
    'Buy sample packs to experiment',
    'Match flash to subject, not background',
    'Creative colors on background flash'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Flash Gels</h1>
        <p className="text-gray-400 mb-8">Color correct and create effects</p>

        <h2 className="text-2xl font-bold mb-4">🔵 Gel Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {gelTypes.map((g, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{g.type}</h3>
              <p className="text-sm text-cyan-400">{g.effect}</p>
              <p className="text-xs text-gray-400">Use: {g.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🌡️ CTO Strengths</h2>
            {strengths.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.strength}</span>
                <span className="text-yellow-400">{s.temp}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Gel Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}