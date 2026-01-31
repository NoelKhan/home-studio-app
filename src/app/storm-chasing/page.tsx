'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StormChasingPage() {
  const storms = [
    { type: 'Supercells', features: 'Rotation, structure' },
    { type: 'Shelf clouds', features: 'Dramatic leading edge' },
    { type: 'Wall clouds', features: 'Lowered rotation base' },
    { type: 'Tornadoes', features: 'Extreme caution needed' },
    { type: 'Lightning', features: 'Night or day' }
  ];

  const safety = [
    { rule: 'Know meteorology', why: 'Read radar, understand storms' },
    { rule: 'Escape routes', why: 'Multiple exit plans' },
    { rule: 'Safe distance', why: 'Stay back from danger' },
    { rule: 'Vehicle ready', why: 'Full tank, maintained' },
    { rule: 'Communication', why: 'Cell signal, radio' }
  ];

  const tips = [
    'Safety is paramount',
    'Learn meteorology',
    'Chase with experienced',
    'Keep distance',
    'Wide angle for structure',
    'Telephoto for details',
    'Time-lapse potential',
    'Respect the power'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⛈️ Storm Chasing Photography</h1>
        <p className="text-gray-400 mb-8">Severe weather documentation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🌪️ Storm Types</h2>
            {storms.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.type}</span>
                <span className="text-gray-500">{s.features}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Safety First</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.rule}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Storm Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}