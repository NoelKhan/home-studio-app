'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TheaterPhotoPage() {
  const challenges = [
    { challenge: 'Low light', solution: 'High ISO, fast lens' },
    { challenge: 'Mixed lighting', solution: 'White balance adaptation' },
    { challenge: 'No flash allowed', solution: 'Available light only' },
    { challenge: 'Movement', solution: 'Anticipate, high shutter' },
    { challenge: 'Distance', solution: 'Telephoto, 70-200mm' }
  ];

  const shots = [
    { shot: 'Wide establishing', captures: 'Full stage, context' },
    { shot: 'Medium group', captures: 'Interactions, scenes' },
    { shot: 'Close-up portraits', captures: 'Emotion, expressions' },
    { shot: 'Action moments', captures: 'Drama, movement' },
    { shot: 'Behind the scenes', captures: 'Prep, backstage' }
  ];

  const tips = [
    'Attend dress rehearsal',
    'Know the show/script',
    'Silent shutter mode',
    'Fast prime lenses',
    'Don\'t distract performers',
    'Capture peak moments',
    'Variety of shots',
    'Edit for atmosphere'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎭 Theater Photography</h1>
        <p className="text-gray-400 mb-8">Capturing live performance</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚡ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📷 Shot Types</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.shot}</span>
                <span className="text-gray-500">{s.captures}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Theater Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}