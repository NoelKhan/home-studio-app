'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EcommercePhotoPage() {
  const requirements = [
    { requirement: 'White Background', note: 'RGB 255,255,255 standard' },
    { requirement: 'Consistent Framing', note: 'Same position in frame' },
    { requirement: 'Multiple Angles', note: 'Front, back, sides, detail' },
    { requirement: 'High Resolution', note: 'Min 2000px, ideally 3000px+' },
    { requirement: 'Color Accuracy', note: 'Calibrated workflow' }
  ];

  const workflow = [
    { step: '1', action: 'Set up consistent lighting' },
    { step: '2', action: 'Create template position' },
    { step: '3', action: 'Shoot all products same way' },
    { step: '4', action: 'Batch edit for consistency' },
    { step: '5', action: 'Export to platform specs' }
  ];

  const tips = [
    'Consistency beats perfection',
    'Create product photography SOP',
    'Use turntable for efficiency',
    'Name files systematically',
    'Create multiple size exports',
    'Include zoom-worthy details',
    'Consider 360° spin photos',
    'A/B test with lifestyle'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛒 E-commerce Photography</h1>
        <p className="text-gray-400 mb-8">Optimize for online sales</p>

        <h2 className="text-2xl font-bold mb-4">✅ Standard Requirements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {requirements.map((r, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{r.requirement}</h3>
              <p className="text-sm text-gray-400">{r.note}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Efficient Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-purple-400 font-bold">{w.step}</span>
                <span className="text-gray-300">{w.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 E-commerce Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}