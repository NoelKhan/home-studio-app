'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SoftboxGuidePage() {
  const types = [
    { type: 'Square/rectangular', effect: 'Even, catchlight' },
    { type: 'Octagonal', effect: 'Round catchlight' },
    { type: 'Strip box', effect: 'Rim, edge light' },
    { type: 'Lantern', effect: '360° soft light' },
    { type: 'Beauty dish', effect: 'Contrasty soft' }
  ];

  const sizes = [
    { size: 'Small (<20")', use: 'Accent, product' },
    { size: 'Medium (24-36")', use: 'Headshots' },
    { size: 'Large (48-60")', use: 'Full body' },
    { size: 'Extra large (70"+)', use: 'Groups, fashion' },
    { size: 'Parabolic', use: 'Wrap-around' }
  ];

  const tips = [
    'Bigger = softer',
    'Closer = softer',
    'Inner baffle helps',
    'Grid controls spill',
    'Octa for portraits',
    'Strip for drama',
    'Quick setup options',
    'Quality builds last'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Softbox Guide</h1>
        <p className="text-gray-400 mb-8">Creating beautiful soft light</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📏 Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.size}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Softbox Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}