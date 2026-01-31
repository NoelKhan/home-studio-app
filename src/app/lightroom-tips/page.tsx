'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LightroomTipsPage() {
  const shortcuts = [
    { shortcut: 'D', action: 'Develop module' },
    { shortcut: 'G', action: 'Grid view' },
    { shortcut: 'R', action: 'Crop tool' },
    { shortcut: 'K', action: 'Adjustment brush' }
  ];

  const features = [
    { feature: 'Smart Collections', use: 'Auto organization' },
    { feature: 'Presets', use: 'One-click editing' },
    { feature: 'Masks', use: 'Selective edits' },
    { feature: 'HDR Merge', use: 'In-app HDR' }
  ];

  const tips = [
    'Use Smart Previews',
    'Auto-advance culling',
    'Learn keyboard shortcuts',
    'Sync settings across images',
    'Create preset system',
    'Use collections not folders',
    'Optimize catalog regularly',
    'Color labels for workflow'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Lightroom Tips</h1>
        <p className="text-gray-400 mb-8">Master Adobe Lightroom</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⌨️ Key Shortcuts</h2>
            {shortcuts.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400 font-mono">{s.shortcut}</span>
                <span className="text-gray-400">{s.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}