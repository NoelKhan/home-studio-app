'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LicensingTermsPage() {
  const licenseTypes = [
    { type: 'Personal Use', scope: 'Non-commercial, private' },
    { type: 'Social Media', scope: 'Online posting only' },
    { type: 'Commercial', scope: 'Business, advertising' },
    { type: 'Exclusive', scope: 'Sole usage rights' },
    { type: 'Editorial', scope: 'News, educational' },
    { type: 'Unlimited', scope: 'Any use, any time' }
  ];

  const factors = [
    { factor: 'Usage Duration', options: 'Time-limited or perpetual' },
    { factor: 'Geographic Scope', options: 'Local, national, global' },
    { factor: 'Media Types', options: 'Print, digital, broadcast' },
    { factor: 'Exclusivity', options: 'Exclusive or non-exclusive' }
  ];

  const tips = [
    'Define license clearly in contract',
    'Price commercial use higher',
    'Specify what\'s NOT included',
    'Consider royalty-free vs rights-managed',
    'Track where images are used',
    'Include credit requirements',
    'Set term limits if desired',
    'Consult lawyer for complex deals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Licensing Terms</h1>
        <p className="text-gray-400 mb-8">Define image usage rights</p>

        <h2 className="text-2xl font-bold mb-4">📋 License Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {licenseTypes.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{l.type}</h3>
              <p className="text-sm text-gray-400">{l.scope}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚖️ License Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{f.factor}</span>
                <p className="text-xs text-gray-400">{f.options}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}