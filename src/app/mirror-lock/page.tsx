'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MirrorLockPage() {
  const whenToUse = [
    { situation: 'Long exposures (over 1 sec)', reason: 'Mirror vibration causes blur at slow speeds', icon: '🌙' },
    { situation: 'Macro photography', reason: 'Magnifies any camera shake', icon: '🔬' },
    { situation: 'Telephoto on tripod', reason: 'Long lenses amplify vibration', icon: '🔭' },
    { situation: 'Astrophotography', reason: 'Precise focus critical', icon: '⭐' },
    { situation: 'Architecture details', reason: 'Maximum sharpness needed', icon: '🏛️' },
    { situation: 'Studio product shots', reason: 'Every bit of sharpness counts', icon: '📦' }
  ];

  const mirrorLockWorkflow = [
    'Mount camera on sturdy tripod',
    'Compose and focus your shot',
    'Enable Mirror Lockup in menu',
    'First press: Mirror flips up (wait 2-3 sec)',
    'Second press: Shutter fires',
    'Or use 2-second timer for single press'
  ];

  const alternatives = [
    { method: 'Live View', desc: 'Mirror already up, no slap', best: 'Easiest alternative' },
    { method: '2-Second Timer', desc: 'Mirror slap settles before exposure', best: 'Good for most cases' },
    { method: 'Remote Shutter', desc: 'No hand contact with camera', best: 'Combined with mirror lock' },
    { method: 'Electronic Front Curtain', desc: 'Not available on 550D', best: 'N/A for your camera' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Mirror Lock-Up Guide</h1>
        <p className="text-gray-400 mb-8">Eliminate mirror vibration for sharper photos</p>

        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">What is Mirror Slap?</h2>
          <p className="text-gray-300 mb-4">When you take a photo, the mirror flips up to expose the sensor. This rapid movement creates vibration that can blur your image, especially at shutter speeds between 1/2 and 1/60 second.</p>
          <div className="bg-yellow-900/30 rounded-lg p-4">
            <p className="text-yellow-400 font-bold">Critical Range: 1/2 to 1/60 second</p>
            <p className="text-sm">This is where mirror slap causes the most problems. Faster or slower speeds are less affected.</p>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4">When to Use Mirror Lock</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {whenToUse.map((item, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2"><span className="text-2xl">{item.icon}</span><h3 className="font-bold">{item.situation}</h3></div>
              <p className="text-sm text-gray-400">{item.reason}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Mirror Lock Workflow</h2>
            <ol className="space-y-2">{mirrorLockWorkflow.map((step, i) => (<li key={i}>{i + 1}. {step}</li>))}</ol>
          </div>
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Alternatives</h2>
            {alternatives.map((alt, idx) => (
              <div key={idx} className="mb-3 pb-3 border-b border-gray-700 last:border-0">
                <div className="flex justify-between"><span className="font-bold">{alt.method}</span><span className="text-green-400 text-sm">{alt.best}</span></div>
                <p className="text-sm text-gray-400">{alt.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Canon 550D: Enable Mirror Lockup</h2>
          <ol className="space-y-2">
            <li>1. Menu → Custom Functions (C.Fn)</li>
            <li>2. Navigate to C.Fn III: Autofocus/Drive</li>
            <li>3. Select option 7: Mirror lockup</li>
            <li>4. Set to &quot;1: Enable&quot;</li>
            <li>5. Press SET to confirm</li>
          </ol>
          <p className="text-sm text-gray-400 mt-4">Pro Tip: Combine with 2-second timer for best results without remote</p>
        </div>
      </main>
    </div>
  );
}
