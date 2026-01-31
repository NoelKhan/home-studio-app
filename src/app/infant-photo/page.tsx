'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InfantPhotoPage() {
  const milestones = [
    { age: 'Newborn (0-14 days)', style: 'Posed, sleepy, wraps' },
    { age: '3 months', style: 'Tummy time, smiles' },
    { age: '6 months', style: 'Sitting, personality' },
    { age: '9 months', style: 'Standing support, mobile' },
    { age: '12 months', style: 'Cake smash, walking' }
  ];

  const safety = [
    { rule: 'Spotter always', why: 'Never leave alone' },
    { rule: 'Warm room', why: '75-80°F for comfort' },
    { rule: 'Composite poses', why: 'Safety in editing' },
    { rule: 'Clean hands', why: 'Hygiene essential' },
    { rule: 'Parent nearby', why: 'Comfort and safety' }
  ];

  const tips = [
    'Newborn training essential',
    'Safety is #1 priority',
    'White noise helps',
    'Feed before session',
    'Patience for sleep',
    'Simple backgrounds',
    'Soft, warm light',
    'Parents in some shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍼 Infant Photography</h1>
        <p className="text-gray-400 mb-8">Newborn and baby milestones</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📅 Milestones</h2>
            {milestones.map((m, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{m.age}</div>
                <div className="text-gray-500">{m.style}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">⚠️ Safety Rules</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.rule}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Infant Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}