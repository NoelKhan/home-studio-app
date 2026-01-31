'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StudioSafetyPage() {
  const hazards = [
    { hazard: 'Electrical', risks: 'Overloaded circuits, damaged cords', prevention: 'Use surge protectors, inspect cables' },
    { hazard: 'Fire', risks: 'Hot lights, fabric near heat', prevention: 'Keep flammables away, fire extinguisher' },
    { hazard: 'Trips/Falls', risks: 'Cables, stands, equipment', prevention: 'Tape cables, clear walkways' },
    { hazard: 'Eye Damage', risks: 'Direct flash, modeling lights', prevention: 'Never look directly at flash' }
  ];

  const equipment = [
    { item: 'First Aid Kit', purpose: 'Minor injuries' },
    { item: 'Fire Extinguisher', purpose: 'Electrical fires (Class C)' },
    { item: 'Surge Protectors', purpose: 'Electrical protection' },
    { item: 'Gaffer Tape', purpose: 'Secure cables safely' },
    { item: 'Sandbags', purpose: 'Stabilize light stands' }
  ];

  const tips = [
    'Never exceed electrical capacity',
    'Keep exits clear at all times',
    'Test smoke detectors monthly',
    'Have emergency contacts posted',
    'Brief all visitors on hazards'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Studio Safety</h1>
        <p className="text-gray-400 mb-8">Keep your workspace safe for everyone</p>

        <h2 className="text-2xl font-bold mb-4">⚠️ Common Hazards</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {hazards.map((h, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-red-400">{h.hazard}</h3>
              <p className="text-sm text-yellow-400">Risks: {h.risks}</p>
              <p className="text-xs text-green-400 mt-1">Prevention: {h.prevention}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧰 Safety Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.item}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Safety Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}