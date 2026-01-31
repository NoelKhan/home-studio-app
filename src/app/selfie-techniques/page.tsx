'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SelfieTechniquesPage() {
  const basics = [
    { tip: 'Good lighting', why: 'Window light, soft' },
    { tip: 'High angle', why: 'More flattering' },
    { tip: 'Front camera', why: 'See yourself' },
    { tip: 'Clean lens', why: 'Sharp photos' },
    { tip: 'Extend arm', why: 'Better framing' }
  ];

  const advanced = [
    { tech: 'Timer + tripod', benefit: 'Better quality' },
    { tech: 'Rear camera', benefit: 'Higher resolution' },
    { tech: 'Mirror shots', benefit: 'Full body, creative' },
    { tech: 'Ring light', benefit: 'Even lighting' },
    { tech: 'Portrait mode', benefit: 'Background blur' }
  ];

  const tips = [
    'Natural light best',
    'Avoid harsh shadows',
    'Slight angle',
    'Relax your face',
    'Multiple shots',
    'Eye contact with lens',
    'Simple background',
    'Edit lightly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤳 Selfie Techniques</h1>
        <p className="text-gray-400 mb-8">Better self-portraits</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📋 Basics</h2>
            {basics.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{b.tip}</span>
                <span className="text-gray-500">{b.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Advanced</h2>
            {advanced.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.tech}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Selfie Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}