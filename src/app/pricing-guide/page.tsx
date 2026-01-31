'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PricingGuidePage() {
  const factors = [
    { factor: 'Time', includes: 'Shooting, editing, travel' },
    { factor: 'Equipment', includes: 'Gear wear, rentals' },
    { factor: 'Experience', includes: 'Skill level, portfolio' },
    { factor: 'Usage Rights', includes: 'Personal vs commercial' },
    { factor: 'Deliverables', includes: 'Number of images, prints' },
    { factor: 'Market Rate', includes: 'Local competition' }
  ];

  const pricingModels = [
    { model: 'Hourly', best: 'Events, day rates', pros: 'Simple, predictable' },
    { model: 'Per Image', best: 'Product, stock', pros: 'Scales with output' },
    { model: 'Package', best: 'Portraits, weddings', pros: 'Clear expectations' },
    { model: 'Project', best: 'Commercial, campaigns', pros: 'Covers complexity' }
  ];

  const tips = [
    'Calculate your cost of doing business',
    'Research local market rates',
    'Value your time appropriately',
    'Charge more for commercial usage',
    'Include revision limits in contracts',
    'Raise prices as skills improve'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💰 Pricing Guide</h1>
        <p className="text-gray-400 mb-8">Value your work appropriately</p>

        <h2 className="text-2xl font-bold mb-4">📊 Pricing Factors</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {factors.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{f.factor}</h3>
              <p className="text-sm text-gray-400">{f.includes}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💵 Pricing Models</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {pricingModels.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.model}</h3>
              <p className="text-sm text-cyan-400">Best for: {p.best}</p>
              <p className="text-xs text-gray-400">{p.pros}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pricing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}