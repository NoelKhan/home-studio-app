'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AcrylicPrintPage() {
  const types = [
    { type: 'Face Mount', desc: 'Print behind acrylic' },
    { type: 'Direct Print', desc: 'Printed on acrylic' },
    { type: 'Standoff', desc: 'With metal spacers' },
    { type: 'Float', desc: 'Floats off wall' }
  ];

  const thickness = [
    { thick: '1/8"', use: 'Smaller prints' },
    { thick: '1/4"', use: 'Standard' },
    { thick: '3/8"', use: 'Large/premium' },
    { thick: '1/2"', use: 'Maximum depth' }
  ];

  const features = [
    'Glass-like appearance',
    'UV protection available',
    'Museum quality option',
    'High color depth',
    'Modern aesthetic',
    'Durable surface'
  ];

  const tips = [
    'Premium option - expensive',
    'Heavy - needs proper hanging',
    'Shows dust easily',
    'Clean with microfiber',
    'Best for statement pieces',
    'Get UV protection',
    'Face mount is sharpest',
    'Consider standoff mounting'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💎 Acrylic Print</h1>
        <p className="text-gray-400 mb-8">Premium glass-like prints</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.type}</span>
                <span className="text-gray-400">{t.desc}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📏 Thickness</h2>
            {thickness.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.thick}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✨ Features</h2>
            {features.map((f, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-pink-400">•</span>{f}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Acrylic Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}