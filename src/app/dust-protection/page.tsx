'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DustProtectionPage() {
  const sources = [
    { source: 'Lens changes', risk: 'High' },
    { source: 'Windy conditions', risk: 'High' },
    { source: 'Dirty bags', risk: 'Medium' },
    { source: 'Indoor dust', risk: 'Low' }
  ];

  const prevention = [
    { method: 'Point down to change', why: 'Dust falls away' },
    { method: 'Shelter while changing', why: 'Block wind' },
    { method: 'Clean bag regularly', why: 'Remove dust buildup' },
    { method: 'Body cap always', why: 'Protect mount' }
  ];

  const tips = [
    'Change lenses quickly',
    'Face away from wind',
    'Plan lens changes',
    'Use zoom vs primes?',
    'Keep rear caps clean',
    'Blower before storage',
    'Check sensor regularly',
    'Pro cleaning annually'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏜️ Dust Protection</h1>
        <p className="text-gray-400 mb-8">Keep sensors clean</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚠️ Dust Sources</h2>
            {sources.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.source}</span>
                <span className="text-gray-400">Risk: {s.risk}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🛡️ Prevention</h2>
            {prevention.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{p.method}</span>
                <span className="text-gray-400">{p.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Dust Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}