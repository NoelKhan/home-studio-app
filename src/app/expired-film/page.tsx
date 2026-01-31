'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExpiredFilmPage() {
  const effects = [
    { age: '1-5 years', effect: 'Slight color shift, usable', adjust: '+1/2 stop' },
    { age: '5-10 years', effect: 'Noticeable shift, grain', adjust: '+1 stop' },
    { age: '10-20 years', effect: 'Heavy shift, fog', adjust: '+2 stops' },
    { age: '20+ years', effect: 'Unpredictable, artistic', adjust: '+2-3 stops' }
  ];

  const storage = [
    { condition: 'Frozen', preservation: 'Excellent', notes: 'Best for long term' },
    { condition: 'Refrigerated', preservation: 'Good', notes: 'Years of life' },
    { condition: 'Room temp cool', preservation: 'Fair', notes: 'Degrades slowly' },
    { condition: 'Hot storage', preservation: 'Poor', notes: 'Avoid buying' }
  ];

  const tips = [
    'Overexpose by age',
    'Refrigerated = better',
    'B&W ages better than color',
    'Slide film = worst aging',
    'Test a roll first',
    'Embrace the weirdness',
    'Great for experiments',
    'Don\'t pay premium prices'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏰ Expired Film</h1>
        <p className="text-gray-400 mb-8">Shooting old film stocks</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎨 Age Effects</h2>
            {effects.map((e, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-amber-400">{e.age}</div>
                <div className="text-gray-500">{e.effect} • {e.adjust}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">❄️ Storage History</h2>
            {storage.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-yellow-400">{s.condition}</div>
                <div className="text-gray-500">{s.preservation} • {s.notes}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Expired Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}