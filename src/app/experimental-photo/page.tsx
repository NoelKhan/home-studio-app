'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExperimentalPhotoPage() {
  const techniques = [
    { tech: 'Cyanotype', process: 'Blueprint printing' },
    { tech: 'Pinhole', process: 'Camera obscura' },
    { tech: 'Light painting', process: 'Long exposure + light' },
    { tech: 'Solarization', process: 'Partial reversal' },
    { tech: 'Chemigram', process: 'Chemistry + photo paper' }
  ];

  const digital = [
    { tech: 'Glitch art', process: 'Data manipulation' },
    { tech: 'Pixel sorting', process: 'Algorithmic effects' },
    { tech: 'Datamoshing', process: 'Video compression' },
    { tech: 'AI generation', process: 'Neural networks' },
    { tech: 'Generative', process: 'Code-based imagery' }
  ];

  const tips = [
    'Break the rules',
    'Try alternative processes',
    'Embrace happy accidents',
    'Document experiments',
    'Mix techniques',
    'Learn from failures',
    'Stay curious',
    'Share discoveries'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧪 Experimental Photography</h1>
        <p className="text-gray-400 mb-8">Breaking boundaries</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🎞️ Alternative Processes</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{t.tech}</span>
                <span className="text-gray-500">{t.process}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">💻 Digital Experiments</h2>
            {digital.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{d.tech}</span>
                <span className="text-gray-500">{d.process}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Experimental Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}