'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SportsEditingPage() {
  const workflow = [
    { step: 'Cull', tool: 'Photo Mechanic, Lightroom' },
    { step: 'Rate best', tool: 'Stars, flags' },
    { step: 'Batch correct', tool: 'White balance, exposure' },
    { step: 'Individual edits', tool: 'Key frames' },
    { step: 'Export/deliver', tool: 'Client specs' }
  ];

  const adjustments = [
    { adjust: 'White balance', why: 'Fix venue colors' },
    { adjust: 'Exposure', why: 'Consistent brightness' },
    { adjust: 'Noise reduction', why: 'High ISO cleanup' },
    { adjust: 'Sharpening', why: 'Action clarity' },
    { adjust: 'Crop', why: 'Composition refine' }
  ];

  const tips = [
    'Photo Mechanic speeds culling',
    'Create venue presets',
    'Batch process similar',
    'Don\'t over-edit',
    'Deadline-driven workflow',
    'Backup immediately',
    'Color consistency',
    'Client expectations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Sports Editing</h1>
        <p className="text-gray-400 mb-8">Post-processing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{w.step}</span>
                <span className="text-gray-500">{w.tool}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Adjustments</h2>
            {adjustments.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.adjust}</span>
                <span className="text-gray-500">{a.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}