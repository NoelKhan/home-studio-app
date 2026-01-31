'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialMediaReadyPage() {
  const platforms = [
    { platform: 'Instagram feed', ratio: '1:1 or 4:5', size: '1080px' },
    { platform: 'Instagram story', ratio: '9:16', size: '1080x1920' },
    { platform: 'TikTok', ratio: '9:16', size: '1080x1920' },
    { platform: 'Facebook', ratio: '1:1', size: '1200px' },
    { platform: 'Twitter/X', ratio: '16:9', size: '1200x675' }
  ];

  const optimization = [
    { task: 'Crop to ratio', why: 'Platform fit' },
    { task: 'Color pop', why: 'Stand out in feed' },
    { task: 'Text space', why: 'Room for captions' },
    { task: 'File size', why: 'Fast loading' },
    { task: 'JPEG quality', why: 'Balance size/quality' }
  ];

  const tips = [
    'Know platform sizes',
    'Crop for each platform',
    'Vibrant colors work',
    'Add contrast for feeds',
    'Save at high quality',
    'Use platform presets',
    'Leave caption space',
    'Test before posting'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📤 Social Media Ready</h1>
        <p className="text-gray-400 mb-8">Optimize for platforms</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📐 Platform Specs</h2>
            {platforms.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{p.platform}</div>
                <div className="text-gray-500">{p.ratio} • {p.size}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🔧 Optimization</h2>
            {optimization.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{o.task}</span>
                <span className="text-gray-500">{o.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Social Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}