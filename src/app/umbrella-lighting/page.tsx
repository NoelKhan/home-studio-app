'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UmbrellaLightingPage() {
  const types = [
    { type: 'Shoot-through', effect: 'Soft, broad light' },
    { type: 'Reflective silver', effect: 'Bright, contrasty' },
    { type: 'Reflective white', effect: 'Soft, neutral' },
    { type: 'Convertible', effect: 'Both options' },
    { type: 'Parabolic', effect: 'Focused soft' }
  ];

  const sizes = [
    { size: '33" small', use: 'Portable, accents' },
    { size: '43" medium', use: 'All-around' },
    { size: '60" large', use: 'Full body' },
    { size: '7ft giant', use: 'Huge soft source' },
    { size: 'Parabolic 5ft+', use: 'Beauty lighting' }
  ];

  const tips = [
    'Cheap and effective',
    'Shoot-through closest',
    'Reflective for power',
    'Spill everywhere',
    'No grid option',
    'Great for beginners',
    'Easy setup',
    'Replace when torn'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☂️ Umbrella Lighting</h1>
        <p className="text-gray-400 mb-8">Simple, effective light modifiers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.type}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📏 Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.size}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Umbrella Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}