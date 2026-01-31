'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiGenerationPage() {
  const types = [
    { type: 'Text to image', example: 'DALL-E, Midjourney' },
    { type: 'Inpainting', example: 'Fill/replace areas' },
    { type: 'Outpainting', example: 'Extend images' },
    { type: 'Style transfer', example: 'Art styles' }
  ];

  const tools = [
    { tool: 'Midjourney', strength: 'Artistic quality' },
    { tool: 'DALL-E 3', strength: 'Text accuracy' },
    { tool: 'Stable Diffusion', strength: 'Open source' },
    { tool: 'Adobe Firefly', strength: 'Commercial safe' }
  ];

  const tips = [
    'Not replacement for photos',
    'Great for concepts',
    'Copyright unclear',
    'Disclosure recommended',
    'Quality improving fast',
    'Learn prompt engineering',
    'Iterate on results',
    'Combine with real photos'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 AI Generation</h1>
        <p className="text-gray-400 mb-8">Create with AI</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🖼️ Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.type}</span>
                <span className="text-gray-400">{t.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🛠️ Popular Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{t.tool}</span>
                <span className="text-gray-400">{t.strength}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Generation Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}