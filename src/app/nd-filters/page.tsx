'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NDFiltersPage() {
  const strengths = [
    { stops: 'ND2 (1 stop)', factor: '2x', use: 'Slight reduction' },
    { stops: 'ND4 (2 stops)', factor: '4x', use: 'Shallow DOF in sun' },
    { stops: 'ND8 (3 stops)', factor: '8x', use: 'Motion blur, video' },
    { stops: 'ND64 (6 stops)', factor: '64x', use: 'Waterfalls, clouds' },
    { stops: 'ND1000 (10 stops)', factor: '1000x', use: 'Extreme long exposure' },
    { stops: 'Variable ND', factor: '2-400x', use: 'Adjustable, video' }
  ];

  const uses = [
    { use: 'Silky water', settings: 'ND64-1000, 1-30 sec' },
    { use: 'Moving clouds', settings: 'ND1000, 30+ sec' },
    { use: 'Video in sun', settings: 'ND8-64, 180° shutter' },
    { use: 'Wide aperture daylight', settings: 'ND4-8' },
    { use: 'Remove people', settings: 'ND1000, very long' }
  ];

  const tips = [
    'ND64 most versatile',
    'ND1000 for extreme',
    'Variable for video',
    'Avoid cheap variable NDs',
    'Check for color cast',
    'Focus before attaching',
    'Calculate exposure',
    'Tripod required'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⬛ ND Filters</h1>
        <p className="text-gray-400 mb-8">Neutral density guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">🔢 Strengths</h2>
            {strengths.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-gray-300">{s.stops}</div>
                <div className="text-gray-500">{s.factor} • {s.use}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">🎯 Common Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-slate-400">{u.use}</div>
                <div className="text-gray-500">{u.settings}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 ND Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}