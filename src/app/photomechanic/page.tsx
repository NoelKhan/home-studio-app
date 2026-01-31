'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotomechanicPage() {
  const features = [
    { feature: 'Ingest speed', quality: 'Fastest' },
    { feature: 'Culling', quality: 'Sub-second' },
    { feature: 'Variables', quality: 'IPTC/metadata' },
    { feature: 'Code replacement', quality: 'Batch rename' }
  ];

  const workflow = [
    { step: 'Ingest', tool: 'Card → drive + backup' },
    { step: 'Cull', tool: 'Rate/color/tag' },
    { step: 'Metadata', tool: 'IPTC templates' },
    { step: 'Export', tool: 'To editor/client' }
  ];

  const tips = [
    'Sports/event essential',
    'Not an editor—culling',
    'Blazing fast preview',
    'RAW preview instant',
    'IPTC templates save time',
    'Variable system powerful',
    'Pair with LR/C1',
    'Worth every penny'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Photo Mechanic</h1>
        <p className="text-gray-400 mb-8">Speed culling & ingest</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{w.step}</span>
                <span className="text-gray-400">{w.tool}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 PM Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}