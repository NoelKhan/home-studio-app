'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraCarePage() {
  const maintenance = [
    { task: 'Clean body', frequency: 'After each use' },
    { task: 'Check sensor', frequency: 'Monthly' },
    { task: 'Clean lens mount', frequency: 'Monthly' },
    { task: 'Update firmware', frequency: 'When available' },
    { task: 'Battery care', frequency: 'Ongoing' }
  ];

  const storage = [
    { item: 'Dry cabinet', benefit: 'Prevents fungus' },
    { item: 'Silica gel', benefit: 'Absorbs moisture' },
    { item: 'Proper bag', benefit: 'Dust protection' },
    { item: 'Cap on lens', benefit: 'Protects elements' }
  ];

  const tips = [
    'Store in dry place',
    'Use silica gel packets',
    'Avoid extreme temps',
    'Remove batteries long-term',
    'Keep caps on',
    'Regular cleaning routine',
    'Service periodically',
    'Avoid sensor touches'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Camera Care</h1>
        <p className="text-gray-400 mb-8">Maintain your equipment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛠️ Maintenance</h2>
            {maintenance.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{m.task}</span>
                <span className="text-gray-400">{m.frequency}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📦 Storage</h2>
            {storage.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.item}</span>
                <span className="text-gray-400">{s.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Camera Care Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}