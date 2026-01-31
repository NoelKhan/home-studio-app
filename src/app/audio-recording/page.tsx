'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AudioRecordingPage() {
  const mics = [
    { type: 'Shotgun mic', use: 'Directional, on-camera', examples: 'Rode VideoMic Pro' },
    { type: 'Lavalier/lapel', use: 'Interview, hidden', examples: 'Rode Wireless GO' },
    { type: 'Handheld', use: 'Interviews, reporting', examples: 'Shure SM58' },
    { type: 'Boom + shotgun', use: 'Film production', examples: 'Sennheiser MKH 416' }
  ];

  const recorders = [
    { recorder: 'Zoom H1n', channels: '2', price: '$100', use: 'Budget backup' },
    { recorder: 'Zoom H5', channels: '4', price: '$280', use: 'Versatile, XLR' },
    { recorder: 'Zoom F3', channels: '2', price: '$350', use: 'Pro 32-bit float' },
    { recorder: 'Zoom F6', channels: '6', price: '$650', use: 'Pro multi-track' }
  ];

  const tips = [
    'Audio > video priority',
    'Get mic close to source',
    'Monitor with headphones',
    'Record backup audio',
    '-12dB peak level',
    'Room tone for edits',
    'Wind protection outdoors',
    'Sync with clap/slate'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎤 Audio Recording</h1>
        <p className="text-gray-400 mb-8">Sound for video</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🎙️ Microphones</h2>
            {mics.map((m, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-green-400">{m.type}</div>
                <div className="text-gray-500">{m.use} • {m.examples}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📼 Recorders</h2>
            {recorders.map((r, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-emerald-400">{r.recorder}</div>
                <div className="text-gray-500">{r.channels}ch • {r.price} • {r.use}</div>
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