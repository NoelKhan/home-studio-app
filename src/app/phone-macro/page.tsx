'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhoneMacroPage() {
  const techniques = [
    { tech: 'Dedicated macro', benefit: 'Built-in close focus' },
    { tech: 'Clip-on lens', benefit: 'Enhanced magnification' },
    { tech: 'Portrait mode', benefit: 'Depth isolation' },
    { tech: 'Digital crop', benefit: 'Simulate macro' },
    { tech: 'Pro apps', benefit: 'Manual focus control' }
  ];

  const subjects = [
    { subject: 'Flowers', tip: 'Focus on details' },
    { subject: 'Insects', tip: 'Patience required' },
    { subject: 'Textures', tip: 'Abstract potential' },
    { subject: 'Food', tip: 'Appetizing details' },
    { subject: 'Eyes', tip: 'Captivating detail' }
  ];

  const tips = [
    'Use macro mode/lens',
    'Get close steadily',
    'Good lighting critical',
    'Tap to focus',
    'Use a tripod',
    'Clean your lens',
    'Avoid wind',
    'Take many shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Phone Macro</h1>
        <p className="text-gray-400 mb-8">Close-up phone photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.tech}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Best Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.subject}</span>
                <span className="text-gray-500">{s.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Macro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}