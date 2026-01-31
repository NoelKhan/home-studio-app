'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ColorCorrectionPage() {
  const adjustments = [
    { adjustment: 'White Balance', fixes: 'Color casts, temperature' },
    { adjustment: 'Exposure', fixes: 'Overall brightness' },
    { adjustment: 'Contrast', fixes: 'Tonal range' },
    { adjustment: 'Highlights/Shadows', fixes: 'Local brightness' },
    { adjustment: 'Saturation/Vibrance', fixes: 'Color intensity' },
    { adjustment: 'HSL', fixes: 'Individual color control' }
  ];

  const workflow = [
    { step: '1', action: 'Correct white balance first' },
    { step: '2', action: 'Set exposure/brightness' },
    { step: '3', action: 'Adjust contrast and tones' },
    { step: '4', action: 'Fine-tune colors (HSL)' },
    { step: '5', action: 'Check on calibrated monitor' },
    { step: '6', action: 'Soft proof for output' }
  ];

  const tips = [
    'Always start with white balance',
    'Use histogram as guide',
    'Calibrate monitor regularly',
    'Work in 16-bit when possible',
    'Create presets for consistency',
    'Match multiple images together',
    'Check skin tones carefully',
    'Compare before/after frequently'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Color Correction</h1>
        <p className="text-gray-400 mb-8">Fix and enhance image colors</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Key Adjustments</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {adjustments.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{a.adjustment}</h3>
              <p className="text-sm text-gray-400">Fixes: {a.fixes}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Correction Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-purple-400 font-bold">{w.step}</span>
                <span className="text-gray-300">{w.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Color Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}