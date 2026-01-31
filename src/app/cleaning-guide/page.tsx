'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CleaningGuidePage() {
  const cleaningItems = [
    { item: 'Sensor', tool: 'Sensor swabs, cleaning fluid', method: 'Lock mirror, swab gently' },
    { item: 'Lens Front', tool: 'Microfiber cloth, lens fluid', method: 'Circular motion, center out' },
    { item: 'Lens Rear', tool: 'Rocket blower, lens pen', method: 'Blow dust, brush if needed' },
    { item: 'Camera Body', tool: 'Damp cloth, brush', method: 'Wipe exterior, clean crevices' },
    { item: 'Contacts', tool: 'Pencil eraser, dry cloth', method: 'Gentle rubbing, remove residue' },
    { item: 'Viewfinder', tool: 'Q-tip, lens fluid', method: 'Careful, light pressure' }
  ];

  const supplies = [
    { supply: 'Rocket Blower', use: 'Dust removal' },
    { supply: 'Microfiber Cloths', use: 'Lens, body cleaning' },
    { supply: 'Lens Cleaning Fluid', use: 'Stubborn spots' },
    { supply: 'Sensor Swabs', use: 'Sensor cleaning' },
    { supply: 'Lens Pen', use: 'Quick lens touch-ups' }
  ];

  const tips = [
    'Never touch sensor directly',
    'Blow before wiping',
    'Use dedicated lens cloths',
    'Clean in dust-free environment',
    'Replace cloths regularly',
    'Let professional clean if unsure'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧹 Cleaning Guide</h1>
        <p className="text-gray-400 mb-8">Properly clean your camera equipment</p>

        <h2 className="text-2xl font-bold mb-4">🧽 Cleaning By Component</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {cleaningItems.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.item}</h3>
              <p className="text-sm text-cyan-400">Tool: {c.tool}</p>
              <p className="text-xs text-gray-400">{c.method}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧰 Cleaning Supplies</h2>
            {supplies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.supply}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Cleaning Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}