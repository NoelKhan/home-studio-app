'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmEmulationPage() {
  const filmStocks = [
    { name: 'Kodak Portra 400', look: 'Warm, smooth skin tones', use: 'Portraits, weddings', colors: 'Warm highlights, muted shadows' },
    { name: 'Kodak Portra 160', look: 'Fine grain, natural', use: 'Studio, fashion', colors: 'Clean, subtle warmth' },
    { name: 'Fuji Pro 400H', look: 'Cool, clean pastels', use: 'Weddings, lifestyle', colors: 'Cool shadows, soft greens' },
    { name: 'Kodak Ektar 100', look: 'Vivid, saturated', use: 'Landscape, travel', colors: 'Punchy reds/blues' },
    { name: 'Kodak Gold 200', look: 'Consumer warm', use: 'Casual, nostalgic', colors: 'Golden warmth, visible grain' },
    { name: 'Fuji Superia', look: 'Green-shifted consumer', use: 'Street, snapshots', colors: 'Cool greens, magenta shift' }
  ];

  const bwFilms = [
    { name: 'Kodak Tri-X 400', look: 'Classic contrast', grain: 'Medium-high', use: 'Street, documentary' },
    { name: 'Ilford HP5+', look: 'Versatile, good shadows', grain: 'Medium', use: 'All-around B&W' },
    { name: 'Kodak T-Max 400', look: 'Modern, sharp', grain: 'Fine', use: 'Portraits, studio' },
    { name: 'Ilford Delta 3200', look: 'Moody, gritty', grain: 'Heavy', use: 'Low light, concerts' }
  ];

  const characteristics = [
    { char: 'Grain', desc: 'Film has organic texture, digital is clean', how: 'Add noise, use grain overlays' },
    { char: 'Color Roll-off', desc: 'Film highlights compress smoothly', how: 'Adjust tone curves, pull highlights' },
    { char: 'Lifted Blacks', desc: 'Film blacks are never pure black', how: 'Raise black point in curves' },
    { char: 'Color Casts', desc: 'Films have characteristic color biases', how: 'Split toning, HSL adjustments' },
    { char: 'Halation', desc: 'Red glow around bright highlights', how: 'Bloom effect, red channel blur' },
    { char: 'Muted Saturation', desc: 'Less saturated than digital', how: 'Reduce vibrance, targeted desat' }
  ];

  const presetPacks = [
    { name: 'VSCO', platform: 'LR/PS/Mobile', price: 'Sub/$59+', quality: 'Industry standard' },
    { name: 'Mastin Labs', platform: 'LR/Capture One', price: '$119+', quality: 'Very accurate' },
    { name: 'RNI Films', platform: 'LR/PS', price: '$99+', quality: 'Excellent' },
    { name: 'Dehancer', platform: 'PS/Video', price: '$99+', quality: 'Professional' },
    { name: 'Filmbox', platform: 'Mobile', price: 'Free/$Pro', quality: 'Good for mobile' }
  ];

  const diySteps = [
    'Start with flat/low contrast base',
    'Add S-curve, lift shadows/blacks',
    'Pull down highlights gently',
    'Adjust white balance for film character',
    'Desaturate slightly, adjust specific colors',
    'Add split toning (warm highlights, cool shadows)',
    'Add grain at appropriate size/amount',
    'Optional: slight vignette, halation'
  ];

  const shootingForFilm = [
    'Slightly overexpose for film-like highlights',
    'Avoid harsh midday light',
    'Golden hour enhances film warmth',
    'Shoot RAW for maximum flexibility',
    'Consider your color palette when shooting',
    'Film handles skin tones differently - adjust'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ Film Emulation</h1>
        <p className="text-gray-400 mb-8">Achieve classic film looks with digital photos</p>

        <h2 className="text-2xl font-bold mb-4">📸 Color Film Stocks</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filmStocks.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{f.name}</h3>
              <p className="text-sm text-gray-400">{f.look}</p>
              <p className="text-xs text-blue-400">Use: {f.use}</p>
              <p className="text-xs text-green-400 mt-1">{f.colors}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">⬛ Black & White Films</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {bwFilms.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-gray-300">{f.name}</h3>
              <p className="text-sm text-gray-400">{f.look}</p>
              <p className="text-xs text-purple-400">Grain: {f.grain}</p>
              <p className="text-xs text-blue-400">Use: {f.use}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎨 Film Characteristics</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {characteristics.map((c, i) => (
            <div key={i} className="p-4 border-b border-gray-700 last:border-0">
              <div className="flex items-center gap-4">
                <div className="font-semibold text-purple-400 w-32">{c.char}</div>
                <div className="text-gray-400 text-sm flex-1">{c.desc}</div>
              </div>
              <p className="text-xs text-green-400 mt-1">How: {c.how}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">💻 Preset Packs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {presetPacks.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-blue-400">{p.name}</h3>
                <span className="text-green-400 text-sm">{p.price}</span>
              </div>
              <p className="text-sm text-gray-400">{p.platform}</p>
              <p className="text-xs text-yellow-400 mt-1">Quality: {p.quality}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 DIY Film Look</h2>
            {diySteps.map((s, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-orange-400 w-4">{i + 1}.</span>{s}
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📷 Shooting for Film Look</h2>
            {shootingForFilm.map((s, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{s}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}