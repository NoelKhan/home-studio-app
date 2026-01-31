'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ColorTheoryPage() {
  const harmonies = [
    { harmony: 'Complementary', desc: 'Opposite on wheel', example: 'Blue + Orange', effect: 'High contrast' },
    { harmony: 'Analogous', desc: 'Adjacent colors', example: 'Blue, Teal, Green', effect: 'Harmonious' },
    { harmony: 'Triadic', desc: 'Three evenly spaced', example: 'Red, Yellow, Blue', effect: 'Balanced, vibrant' },
    { harmony: 'Monochromatic', desc: 'One hue, varied tones', example: 'Light to dark blue', effect: 'Unified' }
  ];

  const colorMoods = [
    { color: 'Red', mood: 'Passion, energy, danger' },
    { color: 'Orange', mood: 'Warmth, creativity' },
    { color: 'Yellow', mood: 'Happiness, optimism' },
    { color: 'Green', mood: 'Nature, growth, calm' },
    { color: 'Blue', mood: 'Trust, calm, sadness' },
    { color: 'Purple', mood: 'Luxury, mystery' }
  ];

  const applications = [
    'Wardrobe selection for subjects',
    'Location scouting by color palette',
    'Post-processing color grading',
    'Prop styling with accent colors',
    'Time of day (golden/blue hour)'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Color Theory</h1>
        <p className="text-gray-400 mb-8">Master color relationships for impactful images</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Color Harmonies</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {harmonies.map((h, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{h.harmony}</h3>
              <p className="text-sm text-gray-400">{h.desc}</p>
              <p className="text-xs text-blue-400">Ex: {h.example}</p>
              <p className="text-xs text-green-400 mt-1">{h.effect}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎭 Color Psychology</h2>
            {colorMoods.map((c, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-yellow-400 w-16">{c.color}:</span>
                <span className="text-gray-400">{c.mood}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📷 Applications</h2>
            {applications.map((a, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{a}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}