'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PropSourcingPage() {
  const sources = [
    { source: 'Thrift Stores', pros: 'Affordable, unique finds' },
    { source: 'Dollar Stores', pros: 'Budget basics' },
    { source: 'Craft Stores', pros: 'DIY materials' },
    { source: 'Rental Houses', pros: 'Quality, variety' },
    { source: 'Online Marketplace', pros: 'Specific items' },
    { source: 'Nature', pros: 'Free, organic' }
  ];

  const categories = [
    { category: 'Florals', items: 'Fresh, dried, faux flowers' },
    { category: 'Textiles', items: 'Blankets, throws, fabrics' },
    { category: 'Furniture', items: 'Chairs, stools, tables' },
    { category: 'Tabletop', items: 'Plates, cups, utensils' },
    { category: 'Seasonal', items: 'Holiday, event specific' }
  ];

  const tips = [
    'Build a prop inventory',
    'Store props by category',
    'Keep neutral basics on hand',
    'Clean props before shoots',
    'Budget for consumables',
    'Network with prop stylists',
    'Photograph inventory for reference',
    'Return rentals on time'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎪 Prop Sourcing</h1>
        <p className="text-gray-400 mb-8">Find and manage photo props</p>

        <h2 className="text-2xl font-bold mb-4">🛒 Where to Source</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {sources.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.source}</h3>
              <p className="text-sm text-gray-400">{s.pros}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Prop Categories</h2>
            {categories.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-orange-400 font-semibold">{c.category}</span>
                <p className="text-xs text-gray-400">{c.items}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Prop Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}