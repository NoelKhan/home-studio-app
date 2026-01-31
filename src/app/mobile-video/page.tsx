'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MobileVideoPage() {
  const settings = [
    { setting: '4K 30fps', use: 'Best quality standard' },
    { setting: '4K 60fps', use: 'Smooth action' },
    { setting: '1080p 60fps', use: 'Balance quality/size' },
    { setting: '720p 240fps', use: 'Slow motion' },
    { setting: 'Cinematic mode', use: 'Depth of field' }
  ];

  const techniques = [
    { tech: 'Stabilization', tip: 'Use gimbal or steady' },
    { tech: 'Horizontal', tip: 'Professional look' },
    { tech: 'Lighting', tip: 'Face light source' },
    { tech: 'Audio', tip: 'External mic helps' },
    { tech: 'B-roll', tip: 'Variety of shots' }
  ];

  const tips = [
    'Shoot horizontal',
    'Use a gimbal',
    'Good lighting essential',
    'Monitor audio',
    'Stabilize your shots',
    'Record in 4K',
    'Multiple angles',
    'Plan your shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Mobile Video</h1>
        <p className="text-gray-400 mb-8">Phone videography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.setting}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.tech}</span>
                <span className="text-gray-500">{t.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Video Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}