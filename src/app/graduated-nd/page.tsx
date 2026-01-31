'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GraduatedNDPage() {
  const types = [
    { type: 'Hard edge GND', transition: 'Abrupt', best: 'Flat horizon (sea)' },
    { type: 'Soft edge GND', transition: 'Gradual', best: 'Uneven horizon' },
    { type: 'Reverse GND', transition: 'Dark at center', best: 'Sun at horizon' },
    { type: 'Center GND', transition: 'Dark middle', best: 'Wide angle correction' }
  ];

  const strengths = [
    { stops: 'GND 0.3 (1 stop)', use: 'Subtle balance' },
    { stops: 'GND 0.6 (2 stops)', use: 'Common, versatile' },
    { stops: 'GND 0.9 (3 stops)', use: 'Bright sky/dark land' },
    { stops: 'GND 1.2 (4 stops)', use: 'Extreme contrast' }
  ];

  const tips = [
    'Soft edge most versatile',
    'Stack for more stops',
    'Position carefully',
    'Reverse for sunset',
    'Square system best',
    'Some replicate in post',
    'LEE, NiSi, Haida quality',
    'Check for color cast'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌓 Graduated ND Filters</h1>
        <p className="text-gray-400 mb-8">Balance sky and land</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-orange-400">{t.type}</div>
                <div className="text-gray-500">{t.transition} • Best: {t.best}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔢 Strengths</h2>
            {strengths.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.stops}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 GND Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}