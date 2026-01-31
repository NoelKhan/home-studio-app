'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GoogleDrivePage() {
  const features = [
    { feature: 'Drive for Desktop', use: 'Sync to computer' },
    { feature: 'Shared Drives', use: 'Team storage' },
    { feature: 'Google Photos', use: 'Photo backup' },
    { feature: 'Share Links', use: 'Client delivery' },
    { feature: 'Version History', use: 'File recovery' }
  ];

  const plans = [
    { plan: 'Free', storage: '15 GB', price: '$0' },
    { plan: 'Basic', storage: '100 GB', price: '$1.99/mo' },
    { plan: 'Standard', storage: '200 GB', price: '$2.99/mo' },
    { plan: 'Premium', storage: '2 TB', price: '$9.99/mo' }
  ];

  const tips = [
    'Use Drive for Desktop for sync',
    'Create folder structure in cloud',
    'Share view-only for proofing',
    'Download link for delivery',
    'Google Photos compresses free tier',
    'Workspace for business features',
    'Enable 2-step verification',
    'Organize with starred items'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Google Drive</h1>
        <p className="text-gray-400 mb-8">Google cloud storage workflow</p>

        <h2 className="text-2xl font-bold mb-4">💰 Storage Plans</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {plans.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-green-400">{p.plan}</h3>
              <p className="text-lg text-cyan-400">{p.storage}</p>
              <p className="text-sm text-gray-400">{p.price}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✨ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Google Drive Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}