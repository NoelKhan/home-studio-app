'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VendorRelationsPage() {
  const vendors = [
    { vendor: 'Venues', benefit: 'Preferred list spot' },
    { vendor: 'Planners', benefit: 'Client referrals' },
    { vendor: 'Florists', benefit: 'Styled shoot collab' },
    { vendor: 'MUA/Hair', benefit: 'Portfolio building' }
  ];

  const building = [
    { action: 'Share images', result: 'Mutual promotion' },
    { action: 'Attend events', result: 'Face-to-face' },
    { action: 'Send referrals', result: 'Reciprocity' },
    { action: 'Professional courtesy', result: 'Good reputation' }
  ];

  const tips = [
    'Deliver images promptly',
    'Tag in social posts',
    'Build genuine relationships',
    'Be easy to work with',
    'Meet in person',
    'Follow up regularly',
    'Collaborate on styled shoots',
    'Respect their expertise'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Vendor Relations</h1>
        <p className="text-gray-400 mb-8">Build industry connections</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">👥 Key Vendors</h2>
            {vendors.map((v, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{v.vendor}</span>
                <span className="text-gray-400">{v.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🏗️ Relationship Building</h2>
            {building.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{b.action}</span>
                <span className="text-gray-400">{b.result}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Vendor Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}