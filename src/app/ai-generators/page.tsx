'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AIGeneratorsPage() {
  const generators = [
    { gen: 'Midjourney', style: 'Artistic, creative', access: 'Discord' },
    { gen: 'DALL-E 3', style: 'Photorealistic, accurate', access: 'ChatGPT, API' },
    { gen: 'Stable Diffusion', style: 'Open source, flexible', access: 'Local, cloud' },
    { gen: 'Adobe Firefly', style: 'Commercial safe', access: 'CC apps' },
    { gen: 'Leonardo.ai', style: 'Game art, concepts', access: 'Web app' }
  ];

  const uses = [
    { use: 'Concept visualization', example: 'Client mood boards' },
    { use: 'Background creation', example: 'Studio backdrops' },
    { use: 'Marketing materials', example: 'Social graphics' },
    { use: 'Learning/inspiration', example: 'Style exploration' },
    { use: 'Compositing elements', example: 'Objects, scenes' }
  ];

  const tips = [
    'AI-generated ≠ photography',
    'Disclosure is important',
    'Copyright is complex',
    'Use for ideation',
    'Learn prompt engineering',
    'Combine with real photos',
    'Commercial rights vary',
    'Don\'t replace real skills'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 AI Image Generators</h1>
        <p className="text-gray-400 mb-8">Create images from text</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🤖 Generators</h2>
            {generators.map((g, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{g.gen}</div>
                <div className="text-gray-500">{g.style} • {g.access}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💡 Photo Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{u.use}</span>
                <span className="text-gray-500">{u.example}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Generator Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}