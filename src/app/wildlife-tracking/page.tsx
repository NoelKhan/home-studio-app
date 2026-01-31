'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeTrackingPage() {
  const signs = [
    { sign: 'Tracks', info: 'Direction, species' },
    { sign: 'Scat', info: 'Diet, freshness' },
    { sign: 'Scratches', info: 'Territory marks' },
    { sign: 'Trails', info: 'Regular paths' },
    { sign: 'Calls/sounds', info: 'Location, mood' }
  ];

  const tools = [
    { tool: 'Field guides', use: 'ID species, tracks' },
    { tool: 'Binoculars', use: 'Spotting distance' },
    { tool: 'GPS/maps', use: 'Mark locations' },
    { tool: 'Apps', use: 'Bird calls, ID' },
    { tool: 'Journal', use: 'Record sightings' }
  ];

  const tips = [
    'Learn local species',
    'Study tracks and signs',
    'Dawn and dusk active',
    'Water sources attract',
    'Move slowly, quietly',
    'Wind direction matters',
    'Seasonal patterns',
    'Return to hotspots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Wildlife Tracking</h1>
        <p className="text-gray-400 mb-8">Find your subjects</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🐾 Signs to Look For</h2>
            {signs.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{s.sign}</span>
                <span className="text-gray-500">{s.info}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔧 Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.tool}</span>
                <span className="text-gray-500">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tracking Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}