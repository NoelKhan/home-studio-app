'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SubwayPhotoPage() {
  const subjects = [
    { subject: 'Stations', approach: 'Architecture, symmetry' },
    { subject: 'Train motion', approach: 'Blur, streaks' },
    { subject: 'Passengers', approach: 'Candid, documentary' },
    { subject: 'Details', approach: 'Signs, textures' },
    { subject: 'Empty platforms', approach: 'Late night, isolation' }
  ];

  const challenges = [
    { challenge: 'Low light', solution: 'High ISO, fast lens' },
    { challenge: 'Movement', solution: 'Steady hand, IS' },
    { challenge: 'Mixed WB', solution: 'Auto or creative' },
    { challenge: 'Crowds', solution: 'Off-peak times' },
    { challenge: 'Restrictions', solution: 'Know the rules' }
  ];

  const tips = [
    'Know local rules',
    'No flash disturbing',
    'Fast prime lens ideal',
    'Embrace high ISO',
    'Wait for right moment',
    'Include human element',
    'End stations = empty',
    'Historic stations special'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚇 Subway Photography</h1>
        <p className="text-gray-400 mb-8">Underground urban</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Subway Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}