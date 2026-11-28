'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AdobeCloudPage() {
  const included = [
    { app: 'Lightroom', cloud: '1TB for photos' },
    { app: 'Photoshop', cloud: 'Creative Cloud files' },
    { app: 'Adobe Fonts', cloud: 'Font sync' },
    { app: 'Libraries', cloud: 'Assets sync' },
    { app: 'Portfolio', cloud: 'Website hosting' }
  ];

  const features = [
    { feature: 'Lightroom Sync', benefit: 'Access photos anywhere' },
    { feature: 'Cloud Documents', benefit: 'PSD in cloud' },
    { feature: 'Shared Libraries', benefit: 'Team assets' },
    { feature: 'Behance', benefit: 'Portfolio showcase' },
    { feature: 'Adobe Stock', benefit: 'License assets' }
  ];

  const tips = [
    'Sync smart previews for speed',
    'Use Collections for organization',
    'Share galleries for proofing',
    'Portfolio for free website',
    'Libraries for brand assets',
    'Mobile app for on-the-go',
    'Manage storage carefully',
    'Consider photo-only plan if not using PS'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☁️ Adobe Cloud</h1>
        <p className="text-gray-400 mb-8">Creative Cloud for photographers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📦 What&apos;s Included</h2>
            {included.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{i.app}</span>
                <span className="text-gray-400">{i.cloud}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Cloud Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Adobe Cloud Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}