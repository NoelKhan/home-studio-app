'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProductAnglesPage() {
  const standardAngles = [
    { angle: 'Front', use: 'Hero shot, main view' },
    { angle: 'Back', use: 'Labels, features' },
    { angle: 'Left Side', use: 'Profile view' },
    { angle: 'Right Side', use: 'Alternative profile' },
    { angle: '45° Front Left', use: 'Dynamic, 3D feel' },
    { angle: '45° Front Right', use: 'Alternative dynamic' },
    { angle: 'Top Down', use: 'Packaging, flat items' },
    { angle: 'Bottom Up', use: 'Unusual perspective' }
  ];

  const detailShots = [
    { shot: 'Texture Close-up', shows: 'Material quality' },
    { shot: 'Label/Logo', shows: 'Branding' },
    { shot: 'Features', shows: 'Buttons, ports, details' },
    { shot: 'Scale Shot', shows: 'Size reference' },
    { shot: 'In-Use', shows: 'Context, lifestyle' }
  ];

  const tips = [
    'Consistent lighting across all angles',
    'Use turntable for precise rotations',
    'Mark floor for camera position',
    'Same height for all similar shots',
    'Show size with familiar objects',
    'Capture details customers care about',
    'Plan shots before shooting'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Product Angles</h1>
        <p className="text-gray-400 mb-8">Standard views for e-commerce and catalogs</p>

        <h2 className="text-2xl font-bold mb-4">📐 Standard Angles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {standardAngles.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-blue-400">{a.angle}</h3>
              <p className="text-sm text-gray-400">{a.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔍 Detail Shots</h2>
            {detailShots.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{d.shot}</span>
                <span className="text-gray-400">{d.shows}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Product Angle Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}