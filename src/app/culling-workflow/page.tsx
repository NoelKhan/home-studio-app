'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CullingWorkflowPage() {
  const methods = [
    { method: 'Star ratings', use: '1-5 star system' },
    { method: 'Color labels', use: 'Category coding' },
    { method: 'Pick/reject flags', use: 'Binary selection' },
    { method: 'Comparison view', use: 'Similar shots' }
  ];

  const tools = [
    { tool: 'Photo Mechanic', speed: 'Fastest culling' },
    { tool: 'Lightroom', speed: 'Integrated workflow' },
    { tool: 'Aftershoot AI', speed: 'AI-assisted' },
    { tool: 'FastRawViewer', speed: 'Quick RAW preview' }
  ];

  const tips = [
    'Multiple quick passes',
    'Technical check first',
    'Emotional impact second',
    'Don\'t overthink',
    'Delete boldly',
    'Keep backup of all',
    'Trust your gut',
    'Time limit helps'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Culling Workflow</h1>
        <p className="text-gray-400 mb-8">Select your best shots</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📊 Rating Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{m.method}</span>
                <span className="text-gray-400">{m.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🛠️ Culling Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{t.tool}</span>
                <span className="text-gray-400">{t.speed}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Culling Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}