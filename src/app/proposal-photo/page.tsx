'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProposalPhotoPage() {
  const planning = [
    { step: 'Scout location', timing: '1-2 weeks before' },
    { step: 'Coordinate with partner', timing: 'Secretly' },
    { step: 'Test lighting', timing: 'Same time of day' },
    { step: 'Set up hidden', timing: '15 min before' }
  ];

  const angles = [
    { angle: 'Wide establishing', captures: 'Whole scene' },
    { angle: 'Medium reaction', captures: 'Emotions' },
    { angle: 'Close ring', captures: 'The moment' },
    { angle: 'Behind shoulder', captures: 'POV shot' }
  ];

  const tips = [
    'Stay hidden until reveal',
    'Silent shutter mode',
    'Multiple camera angles',
    'Coordinate with partner',
    'Capture the Yes!',
    'Post-proposal portraits',
    'Ring detail shots',
    'Quick turnaround expected'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💍 Proposal Photos</h1>
        <p className="text-gray-400 mb-8">Capture the surprise</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Planning</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.step}</span>
                <span className="text-gray-400">{p.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📐 Key Angles</h2>
            {angles.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{a.angle}</span>
                <span className="text-gray-400">{a.captures}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Proposal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}