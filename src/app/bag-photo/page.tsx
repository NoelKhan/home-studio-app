'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BagPhotoPage() {
  const angles = [
    { angle: 'Front', shows: 'Design, branding' },
    { angle: 'Side', shows: 'Depth, profile' },
    { angle: 'Back', shows: 'Pockets, features' },
    { angle: 'Top Open', shows: 'Interior, compartments' },
    { angle: 'Detail', shows: 'Hardware, stitching' },
    { angle: 'Scale', shows: 'Size reference' }
  ];

  const stuffing = [
    { type: 'Tissue Paper', use: 'Light structure', note: 'Most common' },
    { type: 'Bubble Wrap', use: 'Fuller shape', note: 'For soft bags' },
    { type: 'Cardboard Inserts', use: 'Rigid structure', note: 'For boxes' },
    { type: 'Books/Boxes', use: 'Weight and shape', note: 'For totes' }
  ];

  const tips = [
    'Stuff to maintain natural shape',
    'Show straps extended naturally',
    'Capture hardware details',
    'Demonstrate closure mechanisms',
    'Include interior shots',
    'Use props for scale',
    'Steam leather carefully',
    'Polish metal hardware'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👜 Bag Photography</h1>
        <p className="text-gray-400 mb-8">Showcase bags and accessories</p>

        <h2 className="text-2xl font-bold mb-4">📐 Essential Angles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {angles.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-amber-400">{a.angle}</h3>
              <p className="text-sm text-gray-400">{a.shows}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Stuffing Options</h2>
            {stuffing.map((s, i) => (
              <div key={i} className="mb-2">
                <div className="flex justify-between">
                  <span className="text-amber-400 font-semibold">{s.type}</span>
                  <span className="text-gray-500 text-xs">{s.note}</span>
                </div>
                <p className="text-xs text-gray-400">{s.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Bag Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}