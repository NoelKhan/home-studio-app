'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BackupStrategyPage() {
  const rule321 = [
    { rule: '3', meaning: 'Three copies of your data', why: 'Redundancy' },
    { rule: '2', meaning: 'Two different media types', why: 'Media failure protection' },
    { rule: '1', meaning: 'One copy offsite/cloud', why: 'Disaster protection' }
  ];

  const backupTypes = [
    { type: 'Full Backup', desc: 'Complete copy of everything', pro: 'Simple restore', con: 'Slow, space heavy' },
    { type: 'Incremental', desc: 'Only changed files since last', pro: 'Fast, efficient', con: 'Complex restore' },
    { type: 'Differential', desc: 'Changed since last full', pro: 'Faster restore', con: 'Growing size' },
    { type: 'Mirror/Sync', desc: 'Exact copy, real-time', pro: 'Always current', con: 'Deletes sync too!' }
  ];

  const storageSolutions = [
    { solution: 'External HDD', cost: '$50-150', capacity: '2-8TB', speed: 'Slow', durability: 'Medium' },
    { solution: 'External SSD', cost: '$100-400', capacity: '1-4TB', speed: 'Fast', durability: 'High' },
    { solution: 'NAS', cost: '$200-1000+', capacity: '4TB-100TB+', speed: 'Network', durability: 'High (RAID)' },
    { solution: 'Cloud Storage', cost: '$10-30/mo', capacity: 'Unlimited', speed: 'Network', durability: 'Excellent' }
  ];

  const cloudOptions = [
    { service: 'Backblaze B2', cost: '$6/TB/mo', unlimited: 'No (per GB)', best: 'Affordable cloud' },
    { service: 'Google One', cost: '$10/mo 2TB', unlimited: 'No', best: 'Integration' },
    { service: 'Dropbox', cost: '$12-20/mo', unlimited: 'No (2-3TB)', best: 'Easy sync' },
    { service: 'Amazon Photos', cost: 'Free w/Prime', unlimited: 'Photos only', best: 'Prime members' },
    { service: 'iCloud', cost: '$10/mo 2TB', unlimited: 'No', best: 'Apple ecosystem' }
  ];

  const workflowSteps = [
    { step: 1, action: 'Import to working drive' },
    { step: 2, action: 'Backup RAWs immediately' },
    { step: 3, action: 'Edit and catalog' },
    { step: 4, action: 'Backup catalog regularly' },
    { step: 5, action: 'Archive completed projects' },
    { step: 6, action: 'Verify backups periodically' },
    { step: 7, action: 'Offsite/cloud sync' }
  ];

  const bestPractices = [
    'Never edit from backup drive',
    'Test restores periodically',
    'Label drives clearly',
    'Document your system',
    'Automate when possible',
    'Keep offsite backup current',
    'Include catalogs/software settings',
    'Encrypt sensitive data'
  ];

  const softwareOptions = [
    { software: 'Time Machine', platform: 'Mac', cost: 'Free', type: 'Full system' },
    { software: 'Carbon Copy Cloner', platform: 'Mac', cost: '$50', type: 'Clone/bootable' },
    { software: 'Backblaze', platform: 'Mac/Win', cost: '$7/mo', type: 'Cloud unlimited' },
    { software: 'Syncback', platform: 'Windows', cost: 'Free/Paid', type: 'Sync/backup' },
    { software: 'GoodSync', platform: 'Mac/Win', cost: '$30', type: 'Sync' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💾 Backup Strategy Guide</h1>
        <p className="text-gray-400 mb-8">Protect your irreplaceable photos</p>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">🔴 The 3-2-1 Rule</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {rule321.map((r, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-yellow-400">{r.rule}</div>
                <p className="text-white font-semibold">{r.meaning}</p>
                <p className="text-sm text-gray-300">{r.why}</p>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">📦 Backup Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {backupTypes.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{b.type}</h3>
              <p className="text-sm text-gray-400">{b.desc}</p>
              <p className="text-xs text-green-400">+ {b.pro}</p>
              <p className="text-xs text-red-400">- {b.con}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🗄️ Storage Solutions</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-5 gap-2 p-3 bg-gray-700 font-semibold text-xs">
            <div>Solution</div><div>Cost</div><div>Capacity</div><div>Speed</div><div>Durability</div>
          </div>
          {storageSolutions.map((s, i) => (
            <div key={i} className="grid grid-cols-5 gap-2 p-3 border-t border-gray-700 text-xs">
              <div className="text-blue-400">{s.solution}</div>
              <div className="text-green-400">{s.cost}</div>
              <div className="text-yellow-400">{s.capacity}</div>
              <div className="text-purple-400">{s.speed}</div>
              <div className="text-gray-400">{s.durability}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">☁️ Cloud Options</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {cloudOptions.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-cyan-400">{c.service}</h3>
                <span className="text-green-400 text-xs">{c.cost}</span>
              </div>
              <p className="text-sm text-yellow-400">Unlimited: {c.unlimited}</p>
              <p className="text-xs text-gray-400">Best: {c.best}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Workflow</h2>
            {workflowSteps.map((w) => <div key={w.step} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">{w.step}.</span>{w.action}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✅ Best Practices</h2>
            {bestPractices.map((b, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{b}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Software</h2>
            {softwareOptions.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-purple-400">{s.software}</span>
                <span className="text-gray-400 text-xs ml-1">({s.platform})</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}