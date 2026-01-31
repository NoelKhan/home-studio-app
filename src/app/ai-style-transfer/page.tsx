'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AIStyleTransferPage() {
  const tools = [
    { tool: 'Prisma', type: 'Artistic filters', platform: 'Mobile' },
    { tool: 'Neural Filters', type: 'Style transfer', platform: 'Photoshop' },
    { tool: 'DeepArt', type: 'Artist styles', platform: 'Web' },
    { tool: 'Artisto', type: 'Video effects', platform: 'Mobile' },
    { tool: 'Stable Diffusion', type: 'img2img', platform: 'Various' }
  ];

  const uses = [
    { use: 'Creative projects', example: 'Artistic interpretations' },
    { use: 'Social media', example: 'Unique content' },
    { use: 'Mood boards', example: 'Style exploration' },
    { use: 'Album art', example: 'Custom graphics' },
    { use: 'Print products', example: 'Wall art variations' }
  ];

  const tips = [
    'Artistic vs realistic',
    'Source image matters',
    'High resolution input',
    'Experiment with styles',
    'Combine with masking',
    'Not for client work typically',
    'Fun for personal projects',
    'Copyright considerations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 AI Style Transfer</h1>
        <p className="text-gray-400 mb-8">Apply artistic styles to photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🛠️ Style Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-fuchsia-400">{t.tool}</div>
                <div className="text-gray-500">{t.type} • {t.platform}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">💡 Use Cases</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{u.use}</span>
                <span className="text-gray-500">{u.example}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Style Transfer Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}