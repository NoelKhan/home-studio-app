'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoBasicsPage() {
  const concepts = [
    { concept: 'Frame rate', explain: '24fps cinematic, 30fps standard, 60fps smooth' },
    { concept: 'Resolution', explain: '1080p HD, 4K standard, 8K future' },
    { concept: 'Bitrate', explain: 'Higher = more detail, bigger files' },
    { concept: 'Codec', explain: 'H.264 compatible, H.265 efficient, ProRes quality' },
    { concept: '180° rule', explain: 'Shutter = 2x frame rate for natural motion' }
  ];

  const settings = [
    { setting: 'Cinematic', fps: '24', shutter: '1/50', look: 'Film-like motion blur' },
    { setting: 'Standard', fps: '30', shutter: '1/60', look: 'Broadcast, web' },
    { setting: 'Smooth/slow-mo', fps: '60', shutter: '1/120', look: 'Action, half-speed' },
    { setting: 'Extreme slow', fps: '120+', shutter: '1/250', look: 'Dramatic slow-mo' }
  ];

  const tips = [
    'Use manual settings',
    'Lock white balance',
    'Expose for highlights',
    'Use flat/log profile',
    'Monitor audio levels',
    'Shoot more than needed',
    'B-roll is essential',
    'Stabilization matters'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Video Basics</h1>
        <p className="text-gray-400 mb-8">Photography to videography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📚 Key Concepts</h2>
            {concepts.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-red-400">{c.concept}</div>
                <div className="text-gray-500">{c.explain}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">⚙️ Common Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-rose-400">{s.setting}: {s.fps}fps @ {s.shutter}</div>
                <div className="text-gray-500">{s.look}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Video Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}