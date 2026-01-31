'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SurfingPhotoPage() {
  const gear = [
    { item: 'Water housing', essential: 'In-water shots' },
    { item: '70-200mm', essential: 'Beach telephoto' },
    { item: '400-600mm', essential: 'Distance reach' },
    { item: 'Fisheye (water)', essential: 'Barrel shots' },
    { item: 'Float strap', essential: 'Gear safety' }
  ];

  const shots = [
    { shot: 'Barrel/tube', difficulty: 'Expert - in water' },
    { shot: 'Aerial', difficulty: 'Timing critical' },
    { shot: 'Cutback spray', difficulty: 'Moderate - beach' },
    { shot: 'Duck dive', difficulty: 'In water position' },
    { shot: 'Sunset silhouette', difficulty: 'Easy - dramatic' }
  ];

  const tips = [
    'Know surf forecasts',
    'Understand waves',
    'Water safety first',
    'Swim fitness essential',
    'Right light direction',
    'Spray = drama',
    'Include environment',
    'Respect lineup etiquette'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏄 Surfing Photography</h1>
        <p className="text-gray-400 mb-8">Wave riding action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.item}</span>
                <span className="text-gray-500">{g.essential}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌊 Shot Types</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.shot}</span>
                <span className="text-gray-500">{s.difficulty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Surfing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}