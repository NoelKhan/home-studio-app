'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DigitalReleasePage() {
  const includes = [
    { item: 'Social Media', desc: 'Personal accounts' },
    { item: 'Personal Website', desc: 'Non-commercial' },
    { item: 'Email', desc: 'Sharing with friends/family' },
    { item: 'Digital Displays', desc: 'Screensavers, frames' }
  ];

  const terms = [
    { term: 'Credit', requirement: 'Tag or mention photographer' },
    { term: 'No Filters', requirement: 'No additional editing' },
    { term: 'No Cropping', requirement: 'Keep as delivered' },
    { term: 'No Removal', requirement: 'Keep watermark if present' }
  ];

  const tips = [
    'Specify social platforms allowed',
    'Include credit requirements',
    'State editing restrictions',
    'Define commercial vs personal',
    'Consider watermark policy',
    'Address tagging/crediting',
    'Include with file delivery',
    'Can limit duration if desired'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💻 Digital Release</h1>
        <p className="text-gray-400 mb-8">Digital file usage terms</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📱 Usage Includes</h2>
            {includes.map((i, idx) => (
              <div key={idx} className="mb-2">
                <span className="text-cyan-400 font-semibold">{i.item}</span>
                <p className="text-xs text-gray-400">{i.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Common Terms</h2>
            {terms.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.term}</span>
                <span className="text-gray-400">{t.requirement}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Digital Release Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}