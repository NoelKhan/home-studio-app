'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShoePhotoPage() {
  const standardAngles = [
    { angle: 'Side Profile', shows: 'Silhouette, design' },
    { angle: 'Front 3/4', shows: 'Toe box, lacing' },
    { angle: 'Back 3/4', shows: 'Heel, counter' },
    { angle: 'Top Down', shows: 'Pattern, both shoes' },
    { angle: 'Sole', shows: 'Tread, construction' },
    { angle: 'Detail', shows: 'Texture, branding' }
  ];

  const presentation = [
    { style: 'Floating', method: 'Fishing line, edit out' },
    { style: 'Paired', method: 'One forward, one angled' },
    { style: 'On Foot', method: 'Model or mannequin' },
    { style: 'Lifestyle', method: 'Context setting' }
  ];

  const stuffing = [
    { material: 'Tissue Paper', use: 'Shape boots, dress shoes' },
    { material: 'Shoe Trees', use: 'Maintain shape, wood shows quality' },
    { material: 'Custom Forms', use: 'Studio consistency' }
  ];

  const tips = [
    'Stuff shoes to hold shape',
    'Clean soles before shooting',
    'Use fishing line for floating effect',
    'Show both shoes together',
    'Capture sole tread for sneakers',
    'Consistent styling across catalog',
    'White background for e-commerce',
    'Lifestyle shots add context'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👟 Shoe Photography</h1>
        <p className="text-gray-400 mb-8">Present footwear professionally</p>

        <h2 className="text-2xl font-bold mb-4">📐 Standard Angles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {standardAngles.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{a.angle}</h3>
              <p className="text-sm text-gray-400">{a.shows}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Presentation Styles</h2>
            {presentation.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{p.style}</span>
                <p className="text-xs text-gray-400">{p.method}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Stuffing Options</h2>
            {stuffing.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-orange-400 font-semibold">{s.material}</span>
                <p className="text-xs text-gray-400">{s.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Shoe Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}