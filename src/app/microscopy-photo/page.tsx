'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MicroscopyPhotoPage() {
  const types = [
    { type: 'Optical/light', mag: '1x-1000x', use: 'General biology' },
    { type: 'Fluorescence', mag: '1x-1000x', use: 'Tagged molecules' },
    { type: 'Confocal', mag: '1x-1000x', use: '3D sections' },
    { type: 'SEM', mag: '10x-500,000x', use: 'Surface detail' },
    { type: 'TEM', mag: '50x-50M', use: 'Internal structure' }
  ];

  const challenges = [
    { challenge: 'Vibration', solution: 'Isolation tables' },
    { challenge: 'Focus depth', solution: 'Stacking software' },
    { challenge: 'Lighting', solution: 'Köhler illumination' },
    { challenge: 'Sample prep', solution: 'Proper techniques' },
    { challenge: 'Color balance', solution: 'White balance calibration' }
  ];

  const tips = [
    'Clean optics essential',
    'Focus stacking',
    'Proper sample prep',
    'Consistent exposure',
    'Calibrate magnification',
    'Document settings',
    'Avoid vibration',
    'Post-processing stack'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔬 Microscopy Photography</h1>
        <p className="text-gray-400 mb-8">The micro world</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔬 Microscope Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-purple-400">{t.type}: {t.mag}</div>
                <div className="text-gray-500">{t.use}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Microscopy Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}