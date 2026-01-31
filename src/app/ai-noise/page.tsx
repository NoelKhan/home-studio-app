'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiNoisePage() {
  const tools = [
    { tool: 'Topaz DeNoise AI', quality: 'Industry leader' },
    { tool: 'DxO PureRAW', quality: 'Excellent detail' },
    { tool: 'Lightroom AI', quality: 'Good, integrated' },
    { tool: 'ON1 NoNoise AI', quality: 'Very capable' }
  ];

  const when = [
    { situation: 'High ISO shots', benefit: 'Recover quality' },
    { situation: 'Low light', benefit: 'Clean images' },
    { situation: 'Older cameras', benefit: 'Better output' },
    { situation: 'Cropped images', benefit: 'Reduce visible noise' }
  ];

  const tips = [
    'Process RAW for best results',
    'Don\'t over-denoise',
    'Preserve detail/texture',
    'Compare at 100%',
    'Use masking options',
    'Better than in-camera',
    'Check faces carefully',
    'Batch process efficiently'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎛️ AI Noise Reduction</h1>
        <p className="text-gray-400 mb-8">Clean high ISO images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-gray-400">{t.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 When to Use</h2>
            {when.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{w.situation}</span>
                <span className="text-gray-400">{w.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Noise Reduction Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}