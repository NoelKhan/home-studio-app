'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HandStrapPage() {
  const types = [
    { type: 'Grip Strap', attach: 'Base plate', security: 'High' },
    { type: 'Wrist Strap', attach: 'Strap lug', security: 'Medium' },
    { type: 'Hybrid', attach: 'Both', security: 'High' },
    { type: 'Integrated', attach: 'Built-in', security: 'High' }
  ];

  const benefits = [
    { benefit: 'Better Grip', why: 'Camera secured to hand' },
    { benefit: 'Single Hand', why: 'Operate without dropping' },
    { benefit: 'Quick Draw', why: 'Always ready' },
    { benefit: 'Less Fatigue', why: 'Not holding grip' },
    { benefit: 'More Control', why: 'Stable shooting' }
  ];

  const tips = [
    'Essential for heavy setups',
    'Works with neck strap too',
    'Adjust for snug fit',
    'Padded versions more comfortable',
    'Check compatibility with L-bracket',
    'Great for street photography',
    'One-handed operation',
    'Premium brands last longer'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✋ Hand Strap</h1>
        <p className="text-gray-400 mb-8">Secure grip for your camera</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📦 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-amber-400 font-semibold">{t.type}</span>
                <p className="text-xs text-gray-400">Attach: {t.attach} | Security: {t.security}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400 text-sm">{b.benefit}</span>
                <p className="text-xs text-gray-400">{b.why}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Hand Strap Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}