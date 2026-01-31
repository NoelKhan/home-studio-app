'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SciencePhotoPage() {
  const fields = [
    { field: 'Biology', subjects: 'Cells, organisms, specimens' },
    { field: 'Chemistry', subjects: 'Reactions, crystals, lab work' },
    { field: 'Physics', subjects: 'Experiments, phenomena' },
    { field: 'Geology', subjects: 'Minerals, formations' },
    { field: 'Astronomy', subjects: 'Space, celestial bodies' }
  ];

  const techniques = [
    { technique: 'Macro/micro', use: 'Small subjects' },
    { technique: 'High speed', use: 'Fast phenomena' },
    { technique: 'Long exposure', use: 'Star trails, flow' },
    { technique: 'UV/IR imaging', use: 'Invisible spectrum' },
    { technique: 'Schlieren', use: 'Air flow visualization' }
  ];

  const tips = [
    'Understand the science',
    'Work with researchers',
    'Repeatable setups',
    'Document methods',
    'Accuracy over beauty',
    'Scale references',
    'Calibrated colors',
    'Metadata essential'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔬 Science Photography</h1>
        <p className="text-gray-400 mb-8">Documenting discovery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🧪 Fields</h2>
            {fields.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{f.field}</span>
                <span className="text-gray-500">{f.subjects}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.technique}</span>
                <span className="text-gray-500">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Science Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}