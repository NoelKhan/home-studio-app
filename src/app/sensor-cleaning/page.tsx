'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SensorCleaningPage() {
  const cleaningMethods = [
    { method: 'Auto Sensor Cleaning', level: 'Basic', frequency: 'Automatic', icon: '🔄', steps: ['Enabled by default on power on/off', 'Shakes dust off sensor', 'No user action needed'], safe: true },
    { method: 'Manual Sensor Cleaning Mode', level: 'Intermediate', frequency: 'Monthly', icon: '👁️', steps: ['Menu → Setup → Sensor Cleaning', 'Select "Clean manually"', 'Mirror locks up', 'Use blower to blow dust out', 'Turn off camera to close'], safe: true },
    { method: 'Wet Cleaning (Swabs)', level: 'Advanced', frequency: 'As needed', icon: '💧', steps: ['Get sensor swabs matching APS-C size', 'Apply sensor cleaning fluid', 'Swipe across sensor once', 'Repeat with clean swab if needed'], safe: false },
    { method: 'Professional Cleaning', level: 'Expert', frequency: 'Yearly or severe dust', icon: '🔬', steps: ['Send to Canon service center', 'Or local camera repair shop', 'Full cleaning and inspection', 'Worth it for stubborn spots'], safe: true }
  ];

  const dustPrevention = [
    'Change lenses in clean environments',
    'Point camera down when changing lenses',
    'Keep body cap on when not using camera',
    'Store lenses rear-cap on',
    'Keep camera bag clean',
    'Use UV or clear filter on lenses'
  ];

  const dustTestSteps = [
    'Set aperture to f/16 or f/22',
    'Point at plain white wall or bright sky',
    'Slightly defocus',
    'Take photo',
    'Review at 100% zoom for dust spots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Sensor Cleaning Guide</h1>
        <p className="text-gray-400 mb-8">Keep your Canon 550D sensor spotless</p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {cleaningMethods.map((m, idx) => (
            <div key={idx} className={`rounded-lg p-5 ${m.safe ? 'bg-gray-800' : 'bg-red-900/20 border border-red-500/30'}`}>
              <div className="flex items-center gap-3 mb-3"><span className="text-3xl">{m.icon}</span><div><h3 className="font-bold text-lg">{m.method}</h3><span className={`text-xs px-2 py-1 rounded ${m.level === 'Basic' ? 'bg-green-600' : m.level === 'Intermediate' ? 'bg-yellow-600' : m.level === 'Advanced' ? 'bg-orange-600' : 'bg-red-600'}`}>{m.level}</span></div></div>
              <p className="text-sm text-gray-400 mb-2">Frequency: {m.frequency}</p>
              <ol className="text-sm space-y-1">{m.steps.map((step, i) => (<li key={i}>{i + 1}. {step}</li>))}</ol>
              {!m.safe && <p className="text-red-400 text-xs mt-2">⚠️ Risk of sensor damage - proceed with caution</p>}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">🔍 How to Test for Dust</h2>
            <ol className="space-y-2">{dustTestSteps.map((step, i) => (<li key={i}>{i + 1}. {step}</li>))}</ol>
            <p className="text-sm text-gray-400 mt-4">Dark spots = dust on sensor. Light spots with rings = dust on lens.</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">🛡️ Dust Prevention</h2>
            <ul className="space-y-2">{dustPrevention.map((tip, i) => (<li key={i}>✓ {tip}</li>))}</ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Canon 550D: Enable Manual Cleaning Mode</h2>
          <ol className="space-y-2">
            <li>1. Fully charge battery (required)</li>
            <li>2. Menu → Setup Tab (wrench icon)</li>
            <li>3. Select &quot;Sensor cleaning&quot;</li>
            <li>4. Select &quot;Clean manually&quot;</li>
            <li>5. Select &quot;OK&quot; - mirror will lock up</li>
            <li>6. Use rocket blower - never touch sensor!</li>
            <li>7. Turn off camera when done</li>
          </ol>
          <p className="text-red-400 text-sm mt-4">⚠️ Never use canned air - propellant can damage sensor</p>
        </div>
      </main>
    </div>
  );
}
