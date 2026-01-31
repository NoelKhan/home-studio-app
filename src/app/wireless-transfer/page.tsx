'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WirelessTransferPage() {
  const methods = [
    { method: 'Built-in WiFi', speed: 'Slow', setup: 'Camera app' },
    { method: 'WiFi Adapter', speed: 'Moderate', setup: 'External device' },
    { method: 'FTP over WiFi', speed: 'Fast', setup: 'Camera + router' },
    { method: 'Tether Tools Air', speed: 'Fast', setup: 'Dedicated system' },
    { method: 'CamRanger', speed: 'Good', setup: 'External device' }
  ];

  const cameraApps = [
    { brand: 'Canon', app: 'Camera Connect' },
    { brand: 'Nikon', app: 'SnapBridge' },
    { brand: 'Sony', app: 'Imaging Edge Mobile' },
    { brand: 'Fuji', app: 'FUJIFILM Camera Remote' },
    { brand: 'Panasonic', app: 'Panasonic Image App' }
  ];

  const tips = [
    'WiFi drains battery faster',
    'Built-in WiFi is slow for RAW',
    'FTP fastest for pros',
    'Use for quick sharing only',
    'Dedicated devices more reliable',
    'Consider cellular backup',
    'Test workflow before shoots',
    'Wired is still faster'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📡 Wireless Transfer</h1>
        <p className="text-gray-400 mb-8">Cable-free file transfer options</p>

        <h2 className="text-2xl font-bold mb-4">📶 Transfer Methods</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {methods.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{m.method}</h3>
              <p className="text-sm text-gray-400">Speed: {m.speed}</p>
              <p className="text-xs text-purple-400">{m.setup}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📱 Camera Apps</h2>
            {cameraApps.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.brand}</span>
                <span className="text-gray-400">{c.app}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Wireless Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}