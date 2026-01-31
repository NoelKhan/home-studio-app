'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function LensCalcPage() {
  const [focalLength, setFocalLength] = useState(50);
  const [aperture, setAperture] = useState(1.8);
  const [distance, setDistance] = useState(3); // meters
  const [sensorWidth] = useState(22.3); // Canon 550D APS-C
  const [sensorHeight] = useState(14.9);

  // Calculate 35mm equivalent
  const cropFactor = 1.6; // Canon APS-C
  const equivalent35mm = Math.round(focalLength * cropFactor);

  // Calculate field of view (horizontal)
  const fovHorizontal = 2 * Math.atan(sensorWidth / (2 * focalLength)) * (180 / Math.PI);
  const fovVertical = 2 * Math.atan(sensorHeight / (2 * focalLength)) * (180 / Math.PI);

  // Calculate depth of field (simplified formula)
  const circleOfConfusion = 0.019; // mm for APS-C
  const hyperfocal = (focalLength * focalLength) / (aperture * circleOfConfusion) / 1000; // meters
  const nearDistance = (distance * hyperfocal) / (hyperfocal + distance);
  const farDistance = distance < hyperfocal ? (distance * hyperfocal) / (hyperfocal - distance) : Infinity;
  const dofTotal = farDistance === Infinity ? Infinity : farDistance - nearDistance;

  // Calculate frame coverage at distance
  const frameCoverageH = 2 * distance * Math.tan((fovHorizontal * Math.PI / 180) / 2);
  const frameCoverageV = 2 * distance * Math.tan((fovVertical * Math.PI / 180) / 2);

  // Minimum portrait distance (for head/shoulders)
  const minPortraitDistance = (focalLength / 1000) * 15; // rough estimate

  const commonLenses = [
    { name: '18-55mm Kit', focal: 35, apt: 4 },
    { name: '50mm f/1.8', focal: 50, apt: 1.8 },
    { name: '85mm f/1.8', focal: 85, apt: 1.8 },
    { name: '24mm f/2.8', focal: 24, apt: 2.8 },
    { name: '35mm f/2', focal: 35, apt: 2 },
    { name: '100mm Macro', focal: 100, apt: 2.8 },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🔬 Lens Calculator</h1>
        <p className="text-gray-400 mb-8">Calculate FOV, DOF, and frame coverage for Canon 550D (APS-C)</p>

        {/* Quick Presets */}
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">Quick Presets</h2>
          <div className="flex flex-wrap gap-2">
            {commonLenses.map(lens => (
              <button
                key={lens.name}
                onClick={() => { setFocalLength(lens.focal); setAperture(lens.apt); }}
                className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
              >
                {lens.name}
              </button>
            ))}
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">Focal Length</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="10"
                max="200"
                value={focalLength}
                onChange={(e) => setFocalLength(parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-xl font-bold w-16 text-right">{focalLength}mm</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">≈ {equivalent35mm}mm (35mm equiv)</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">Aperture</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="1"
                max="22"
                step="0.1"
                value={aperture}
                onChange={(e) => setAperture(parseFloat(e.target.value))}
                className="flex-1"
              />
              <span className="text-xl font-bold w-16 text-right">f/{aperture.toFixed(1)}</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">{aperture <= 2.8 ? 'Shallow DOF' : aperture <= 8 ? 'Moderate DOF' : 'Deep DOF'}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">Subject Distance</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.1"
                value={distance}
                onChange={(e) => setDistance(parseFloat(e.target.value))}
                className="flex-1"
              />
              <span className="text-xl font-bold w-16 text-right">{distance.toFixed(1)}m</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">{(distance * 3.28).toFixed(1)} feet</p>
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-4 md:grid-cols-2 mb-8">
          {/* Depth of Field */}
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl p-6">
            <h3 className="font-semibold text-blue-200 mb-4">📏 Depth of Field</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Near Sharp</span>
                <span className="font-mono">{nearDistance.toFixed(2)}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Far Sharp</span>
                <span className="font-mono">{farDistance === Infinity ? '∞' : farDistance.toFixed(2) + 'm'}</span>
              </div>
              <div className="border-t border-blue-700 pt-3 flex justify-between">
                <span className="text-white font-semibold">Total DOF</span>
                <span className="font-mono font-bold text-lg">
                  {dofTotal === Infinity ? '∞' : dofTotal < 1 ? (dofTotal * 100).toFixed(1) + 'cm' : dofTotal.toFixed(2) + 'm'}
                </span>
              </div>
            </div>
          </div>

          {/* Field of View */}
          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-xl p-6">
            <h3 className="font-semibold text-green-200 mb-4">📐 Field of View</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Horizontal</span>
                <span className="font-mono">{fovHorizontal.toFixed(1)}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Vertical</span>
                <span className="font-mono">{fovVertical.toFixed(1)}°</span>
              </div>
              <div className="border-t border-green-700 pt-3 flex justify-between">
                <span className="text-white font-semibold">Lens Type</span>
                <span className="font-bold">
                  {equivalent35mm < 35 ? '🔭 Wide' : equivalent35mm < 70 ? '📷 Normal' : '🎯 Telephoto'}
                </span>
              </div>
            </div>
          </div>

          {/* Frame Coverage */}
          <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-xl p-6">
            <h3 className="font-semibold text-purple-200 mb-4">🖼️ Frame Coverage at {distance}m</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Width</span>
                <span className="font-mono">{frameCoverageH.toFixed(2)}m ({(frameCoverageH * 3.28).toFixed(1)}ft)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Height</span>
                <span className="font-mono">{frameCoverageV.toFixed(2)}m ({(frameCoverageV * 3.28).toFixed(1)}ft)</span>
              </div>
              <div className="border-t border-purple-700 pt-3">
                <span className="text-sm text-gray-300">
                  {frameCoverageH < 1 ? '👤 Tight headshot' : 
                   frameCoverageH < 2 ? '👔 Head & shoulders' :
                   frameCoverageH < 3 ? '🧍 Half body' : '🚶 Full body or group'}
                </span>
              </div>
            </div>
          </div>

          {/* Portrait Distance */}
          <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-xl p-6">
            <h3 className="font-semibold text-amber-200 mb-4">🎭 Portrait Recommendations</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Min Distance</span>
                <span className="font-mono">{minPortraitDistance.toFixed(1)}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Compression</span>
                <span>{focalLength < 50 ? '⚠️ Distortion likely' : focalLength < 85 ? '✓ Good' : '✓✓ Excellent'}</span>
              </div>
              <div className="border-t border-amber-700 pt-3 text-sm text-gray-300">
                {focalLength < 35 ? '⚠️ Not recommended for portraits - causes facial distortion' :
                 focalLength < 50 ? '🤔 Usable for environmental portraits, keep distance' :
                 focalLength < 85 ? '👍 Good for portraits, nice background separation' :
                 '🌟 Ideal for flattering portraits with beautiful bokeh'}
              </div>
            </div>
          </div>
        </div>

        {/* Visual DOF Preview */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h3 className="font-semibold mb-4">📊 DOF Visualization</h3>
          <div className="relative h-8 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="absolute h-full bg-green-500/50"
              style={{
                left: `${(nearDistance / distance) * 50}%`,
                width: `${Math.min(((farDistance === Infinity ? distance * 2 : farDistance) - nearDistance) / (distance * 2) * 100, 100 - (nearDistance / distance) * 50)}%`
              }}
            />
            <div 
              className="absolute h-full w-1 bg-white"
              style={{ left: '50%' }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>0m</span>
            <span>Subject ({distance}m)</span>
            <span>{(distance * 2).toFixed(1)}m+</span>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h3 className="font-semibold mb-4">💡 Tips for Canon 550D</h3>
          <div className="grid gap-4 md:grid-cols-2 text-sm text-gray-400">
            <div>
              <h4 className="text-white font-medium mb-1">Sweet Spot</h4>
              <p>Most lenses are sharpest at f/5.6 - f/8</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-1">Crop Factor</h4>
              <p>1.6x means your 50mm acts like 80mm on full frame</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-1">Shutter Speed Rule</h4>
              <p>Use at least 1/{equivalent35mm}s to avoid blur</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-1">Hyperfocal</h4>
              <p>Focus at {hyperfocal.toFixed(1)}m for max landscape sharpness</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
