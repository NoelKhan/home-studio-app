'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function BracketingPage() {
  const [stops, setStops] = useState(1);

  const bracketTypes = [
    { id: 'exposure', name: 'Exposure Bracketing (AEB)', icon: '📊', description: 'Take multiple shots at different exposures', use: 'HDR photography, high contrast scenes, insurance shots', settings: 'Set via menu or button + dial' },
    { id: 'manual', name: 'Manual Bracketing', icon: '✋', description: 'Manually change exposure between shots', use: 'Any time AEB is limited', settings: 'Adjust EV comp or settings manually' },
    { id: 'focus', name: 'Focus Bracketing', icon: '🔍', description: 'Shoot at different focus distances', use: 'Macro, landscapes for focus stacking', settings: 'Manual focus adjustment' },
    { id: 'wb', name: 'White Balance Bracketing', icon: '🌡️', description: 'Take shots with different WB settings', use: 'Mixed lighting, creative effects', settings: 'Set in WB menu' }
  ];

  const aebSequence = [
    { shot: 1, exposure: '0 EV', desc: 'Standard exposure' },
    { shot: 2, exposure: `-${stops} EV`, desc: 'Underexposed (shadows)' },
    { shot: 3, exposure: `+${stops} EV`, desc: 'Overexposed (highlights)' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Bracketing Guide</h1>
        <p className="text-gray-400 mb-8">Capture multiple exposures for HDR and safety</p>
        
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {bracketTypes.map(type => (
            <div key={type.id} className="bg-gray-800 rounded-lg p-5">
              <div className="flex items-center gap-3 mb-2"><span className="text-3xl">{type.icon}</span><h3 className="font-bold text-lg">{type.name}</h3></div>
              <p className="text-gray-400 text-sm mb-2">{type.description}</p>
              <p className="text-green-400 text-sm">Use: {type.use}</p>
              <p className="text-blue-400 text-sm">How: {type.settings}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">AEB Exposure Calculator</h2>
          <div className="flex items-center gap-4 mb-4">
            <label>Bracket Amount:</label>
            <select value={stops} onChange={(e) => setStops(Number(e.target.value))} className="bg-gray-700 px-4 py-2 rounded">
              <option value={0.5}>±0.5 stops</option>
              <option value={1}>±1 stop</option>
              <option value={2}>±2 stops</option>
              <option value={3}>±3 stops (manual)</option>
            </select>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {aebSequence.map(shot => (
              <div key={shot.shot} className={`rounded-lg p-4 text-center ${shot.exposure.includes('-') ? 'bg-blue-900/30' : shot.exposure.includes('+') ? 'bg-yellow-900/30' : 'bg-gray-700'}`}>
                <div className="text-2xl font-bold">{shot.exposure}</div>
                <div className="text-sm text-gray-400">Shot {shot.shot}</div>
                <div className="text-xs">{shot.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Canon 550D: Enable AEB</h2>
          <ol className="space-y-2">
            <li>1. Press Menu → Camera Settings Tab 2</li>
            <li>2. Select Expo.comp./AEB</li>
            <li>3. Rotate dial to set bracket amount (up to ±2 stops)</li>
            <li>4. Press SET to confirm</li>
            <li>5. Use Continuous drive mode for auto sequence</li>
          </ol>
          <p className="text-sm text-gray-400 mt-4">Tip: AEB resets after power off unless saved</p>
        </div>
      </main>
    </div>
  );
}
