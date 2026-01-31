'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function MeteringPage() {
  const [selectedMode, setSelectedMode] = useState('evaluative');

  const meteringModes = [
    { id: 'evaluative', name: 'Evaluative Metering', icon: '⬡', coverage: '100% of frame divided into zones', description: 'Camera analyzes entire frame, biased toward AF point', bestFor: ['General shooting', 'Landscapes', 'Groups', 'Events'], watchOut: ['Backlit subjects', 'Very bright/dark backgrounds'], tips: ['Default mode - works 80% of time', 'Links to active AF point', 'Good for changing scenes'], evComp: '+0 to +1 for backlit' },
    { id: 'partial', name: 'Partial Metering', icon: '◎', coverage: '9% center of frame', description: 'Meters from center circle only', bestFor: ['Backlit subjects', 'Stage/spotlight', 'Subject against bright sky'], watchOut: ['Subject not in center', 'Moving subjects'], tips: ['Great for backlit portraits', 'Meter on face, lock, recompose'], evComp: '+0.5 to +1' },
    { id: 'spot', name: 'Spot Metering', icon: '•', coverage: '3.5% center of frame', description: 'Meters from tiny center spot only', bestFor: ['High contrast scenes', 'Moon', 'Bird in sky', 'Stage performers'], watchOut: ['Small target area', 'Requires experience'], tips: ['Most precise but tricky', 'Meter on mid-tones', 'Perfect for extreme lighting'], evComp: 'Depends on target' },
    { id: 'center-weighted', name: 'Center-Weighted', icon: '◉', coverage: 'Whole frame, biased to center', description: 'Traditional metering, prioritizes center', bestFor: ['Portraits', 'Centered subjects'], watchOut: ['Off-center subjects'], tips: ['Classic portrait metering', 'Predictable results'], evComp: '+/-0 for most' }
  ];

  const current = meteringModes.find(m => m.id === selectedMode);
  const scenarios = [
    { scene: 'Bright snow/beach', problem: 'Underexposure', solution: '+1 to +2 EV', metering: 'Evaluative' },
    { scene: 'Backlit portrait', problem: 'Dark face', solution: '+1.5 to +2 EV', metering: 'Partial' },
    { scene: 'Sunset silhouette', problem: 'Too bright', solution: '-1 to -2 EV', metering: 'Evaluative' },
    { scene: 'Spotlight on stage', problem: 'Blown highlights', solution: 'Spot on performer', metering: 'Spot' },
    { scene: 'Dark cat on sofa', problem: 'Overexposure', solution: '-1 EV', metering: 'Evaluative' },
    { scene: 'White product on white', problem: 'Gray white', solution: '+1.5 EV', metering: 'Evaluative' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Metering Modes Guide</h1>
        <p className="text-gray-400 mb-8">Understand how your Canon 550D measures light</p>
        <div className="flex flex-wrap gap-3 mb-8">
          {meteringModes.map(mode => (
            <button key={mode.id} onClick={() => setSelectedMode(mode.id)} className={`px-5 py-4 rounded-lg flex items-center gap-3 ${selectedMode === mode.id ? 'bg-orange-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <span className="text-3xl font-mono">{mode.icon}</span><span className="font-bold">{mode.name}</span>
            </button>
          ))}
        </div>
        {current && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-6xl font-mono">{current.icon}</span>
              <div><h2 className="text-2xl font-bold">{current.name}</h2><p className="text-yellow-400">{current.coverage}</p><p className="text-gray-400">{current.description}</p></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              <div className="bg-green-900/30 rounded-lg p-4"><h3 className="font-bold text-green-400 mb-2">Best For</h3><ul className="text-sm space-y-1">{current.bestFor.map((item, i) => (<li key={i}>✓ {item}</li>))}</ul></div>
              <div className="bg-red-900/30 rounded-lg p-4"><h3 className="font-bold text-red-400 mb-2">Watch Out</h3><ul className="text-sm space-y-1">{current.watchOut.map((item, i) => (<li key={i}>⚠️ {item}</li>))}</ul></div>
              <div className="bg-blue-900/30 rounded-lg p-4"><h3 className="font-bold text-blue-400 mb-2">Tips</h3><ul className="text-sm space-y-1">{current.tips.map((tip, i) => (<li key={i}>💡 {tip}</li>))}</ul></div>
              <div className="bg-yellow-900/30 rounded-lg p-4"><h3 className="font-bold text-yellow-400 mb-2">Typical EV Comp</h3><p className="text-lg">{current.evComp}</p></div>
            </div>
          </div>
        )}
        <h2 className="text-2xl font-bold mb-4">Common Exposure Scenarios</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {scenarios.map((s, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-4">
              <h3 className="font-bold mb-2">{s.scene}</h3>
              <div className="text-sm space-y-1"><p><span className="text-red-400">Problem:</span> {s.problem}</p><p><span className="text-green-400">Solution:</span> {s.solution}</p><p><span className="text-blue-400">Metering:</span> {s.metering}</p></div>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-orange-900/30 to-red-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Canon 550D: Change Metering Mode</h2>
          <ol className="space-y-2"><li>1. Press the Q button (Quick Control)</li><li>2. Navigate to metering icon (top right area)</li><li>3. Use dial to change modes</li><li>4. Or: Menu → Camera Settings → Metering Mode</li></ol>
        </div>
      </main>
    </div>
  );
}
