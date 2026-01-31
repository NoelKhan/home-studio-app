'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiEnhancementPage() {
  const types = [
    { type: 'Auto exposure', does: 'Balance light/dark' },
    { type: 'Auto contrast', does: 'Enhance tones' },
    { type: 'Face enhancement', does: 'Eyes, skin, details' },
    { type: 'Sharpening AI', does: 'Intelligent sharpening' }
  ];

  const apps = [
    { app: 'Google Photos', features: 'Auto enhance, filters' },
    { app: 'Apple Photos', features: 'Enhance, suggestions' },
    { app: 'Snapseed', features: 'Auto-adjust, details' },
    { app: 'Lightroom', features: 'Auto settings' }
  ];

  const tips = [
    'One-click starting point',
    'Adjust AI suggestions',
    'Compare before/after',
    'Less often more',
    'Check different areas',
    'Works best on RAW',
    'Batch processing saves time',
    'Manual fine-tuning after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ AI Enhancement</h1>
        <p className="text-gray-400 mb-8">Automatic image improvement</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎯 Enhancement Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.type}</span>
                <span className="text-gray-400">{t.does}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📱 Apps & Software</h2>
            {apps.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.app}</span>
                <span className="text-gray-400">{a.features}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Enhancement Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}