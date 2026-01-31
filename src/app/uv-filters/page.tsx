'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UVFiltersPage() {
  const debate = [
    { pro: 'Lens protection', explanation: 'Cheaper to replace filter' },
    { pro: 'Weather sealing', explanation: 'Completes front seal' },
    { pro: 'Peace of mind', explanation: 'Extra layer of safety' },
    { con: 'Image quality', explanation: 'Extra glass element' },
    { con: 'Flare/ghosting', explanation: 'Possible with lights' },
    { con: 'False security', explanation: 'Won\'t save from hard impacts' }
  ];

  const recommendations = [
    { situation: 'Beach/sand', recommendation: 'Yes, protection needed' },
    { situation: 'Studio/controlled', recommendation: 'No, remove for sharpness' },
    { situation: 'Weather-sealed lens', recommendation: 'Optional' },
    { situation: 'Non-sealed lens', recommendation: 'Consider it' },
    { situation: 'Rental gear', recommendation: 'Usually required' }
  ];

  const tips = [
    'Quality matters most',
    'Multi-coated = less flare',
    'B+W, Hoya, Nikon quality',
    'Remove for night shots',
    'Keep lens hood on too',
    'Clean filter regularly',
    'Budget filter = skip it',
    'Good filter > no filter'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔆 UV Filters</h1>
        <p className="text-gray-400 mb-8">Protection vs. quality debate</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚖️ The Debate</h2>
            {debate.map((d, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className={'pro' in d ? 'text-green-400' : 'text-red-400'}>
                  {'pro' in d ? '✓' : '✗'}
                </span>
                <span className="text-gray-300">{'pro' in d ? d.pro : d.con}</span>
                <span className="text-gray-500">- {d.explanation}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 When to Use</h2>
            {recommendations.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{r.situation}</span>
                <span className="text-gray-500">{r.recommendation}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 UV Filter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}