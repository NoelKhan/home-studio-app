'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function ImageFormatsPage() {
  const [selectedFormat, setSelectedFormat] = useState('raw-l');

  const formats = [
    { id: 'raw', name: 'RAW (.CR2)', size: '~25MB', icon: '🔧', quality: 'Maximum', editing: 'Full flexibility', use: 'Professional work, important shots', pros: ['14-bit color depth', 'Non-destructive editing', 'Recover highlights/shadows', 'Change WB freely'], cons: ['Large files', 'Requires processing', 'Slower to view'] },
    { id: 'raw-l', name: 'RAW + JPEG Large', size: '~25MB + ~6MB', icon: '🔧📷', quality: 'Maximum + High', editing: 'Best of both', use: 'When you need both', pros: ['RAW for editing', 'JPEG for quick sharing', 'Backup option'], cons: ['Uses most space', 'More files to manage'] },
    { id: 'l-fine', name: 'JPEG Large Fine', size: '~6MB', icon: '📷', quality: 'High', editing: 'Limited', use: 'High quality, no editing planned', pros: ['Full resolution', 'Good quality', 'Easy to share', 'Quick to view'], cons: ['Compression artifacts', 'Less editing headroom'] },
    { id: 'l-normal', name: 'JPEG Large Normal', size: '~3MB', icon: '📷', quality: 'Good', editing: 'Very limited', use: 'Space-saving, casual photos', pros: ['Smaller files', 'Still full resolution', 'Fast continuous shooting'], cons: ['More compression', 'Quality loss in edits'] },
    { id: 'm-fine', name: 'JPEG Medium Fine', size: '~3MB', icon: '��', quality: 'Medium-High', editing: 'Limited', use: 'Web/social media', pros: ['Good for web', 'Smaller files'], cons: ['Lower resolution', 'Not for printing large'] },
    { id: 's-fine', name: 'JPEG Small Fine', size: '~2MB', icon: '📷', quality: 'Low-Medium', editing: 'Minimal', use: 'Email, small prints', pros: ['Very small files', 'Fast transfer'], cons: ['Low resolution', 'Limited uses'] }
  ];

  const current = formats.find(f => f.id === selectedFormat);
  const resolutions = { l: '5184 x 3456 (18MP)', m: '3456 x 2304 (8MP)', s: '2592 x 1728 (4.5MP)' };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Image Format Guide</h1>
        <p className="text-gray-400 mb-8">Choose the right format for your Canon 550D</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {formats.map(format => (
            <button key={format.id} onClick={() => setSelectedFormat(format.id)} className={`px-4 py-3 rounded-lg text-left ${selectedFormat === format.id ? 'bg-green-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <div className="flex items-center gap-2"><span>{format.icon}</span><span className="font-bold">{format.name}</span></div>
              <div className="text-xs text-gray-400">{format.size}</div>
            </button>
          ))}
        </div>

        {current && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-4"><span className="text-4xl">{current.icon}</span><div><h2 className="text-2xl font-bold">{current.name}</h2><p className="text-yellow-400">~{current.size} per image</p></div></div>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-green-900/30 rounded-lg p-4"><h3 className="font-bold text-green-400 mb-2">Pros</h3><ul className="text-sm space-y-1">{current.pros.map((p, i) => (<li key={i}>✓ {p}</li>))}</ul></div>
              <div className="bg-red-900/30 rounded-lg p-4"><h3 className="font-bold text-red-400 mb-2">Cons</h3><ul className="text-sm space-y-1">{current.cons.map((c, i) => (<li key={i}>✗ {c}</li>))}</ul></div>
              <div className="bg-blue-900/30 rounded-lg p-4"><h3 className="font-bold text-blue-400 mb-2">Best For</h3><p>{current.use}</p></div>
            </div>
          </div>
        )}

        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Canon 550D Resolutions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-700 rounded-lg p-4 text-center"><div className="text-lg font-bold text-yellow-400">Large (L)</div><div className="text-sm">{resolutions.l}</div></div>
            <div className="bg-gray-700 rounded-lg p-4 text-center"><div className="text-lg font-bold text-blue-400">Medium (M)</div><div className="text-sm">{resolutions.m}</div></div>
            <div className="bg-gray-700 rounded-lg p-4 text-center"><div className="text-lg font-bold text-green-400">Small (S)</div><div className="text-sm">{resolutions.s}</div></div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/30 to-teal-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Recommendation</h2>
          <div className="space-y-2">
            <p><strong>Professional/Important:</strong> RAW + JPEG Large</p>
            <p><strong>Learning/Practice:</strong> RAW only</p>
            <p><strong>Events/Volume:</strong> JPEG Large Fine</p>
            <p><strong>Social Media Only:</strong> JPEG Medium Fine</p>
          </div>
        </div>
      </main>
    </div>
  );
}
