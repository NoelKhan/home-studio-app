'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraStrapsPage() {
  const types = [
    { type: 'Neck strap', pros: 'Classic, accessible', cons: 'Neck strain' },
    { type: 'Cross-body/sling', pros: 'Weight distributed', cons: 'Can swing' },
    { type: 'Wrist strap', pros: 'Minimal, light', cons: 'One hand only' },
    { type: 'Dual harness', pros: 'Two cameras', cons: 'Bulky' }
  ];

  const brands = [
    { name: 'Peak Design', known: 'Quick release' },
    { name: 'BlackRapid', known: 'Sling straps' },
    { name: 'OP/TECH', known: 'Neoprene comfort' },
    { name: 'Holdfast', known: 'Leather dual' }
  ];

  const tips = [
    'Consider shooting style',
    'Weight matters for long days',
    'Quick release useful',
    'Pad for heavy setups',
    'Test before big shoots',
    'Check connection points',
    'Match to camera weight',
    'Comfort over looks'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎗️ Camera Straps</h1>
        <p className="text-gray-400 mb-8">Carry your gear comfortably</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Strap Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <span className="text-red-400">{t.type}</span>
                <p className="text-xs text-gray-400">+ {t.pros} | - {t.cons}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🏷️ Popular Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{b.name}</span>
                <span className="text-gray-400">{b.known}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Strap Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}