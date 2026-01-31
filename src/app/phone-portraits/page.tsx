'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhonePortraitsPage() {
  const modes = [
    { mode: 'Portrait mode', effect: 'Background blur' },
    { mode: 'Stage light', effect: 'Black background' },
    { mode: 'Contour', effect: 'B&W dramatic' },
    { mode: 'Natural light', effect: 'Subtle enhancement' },
    { mode: 'High-key mono', effect: 'Bright B&W' }
  ];

  const techniques = [
    { tech: 'Window light', result: 'Soft, flattering' },
    { tech: 'Eye level', result: 'Natural connection' },
    { tech: 'Clean background', result: 'Focus on subject' },
    { tech: 'Tap to focus', result: 'Sharp eyes' },
    { tech: 'Burst mode', result: 'Capture expression' }
  ];

  const tips = [
    'Use portrait mode',
    'Find good light',
    'Focus on eyes',
    'Simple backgrounds',
    'Capture personality',
    'Try different angles',
    'Take many shots',
    'Edit subtly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Phone Portraits</h1>
        <p className="text-gray-400 mb-8">Mobile portrait photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📱 Portrait Modes</h2>
            {modes.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{m.mode}</span>
                <span className="text-gray-500">{m.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.tech}</span>
                <span className="text-gray-500">{t.result}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portrait Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}