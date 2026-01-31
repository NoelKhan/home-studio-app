'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ArchiveStrategyPage() {
  const retention = [
    { type: 'Client Work', keep: 'Forever (or per contract)' },
    { type: 'Personal/Art', keep: 'Forever' },
    { type: 'RAW Files', keep: '2-5 years minimum' },
    { type: 'Test Shots', keep: 'Delete after review' },
    { type: 'Rejects', keep: 'Delete after final delivery' }
  ];

  const methods = [
    { method: '3-2-1 Rule', desc: '3 copies, 2 media types, 1 offsite' },
    { method: 'RAID', desc: 'Redundant drive array' },
    { method: 'NAS', desc: 'Network attached storage' },
    { method: 'Cloud Sync', desc: 'Automatic offsite backup' },
    { method: 'Tape/Optical', desc: 'Long-term cold storage' }
  ];

  const tips = [
    'Follow the 3-2-1 backup rule',
    'Verify backups regularly',
    'Keep offsite copy',
    'Document your system',
    'Test restoration process',
    'Use checksums for verification',
    'Schedule regular archives',
    'Consider climate-controlled storage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗄️ Archive Strategy</h1>
        <p className="text-gray-400 mb-8">Long-term photo preservation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⏱️ Retention Guidelines</h2>
            {retention.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{r.type}</span>
                <span className="text-gray-400">{r.keep}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💾 Archive Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{m.method}</span>
                <p className="text-xs text-gray-400">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Archive Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}