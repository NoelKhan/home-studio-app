'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';

interface ExposureValues {
  iso: number;
  aperture: number;
  shutter: number;
}

const ISO_VALUES = [100, 200, 400, 800, 1600, 3200, 6400];
const APERTURE_VALUES = [1.4, 1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22];
const SHUTTER_VALUES = [
  { value: 30, label: '30"' },
  { value: 15, label: '15"' },
  { value: 8, label: '8"' },
  { value: 4, label: '4"' },
  { value: 2, label: '2"' },
  { value: 1, label: '1"' },
  { value: 0.5, label: '1/2' },
  { value: 0.25, label: '1/4' },
  { value: 0.125, label: '1/8' },
  { value: 1/15, label: '1/15' },
  { value: 1/30, label: '1/30' },
  { value: 1/60, label: '1/60' },
  { value: 1/125, label: '1/125' },
  { value: 1/250, label: '1/250' },
  { value: 1/500, label: '1/500' },
  { value: 1/1000, label: '1/1000' },
  { value: 1/2000, label: '1/2000' },
  { value: 1/4000, label: '1/4000' },
];

const SCENARIOS = [
  { name: 'Sunny Day', ev: 15, tip: 'Sunny 16 rule: f/16, ISO 100, 1/100' },
  { name: 'Light Overcast', ev: 14, tip: 'Soft shadows, f/11 or f/8' },
  { name: 'Heavy Overcast', ev: 13, tip: 'No shadows, open up aperture' },
  { name: 'Open Shade', ev: 12, tip: 'Under trees, north-facing' },
  { name: 'Window Light (bright)', ev: 10, tip: 'Good natural portrait light' },
  { name: 'Window Light (dim)', ev: 8, tip: 'May need higher ISO' },
  { name: 'Indoor Office', ev: 7, tip: 'Typical fluorescent lighting' },
  { name: 'Indoor Home', ev: 5, tip: 'Evening room lighting' },
  { name: 'Candle Light', ev: 1, tip: 'Very dim, high ISO needed' },
];

export default function ExposurePage() {
  const [current, setCurrent] = useState<ExposureValues>({
    iso: 400,
    aperture: 2.8,
    shutter: 1/125
  });
  
  const [target, setTarget] = useState<Partial<ExposureValues>>({});
  const [lockTarget, setLockTarget] = useState<'iso' | 'aperture' | 'shutter' | null>(null);

  // Calculate EV
  const calculateEV = (exposure: ExposureValues): number => {
    return Math.log2((exposure.aperture * exposure.aperture) / exposure.shutter) - Math.log2(exposure.iso / 100);
  };

  const currentEV = calculateEV(current);

  // Calculate equivalent exposure
  const getEquivalentExposure = (
    newValue: number, 
    changing: 'iso' | 'aperture' | 'shutter'
  ): ExposureValues => {
    const evDiff = (() => {
      switch (changing) {
        case 'iso':
          return Math.log2(newValue / current.iso);
        case 'aperture':
          return 2 * Math.log2(newValue / current.aperture);
        case 'shutter':
          return Math.log2(current.shutter / newValue);
      }
    })();

    const result = { ...current, [changing]: newValue };
    
    // Simple logic: adjust the other parameter to maintain exposure
    if (changing === 'aperture') {
      result.shutter = current.shutter * Math.pow(2, -evDiff);
    } else if (changing === 'shutter') {
      result.aperture = current.aperture * Math.pow(2, evDiff / 2);
    } else if (changing === 'iso') {
      result.shutter = current.shutter * Math.pow(2, evDiff);
    }

    return result;
  };

  const getShutterLabel = (value: number): string => {
    const match = SHUTTER_VALUES.find(s => Math.abs(s.value - value) < value * 0.1);
    if (match) return match.label;
    if (value >= 1) return `${value.toFixed(1)}"`;
    return `1/${Math.round(1/value)}`;
  };

  const findNearestValue = (value: number, values: number[]): number => {
    return values.reduce((prev, curr) => 
      Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
    );
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">⚖️ Exposure Calculator</h1>
        <p className="text-gray-400 mb-8">Find equivalent exposures while maintaining brightness</p>

        {/* Current Settings */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Current Exposure</h2>
            <div className="bg-blue-900/50 px-3 py-1 rounded-lg">
              <span className="text-sm text-gray-400">EV: </span>
              <span className="font-mono font-bold">{currentEV.toFixed(1)}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {/* ISO */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">ISO</label>
              <select
                value={current.iso}
                onChange={(e) => setCurrent({...current, iso: parseInt(e.target.value)})}
                className="w-full bg-gray-700 rounded-lg px-4 py-3 text-xl font-mono"
              >
                {ISO_VALUES.map(iso => (
                  <option key={iso} value={iso}>{iso}</option>
                ))}
              </select>
              <div className="flex gap-1 mt-2">
                <button
                  onClick={() => setLockTarget(lockTarget === 'iso' ? null : 'iso')}
                  className={`text-xs px-2 py-1 rounded ${lockTarget === 'iso' ? 'bg-yellow-600' : 'bg-gray-600'}`}
                >
                  {lockTarget === 'iso' ? '🔒 Locked' : '🔓 Lock'}
                </button>
              </div>
            </div>

            {/* Aperture */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Aperture</label>
              <select
                value={findNearestValue(current.aperture, APERTURE_VALUES)}
                onChange={(e) => setCurrent({...current, aperture: parseFloat(e.target.value)})}
                className="w-full bg-gray-700 rounded-lg px-4 py-3 text-xl font-mono"
              >
                {APERTURE_VALUES.map(apt => (
                  <option key={apt} value={apt}>f/{apt}</option>
                ))}
              </select>
              <div className="flex gap-1 mt-2">
                <button
                  onClick={() => setLockTarget(lockTarget === 'aperture' ? null : 'aperture')}
                  className={`text-xs px-2 py-1 rounded ${lockTarget === 'aperture' ? 'bg-yellow-600' : 'bg-gray-600'}`}
                >
                  {lockTarget === 'aperture' ? '🔒 Locked' : '🔓 Lock'}
                </button>
              </div>
            </div>

            {/* Shutter */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Shutter Speed</label>
              <select
                value={SHUTTER_VALUES.find(s => Math.abs(s.value - current.shutter) < current.shutter * 0.2)?.value || current.shutter}
                onChange={(e) => setCurrent({...current, shutter: parseFloat(e.target.value)})}
                className="w-full bg-gray-700 rounded-lg px-4 py-3 text-xl font-mono"
              >
                {SHUTTER_VALUES.map(s => (
                  <option key={s.label} value={s.value}>{s.label}</option>
                ))}
              </select>
              <div className="flex gap-1 mt-2">
                <button
                  onClick={() => setLockTarget(lockTarget === 'shutter' ? null : 'shutter')}
                  className={`text-xs px-2 py-1 rounded ${lockTarget === 'shutter' ? 'bg-yellow-600' : 'bg-gray-600'}`}
                >
                  {lockTarget === 'shutter' ? '🔒 Locked' : '🔓 Lock'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Equivalent Exposures */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">📊 Equivalent Exposures (Same Brightness)</h2>
          <p className="text-gray-400 text-sm mb-4">
            {lockTarget ? `With ${lockTarget} locked - adjust other settings` : 'Click to apply these equivalent settings'}
          </p>
          
          <div className="grid gap-3 md:grid-cols-2">
            {/* +1 stop ISO */}
            <button
              onClick={() => setCurrent(getEquivalentExposure(current.iso * 2, 'iso'))}
              disabled={current.iso >= 6400}
              className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-left disabled:opacity-50"
            >
              <p className="font-semibold text-green-400">⬆️ +1 Stop ISO</p>
              <p className="text-sm font-mono">
                ISO {Math.min(current.iso * 2, 6400)} • f/{current.aperture} • {getShutterLabel(current.shutter / 2)}
              </p>
            </button>
            
            {/* -1 stop ISO */}
            <button
              onClick={() => setCurrent(getEquivalentExposure(current.iso / 2, 'iso'))}
              disabled={current.iso <= 100}
              className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-left disabled:opacity-50"
            >
              <p className="font-semibold text-blue-400">⬇️ -1 Stop ISO</p>
              <p className="text-sm font-mono">
                ISO {Math.max(current.iso / 2, 100)} • f/{current.aperture} • {getShutterLabel(current.shutter * 2)}
              </p>
            </button>

            {/* Wider aperture */}
            <button
              onClick={() => {
                const idx = APERTURE_VALUES.indexOf(findNearestValue(current.aperture, APERTURE_VALUES));
                if (idx > 0) setCurrent({...current, aperture: APERTURE_VALUES[idx-1], shutter: current.shutter / 2});
              }}
              disabled={current.aperture <= 1.4}
              className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-left disabled:opacity-50"
            >
              <p className="font-semibold text-purple-400">🔵 Wider Aperture (More Bokeh)</p>
              <p className="text-sm font-mono">
                ISO {current.iso} • f/{APERTURE_VALUES[Math.max(0, APERTURE_VALUES.indexOf(findNearestValue(current.aperture, APERTURE_VALUES)) - 1)]} • {getShutterLabel(current.shutter / 2)}
              </p>
            </button>

            {/* Narrower aperture */}
            <button
              onClick={() => {
                const idx = APERTURE_VALUES.indexOf(findNearestValue(current.aperture, APERTURE_VALUES));
                if (idx < APERTURE_VALUES.length - 1) setCurrent({...current, aperture: APERTURE_VALUES[idx+1], shutter: current.shutter * 2});
              }}
              disabled={current.aperture >= 22}
              className="bg-gray-700 hover:bg-gray-600 rounded-lg p-4 text-left disabled:opacity-50"
            >
              <p className="font-semibold text-amber-400">🟠 Narrower Aperture (More DOF)</p>
              <p className="text-sm font-mono">
                ISO {current.iso} • f/{APERTURE_VALUES[Math.min(APERTURE_VALUES.length - 1, APERTURE_VALUES.indexOf(findNearestValue(current.aperture, APERTURE_VALUES)) + 1)]} • {getShutterLabel(current.shutter * 2)}
              </p>
            </button>
          </div>
        </div>

        {/* Common Scenarios */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">💡 Typical Lighting Scenarios</h2>
          <div className="space-y-2">
            {SCENARIOS.map((scenario, i) => (
              <div 
                key={i} 
                className={`flex items-center justify-between p-3 rounded-lg ${
                  Math.abs(currentEV - scenario.ev) < 1 ? 'bg-green-900/30 border border-green-800' : 'bg-gray-700'
                }`}
              >
                <div>
                  <p className="font-medium">{scenario.name}</p>
                  <p className="text-sm text-gray-400">{scenario.tip}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono">EV {scenario.ev}</p>
                  {Math.abs(currentEV - scenario.ev) < 1 && (
                    <p className="text-xs text-green-400">≈ Current</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">📷 Canon 550D Tips</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• Max sync speed: 1/200s with flash</li>
              <li>• Usable ISO: 100-1600 (3200 in pinch)</li>
              <li>• Use ISO 100-400 for cleanest images</li>
              <li>• Minimum shutter for stable shots: 1/{Math.round(50 * 1.6)}s</li>
            </ul>
          </div>
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-semibold mb-3">⚡ Quick Rules</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• Double ISO = half the shutter speed</li>
              <li>• Open 1 stop aperture = half shutter</li>
              <li>• Sunny 16: f/16, ISO 100, 1/100</li>
              <li>• Minimum shutter = 1/focal length</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
