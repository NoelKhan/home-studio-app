'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DiffuserTypesPage() {
  const diffuserTypes = [
    { type: 'Scrim/Panel', size: 'Large', use: 'Outdoor portraits', setup: 'Stand-mounted' },
    { type: 'Softbox', size: 'Various', use: 'Studio work', setup: 'Flash-mounted' },
    { type: 'Umbrella', size: 'Medium-Large', use: 'General portraits', setup: 'Stand-mounted' },
    { type: 'Dome Diffuser', size: 'Small', use: 'On-camera flash', setup: 'Flash-mounted' },
    { type: 'DIY (Sheet)', size: 'Custom', use: 'Budget solution', setup: 'Various' }
  ];

  const materials = [
    { material: 'Nylon', transmits: 'High', durability: 'Good' },
    { material: 'Silk', transmits: 'Medium', durability: 'Moderate' },
    { material: 'Frosted Plastic', transmits: 'Variable', durability: 'High' },
    { material: 'Paper', transmits: 'Low-Medium', durability: 'Low' }
  ];

  const tips = [
    'Larger diffuser = softer light',
    'Layer diffusers for softer effect',
    'Distance affects softness too',
    'White diffusers are most neutral',
    'Test for hotspots before shooting',
    'Consider wind if using outdoors'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☁️ Diffuser Types</h1>
        <p className="text-gray-400 mb-8">Soften harsh light for flattering results</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Diffuser Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {diffuserTypes.map((d, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{d.type}</h3>
              <p className="text-sm text-cyan-400">Size: {d.size}</p>
              <p className="text-xs text-gray-400">{d.use} | {d.setup}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧵 Materials</h2>
            {materials.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{m.material}</span>
                <span className="text-yellow-400">Light: {m.transmits}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Diffuser Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}