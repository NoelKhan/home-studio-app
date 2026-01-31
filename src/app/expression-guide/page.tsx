'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExpressionGuidePage() {
  const expressions = [
    { expression: 'Genuine Smile', trigger: 'Share a joke or memory' },
    { expression: 'Soft Smile', trigger: 'Think of something peaceful' },
    { expression: 'Contemplative', trigger: 'Reflect on a question' },
    { expression: 'Confident', trigger: 'Power pose, deep breath' },
    { expression: 'Relaxed', trigger: 'Exhale and soften' },
    { expression: 'Playful', trigger: 'Movement, interaction' }
  ];

  const eyeTips = [
    { tip: 'Squinch', effect: 'Adds confidence to eyes' },
    { tip: 'Look away then back', effect: 'Natural catch light' },
    { tip: 'Focus past camera', effect: 'Thoughtful gaze' },
    { tip: 'Slow blink', effect: 'Relaxed, natural' }
  ];

  const tips = [
    'Warm up with conversation',
    'Share prompts not demands',
    'Capture between poses',
    'Use music to set mood',
    'Ask about happy memories',
    'Give something to interact with',
    'Movement reveals expression',
    'Shoot in bursts for variety'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">😊 Expression Guide</h1>
        <p className="text-gray-400 mb-8">Elicit authentic expressions</p>

        <h2 className="text-2xl font-bold mb-4">🎭 Expression Triggers</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {expressions.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{e.expression}</h3>
              <p className="text-sm text-gray-400">{e.trigger}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">👁️ Eye Direction</h2>
            {eyeTips.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{e.tip}</span>
                <span className="text-gray-400">{e.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Expression Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}