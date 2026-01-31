'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VintageLensesPage() {
  const benefits = [
    { benefit: 'Unique character', value: 'Not clinical' },
    { benefit: 'Affordable', value: 'Budget friendly' },
    { benefit: 'Build quality', value: 'Metal construction' },
    { benefit: 'Manual focus', value: 'Mindful shooting' },
    { benefit: 'No electronics', value: 'Simple operation' }
  ];

  const popular = [
    { lens: 'Helios 44-2 58mm', character: 'Swirly bokeh' },
    { lens: 'Takumar 50mm f/1.4', character: 'Warm, smooth' },
    { lens: 'Canon FD 50mm f/1.4', character: 'Sharp, contrasty' },
    { lens: 'Nikkor 105mm f/2.5', character: 'Portrait legend' },
    { lens: 'Jupiter-9 85mm', character: 'Creamy bokeh' }
  ];

  const tips = [
    'Adapter required',
    'Focus peaking helps',
    'Check for fungus',
    'Test before buying',
    'Clean carefully',
    'Embrace imperfections',
    'Learn stop-down metering',
    'Aperture priority mode'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Vintage Lenses</h1>
        <p className="text-gray-400 mb-8">Classic glass character</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.benefit}</span>
                <span className="text-gray-500">{b.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📐 Popular Options</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{p.lens}</span>
                <span className="text-gray-500">{p.character}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Vintage Lens Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}