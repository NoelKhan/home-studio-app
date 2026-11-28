'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ModelDirectionPage() {
  const techniques = [
    { technique: 'Mirror', desc: 'Show the pose yourself' },
    { technique: 'Verbal Cues', desc: 'Clear, specific instructions' },
    { technique: 'Physical Adjust', desc: 'Ask permission first' },
    { technique: 'Reference Photos', desc: 'Show examples' },
    { technique: 'Movement', desc: 'Walk, turn, repeat' }
  ];

  const cues = [
    { cue: 'Relax shoulders', effect: 'Less tension' },
    { cue: 'Lean forward slightly', effect: 'More engaging' },
    { cue: 'Shift weight to back foot', effect: 'More natural stance' },
    { cue: 'Chin down and out', effect: 'Flattering angle' },
    { cue: 'Look past my shoulder', effect: 'Natural gaze' }
  ];

  const tips = [
    'Build rapport before shooting',
    'Play music to set mood',
    'Give constant positive feedback',
    'Use simple, clear language',
    'Demonstrate rather than explain',
    'Check in about comfort',
    'Allow natural moments',
    'Praise genuine expressions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Model Direction</h1>
        <p className="text-gray-400 mb-8">Guide subjects for better results</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Direction Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💬 Verbal Cues</h2>
            {cues.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">&quot;{c.cue}&quot;</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Direction Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}