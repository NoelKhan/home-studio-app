'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MoodBoardsPage() {
  const elements = [
    { element: 'Color palette', purpose: 'Tone setting' },
    { element: 'Reference images', purpose: 'Style direction' },
    { element: 'Lighting examples', purpose: 'Technical guide' },
    { element: 'Pose inspiration', purpose: 'Movement ideas' },
    { element: 'Location shots', purpose: 'Environment feel' }
  ];

  const tools = [
    { tool: 'Pinterest', best: 'Collecting inspiration' },
    { tool: 'Milanote', best: 'Professional boards' },
    { tool: 'Canva', best: 'Quick layouts' },
    { tool: 'InVision', best: 'Collaboration' },
    { tool: 'Physical boards', best: 'Client meetings' }
  ];

  const tips = [
    'Share with client early',
    'Get alignment',
    'Include variety',
    'Note what you like',
    'Consider feasibility',
    'Update as needed',
    'Collaborative process',
    'Visual communication'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Mood Boards</h1>
        <p className="text-gray-400 mb-8">Visual planning and inspiration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🖼️ Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{e.element}</span>
                <span className="text-gray-500">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.tool}</span>
                <span className="text-gray-500">{t.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mood Board Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}