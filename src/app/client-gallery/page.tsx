'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientGalleryPage() {
  const platforms = [
    { platform: 'Pic-Time', features: 'AI culling, store, mobile app', pricing: 'From $30/mo', best: 'Wedding/event pros' },
    { platform: 'Pixieset', features: 'Clean galleries, store, contracts', pricing: 'From free', best: 'Portrait/wedding' },
    { platform: 'ShootProof', features: 'Full studio management', pricing: 'From $10/mo', best: 'Full-service studios' },
    { platform: 'CloudSpot', features: 'Beautiful galleries, prints', pricing: 'From $10/mo', best: 'Portrait photographers' },
    { platform: 'SmugMug', features: 'Custom sites, print fulfillment', pricing: 'From $13/mo', best: 'Print sales focus' },
    { platform: 'Google Drive', features: 'Simple sharing', pricing: 'Free/Paid', best: 'Budget/simple needs' }
  ];

  const features = [
    { feature: 'Client Selection', desc: 'Let clients pick favorites', importance: 'Essential' },
    { feature: 'Download Options', desc: 'Full res, web, or both', importance: 'Essential' },
    { feature: 'Print Store', desc: 'Integrated print sales', importance: 'Revenue opportunity' },
    { feature: 'Password Protection', desc: 'Private galleries', importance: 'Essential' },
    { feature: 'Expiration Dates', desc: 'Auto-delete after period', importance: 'Storage management' },
    { feature: 'Custom Branding', desc: 'Your logo and colors', importance: 'Professional look' },
    { feature: 'Mobile App', desc: 'Easy client access', importance: 'User convenience' },
    { feature: 'Activity Tracking', desc: 'See when clients view', importance: 'Follow-up timing' }
  ];

  const deliveryWorkflow = [
    { step: 1, action: 'Cull and edit images' },
    { step: 2, action: 'Export at appropriate size/quality' },
    { step: 3, action: 'Upload to gallery platform' },
    { step: 4, action: 'Organize into categories if needed' },
    { step: 5, action: 'Set gallery password if private' },
    { step: 6, action: 'Send client email with link' },
    { step: 7, action: 'Follow up after they view' },
    { step: 8, action: 'Archive after download' }
  ];

  const presentationTips = [
    'Lead with strongest images',
    'Create logical flow/story',
    'Remove any weak images',
    'Consistent editing throughout',
    'Include cover image for gallery',
    'Write welcome message',
    'Set clear download instructions',
    'Include contact info'
  ];

  const clientCommunication = [
    'Send preview email before gallery',
    'Include timeline for selections',
    'Explain download process clearly',
    'Provide print recommendations',
    'Follow up if no activity in week',
    'Request testimonial after delivery'
  ];

  const printSalesTips = [
    'Feature best images prominently',
    'Set appropriate markups',
    'Offer package deals',
    'Include wall art mockups',
    'Consider WHCC, Miller\'s, or Bay Photo labs',
    'Auto-fulfill or handle yourself'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Client Gallery Delivery</h1>
        <p className="text-gray-400 mb-8">Professional platforms and workflow for delivering images</p>

        <h2 className="text-2xl font-bold mb-4">🌐 Gallery Platforms</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {platforms.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-blue-400">{p.platform}</h3>
                <span className="text-green-400 text-xs">{p.pricing}</span>
              </div>
              <p className="text-sm text-gray-400">{p.features}</p>
              <p className="text-xs text-yellow-400 mt-1">Best for: {p.best}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">✨ Key Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{f.feature}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
              <p className="text-xs text-green-400 mt-1">{f.importance}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Delivery Workflow</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {deliveryWorkflow.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[160px]">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm mb-2">{s.step}</div>
              <p className="text-sm">{s.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎨 Presentation</h2>
            {presentationTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📧 Communication</h2>
            {clientCommunication.map((c, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{c}</div>)}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🖨️ Print Sales</h2>
            {printSalesTips.map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-orange-400">•</span>{p}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}