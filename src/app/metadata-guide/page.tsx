'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MetadataGuidePage() {
  const metadataTypes = [
    { type: 'EXIF', content: 'Camera settings, date, GPS', editable: 'Limited', source: 'Camera auto' },
    { type: 'IPTC', content: 'Copyright, caption, keywords', editable: 'Yes', source: 'User added' },
    { type: 'XMP', content: 'Edit history, ratings, labels', editable: 'Yes', source: 'Software' }
  ];

  const essentialFields = [
    { field: 'Copyright', example: '© 2024 Your Name', why: 'Legal protection' },
    { field: 'Creator', example: 'Your Name', why: 'Attribution' },
    { field: 'Contact Email', example: 'you@email.com', why: 'Business inquiries' },
    { field: 'Website', example: 'yourwebsite.com', why: 'Portfolio link' },
    { field: 'Keywords', example: 'portrait, studio, woman', why: 'Searchability' },
    { field: 'Caption', example: 'Descriptive text', why: 'Context, SEO' }
  ];

  const keywordStrategy = [
    { category: 'Subject', examples: 'person, woman, child, dog' },
    { category: 'Action', examples: 'running, laughing, sitting' },
    { category: 'Location', examples: 'studio, beach, New York' },
    { category: 'Concept', examples: 'happiness, business, love' },
    { category: 'Style', examples: 'portrait, landscape, macro' },
    { category: 'Technical', examples: 'black and white, HDR' },
    { category: 'Season/Time', examples: 'summer, night, golden hour' }
  ];

  const workflow = [
    { step: 1, action: 'Set copyright template in camera' },
    { step: 2, action: 'Create metadata preset in LR' },
    { step: 3, action: 'Apply on import' },
    { step: 4, action: 'Add specific keywords per shoot' },
    { step: 5, action: 'Write captions for key images' },
    { step: 6, action: 'Embed on export' },
    { step: 7, action: 'Verify metadata in exported files' }
  ];

  const stockPhotoTips = [
    'Use 20-50 keywords per image',
    'Include synonyms (happy, joyful, cheerful)',
    'Add conceptual keywords',
    'Be specific and accurate',
    'Include model release info',
    'Use hierarchical keywords',
    'Research trending keywords',
    'Avoid keyword stuffing'
  ];

  const privacyConsiderations = [
    'GPS data reveals locations',
    'Strip GPS before sharing online',
    'Camera serial numbers in EXIF',
    'Consider client privacy',
    'Control what metadata exports',
    'Review before stock submission'
  ];

  const tools = [
    { tool: 'Lightroom', use: 'Full metadata management', cost: 'Subscription' },
    { tool: 'Photo Mechanic', use: 'Fast keywording', cost: '$139' },
    { tool: 'ExifTool', use: 'Command line, powerful', cost: 'Free' },
    { tool: 'Adobe Bridge', use: 'Batch metadata', cost: 'Free w/CC' },
    { tool: 'Mylio', use: 'Cross-device sync', cost: 'Free/Paid' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏷️ Metadata & Keywords Guide</h1>
        <p className="text-gray-400 mb-8">Organize and protect your images with proper metadata</p>

        <h2 className="text-2xl font-bold mb-4">📋 Metadata Types</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {metadataTypes.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{m.type}</h3>
              <p className="text-sm text-gray-400">{m.content}</p>
              <p className="text-xs text-blue-400">Editable: {m.editable}</p>
              <p className="text-xs text-green-400">Source: {m.source}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">✍️ Essential Fields</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {essentialFields.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{f.field}</h3>
              <p className="text-sm text-blue-400">{f.example}</p>
              <p className="text-xs text-gray-400">{f.why}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🔑 Keyword Categories</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {keywordStrategy.map((k, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{k.category}</h3>
              <p className="text-sm text-gray-400">{k.examples}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📋 Workflow</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {workflow.map((w) => (
            <div key={w.step} className="bg-gray-800 rounded-xl p-3 flex-1 min-w-[150px]">
              <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center font-bold text-xs mb-2">{w.step}</div>
              <p className="text-xs">{w.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Stock Tips</h2>
            {stockPhotoTips.slice(0, 6).map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔒 Privacy</h2>
            {privacyConsiderations.map((p, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{p}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6 col-span-2 sm:col-span-1 lg:col-span-2">
            <h2 className="text-xl font-bold mb-4">🛠️ Tools</h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {tools.map((t, i) => (
                <div key={i} className="text-sm">
                  <span className="text-blue-400">{t.tool}</span>
                  <span className="text-green-400 text-xs ml-1">{t.cost}</span>
                  <p className="text-gray-400 text-xs">{t.use}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}