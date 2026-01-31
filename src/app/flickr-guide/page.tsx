'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FlickrGuidePage() {
  const features = [
    { feature: '1TB free storage', use: 'Full res hosting' },
    { feature: 'Groups', use: 'Themed communities' },
    { feature: 'EXIF display', use: 'Settings visible' },
    { feature: 'Explore', use: 'Discovery page' }
  ];

  const benefits = [
    { benefit: 'Photographer focused', vs: 'Not social media' },
    { benefit: 'Full resolution', vs: 'No compression' },
    { benefit: 'Organized albums', vs: 'Portfolio display' },
    { benefit: 'Active groups', vs: 'Niche communities' }
  ];

  const tips = [
    'Join active groups',
    'Comment on others work',
    'Organize into albums',
    'Use tags consistently',
    'Explore for inspiration',
    'Pro account for unlimited',
    'EXIF sharing optional',
    'Creative Commons options'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Flickr Guide</h1>
        <p className="text-gray-400 mb-8">Classic photo community</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">👍 Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{b.benefit}</span>
                <span className="text-gray-400">{b.vs}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Flickr Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}