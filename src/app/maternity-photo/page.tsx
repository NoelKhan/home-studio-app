'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MaternityPhotoPage() {
  const timing = [
    { week: '28-32 weeks', ideal: 'Most popular' },
    { week: '32-36 weeks', ideal: 'Very round belly' },
    { week: 'Earlier', ideal: 'Less defined bump' },
    { week: 'Later', ideal: 'More uncomfortable' }
  ];

  const poses = [
    { pose: 'Hands on belly', style: 'Classic' },
    { pose: 'Profile silhouette', style: 'Artistic' },
    { pose: 'Partner embracing', style: 'Romantic' },
    { pose: 'Flowing fabric', style: 'Ethereal' },
    { pose: 'Sitting/lounging', style: 'Relaxed' }
  ];

  const tips = [
    'Book at 28-32 weeks',
    'Discuss wardrobe',
    'Consider locations',
    'Plan for comfort',
    'Include partner/siblings',
    'Suggest form-fitting',
    'Soft lighting flatters',
    'Capture connection'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤰 Maternity Photography</h1>
        <p className="text-gray-400 mb-8">Celebrate pregnancy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📅 Best Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.week}</span>
                <span className="text-gray-400">{t.ideal}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📸 Pose Ideas</h2>
            {poses.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.pose}</span>
                <span className="text-gray-400">{p.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Maternity Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}