'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WebsiteBuilderPage() {
  const platforms = [
    { platform: 'Squarespace', best: 'Templates, ease' },
    { platform: 'ShowIt', best: 'Customization' },
    { platform: 'Format', best: 'Photo portfolios' },
    { platform: 'WordPress', best: 'Full control' }
  ];

  const mustHaves = [
    { feature: 'Portfolio galleries', why: 'Show your work' },
    { feature: 'Contact form', why: 'Lead capture' },
    { feature: 'About page', why: 'Build connection' },
    { feature: 'Pricing/packages', why: 'Qualify leads' }
  ];

  const tips = [
    'Fast loading critical',
    'Mobile-first design',
    'Clear navigation',
    'Professional domain',
    'SSL certificate',
    'Regular updates',
    'Strong about page',
    'Easy contact'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Website Builder</h1>
        <p className="text-gray-400 mb-8">Build your online presence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🖥️ Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.platform}</span>
                <span className="text-gray-400">{p.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">✅ Must-Haves</h2>
            {mustHaves.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{m.feature}</span>
                <span className="text-gray-400">{m.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Website Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}