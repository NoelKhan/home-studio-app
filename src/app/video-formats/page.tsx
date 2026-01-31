'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoFormatsPage() {
  const containers = [
    { format: 'MP4', description: 'Universal, web-friendly' },
    { format: 'MOV', description: 'Apple, professional' },
    { format: 'MKV', description: 'Versatile, open source' },
    { format: 'AVI', description: 'Legacy, Windows' },
    { format: 'WEBM', description: 'Web, VP9 codec' }
  ];

  const codecs = [
    { codec: 'H.264', pros: 'Universal', cons: 'Larger files' },
    { codec: 'H.265/HEVC', pros: 'Smaller, 4K', cons: 'Slower encode' },
    { codec: 'ProRes', pros: 'Quality, editing', cons: 'Huge files' },
    { codec: 'DNxHD', pros: 'Avid standard', cons: 'Windows/Avid' },
    { codec: 'VP9', pros: 'Web, open', cons: 'Limited support' }
  ];

  const tips = [
    'H.264 for delivery',
    'ProRes for editing',
    'H.265 for 4K archives',
    'MP4 most compatible',
    'MOV for Apple workflow',
    'Match camera codec',
    'Consider file size',
    'Test playback'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Video Formats</h1>
        <p className="text-gray-400 mb-8">Codecs and containers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📦 Containers</h2>
            {containers.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{c.format}</span>
                <span className="text-gray-500">{c.description}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎬 Codecs</h2>
            {codecs.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{c.codec}</div>
                <div className="text-gray-500">+ {c.pros} | - {c.cons}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Format Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}