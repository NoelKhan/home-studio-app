'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ElectronicsPhotoPage() {
  const challenges = [
    { challenge: 'Screen Glare', solution: 'Angle adjustment, composite screens' },
    { challenge: 'Reflective Surfaces', solution: 'Light tent, black cards' },
    { challenge: 'Black Products', solution: 'Edge lighting, gradients' },
    { challenge: 'Small Details', solution: 'Macro lens, focus stacking' }
  ];

  const shotList = [
    { shot: 'Hero 3/4', purpose: 'Main product shot' },
    { shot: 'Front/Back', purpose: 'E-commerce requirements' },
    { shot: 'Ports/Buttons', purpose: 'Feature details' },
    { shot: 'Screen On', purpose: 'UI demonstration' },
    { shot: 'In Use', purpose: 'Lifestyle context' },
    { shot: 'Scale', purpose: 'Size reference' }
  ];

  const tips = [
    'Clean all fingerprints thoroughly',
    'Use microfiber constantly',
    'Composite screens in post',
    'Edge light black products',
    'Show all ports and features',
    'Include accessories if relevant',
    'Power on for screen shots',
    'Avoid showing reflections'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Electronics Photography</h1>
        <p className="text-gray-400 mb-8">Showcase tech products professionally</p>

        <h2 className="text-2xl font-bold mb-4">⚡ Common Challenges</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {challenges.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-red-400">{c.challenge}</h3>
              <p className="text-sm text-green-400">{c.solution}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📷 Shot List</h2>
            {shotList.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.shot}</span>
                <span className="text-gray-400">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Electronics Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}