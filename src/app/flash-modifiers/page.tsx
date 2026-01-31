'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FlashModifiersPage() {
  const modifiers = [
    { modifier: 'Bounce card', effect: 'Eye catch light' },
    { modifier: 'Dome diffuser', effect: 'Wide spread' },
    { modifier: 'Mini softbox', effect: 'Soft direct' },
    { modifier: 'Snoot', effect: 'Spot light' },
    { modifier: 'Grid', effect: 'Controlled spill' }
  ];

  const brands = [
    { brand: 'MagMod', known: 'Magnetic system' },
    { brand: 'Rogue', known: 'Flash Bender' },
    { brand: 'Gary Fong', known: 'Lightsphere' },
    { brand: 'Honl', known: 'Speed straps' },
    { brand: 'DIY', known: 'Budget options' }
  ];

  const tips = [
    'Bigger = softer',
    'Distance matters',
    'Gels for color',
    'Match ceiling bounce',
    'Remove for power',
    'MagMod very convenient',
    'Don\'t over-modify',
    'Simple often best'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔦 Flash Modifiers</h1>
        <p className="text-gray-400 mb-8">Shaping your flash output</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Modifiers</h2>
            {modifiers.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{m.modifier}</span>
                <span className="text-gray-500">{m.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🏷️ Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{b.brand}</span>
                <span className="text-gray-500">{b.known}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Modifier Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}