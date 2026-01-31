'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FogPhotographyPage() {
  const types = [
    { type: 'Ground fog', when: 'Early morning, valleys' },
    { type: 'Sea fog', when: 'Coastal areas' },
    { type: 'Radiation fog', when: 'Clear nights, mornings' },
    { type: 'Valley fog', when: 'Low-lying areas' },
    { type: 'Urban fog', when: 'City atmospherics' }
  ];

  const techniques = [
    { technique: 'Expose for subject', why: 'Fog = gray midtone' },
    { technique: 'Silhouettes', why: 'Strong shapes' },
    { technique: 'Layers', why: 'Depth separation' },
    { technique: 'High contrast B&W', why: 'Mood emphasis' },
    { technique: 'Spot metering', why: 'Subject exposure' }
  ];

  const tips = [
    'Fog = atmosphere',
    'Simplifies scenes',
    'Creates layers',
    'Arrive before dawn',
    'Fog burns off fast',
    'Valleys collect fog',
    'Protect from moisture',
    'Ethereal results'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌫️ Fog Photography</h1>
        <p className="text-gray-400 mb-8">Atmospheric conditions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-400">🌁 Fog Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{t.type}</span>
                <span className="text-gray-500">{t.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-slate-400">{t.technique}</span>
                <span className="text-gray-500">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-slate-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fog Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}