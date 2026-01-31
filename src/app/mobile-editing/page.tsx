'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MobileEditingPage() {
  const apps = [
    { app: 'Lightroom Mobile', price: 'Free/Sub', best: 'RAW editing, presets' },
    { app: 'Snapseed', price: 'Free', best: 'Selective edits, tools' },
    { app: 'VSCO', price: 'Free/Sub', best: 'Film presets, community' },
    { app: 'Darkroom', price: 'Free/Sub', best: 'iOS, curves, batch' },
    { app: 'Pixelmator Photo', price: '$8', best: 'iOS, ML enhance' },
    { app: 'TouchRetouch', price: '$2', best: 'Object removal' }
  ];

  const workflow = [
    { step: 'Import', action: 'Transfer or shoot RAW' },
    { step: 'Crop/straighten', action: 'Composition fix' },
    { step: 'Exposure', action: 'Brightness, contrast' },
    { step: 'Color', action: 'White balance, saturation' },
    { step: 'Local edits', action: 'Selective adjustments' },
    { step: 'Export', action: 'Save/share appropriate size' }
  ];

  const tips = [
    'Edit in RAW when possible',
    'Don\'t over-edit',
    'Create preset favorites',
    'Use cloud sync',
    'Export at right size',
    'Before/after compare',
    'Learn selective tools',
    'Back up originals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Mobile Editing</h1>
        <p className="text-gray-400 mb-8">Edit photos on your phone</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📱 Best Apps</h2>
            {apps.map((a, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-purple-400">{a.app} <span className="text-gray-600">({a.price})</span></div>
                <div className="text-gray-500">{a.best}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔄 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{i+1}. {w.step}</span>
                <span className="text-gray-500">{w.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}