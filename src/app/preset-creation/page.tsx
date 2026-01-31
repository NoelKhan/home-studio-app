'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PresetCreationPage() {
  const types = [
    { type: 'Base preset', purpose: 'Starting point' },
    { type: 'Style preset', purpose: 'Color/mood' },
    { type: 'Correction preset', purpose: 'Fix common issues' },
    { type: 'Export preset', purpose: 'Output settings' }
  ];

  const elements = [
    { element: 'Tone curve', include: 'Most presets' },
    { element: 'Color grading', include: 'Style presets' },
    { element: 'Sharpening', include: 'Selective' },
    { element: 'Lens corrections', include: 'Base presets' }
  ];

  const tips = [
    'Start from scratch',
    'Build modular presets',
    'Name descriptively',
    'Organize in folders',
    'Test on varied images',
    'Update regularly',
    'Consider selling',
    'Backup preset files'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Preset Creation</h1>
        <p className="text-gray-400 mb-8">Build your signature look</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📁 Preset Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.type}</span>
                <span className="text-gray-400">{t.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">✨ Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{e.element}</span>
                <span className="text-gray-400">{e.include}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Preset Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}