'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CouplePhotoPage() {
  const styles = [
    { style: 'Candid lifestyle', mood: 'Natural, relaxed' },
    { style: 'Editorial', mood: 'Magazine-worthy' },
    { style: 'Romantic', mood: 'Soft, intimate' },
    { style: 'Fun/playful', mood: 'Laughter, movement' },
    { style: 'Dramatic', mood: 'Bold, cinematic' }
  ];

  const prompts = [
    { prompt: 'Walk together', result: 'Natural movement' },
    { prompt: 'Whisper something', result: 'Genuine smiles' },
    { prompt: 'Forehead touch', result: 'Intimate connection' },
    { prompt: 'Piggyback', result: 'Fun, playful' },
    { prompt: 'Dancing', result: 'Movement, joy' },
    { prompt: 'Looking away', result: 'Editorial feel' }
  ];

  const tips = [
    'Build rapport first',
    'Give prompts, not poses',
    'Capture in-between',
    'Direct both people',
    'Vary intimacy levels',
    'Include environment',
    'Details matter (hands)',
    'Make them laugh'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💑 Couple Photography</h1>
        <p className="text-gray-400 mb-8">Love stories in photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎨 Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.style}</span>
                <span className="text-gray-500">{s.mood}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💬 Posing Prompts</h2>
            {prompts.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.prompt}</span>
                <span className="text-gray-500">{p.result}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Couple Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}