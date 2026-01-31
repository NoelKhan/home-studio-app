'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AIPhotographyPage() {
  const uses = [
    { use: 'AI editing', tools: 'Luminar, Lightroom AI' },
    { use: 'Background removal', tools: 'Remove.bg, Photoshop' },
    { use: 'Image upscaling', tools: 'Topaz, Gigapixel' },
    { use: 'Photo restoration', tools: 'Remini, MyHeritage' },
    { use: 'Sky replacement', tools: 'Luminar, PS Neural' },
    { use: 'Object removal', tools: 'Generative Fill, TouchRetouch' },
    { use: 'Style transfer', tools: 'Neural filters, Prisma' }
  ];

  const ethics = [
    { concern: 'Disclosure', guideline: 'Label AI-generated content' },
    { concern: 'Authenticity', guideline: 'Maintain photo integrity' },
    { concern: 'Job impact', guideline: 'AI assists, doesn\'t replace' },
    { concern: 'Copyright', guideline: 'Understand training data issues' },
    { concern: 'Client expectations', guideline: 'Be transparent about tools' }
  ];

  const tips = [
    'AI = tool, not replacement',
    'Learn to guide AI tools',
    'Maintain authenticity',
    'Disclose AI use to clients',
    'Stay updated on tech',
    'Combine AI with skill',
    'Ethical considerations matter',
    'Don\'t over-process'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤖 AI in Photography</h1>
        <p className="text-gray-400 mb-8">Navigate the AI revolution</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🛠️ AI Applications</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{u.use}</span>
                <span className="text-gray-500">{u.tools}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚖️ Ethics</h2>
            {ethics.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.concern}</span>
                <span className="text-gray-500">{e.guideline}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}