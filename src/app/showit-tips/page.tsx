'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShowitTipsPage() {
  const features = [
    { feature: 'Drag & drop', benefit: 'Total control' },
    { feature: 'WordPress blog', benefit: 'Best of both' },
    { feature: 'Templates', benefit: 'Quick start' },
    { feature: 'Mobile design', benefit: 'Separate control' },
    { feature: 'No limits', benefit: 'Any layout' }
  ];

  const templates = [
    { name: 'Tonic', style: 'Modern minimal' },
    { name: 'Mia', style: 'Light feminine' },
    { name: 'Davey & Krista', style: 'Bold editorial' },
    { name: 'Northfolk', style: 'Clean luxury' }
  ];

  const tips = [
    'Start with a template',
    'Design mobile separately',
    'Use canvas backgrounds',
    'Keep it simple',
    'Optimize images',
    'Preview before publish',
    'Use WordPress for blog',
    'Join Showit community'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Showit Tips</h1>
        <p className="text-gray-400 mb-8">Creative website builder</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎨 Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📐 Popular Templates</h2>
            {templates.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.name}</span>
                <span className="text-gray-400">{t.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Showit Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}