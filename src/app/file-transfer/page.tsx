'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FileTransferPage() {
  const methods = [
    { method: 'USB Cable', speed: 'Fast', best: 'Local transfer' },
    { method: 'Cloud Sync', speed: 'Variable', best: 'Automatic backup' },
    { method: 'Network Share', speed: 'Fast on LAN', best: 'Studio/office' },
    { method: 'External Drive', speed: 'Fast', best: 'Large files' },
    { method: 'FTP/SFTP', speed: 'Variable', best: 'Client delivery' }
  ];

  const speeds = [
    { interface: 'USB 2.0', max: '480 Mbps', time: '~30min for 100GB' },
    { interface: 'USB 3.0', max: '5 Gbps', time: '~3min for 100GB' },
    { interface: 'USB 3.2 Gen 2', max: '10 Gbps', time: '~1.5min for 100GB' },
    { interface: 'Thunderbolt 3/4', max: '40 Gbps', time: '~30sec for 100GB' }
  ];

  const tips = [
    'Use fastest interface available',
    'Avoid transferring over WiFi for large files',
    'Use copy software with verification',
    'Don\'t interrupt transfers',
    'Verify files after copy',
    'Format cards after confirmed backup',
    'Keep transfer cables quality',
    'Consider dedicated transfer station'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📤 File Transfer</h1>
        <p className="text-gray-400 mb-8">Move files efficiently</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Transfer Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{m.method}</span>
                <p className="text-xs text-gray-400">{m.speed} | Best: {m.best}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚡ Interface Speeds</h2>
            {speeds.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{s.interface}</span>
                <p className="text-xs text-gray-400">{s.max} | {s.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Transfer Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}