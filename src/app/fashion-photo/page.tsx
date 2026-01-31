'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FashionPhotoPage() {
  const types = [
    { type: 'Editorial', purpose: 'Magazine spreads, artistic' },
    { type: 'Commercial', purpose: 'Advertising, selling' },
    { type: 'Lookbook', purpose: 'Catalog, e-commerce' },
    { type: 'Campaign', purpose: 'Brand storytelling' },
    { type: 'Street style', purpose: 'Real fashion, urban' }
  ];

  const team = [
    { role: 'Stylist', job: 'Wardrobe, accessories' },
    { role: 'Hair/Makeup', job: 'Beauty, looks' },
    { role: 'Art Director', job: 'Visual concept' },
    { role: 'Model', job: 'Bring clothes to life' },
    { role: 'Retoucher', job: 'Post-production' }
  ];

  const tips = [
    'Understand the brand',
    'Work with great team',
    'Lighting is everything',
    'Capture movement',
    'Details matter',
    'Direct with confidence',
    'Build model rapport',
    'Post-process consistently'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👔 Fashion Photography</h1>
        <p className="text-gray-400 mb-8">Clothing as art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-fuchsia-400">{t.type}</div>
                <div className="text-gray-500">{t.purpose}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">👥 Team Roles</h2>
            {team.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.role}</span>
                <span className="text-gray-500">{t.job}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fashion Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}