'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoSettingsPage() {
  const resolutions = [
    { res: '1080p (Full HD)', pixels: '1920×1080', use: 'Web, social, most uses' },
    { res: '4K (UHD)', pixels: '3840×2160', use: 'Standard pro, future-proof' },
    { res: '6K', pixels: '6144×3456', use: 'Crop/reframe flexibility' },
    { res: '8K', pixels: '7680×4320', use: 'Future-proof, heavy files' }
  ];

  const profiles = [
    { profile: 'Standard/Natural', use: 'Quick turnaround, no grade' },
    { profile: 'Flat/Neutral', use: 'Moderate grading flexibility' },
    { profile: 'Log (S-Log, C-Log)', use: 'Maximum dynamic range' },
    { profile: 'HLG/HDR', use: 'HDR delivery' },
    { profile: 'RAW', use: 'Maximum quality, huge files' }
  ];

  const tips = [
    'Match project requirements',
    '4K = reframe in 1080 timeline',
    'Higher bitrate = better',
    'Log needs color grading',
    'Test settings before shoot',
    'All-I vs Long GOP codecs',
    'Check card write speeds',
    'Don\'t oversample storage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚙️ Video Settings</h1>
        <p className="text-gray-400 mb-8">Resolution, codecs, profiles</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📺 Resolutions</h2>
            {resolutions.map((r, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{r.res}</div>
                <div className="text-gray-500">{r.pixels} • {r.use}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🎨 Color Profiles</h2>
            {profiles.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-indigo-400">{p.profile}</div>
                <div className="text-gray-500">{p.use}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Settings Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}