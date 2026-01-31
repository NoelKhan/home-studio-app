'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClimbingPhotoPage() {
  const types = [
    { type: 'Bouldering', environment: 'Outdoor/gym, close action' },
    { type: 'Sport climbing', environment: 'Bolted routes, dynamic' },
    { type: 'Trad climbing', environment: 'Adventure, exposure' },
    { type: 'Ice climbing', environment: 'Winter, extreme' },
    { type: 'Deep water solo', environment: 'Water backdrop' }
  ];

  const angles = [
    { position: 'From above', effect: 'Exposure, drama' },
    { position: 'Same level', effect: 'Connection, action' },
    { position: 'Below looking up', effect: 'Scale, power' },
    { position: 'Wide establishing', effect: 'Route context' },
    { position: 'Detail/hands', effect: 'Technique, grip' }
  ];

  const tips = [
    'Know climbing basics',
    'Safety rigging essential',
    'Rope work knowledge',
    'Anticipate moves',
    'Capture strain/effort',
    'Include environment',
    'Golden hour magic',
    'Trust and rapport'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧗 Climbing Photography</h1>
        <p className="text-gray-400 mb-8">Vertical adventure</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🏔️ Climbing Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.type}</span>
                <span className="text-gray-500">{t.environment}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Angles</h2>
            {angles.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{a.position}</span>
                <span className="text-gray-500">{a.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Climbing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}