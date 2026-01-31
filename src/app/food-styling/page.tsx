'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FoodStylingPage() {
  const shotTypes = [
    { type: 'Overhead/Flat Lay', angle: '90°', best: 'Pizzas, salads, table spreads', tip: 'Show arrangement, patterns' },
    { type: 'Three-Quarter', angle: '45°', best: 'Burgers, stacks, layered dishes', tip: 'Shows depth and layers' },
    { type: 'Straight On', angle: '0°', best: 'Drinks, tall cakes, stacks', tip: 'Shows height, drips' },
    { type: 'Detail/Macro', angle: 'Close', best: 'Textures, ingredients', tip: 'Use shallow DOF' }
  ];

  const stylingTricks = [
    { trick: 'Oil/Glycerin Spray', use: 'Makes food look fresh and dewy', works: 'Vegetables, fruits, salads' },
    { trick: 'Cardboard Spacers', use: 'Prop up burger layers', works: 'Burgers, sandwiches' },
    { trick: 'Mashed Potato Ice Cream', use: 'Doesn\'t melt under lights', works: 'Ice cream shots' },
    { trick: 'Motor Oil Syrup', use: 'Thicker, doesn\'t absorb', works: 'Pancakes (not for eating!)' },
    { trick: 'Tweezers', use: 'Precise placement', works: 'Garnishes, small items' },
    { trick: 'Blowtorch', use: 'Perfect grill marks, melting', works: 'Meat, cheese, s\'mores' }
  ];

  const cameraSettings = [
    { setting: 'Aperture', value: 'f/2.8-4 (hero) or f/8 (scene)', reason: 'Selective focus vs. all sharp' },
    { setting: 'ISO', value: '100-400', reason: 'Clean, detailed images' },
    { setting: 'WB', value: 'Daylight or custom', reason: 'Accurate food colors' },
    { setting: 'Focal Length', value: '50-100mm', reason: 'Natural perspective' }
  ];

  const lightingTips = [
    'Side/back light for texture and depth',
    'Window light is classic and free',
    'Use reflectors to fill shadows',
    'Avoid front light - looks flat',
    'Create highlights on liquids',
    'Black cards add contrast',
    'Continuous light for beginners'
  ];

  const propsAndSurfaces = [
    'Wooden boards and cutting boards',
    'Marble tiles and slabs',
    'Linen napkins and towels',
    'Vintage utensils and flatware',
    'Rustic bowls and plates',
    'Fresh herbs and ingredients',
    'Crumbs and scattered elements'
  ];

  const colorTheory = [
    { combo: 'Complementary', desc: 'Opposite colors (red/green)', effect: 'High contrast, vibrant' },
    { combo: 'Analogous', desc: 'Adjacent colors', effect: 'Harmonious, subtle' },
    { combo: 'Monochromatic', desc: 'Shades of one color', effect: 'Elegant, cohesive' },
    { combo: 'Neutral + Pop', desc: 'Neutral base, one bright accent', effect: 'Modern, focused' }
  ];

  const commonMistakes = [
    { mistake: 'Food looks cold/stale', fix: 'Shoot fast, use fresh hero' },
    { mistake: 'Flat lighting', fix: 'Use side/back light' },
    { mistake: 'Cluttered composition', fix: 'Less is more, remove items' },
    { mistake: 'Wrong colors', fix: 'Fix white balance, style carefully' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍕 Food Photography & Styling</h1>
        <p className="text-gray-400 mb-8">Make food look irresistible</p>

        <h2 className="text-2xl font-bold mb-4">📐 Shot Types & Angles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {shotTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.type}</h3>
              <p className="text-sm text-blue-400">Angle: {s.angle}</p>
              <p className="text-sm text-gray-400">{s.best}</p>
              <p className="text-xs text-green-400 mt-1">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Styling Tricks</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {stylingTricks.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{t.trick}</h3>
              <p className="text-sm text-gray-400">{t.use}</p>
              <p className="text-xs text-purple-400 mt-1">For: {t.works}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Color Combinations</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {colorTheory.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{c.combo}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
              <p className="text-xs text-green-400 mt-1">{c.effect}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-1 text-xs">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Lighting</h2>
            {lightingTips.slice(0, 5).map((l, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-yellow-400">•</span>{l}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🍽️ Props</h2>
            {propsAndSurfaces.slice(0, 5).map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{p}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Avoid</h2>
            {commonMistakes.map((m, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-red-400 text-xs">✗ {m.mistake}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}