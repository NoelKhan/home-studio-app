'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GenderRevealPage() {
  const reveals = [
    { method: 'Balloon pop', visual: 'Confetti burst' },
    { method: 'Powder throw', visual: 'Color cloud' },
    { method: 'Smoke bombs', visual: 'Colored smoke' },
    { method: 'Box opening', visual: 'Balloon release' }
  ];

  const shots = [
    { shot: 'The reveal moment', priority: 'Critical' },
    { shot: 'Reactions', priority: 'High' },
    { shot: 'Group celebration', priority: 'High' },
    { shot: 'Parents embrace', priority: 'Medium' }
  ];

  const tips = [
    'Test shutter speed',
    'Fast burst mode',
    'Position for reactions',
    'Backup camera ready',
    'Anticipate timing',
    'Wind direction matters',
    'Safety first always',
    'Get before/during/after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎀 Gender Reveal</h1>
        <p className="text-gray-400 mb-8">Capture the surprise</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎉 Reveal Methods</h2>
            {reveals.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{r.method}</span>
                <span className="text-gray-400">{r.visual}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📸 Key Shots</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.shot}</span>
                <span className="text-gray-400">{s.priority}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Reveal Photography Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}