'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ColorManagementPage() {
  const components = [
    { component: 'Monitor', role: 'Display colors accurately' },
    { component: 'Calibrator', role: 'Profile your monitor' },
    { component: 'ICC Profile', role: 'Define color space' },
    { component: 'Color Space', role: 'sRGB, Adobe RGB, etc.' },
    { component: 'Soft Proofing', role: 'Preview print output' }
  ];

  const colorSpaces = [
    { space: 'sRGB', use: 'Web, social media' },
    { space: 'Adobe RGB', use: 'Print, editing' },
    { space: 'ProPhoto RGB', use: 'Archive, wide gamut' },
    { space: 'Display P3', use: 'Modern displays' }
  ];

  const tips = [
    'Calibrate monthly',
    'Use hardware calibrator',
    'Work in Adobe RGB or ProPhoto',
    'Export sRGB for web',
    'Let ambient light stabilize',
    'Use neutral gray workspace',
    'Soft proof before printing',
    'Understand your lab\'s profile'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Color Management</h1>
        <p className="text-gray-400 mb-8">Accurate color across devices</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Components</h2>
            {components.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.component}</span>
                <span className="text-gray-400">{c.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌈 Color Spaces</h2>
            {colorSpaces.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.space}</span>
                <span className="text-gray-400">{c.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Color Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}