'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SkinRetouchingPage() {
  const workflow = [
    { step: 'Spot healing', removes: 'Blemishes' },
    { step: 'Frequency sep', smooths: 'Texture' },
    { step: 'Dodge & burn', shapes: 'Contours' },
    { step: 'Color correction', evens: 'Skin tone' }
  ];

  const donts = [
    { avoid: 'Over-smoothing', why: 'Looks plastic' },
    { avoid: 'Removing all texture', why: 'Unnatural' },
    { avoid: 'Heavy blur', why: 'Loses detail' },
    { avoid: 'Ignoring edges', why: 'Visible work' }
  ];

  const tips = [
    'Preserve skin texture',
    'Work at 100% zoom',
    'Natural is better',
    'Check multiple angles',
    'Color match areas',
    'Use layer masks',
    'Take breaks for fresh eyes',
    'Ask client preferences'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Skin Retouching</h1>
        <p className="text-gray-400 mb-8">Natural beauty enhancement</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{w.step}</span>
                <span className="text-gray-400">{w.removes || w.smooths || w.shapes || w.evens}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">❌ Don&apos;ts</h2>
            {donts.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.avoid}</span>
                <span className="text-gray-400">{d.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Retouching Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}