'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UrbanExplorationPage() {
  const types = [
    { type: 'Abandoned buildings', interest: 'Decay, history' },
    { type: 'Rooftops', interest: 'City views' },
    { type: 'Industrial sites', interest: 'Texture, scale' },
    { type: 'Underground', interest: 'Hidden spaces' }
  ];

  const safety = [
    { risk: 'Structural', precaution: 'Test floors carefully' },
    { risk: 'Legal', precaution: 'Know trespass laws' },
    { risk: 'Health', precaution: 'Mask for dust/asbestos' },
    { risk: 'Personal', precaution: 'Never go alone' }
  ];

  const tips = [
    'Research locations carefully',
    'Go with experienced others',
    'Bring flashlight',
    'Wear sturdy shoes',
    'Leave no trace',
    'Don\'t share exact locations',
    'Wide angle works best',
    'Capture details and scale'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏚️ Urban Exploration</h1>
        <p className="text-gray-400 mb-8">Abandoned places photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">📷 Location Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{t.type}</span>
                <span className="text-gray-500">{t.interest}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Safety</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.risk}</span>
                <span className="text-gray-400">{s.precaution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Urbex Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}