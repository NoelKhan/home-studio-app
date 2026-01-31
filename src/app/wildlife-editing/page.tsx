'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeEditingPage() {
  const adjustments = [
    { adjust: 'Exposure', why: 'Correct tricky lighting' },
    { adjust: 'White balance', why: 'Natural colors' },
    { adjust: 'Noise reduction', why: 'High ISO cleanup' },
    { adjust: 'Sharpening', why: 'Detail enhancement' },
    { adjust: 'Cropping', why: 'Composition refinement' }
  ];

  const ethics = [
    { rule: 'No cloning animals', reason: 'Authenticity' },
    { rule: 'No environment changes', reason: 'Documentary truth' },
    { rule: 'Minimal manipulation', reason: 'Nature honesty' },
    { rule: 'Disclose composites', reason: 'Transparency' },
    { rule: 'No staged scenes', reason: 'Welfare, ethics' }
  ];

  const tips = [
    'RAW for flexibility',
    'Subtle adjustments',
    'Preserve authenticity',
    'Noise reduction carefully',
    'Sharpen eyes especially',
    'Crop for composition',
    'Color accuracy matters',
    'Less is more'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Wildlife Editing</h1>
        <p className="text-gray-400 mb-8">Post-processing nature</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔧 Adjustments</h2>
            {adjustments.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{a.adjust}</span>
                <span className="text-gray-500">{a.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚖️ Ethics</h2>
            {ethics.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.rule}</span>
                <span className="text-gray-500">{e.reason}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}