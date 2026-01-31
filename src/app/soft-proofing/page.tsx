'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SoftProofingPage() {
  const steps = [
    { step: '1', action: 'Get lab ICC profile' },
    { step: '2', action: 'Enable soft proof mode' },
    { step: '3', action: 'Select paper profile' },
    { step: '4', action: 'Choose rendering intent' },
    { step: '5', action: 'Adjust as needed' },
    { step: '6', action: 'Export with profile' }
  ];

  const warnings = [
    { warning: 'Out of gamut', meaning: 'Colors can\'t print' },
    { warning: 'Paper white sim', meaning: 'Shows actual paper color' },
    { warning: 'Ink black sim', meaning: 'Shows actual black depth' },
    { warning: 'Clipped colors', meaning: 'Detail may be lost' }
  ];

  const tips = [
    'Always soft proof before ordering',
    'Use correct paper profile',
    'Check shadow and highlight detail',
    'Preview in Lightroom or Photoshop',
    'Compare screen to actual prints',
    'Adjust vibrance not saturation',
    'Keep master file unchanged',
    'Create print-specific versions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👁️ Soft Proofing</h1>
        <p className="text-gray-400 mb-8">Preview print output on screen</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Workflow</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-green-400 font-bold">{s.step}</span>
                <span className="text-gray-300">{s.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚠️ Warnings</h2>
            {warnings.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{w.warning}</span>
                <span className="text-gray-400">{w.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Soft Proof Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}