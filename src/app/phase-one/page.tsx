'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhaseOnePage() {
  const bodies = [
    { model: 'IQ4 150MP', tier: 'Ultimate resolution' },
    { model: 'XF Camera', tier: 'Technical camera' },
    { model: 'XT Camera', tier: 'Field camera' },
    { model: 'IQ4 Achromatic', tier: 'B&W specialist' },
    { model: 'IQ4 Trichromatic', tier: 'Color perfection' }
  ];

  const features = [
    { feature: '150MP sensor', benefit: 'Ultimate detail' },
    { feature: 'Tethered shooting', benefit: 'Pro workflow' },
    { feature: 'Capture One', benefit: 'Pro software' },
    { feature: 'Tech camera moves', benefit: 'Architecture' },
    { feature: 'Custom profiles', benefit: 'Color accuracy' }
  ];

  const tips = [
    'Studio workhorse',
    'Commercial standard',
    'Tether for control',
    'Color accuracy',
    'Large prints possible',
    'Pro support available',
    'Capture One mastery',
    'Major investment'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Phase One Guide</h1>
        <p className="text-gray-400 mb-8">Professional medium format</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📸 Digital Backs</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Phase One Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}