'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface ColorTemperature {
  kelvin: number;
  name: string;
  description: string;
  cameraSetting: string;
}

const COLOR_TEMPERATURES: ColorTemperature[] = [
  { kelvin: 1800, name: 'Candlelight', description: 'Very warm, orange glow', cameraSetting: 'Custom ~1800K' },
  { kelvin: 2700, name: 'Incandescent / Tungsten', description: 'Warm yellow-orange', cameraSetting: 'Tungsten ⚡' },
  { kelvin: 3200, name: 'Studio Tungsten', description: 'Professional warm lights', cameraSetting: 'Tungsten ⚡' },
  { kelvin: 4000, name: 'Fluorescent (Warm)', description: 'Office lighting', cameraSetting: 'Fluorescent 📶' },
  { kelvin: 5000, name: 'Morning/Evening Sun', description: 'Golden hour light', cameraSetting: 'Daylight ☀️' },
  { kelvin: 5500, name: 'Midday Sun / Flash', description: 'Neutral white', cameraSetting: 'Daylight ☀️ or Flash ⚡' },
  { kelvin: 6000, name: 'Overcast Sky', description: 'Slightly cool', cameraSetting: 'Cloudy ☁️' },
  { kelvin: 7000, name: 'Shade', description: 'Cool blue tint', cameraSetting: 'Shade 🏠' },
  { kelvin: 10000, name: 'Blue Hour Sky', description: 'Very cool blue', cameraSetting: 'Custom ~10000K' },
];

const WB_PRESETS = [
  { name: 'Auto (AWB)', icon: 'AWB', kelvin: 'Auto', tip: 'Good starting point, may be inconsistent' },
  { name: 'Daylight', icon: '☀️', kelvin: '~5200K', tip: 'Outdoors in direct sun' },
  { name: 'Shade', icon: '🏠', kelvin: '~7000K', tip: 'Open shade, warms up blue cast' },
  { name: 'Cloudy', icon: '☁️', kelvin: '~6000K', tip: 'Overcast days, light warming' },
  { name: 'Tungsten', icon: '💡', kelvin: '~3200K', tip: 'Indoor incandescent bulbs' },
  { name: 'Fluorescent', icon: '📶', kelvin: '~4000K', tip: 'Office/store lighting' },
  { name: 'Flash', icon: '⚡', kelvin: '~5500K', tip: 'When using flash/speedlight' },
  { name: 'Custom', icon: '📋', kelvin: 'Variable', tip: 'Set using gray card' },
  { name: 'Kelvin', icon: 'K', kelvin: '2500-10000K', tip: 'Direct temperature control' },
];

export default function ColorGuidePage() {
  const [selectedKelvin, setSelectedKelvin] = useState(5500);
  const [showCompare, setShowCompare] = useState(false);

  const getColorFromKelvin = (kelvin: number) => {
    // Simplified kelvin to RGB conversion
    let r, g, b;
    if (kelvin <= 6600) {
      r = 255;
      g = Math.min(255, Math.max(0, 99.4708025861 * Math.log(kelvin / 100) - 161.1195681661));
      b = kelvin <= 1900 ? 0 : Math.min(255, Math.max(0, 138.5177312231 * Math.log(kelvin / 100 - 10) - 305.0447927307));
    } else {
      r = Math.min(255, Math.max(0, 329.698727446 * Math.pow(kelvin / 100 - 60, -0.1332047592)));
      g = Math.min(255, Math.max(0, 288.1221695283 * Math.pow(kelvin / 100 - 60, -0.0755148492)));
      b = 255;
    }
    return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🎨 Color & White Balance Guide</h1>
        <p className="text-gray-400 mb-8">Understand color temperature and white balance settings</p>

        {/* Interactive Temperature Scale */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Color Temperature Scale</h2>
          <div className="relative h-12 rounded-lg overflow-hidden mb-4" style={{
            background: `linear-gradient(to right, ${getColorFromKelvin(1800)}, ${getColorFromKelvin(3200)}, ${getColorFromKelvin(5500)}, ${getColorFromKelvin(7000)}, ${getColorFromKelvin(10000)})`
          }}>
            <div 
              className="absolute top-0 w-1 h-full bg-white shadow-lg"
              style={{ left: `${((selectedKelvin - 1800) / (10000 - 1800)) * 100}%` }}
            />
          </div>
          <input
            type="range"
            min="1800"
            max="10000"
            step="100"
            value={selectedKelvin}
            onChange={(e) => setSelectedKelvin(parseInt(e.target.value))}
            className="w-full mb-2"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>1800K (Warm)</span>
            <span className="text-lg font-bold text-white">{selectedKelvin}K</span>
            <span>10000K (Cool)</span>
          </div>
          
          {/* Current temperature info */}
          <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: getColorFromKelvin(selectedKelvin) }}>
            <p className="text-black font-semibold text-center">
              {COLOR_TEMPERATURES.find(t => Math.abs(t.kelvin - selectedKelvin) < 500)?.name || 'Custom Temperature'}
            </p>
          </div>
        </div>

        {/* Common Temperatures */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Common Light Sources</h2>
          <div className="space-y-2">
            {COLOR_TEMPERATURES.map((temp, i) => (
              <button
                key={i}
                onClick={() => setSelectedKelvin(temp.kelvin)}
                className={`w-full flex items-center gap-4 p-3 rounded-lg transition ${
                  Math.abs(selectedKelvin - temp.kelvin) < 300 ? 'bg-blue-900' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <div 
                  className="w-8 h-8 rounded-full shrink-0"
                  style={{ backgroundColor: getColorFromKelvin(temp.kelvin) }}
                />
                <div className="flex-1 text-left">
                  <p className="font-medium">{temp.name}</p>
                  <p className="text-sm text-gray-400">{temp.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm">{temp.kelvin}K</p>
                  <p className="text-xs text-gray-500">{temp.cameraSetting}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Canon 550D White Balance Presets */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">📷 Canon 550D White Balance Settings</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {WB_PRESETS.map((preset, i) => (
              <div key={i} className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{preset.icon}</span>
                  <h3 className="font-semibold">{preset.name}</h3>
                </div>
                <p className="text-sm text-blue-400 mb-1">{preset.kelvin}</p>
                <p className="text-xs text-gray-400">{preset.tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How to Set Custom WB */}
        <div className="bg-blue-900/30 border border-blue-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">🎯 Setting Custom White Balance (Canon 550D)</h2>
          <ol className="space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
              <p>Fill frame with white or gray card under your shooting light</p>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
              <p>Take a photo (exposure doesn&apos;t need to be perfect)</p>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
              <p>Press <kbd className="bg-gray-700 px-2 py-0.5 rounded">MENU</kbd> → Camera Settings 2</p>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">4</span>
              <p>Select &quot;Custom WB&quot; and choose your reference photo</p>
            </li>
            <li className="flex gap-3">
              <span className="bg-blue-600 w-6 h-6 rounded-full flex items-center justify-center shrink-0">5</span>
              <p>Set WB to Custom (📋 icon) using the WB button</p>
            </li>
          </ol>
        </div>

        {/* Before/After Comparison */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Wrong vs Correct White Balance</h2>
            <button 
              onClick={() => setShowCompare(!showCompare)}
              className="text-blue-400 text-sm"
            >
              {showCompare ? 'Hide' : 'Show'} Example
            </button>
          </div>
          
          {showCompare && (
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="h-32 rounded-lg mb-2" style={{ backgroundColor: '#FFB366' }} />
                <p className="text-sm font-medium">Too Warm</p>
                <p className="text-xs text-gray-400">WB set too high for light source</p>
              </div>
              <div className="text-center">
                <div className="h-32 rounded-lg mb-2 border-2 border-green-500" style={{ backgroundColor: '#E8E4E0' }} />
                <p className="text-sm font-medium text-green-400">✓ Correct</p>
                <p className="text-xs text-gray-400">Neutral skin tones and whites</p>
              </div>
              <div className="text-center">
                <div className="h-32 rounded-lg mb-2" style={{ backgroundColor: '#99BBFF' }} />
                <p className="text-sm font-medium">Too Cool</p>
                <p className="text-xs text-gray-400">WB set too low for light source</p>
              </div>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">✅ Best Practices</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• Shoot RAW to adjust WB in post</li>
              <li>• Use gray card for critical work</li>
              <li>• Keep WB consistent within a session</li>
              <li>• AWB is fine for mixed/changing light</li>
            </ul>
          </div>
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">🎨 Creative Uses</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• Warm up portraits with Cloudy preset</li>
              <li>• Cool down for moody blue tones</li>
              <li>• Use Tungsten outdoors for blue effect</li>
              <li>• Match sunset warmth with high Kelvin</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
