'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MoodBoardPage() {
  const elements = [
    { element: 'Reference Images', desc: 'Similar shots that inspire' },
    { element: 'Color Palette', desc: 'Swatches showing scheme' },
    { element: 'Textures', desc: 'Fabric, background textures' },
    { element: 'Props', desc: 'Items to include' },
    { element: 'Wardrobe', desc: 'Clothing reference' },
    { element: 'Lighting', desc: 'Mood examples' }
  ];

  const tools = [
    { tool: 'Pinterest', cost: 'Free' },
    { tool: 'Milanote', cost: 'Free/Paid' },
    { tool: 'Canva', cost: 'Free/Paid' },
    { tool: 'Physical Board', cost: 'Materials' }
  ];

  const tips = [
    'Less is more - curate ruthlessly',
    'Include 10-20 images max',
    'Leave white space for clarity',
    'Share with team for feedback'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Mood Board Creation</h1>
        <p className="text-gray-400 mb-8">Visualize your creative vision</p>

        <h2 className="text-2xl font-bold mb-4">🧩 Elements to Include</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {elements.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{e.element}</h3>
              <p className="text-sm text-gray-400">{e.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-green-400">{t.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}
