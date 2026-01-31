'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

const FLASH_GUIDE = {
  gn: 43, // Guide number for Canon Speedlite 430EX II at ISO 100
};

export default function FlashCalcPage() {
  const [gn, setGn] = useState(43); // Guide number
  const [iso, setIso] = useState(100);
  const [distance, setDistance] = useState(3); // meters
  const [aperture, setAperture] = useState(5.6);
  const [power, setPower] = useState(1); // 1 = full, 0.5 = half, etc.

  // Adjust guide number for ISO
  const adjustedGN = gn * Math.sqrt(iso / 100) * Math.sqrt(power);

  // Calculate aperture needed for given distance
  const calculatedAperture = adjustedGN / distance;

  // Calculate distance for given aperture  
  const calculatedDistance = adjustedGN / aperture;

  // Calculate power needed for given aperture and distance
  const neededPower = Math.pow((aperture * distance) / (gn * Math.sqrt(iso / 100)), 2);

  const COMMON_FLASHES = [
    { name: 'Canon 430EX II', gn: 43 },
    { name: 'Canon 580EX II', gn: 58 },
    { name: 'Godox TT685', gn: 60 },
    { name: 'Godox V1', gn: 76 },
    { name: 'Yongnuo YN560', gn: 58 },
    { name: 'Neewer TT560', gn: 38 },
    { name: 'Built-in Flash (550D)', gn: 13 },
  ];

  const POWER_LEVELS = [
    { label: 'Full', value: 1 },
    { label: '1/2', value: 0.5 },
    { label: '1/4', value: 0.25 },
    { label: '1/8', value: 0.125 },
    { label: '1/16', value: 0.0625 },
    { label: '1/32', value: 0.03125 },
    { label: '1/64', value: 0.015625 },
    { label: '1/128', value: 0.0078125 },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">⚡ Flash Calculator</h1>
        <p className="text-gray-400 mb-8">Calculate flash exposure using Guide Number formula</p>

        {/* Flash Selection */}
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">Select Flash Unit</h2>
          <div className="flex flex-wrap gap-2">
            {COMMON_FLASHES.map(flash => (
              <button
                key={flash.name}
                onClick={() => setGn(flash.gn)}
                className={`px-3 py-1 rounded-lg text-sm ${
                  gn === flash.gn ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {flash.name} (GN {flash.gn})
              </button>
            ))}
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">Guide Number (GN)</label>
            <input
              type="number"
              value={gn}
              onChange={(e) => setGn(parseInt(e.target.value) || 0)}
              className="w-full bg-gray-700 rounded-lg px-4 py-3 text-xl font-mono"
            />
            <p className="text-xs text-gray-500 mt-1">At ISO 100, meters</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">ISO</label>
            <select
              value={iso}
              onChange={(e) => setIso(parseInt(e.target.value))}
              className="w-full bg-gray-700 rounded-lg px-4 py-3 text-xl"
            >
              {[100, 200, 400, 800, 1600, 3200].map(i => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">Effective GN: {adjustedGN.toFixed(0)}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">Flash Power</label>
            <select
              value={power}
              onChange={(e) => setPower(parseFloat(e.target.value))}
              className="w-full bg-gray-700 rounded-lg px-4 py-3 text-xl"
            >
              {POWER_LEVELS.map(p => (
                <option key={p.label} value={p.value}>{p.label}</option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">Stops from full: {power === 1 ? '0' : Math.log2(1/power).toFixed(1)}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <label className="block text-sm text-gray-400 mb-2">Distance (meters)</label>
            <input
              type="range"
              min="0.5"
              max="15"
              step="0.5"
              value={distance}
              onChange={(e) => setDistance(parseFloat(e.target.value))}
              className="w-full mb-2"
            />
            <div className="flex justify-between">
              <span className="text-xl font-mono">{distance}m</span>
              <span className="text-gray-400">{(distance * 3.28).toFixed(1)}ft</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl p-6 text-center">
            <h3 className="text-blue-200 text-sm mb-2">Aperture Needed</h3>
            <p className="text-4xl font-bold font-mono">f/{calculatedAperture.toFixed(1)}</p>
            <p className="text-sm text-blue-300 mt-2">For {distance}m at {POWER_LEVELS.find(p => p.value === power)?.label} power</p>
          </div>

          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-xl p-6 text-center">
            <h3 className="text-green-200 text-sm mb-2">Max Distance</h3>
            <p className="text-4xl font-bold font-mono">{calculatedDistance.toFixed(1)}m</p>
            <p className="text-sm text-green-300 mt-2">At f/{aperture} at {POWER_LEVELS.find(p => p.value === power)?.label} power</p>
          </div>

          <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-xl p-6 text-center">
            <h3 className="text-amber-200 text-sm mb-2">Power Needed</h3>
            <p className="text-4xl font-bold font-mono">
              {neededPower >= 1 ? 'Full+' : 
               neededPower >= 0.5 ? '1/2' :
               neededPower >= 0.25 ? '1/4' :
               neededPower >= 0.125 ? '1/8' :
               neededPower >= 0.0625 ? '1/16' :
               neededPower >= 0.03125 ? '1/32' :
               neededPower >= 0.015625 ? '1/64' : '1/128'}
            </p>
            <p className="text-sm text-amber-300 mt-2">For f/{aperture} at {distance}m</p>
          </div>
        </div>

        {/* Aperture Quick Reference */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">📊 Distance vs Aperture (at current settings)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700">
                  <th className="py-2 text-left">Distance</th>
                  <th className="py-2">1m</th>
                  <th className="py-2">2m</th>
                  <th className="py-2">3m</th>
                  <th className="py-2">4m</th>
                  <th className="py-2">5m</th>
                  <th className="py-2">7m</th>
                  <th className="py-2">10m</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2 text-gray-400">Aperture</td>
                  {[1, 2, 3, 4, 5, 7, 10].map(d => (
                    <td key={d} className="py-2 text-center font-mono">
                      f/{(adjustedGN / d).toFixed(1)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Formula & Tips */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">📐 Guide Number Formula</h3>
            <div className="bg-gray-900 rounded-lg p-4 font-mono text-center mb-3">
              GN = Distance × Aperture
            </div>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>• GN doubles = 2x the distance OR 2 stops more</li>
              <li>• ISO doubled = GN × 1.4</li>
              <li>• Half power = GN × 0.7 (1 stop less)</li>
            </ul>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">💡 Flash Tips</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• <strong>Max sync:</strong> Canon 550D is 1/200s</li>
              <li>• <strong>Bounce flash:</strong> Reduce GN by 50-75%</li>
              <li>• <strong>Diffuser:</strong> Reduce GN by ~25%</li>
              <li>• <strong>Battery life:</strong> Lower power = more shots</li>
              <li>• <strong>Recycle time:</strong> Lower power = faster</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
