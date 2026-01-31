'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DancePhotoPage() {
  const techniques = [
    { tech: 'High shutter speed', setting: '1/500s+', use: 'Freeze motion' },
    { tech: 'Flash freeze', setting: 'High sync', use: 'Sharp action' },
    { tech: 'Motion blur', setting: '1/30s', use: 'Artistic movement' },
    { tech: 'Continuous burst', setting: '10+ fps', use: 'Peak moments' }
  ];

  const styles = [
    { style: 'Ballet', needs: 'Grace, lines, pointe' },
    { style: 'Contemporary', needs: 'Emotion, flow' },
    { style: 'Hip hop', needs: 'Energy, urban backdrop' },
    { style: 'Ballroom', needs: 'Elegance, partner connection' },
    { style: 'Street/breaking', needs: 'Dynamic angles, action' }
  ];

  const tips = [
    'Learn dance basics',
    'Communicate with dancer',
    'Peak of movement',
    'Floor work varies angles',
    'Capture emotion',
    'Lines and form',
    'Studio or location',
    'Music helps timing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💃 Dance Photography</h1>
        <p className="text-gray-400 mb-8">Movement as art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-fuchsia-400">{t.tech}: {t.setting}</div>
                <div className="text-gray-500">{t.use}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎭 Dance Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.style}</span>
                <span className="text-gray-500">{s.needs}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Dance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}