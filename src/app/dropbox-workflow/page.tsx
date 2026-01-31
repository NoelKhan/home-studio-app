'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DropboxWorkflowPage() {
  const features = [
    { feature: 'Selective Sync', use: 'Choose what syncs locally' },
    { feature: 'Smart Sync', use: 'Online-only files' },
    { feature: 'Shared Folders', use: 'Client collaboration' },
    { feature: 'File Requests', use: 'Collect files from clients' },
    { feature: 'Transfer', use: 'Large file delivery' }
  ];

  const workflow = [
    { step: '1', action: 'Create project folder' },
    { step: '2', action: 'Sync edited files' },
    { step: '3', action: 'Share folder with client' },
    { step: '4', action: 'Client downloads/comments' },
    { step: '5', action: 'Archive after delivery' }
  ];

  const tips = [
    'Use selective sync for large archives',
    'Smart Sync saves local space',
    'Set folder permissions carefully',
    'Use Transfer for large deliveries',
    'Create standard folder structure',
    'Don\'t sync RAW files (too large)',
    'Use 2FA for security',
    'Monitor sync status'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Dropbox Workflow</h1>
        <p className="text-gray-400 mb-8">Cloud sync for photographers</p>

        <h2 className="text-2xl font-bold mb-4">✨ Key Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {features.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{f.feature}</h3>
              <p className="text-sm text-gray-400">{f.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Delivery Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-blue-400 font-bold">{w.step}</span>
                <span className="text-gray-300">{w.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Dropbox Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}