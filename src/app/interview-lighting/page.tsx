'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InterviewLightingPage() {
  const setups = [
    { setup: 'Key light 45°', purpose: 'Main illumination' },
    { setup: 'Fill opposite', purpose: 'Shadow reduction' },
    { setup: 'Hair/rim', purpose: 'Separation' },
    { setup: 'Background light', purpose: 'Depth, separation' },
    { setup: 'Practical light', purpose: 'Natural motivation' }
  ];

  const styles = [
    { style: 'Corporate', look: 'Even, professional' },
    { style: 'Documentary', look: 'Natural, available' },
    { style: 'Dramatic', look: 'High contrast' },
    { style: 'Beauty', look: 'Soft, flattering' },
    { style: 'Film noir', look: 'Hard shadows' }
  ];

  const tips = [
    'Soft key light',
    'Watch for shadows',
    'Eye light important',
    'Separate from background',
    'Match eye level',
    'Control reflections',
    'Test before shooting',
    'Consistent throughout'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎤 Interview Lighting</h1>
        <p className="text-gray-400 mb-8">Lighting talking heads</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">💡 Basic Setup</h2>
            {setups.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.setup}</span>
                <span className="text-gray-500">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎨 Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.style}</span>
                <span className="text-gray-500">{s.look}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Interview Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}