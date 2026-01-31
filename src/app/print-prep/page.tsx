'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintPrepPage() {
  const colorSpaces = [
    { space: 'sRGB', use: 'Web, social media', printUse: 'Consumer printers, most labs', range: 'Smallest gamut' },
    { space: 'Adobe RGB', use: 'Professional workflow', printUse: 'Pro photo labs', range: 'Larger gamut' },
    { space: 'ProPhoto RGB', use: 'Editing workspace', printUse: 'Convert before print', range: 'Largest gamut' }
  ];

  const paperTypes = [
    { type: 'Glossy', finish: 'Shiny, reflective', colors: 'Vibrant, saturated', best: 'Bold colors, portraits' },
    { type: 'Matte', finish: 'No reflection', colors: 'Softer, subtle', best: 'Fine art, B&W' },
    { type: 'Lustre/Pearl', finish: 'Slight texture, low reflect', colors: 'Balanced', best: 'Most popular, versatile' },
    { type: 'Metallic', finish: 'Shimmery surface', colors: 'High contrast, pop', best: 'Landscapes, dramatic' },
    { type: 'Canvas', finish: 'Textured fabric', colors: 'Artistic', best: 'Wall art, gifts' }
  ];

  const resolutionGuide = [
    { size: '4x6"', minPixels: '1200x1800', megapixels: '2.2 MP' },
    { size: '8x10"', minPixels: '2400x3000', megapixels: '7.2 MP' },
    { size: '11x14"', minPixels: '3300x4200', megapixels: '14 MP' },
    { size: '16x20"', minPixels: '4800x6000', megapixels: '29 MP' },
    { size: '20x30"', minPixels: '6000x9000', megapixels: '54 MP' },
    { size: '24x36"', minPixels: '7200x10800', megapixels: '78 MP' }
  ];

  const exportSettings = [
    { setting: 'File Format', value: 'JPEG or TIFF', note: 'TIFF for highest quality' },
    { setting: 'Color Space', value: 'sRGB or Adobe RGB', note: 'Check lab requirements' },
    { setting: 'Resolution', value: '300 PPI minimum', note: 'For photo prints' },
    { setting: 'Bit Depth', value: '8-bit for JPEG', note: '16-bit for TIFF' },
    { setting: 'Sharpening', value: 'Output sharpening for print', note: 'Less than screen' }
  ];

  const printingTips = [
    'Calibrate your monitor',
    'Order test prints before large orders',
    'Soft proof before printing',
    'Account for paper white point',
    'Add 1/8" bleed if full bleed needed',
    'Check lab\'s ICC profile',
    'Save print-ready files separately',
    'Name files clearly with size'
  ];

  const printLabs = [
    { lab: 'Bay Photo', specialty: 'Premium quality', turnaround: 'Fast', price: '$$' },
    { lab: 'Miller\'s', specialty: 'Pro lab, products', turnaround: 'Fast', price: '$$$' },
    { lab: 'WHCC', specialty: 'Full product line', turnaround: 'Medium', price: '$$' },
    { lab: 'Nations Photo Lab', specialty: 'Good value', turnaround: 'Fast', price: '$' },
    { lab: 'MPIX', specialty: 'Consumer + pro', turnaround: 'Fast', price: '$' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖨️ Print Preparation Guide</h1>
        <p className="text-gray-400 mb-8">Prepare images for perfect print output</p>

        <h2 className="text-2xl font-bold mb-4">🎨 Color Spaces</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {colorSpaces.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{c.space}</h3>
              <p className="text-sm text-gray-400">Web: {c.use}</p>
              <p className="text-sm text-green-400">Print: {c.printUse}</p>
              <p className="text-xs text-yellow-400 mt-1">{c.range}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📄 Paper Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {paperTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.type}</h3>
              <p className="text-sm text-gray-400">{p.finish}</p>
              <p className="text-xs text-blue-400">Colors: {p.colors}</p>
              <p className="text-xs text-green-400 mt-1">Best: {p.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📐 Resolution Guide (300 PPI)</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Print Size</div><div>Min Pixels</div><div>Megapixels</div>
          </div>
          {resolutionGuide.map((r, i) => (
            <div key={i} className="grid grid-cols-3 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-yellow-400">{r.size}</div>
              <div className="text-blue-400">{r.minPixels}</div>
              <div className="text-green-400">{r.megapixels}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Export Settings</h2>
            {exportSettings.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{s.setting}:</span>
                <span className="text-gray-400 ml-1 text-xs">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Print Tips</h2>
            {printingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🏪 Print Labs</h2>
            {printLabs.map((l, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-yellow-400">{l.lab}</span>
                <span className="text-gray-400 ml-1 text-xs">- {l.specialty}</span>
                <span className="text-green-400 ml-1 text-xs">{l.price}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}