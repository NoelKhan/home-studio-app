'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BatchProcessingPage() {
  const batchTools = [
    { tool: 'Lightroom Sync', type: 'Built-in', speed: 'Fast', best: 'Similar exposure shots' },
    { tool: 'Lightroom Paste', type: 'Built-in', speed: 'Fast', best: 'Selective sync' },
    { tool: 'Auto Sync', type: 'Built-in', speed: 'Real-time', best: 'Live adjustment' },
    { tool: 'Photo Mechanic', type: 'External', speed: 'Fastest', best: 'Culling + metadata' },
    { tool: 'DxO PhotoLab', type: 'External', speed: 'Medium', best: 'Auto corrections' },
    { tool: 'Photoshop Actions', type: 'External', speed: 'Varies', best: 'Complex edits' }
  ];

  const lightroomSync = [
    { method: 'Copy/Paste Settings', how: 'Ctrl/Cmd+Shift+C then V', use: 'Selective sync' },
    { method: 'Sync Button', how: 'Select multiple, click Sync', use: 'Batch with dialog' },
    { method: 'Auto Sync', how: 'Toggle Auto Sync on', use: 'Live across selection' },
    { method: 'Previous Button', how: 'Applies last image settings', use: 'Sequential editing' },
    { method: 'Presets', how: 'Apply to selected on import', use: 'Automatic base edit' }
  ];

  const whatToSync = [
    { setting: 'White Balance', sync: 'Similar lighting only' },
    { setting: 'Tone', sync: 'Similar exposure/lighting' },
    { setting: 'Color/HSL', sync: 'Usually yes for style' },
    { setting: 'Sharpening', sync: 'Yes, if similar subjects' },
    { setting: 'Lens Corrections', sync: 'Yes, same lens' },
    { setting: 'Local Adjustments', sync: 'Rarely, position-specific' },
    { setting: 'Crop', sync: 'No, each is unique' },
    { setting: 'Spot Removal', sync: 'No, position-specific' }
  ];

  const exportBatching = [
    { step: 1, action: 'Select all images to export' },
    { step: 2, action: 'File > Export (or Ctrl/Cmd+Shift+E)' },
    { step: 3, action: 'Choose export preset or settings' },
    { step: 4, action: 'Set destination folder' },
    { step: 5, action: 'Configure file naming' },
    { step: 6, action: 'Click Export' },
    { step: 7, action: 'Monitor progress bar' }
  ];

  const speedTips = [
    'Use Smart Previews for faster editing',
    'Work on SSD, not external HDD',
    'Increase Lightroom cache size',
    'Close other applications',
    'Use 1:1 previews for sharpness check',
    'Build Standard previews on import',
    'Keep catalog on SSD',
    'Use GPU acceleration if supported'
  ];

  const workflowTips = [
    'Sort by capture time first',
    'Flag picks during first pass',
    'Apply presets on import',
    'Edit one, sync to similar',
    'Use virtual copies for variations',
    'Create collections for batches',
    'Export in background',
    'Use export presets'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Batch Processing Guide</h1>
        <p className="text-gray-400 mb-8">Edit many images efficiently</p>

        <h2 className="text-2xl font-bold mb-4">🛠️ Batch Tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {batchTools.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{t.tool}</h3>
              <p className="text-sm text-yellow-400">{t.type} - {t.speed}</p>
              <p className="text-xs text-gray-400">Best: {t.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🔄 Lightroom Sync Methods</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {lightroomSync.map((l, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold text-purple-400 w-36">{l.method}</div>
              <div className="text-green-400 w-56 text-sm">{l.how}</div>
              <div className="text-gray-400 text-sm flex-1">{l.use}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">✅ What to Sync</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {whatToSync.map((w, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{w.setting}</h3>
              <p className="text-sm text-gray-400">{w.sync}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📤 Export Workflow</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {exportBatching.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-3 flex-1 min-w-[140px]">
              <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center font-bold text-xs mb-2">{s.step}</div>
              <p className="text-xs">{s.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🚀 Speed Tips</h2>
            {speedTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Workflow Tips</h2>
            {workflowTips.map((w, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{w}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}