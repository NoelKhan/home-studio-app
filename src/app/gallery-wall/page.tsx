'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GalleryWallPage() {
  const layouts = [
    { layout: 'Grid', desc: 'Even rows and columns' },
    { layout: 'Salon', desc: 'Mixed sizes, organic' },
    { layout: 'Staircase', desc: 'Follows stairs' },
    { layout: 'Ledge', desc: 'On picture ledges' },
    { layout: 'Centered', desc: 'Around focal piece' }
  ];

  const steps = [
    { step: '1', action: 'Measure wall space' },
    { step: '2', action: 'Lay out on floor first' },
    { step: '3', action: 'Use paper templates' },
    { step: '4', action: 'Mark nail positions' },
    { step: '5', action: 'Hang largest first' },
    { step: '6', action: 'Fill in smaller pieces' }
  ];

  const tips = [
    'Start with paper cutouts',
    'Keep 2-3" between frames',
    'Mix sizes thoughtfully',
    'Unify with frame style',
    'Or unify with mat color',
    'Consider color palette',
    'Add 3D objects for interest',
    'Level is crucial'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Gallery Wall</h1>
        <p className="text-gray-400 mb-8">Creating multi-frame displays</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📐 Layout Types</h2>
            {layouts.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{l.layout}</span>
                <span className="text-gray-400">{l.desc}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Steps</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-cyan-400 font-bold">{s.step}</span>
                <span className="text-gray-300">{s.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gallery Wall Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}