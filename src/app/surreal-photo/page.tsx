'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SurrealPhotoPage() {
  const techniques = [
    { technique: 'Forced perspective', creates: 'Scale play' },
    { technique: 'Levitation', creates: 'Floating subjects' },
    { technique: 'Compositing', creates: 'Impossible scenes' },
    { technique: 'Mirror/reflection', creates: 'Alternate reality' }
  ];

  const inspiration = [
    { artist: 'Salvador Dalí', known: 'Melting clocks' },
    { artist: 'René Magritte', known: 'Ordinary surreal' },
    { artist: 'Erik Johansson', known: 'Photo manipulation' },
    { artist: 'Kyle Thompson', known: 'Self-portraits' }
  ];

  const tips = [
    'Plan impossible scenes',
    'Composite multiple shots',
    'Play with scale',
    'Question reality',
    'Dreamlike processing',
    'Tell visual stories',
    'Practice Photoshop',
    'Experiment boldly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌙 Surreal Photography</h1>
        <p className="text-gray-400 mb-8">Beyond reality</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🎨 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.technique}</span>
                <span className="text-gray-400">{t.creates}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🖼️ Inspiration</h2>
            {inspiration.map((i_, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{i_.artist}</span>
                <span className="text-gray-400">{i_.known}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Surreal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}