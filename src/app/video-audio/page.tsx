'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoAudioPage() {
  const mics = [
    { type: 'Shotgun', use: 'On-camera, directional' },
    { type: 'Lavalier', use: 'Clip-on, dialogue' },
    { type: 'Boom', use: 'Overhead, film sets' },
    { type: 'Wireless', use: 'Freedom of movement' },
    { type: 'Handheld', use: 'Interviews, reporters' }
  ];

  const tips_audio = [
    { tip: 'Monitor with headphones', why: 'Hear what you record' },
    { tip: 'Record room tone', why: 'For editing' },
    { tip: 'Watch levels', why: 'Avoid clipping' },
    { tip: 'Get close', why: 'Better signal' },
    { tip: 'Reduce noise', why: 'Turn off AC, etc.' }
  ];

  const tips = [
    'Audio is half the video',
    'Always monitor audio',
    'External mic essential',
    'Record backup audio',
    'Watch your levels',
    'Get mic close to source',
    'Reduce background noise',
    'Record room tone'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎤 Video Audio</h1>
        <p className="text-gray-400 mb-8">Sound for video</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🎙️ Microphone Types</h2>
            {mics.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{m.type}</span>
                <span className="text-gray-500">{m.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔧 Recording Tips</h2>
            {tips_audio.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tip}</span>
                <span className="text-gray-500">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Audio Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}