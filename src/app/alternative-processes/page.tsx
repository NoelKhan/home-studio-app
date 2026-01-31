'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AlternativeProcessesPage() {
  const processes = [
    { process: 'Cyanotype', look: 'Prussian blue' },
    { process: 'Van Dyke', look: 'Brown tones' },
    { process: 'Platinum/Palladium', look: 'Rich, archival' },
    { process: 'Gum bichromate', look: 'Painterly, color' },
    { process: 'Salt print', look: 'Soft, matte' }
  ];

  const requirements = [
    { need: 'Digital negatives', source: 'Inkjet on transparency' },
    { need: 'UV light', source: 'Sun or UV lamp' },
    { need: 'Chemistry', source: 'Art suppliers' },
    { need: 'Papers', source: 'Watercolor, handmade' },
    { need: 'Contact frame', source: 'Glass + backing' }
  ];

  const tips = [
    'Start with cyanotype',
    'Make digital negatives',
    'Use the sun',
    'Watercolor paper works',
    'Coat evenly',
    'Dry completely',
    'Expose fully',
    'Wash thoroughly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧪 Alternative Processes</h1>
        <p className="text-gray-400 mb-8">Historic techniques</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Processes</h2>
            {processes.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.process}</span>
                <span className="text-gray-500">{p.look}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Requirements</h2>
            {requirements.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{r.need}</span>
                <span className="text-gray-500">{r.source}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Process Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}