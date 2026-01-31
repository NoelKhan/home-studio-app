'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StreetFashionPage() {
  const elements = [
    { element: 'Location', examples: 'Urban, architectural, graffiti' },
    { element: 'Style', examples: 'Editorial meets street' },
    { element: 'Movement', examples: 'Walking, jumping, spinning' },
    { element: 'Attitude', examples: 'Confident, candid' },
    { element: 'Details', examples: 'Accessories, shoes, layers' }
  ];

  const techniques = [
    { tech: 'Motion blur', effect: 'Dynamic energy' },
    { tech: 'Wide angle', effect: 'Environment context' },
    { tech: 'Panning', effect: 'Sharp subject, blur BG' },
    { tech: 'Low angle', effect: 'Power, authority' },
    { tech: 'Natural light', effect: 'Authentic feel' }
  ];

  const tips = [
    'Scout locations first',
    'Golden hour = magic',
    'Direct with confidence',
    'Capture in-between',
    'Include environment',
    'Focus on details too',
    'Movement adds energy',
    'Work quickly on streets'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👗 Street Fashion</h1>
        <p className="text-gray-400 mb-8">Urban style photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">✨ Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{e.element}</span>
                <span className="text-gray-500">{e.examples}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Street Fashion Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}