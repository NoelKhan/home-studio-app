'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BatchEditingPage() {
  const tools = [
    { tool: 'Lightroom Sync', use: 'Sync settings across selection' },
    { tool: 'Lightroom Presets', use: 'Apply consistent look' },
    { tool: 'Capture One Styles', use: 'Layer-based presets' },
    { tool: 'Photoshop Actions', use: 'Multi-step automation' },
    { tool: 'Image Processor', use: 'Bulk resize/convert' }
  ];

  const workflow = [
    { step: '1', action: 'Import and organize by shoot' },
    { step: '2', action: 'Edit one "hero" image fully' },
    { step: '3', action: 'Sync settings to similar images' },
    { step: '4', action: 'Fine-tune individual variations' },
    { step: '5', action: 'Export with consistent naming' }
  ];

  const tips = [
    'Edit one image perfectly first',
    'Sync only relevant settings',
    'Group similar lighting together',
    'Create session-specific presets',
    'Use keyboard shortcuts',
    'Review at 100% selectively',
    'Export in batches overnight',
    'Document your presets'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Batch Editing</h1>
        <p className="text-gray-400 mb-8">Edit efficiently at scale</p>

        <h2 className="text-2xl font-bold mb-4">🛠️ Batch Tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {tools.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{t.tool}</h3>
              <p className="text-sm text-gray-400">{t.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Efficient Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-blue-400 font-bold">{w.step}</span>
                <span className="text-gray-300">{w.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Batch Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}