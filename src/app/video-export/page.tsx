'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoExportPage() {
  const platforms = [
    { platform: 'YouTube', res: '4K/1080p', codec: 'H.264', bitrate: '35-68 Mbps' },
    { platform: 'Instagram', res: '1080x1080/1920x1080', codec: 'H.264', bitrate: '3.5-5 Mbps' },
    { platform: 'TikTok', res: '1080x1920', codec: 'H.264', bitrate: '5-10 Mbps' },
    { platform: 'Vimeo', res: '4K/1080p', codec: 'H.264/H.265', bitrate: '20-40 Mbps' },
    { platform: 'Archive', res: 'Original', codec: 'ProRes/DNxHD', bitrate: 'High' }
  ];

  const settings = [
    { setting: 'Codec', recommend: 'H.264 (compatible), H.265 (efficient)' },
    { setting: 'Container', recommend: 'MP4 (universal), MOV (Apple)' },
    { setting: 'Frame rate', recommend: 'Match source' },
    { setting: 'Audio', recommend: 'AAC, 320kbps stereo' },
    { setting: 'Bitrate', recommend: 'VBR, quality > file size' }
  ];

  const tips = [
    'Export presets save time',
    'Match export to platform',
    'Two-pass = better quality',
    'Keep master high quality',
    'Check file before upload',
    'Archive source project',
    'Add metadata/tags',
    'Test on target device'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📤 Video Export</h1>
        <p className="text-gray-400 mb-8">Render and deliver</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🌐 Platform Settings</h2>
            {platforms.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{p.platform}</div>
                <div className="text-gray-500">{p.res} • {p.codec} • {p.bitrate}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚙️ Recommendations</h2>
            {settings.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-indigo-400">{s.setting}</div>
                <div className="text-gray-500">{s.recommend}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Export Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}