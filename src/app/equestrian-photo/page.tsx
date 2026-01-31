'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EquestrianPhotoPage() {
  const disciplines = [
    { discipline: 'Show jumping', focus: 'Airborne, fence clear' },
    { discipline: 'Dressage', focus: 'Precision, elegance' },
    { discipline: 'Cross country', focus: 'Speed, terrain' },
    { discipline: 'Racing', focus: 'Speed, pack action' },
    { discipline: 'Western', focus: 'Cowboy culture' }
  ];

  const timing = [
    { moment: 'Takeoff', frame: 'Front legs tucked' },
    { moment: 'Peak jump', frame: 'Full extension' },
    { moment: 'Landing', frame: 'Impact, control' },
    { moment: 'Gallop stride', frame: 'All four off ground' },
    { moment: 'Connection', frame: 'Rider-horse bond' }
  ];

  const tips = [
    'Know the sport',
    'Anticipate jumps',
    'Eye-level angles',
    '70-200mm versatile',
    'Capture horse eyes',
    'Include rider emotion',
    'Beautiful venues',
    'Safety around horses'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🐴 Equestrian Photography</h1>
        <p className="text-gray-400 mb-8">Horse and rider</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🏇 Disciplines</h2>
            {disciplines.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{d.discipline}</span>
                <span className="text-gray-500">{d.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⏱️ Timing Guide</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.moment}</span>
                <span className="text-gray-500">{t.frame}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Equestrian Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}