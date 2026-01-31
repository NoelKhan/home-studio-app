'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HumidityControlPage() {
  const dangers = [
    { issue: 'Fungus', cause: 'High humidity' },
    { issue: 'Fog/Condensation', cause: 'Temperature change' },
    { issue: 'Corrosion', cause: 'Moisture + time' },
    { issue: 'Electronics Damage', cause: 'Water ingress' }
  ];

  const solutions = [
    { solution: 'Dry Cabinet', level: 'Best', cost: '$$$' },
    { solution: 'Sealed Container', level: 'Good', cost: '$' },
    { solution: 'Silica Gel', level: 'Basic', cost: '$' },
    { solution: 'Dehumidifier', level: 'Room level', cost: '$$' }
  ];

  const idealConditions = [
    { condition: 'Humidity', ideal: '35-45% RH' },
    { condition: 'Temperature', ideal: '65-75°F' },
    { condition: 'Light', ideal: 'Dark storage' },
    { condition: 'Air Flow', ideal: 'Some circulation' }
  ];

  const tips = [
    'Monitor humidity levels',
    'Use dry cabinet for long storage',
    'Acclimate before use',
    'Warm transitions slowly',
    'Keep silica in camera bag',
    'Regenerate silica gel',
    'Use lens caps always',
    'Check gear monthly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Humidity Control</h1>
        <p className="text-gray-400 mb-8">Protect gear from moisture</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Dangers</h2>
            {dangers.map((d, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400">{d.issue}</span>
                <p className="text-xs text-gray-400">{d.cause}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Solutions</h2>
            {solutions.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.solution}</span>
                <p className="text-xs text-gray-400">{s.level} | {s.cost}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌡️ Ideal</h2>
            {idealConditions.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.condition}</span>
                <span className="text-gray-400">{c.ideal}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Humidity Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}