'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LanguageBasicsPage() {
  const phrases = [
    { phrase: 'Hello/Greetings', purpose: 'First contact' },
    { phrase: 'Thank you', purpose: 'Gratitude, politeness' },
    { phrase: 'May I take a photo?', purpose: 'Permission' },
    { phrase: 'Please/Sorry', purpose: 'Politeness' },
    { phrase: 'How much?', purpose: 'Markets, services' }
  ];

  const tools = [
    { tool: 'Google Translate', use: 'Real-time translation' },
    { tool: 'Offline dictionaries', use: 'No connection needed' },
    { tool: 'Phrasebook apps', use: 'Common phrases' },
    { tool: 'Image translation', use: 'Signs, menus' },
    { tool: 'Local SIM', use: 'Internet for apps' }
  ];

  const tips = [
    'Learn photo permission phrase',
    'Thank you goes far',
    'Smile is universal',
    'Gesture carefully',
    'Download offline',
    'Practice basics',
    'Numbers are useful',
    'Locals appreciate effort'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗣️ Language Basics</h1>
        <p className="text-gray-400 mb-8">Communication abroad</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💬 Key Phrases</h2>
            {phrases.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.phrase}</span>
                <span className="text-gray-500">{p.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.tool}</span>
                <span className="text-gray-500">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Language Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}