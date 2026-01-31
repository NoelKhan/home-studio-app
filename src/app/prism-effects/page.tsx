'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrismEffectsPage() {
  const prismTypes = [
    { type: 'Triangular Prism', effect: 'Rainbow dispersion, reflections', price: '$10-20', best: 'Classic rainbow, split light' },
    { type: 'Glass Cube', effect: 'Reflections, distortion', price: '$15-30', best: 'Portraits, architecture' },
    { type: 'Pyramid', effect: 'Multiple reflections', price: '$15-25', best: 'Complex kaleidoscope' },
    { type: 'Fractal Filter', effect: 'Multiple images', price: '$30-80', best: 'Dreamy multiplied subject' },
    { type: 'Chandelier Crystal', effect: 'Sparkle, small rainbows', price: '$5-15', best: 'Bokeh, accents' }
  ];

  const techniques = [
    { technique: 'Edge Rainbow', how: 'Hold prism edge at lens edge', effect: 'Rainbow streak across frame' },
    { technique: 'Reflection Overlay', how: 'Angle prism to reflect scene', effect: 'Ghostly double exposure look' },
    { technique: 'Light Leak', how: 'Catch light source in prism', effect: 'Flare and color wash' },
    { technique: 'Partial Frame', how: 'Cover part of lens', effect: 'Sharp subject, dreamy edge' },
    { technique: 'Through Prism', how: 'Shoot through prism glass', effect: 'Distorted, abstract view' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual or Aperture Priority', reason: 'Control exposure with extra light' },
    { setting: 'Aperture', value: 'Wide open (f/1.4-2.8)', reason: 'Blur prism edge, dreamy look' },
    { setting: 'Focus', value: 'Manual on subject', reason: 'Prism confuses AF' },
    { setting: 'White Balance', value: 'Experiment!', reason: 'Different WB = different rainbow colors' }
  ];

  const subjectIdeas = [
    { subject: 'Portraits', effect: 'Dreamy, fashion editorial look', tip: 'Prism near face, not covering it' },
    { subject: 'Couples', effect: 'Romantic, ethereal', tip: 'Reflect partner into frame' },
    { subject: 'Products', effect: 'High-end, luxury feel', tip: 'Subtle rainbow accents' },
    { subject: 'Street Photography', effect: 'Urban art', tip: 'Neon lights + prism = magic' },
    { subject: 'Nature', effect: 'Fantasy, magical', tip: 'Sunrise/sunset light through prism' },
    { subject: 'Still Life', effect: 'Fine art', tip: 'Control prism angle precisely' }
  ];

  const diyAlternatives = [
    'CD/DVD - rainbow reflections',
    'Plastic bag - soft blur, light leaks',
    'Vaseline on filter - dreamy glow',
    'Water droplets on glass - distortion',
    'Sunglasses - color tint',
    'Cellophane - color overlays',
    'Fairy lights - custom bokeh'
  ];

  const tips = [
    'Hold prism 1-2 inches from lens',
    'Rotate slowly to find sweet spot',
    'Direct sunlight gives strongest rainbows',
    'Studio flash works but less rainbow',
    'Fingerprints show - keep prism clean',
    'Take many shots - it\'s unpredictable',
    'Combine with backlight for best flare',
    'Wide aperture blurs prism imperfections'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌈 Prism Photography</h1>
        <p className="text-gray-400 mb-8">Add rainbows, reflections, and dreamy effects</p>

        <h2 className="text-2xl font-bold mb-4">💎 Prism Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {prismTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-purple-400">{p.type}</h3>
                <span className="text-green-400 text-sm">{p.price}</span>
              </div>
              <p className="text-sm text-gray-400">{p.effect}</p>
              <p className="text-xs text-blue-400 mt-1">Best: {p.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🔧 Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.how}</p>
              <p className="text-xs text-green-400 mt-1">Effect: {t.effect}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📸 Subject Ideas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {subjectIdeas.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.effect}</p>
              <p className="text-xs text-purple-400 mt-1">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-2">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ DIY Alternatives</h2>
            {diyAlternatives.map((d, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{d}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}