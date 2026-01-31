'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function DepthOfFieldPage() {
  const [focalLength, setFocalLength] = useState(50);
  const [aperture, setAperture] = useState(2.8);
  const [distance, setDistance] = useState(3);

  // Simplified DOF calculation for Canon 550D (crop factor 1.6, CoC ~0.019mm)
  const coc = 0.019; // Circle of confusion for APS-C
  const hyperfocal = (focalLength * focalLength) / (aperture * coc * 1000);
  const nearDistance = (distance * (hyperfocal - focalLength/1000)) / (hyperfocal + distance - 2*(focalLength/1000));
  const farDistance = distance < hyperfocal ? (distance * (hyperfocal - focalLength/1000)) / (hyperfocal - distance) : Infinity;
  const dofTotal = farDistance === Infinity ? Infinity : farDistance - nearDistance;

  const dofFactors = [
    { factor: 'Aperture', effect: 'Smaller f-number (f/1.8) = Shallower DOF', icon: '🔘' },
    { factor: 'Distance', effect: 'Closer to subject = Shallower DOF', icon: '📏' },
    { factor: 'Focal Length', effect: 'Longer lens = Shallower DOF (at same framing)', icon: '🔭' },
    { factor: 'Sensor Size', effect: 'Larger sensor = Shallower DOF (crop = more DOF)', icon: '📷' }
  ];

  const commonScenarios = [
    { scenario: 'Portrait - Blurry Background', settings: '85mm, f/2.8, 2-3m distance', dof: '~15cm DOF' },
    { scenario: 'Portrait - Sharp Background', settings: '35mm, f/8, 3m distance', dof: '~2m DOF' },
    { scenario: 'Landscape - All Sharp', settings: '18mm, f/11, focus at hyperfocal', dof: 'Near to infinity' },
    { scenario: 'Macro - Extreme Shallow', settings: '100mm macro, f/2.8, 30cm', dof: '~2mm DOF' },
    { scenario: 'Group Photo', settings: '35mm, f/8, 4m distance', dof: '~2.5m DOF' },
    { scenario: 'Product - Moderate', settings: '50mm, f/5.6, 1m distance', dof: '~10cm DOF' }
  ];

  const apertureGuide = [
    { aperture: 'f/1.4-2', use: 'Extreme bokeh, single eye focus, low light', dof: 'Very Shallow' },
    { aperture: 'f/2.8-4', use: 'Portraits, subject separation, events', dof: 'Shallow' },
    { aperture: 'f/5.6-8', use: 'Groups, environmental portraits, products', dof: 'Moderate' },
    { aperture: 'f/11-16', use: 'Landscapes, architecture, everything sharp', dof: 'Deep' },
    { aperture: 'f/22+', use: 'Max DOF (but diffraction softens)', dof: 'Maximum' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Depth of Field</h1>
        <p className="text-gray-400 mb-8">Control what&apos;s sharp and what&apos;s blurry</p>

        {/* DOF Calculator */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🧮 DOF Calculator (Canon 550D)</h2>
          <div className="grid sm:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Focal Length: {focalLength}mm</label>
              <input type="range" min="10" max="200" value={focalLength} onChange={(e) => setFocalLength(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Aperture: f/{aperture}</label>
              <input type="range" min="1.4" max="22" step="0.1" value={aperture} onChange={(e) => setAperture(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Distance: {distance}m</label>
              <input type="range" min="0.3" max="20" step="0.1" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-full" />
            </div>
          </div>
          <div className="grid sm:grid-cols-4 gap-4 text-center">
            <div className="bg-gray-700 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-400">{nearDistance > 0 ? nearDistance.toFixed(2) : '0'}m</div>
              <div className="text-xs text-gray-400">Near Limit</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <div className="text-2xl font-bold text-blue-400">{distance}m</div>
              <div className="text-xs text-gray-400">Focus Point</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-400">{farDistance === Infinity ? '∞' : farDistance.toFixed(2) + 'm'}</div>
              <div className="text-xs text-gray-400">Far Limit</div>
            </div>
            <div className="bg-blue-900 rounded-lg p-3">
              <div className="text-2xl font-bold text-yellow-400">{dofTotal === Infinity ? '∞' : dofTotal.toFixed(2) + 'm'}</div>
              <div className="text-xs text-gray-400">Total DOF</div>
            </div>
          </div>
        </div>

        {/* Factors */}
        <h2 className="text-2xl font-bold mb-4">📊 What Affects DOF</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {dofFactors.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <h3 className="font-semibold text-blue-400">{item.factor}</h3>
              <p className="text-sm text-gray-400 mt-1">{item.effect}</p>
            </div>
          ))}
        </div>

        {/* Aperture Guide */}
        <h2 className="text-2xl font-bold mb-4">🔘 Aperture Quick Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {apertureGuide.map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-mono text-xl font-bold text-blue-400 w-20">{item.aperture}</div>
              <div className="flex-1">{item.use}</div>
              <div className={`px-3 py-1 rounded text-sm ${item.dof === 'Very Shallow' ? 'bg-purple-900 text-purple-400' : item.dof === 'Shallow' ? 'bg-blue-900 text-blue-400' : item.dof === 'Moderate' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>{item.dof}</div>
            </div>
          ))}
        </div>

        {/* Common Scenarios */}
        <h2 className="text-2xl font-bold mb-4">📸 Common Scenarios</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {commonScenarios.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-2">{item.scenario}</h3>
              <p className="text-sm font-mono text-gray-300 mb-1">{item.settings}</p>
              <p className="text-xs text-green-400">{item.dof}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}