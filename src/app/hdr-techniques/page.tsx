'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HDRTechniquesPage() {
  const workflow = [
    { step: 'Bracket exposures', shots: '3-7 images' },
    { step: 'Tripod stability', shots: 'Alignment critical' },
    { step: 'Merge in software', shots: 'HDR merge' },
    { step: 'Tone map', shots: 'Control output' },
    { step: 'Local adjustments', shots: 'Fine tune' }
  ];

  const software = [
    { app: 'Lightroom', strength: 'Built-in merge' },
    { app: 'Photomatix', strength: 'HDR focused' },
    { app: 'Aurora HDR', strength: 'AI processing' },
    { app: 'Photoshop', strength: 'Manual control' },
    { app: 'Luminance HDR', strength: 'Free option' }
  ];

  const tips = [
    'Avoid over-processing',
    'Natural look often best',
    'RAW essential',
    'Static subjects only',
    'Use 2-stop intervals',
    'Ghosting with movement',
    'Great for interiors',
    'Learn tone mapping'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 HDR Techniques</h1>
        <p className="text-gray-400 mb-8">High dynamic range imaging</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{w.step}</span>
                <span className="text-gray-500">{w.shots}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💻 Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.app}</span>
                <span className="text-gray-500">{s.strength}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 HDR Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}