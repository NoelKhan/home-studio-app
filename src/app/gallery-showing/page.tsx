'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GalleryShowingPage() {
  const steps = [
    { step: 'Curate selection', details: '10-20 cohesive images' },
    { step: 'Print preparation', details: 'Quality prints, framing' },
    { step: 'Gallery approach', details: 'Research, submit' },
    { step: 'Opening reception', details: 'Network, promote' },
    { step: 'Sales/commissions', details: 'Pricing, contracts' }
  ];

  const galleries = [
    { type: 'Commercial', model: 'Sales commission' },
    { type: 'Non-profit', model: 'Grant funded' },
    { type: 'Co-op', model: 'Member dues' },
    { type: 'Pop-up', model: 'Short term' },
    { type: 'Online', model: 'Digital presence' }
  ];

  const tips = [
    'Build body of work first',
    'Research gallery fit',
    'Professional presentation',
    'Follow submission guidelines',
    'Build relationships',
    'Promote your shows',
    'Document exhibitions',
    'Price appropriately'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Gallery Showing</h1>
        <p className="text-gray-400 mb-8">Exhibit your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📋 Process</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{s.step}</span>
                <span className="text-gray-500">{s.details}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏢 Gallery Types</h2>
            {galleries.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.type}</span>
                <span className="text-gray-500">{g.model}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gallery Success</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}