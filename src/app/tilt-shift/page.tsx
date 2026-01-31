'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TiltShiftPage() {
  const effects = [
    { effect: 'Miniature/Toy Effect', desc: 'Makes real scenes look like tiny models', how: 'Selective focus blur top and bottom', use: 'Cityscapes, traffic, crowds' },
    { effect: 'Perspective Correction', desc: 'Straightens converging verticals', how: 'Shift lens parallel to sensor', use: 'Architecture, interiors' },
    { effect: 'Extended DOF', desc: 'More in focus than normal', how: 'Tilt lens to Scheimpflug principle', use: 'Product, landscape tabletop' },
    { effect: 'Selective Focus', desc: 'Creative focus placement', how: 'Tilt creates angled focus plane', use: 'Portraits, creative' }
  ];

  const lensVsPost = [
    { aspect: 'Quality', lens: 'Optical perfection, no artifacts', post: 'Can look fake, blur artifacts' },
    { aspect: 'Cost', lens: '$1000-2500 for T/S lens', post: 'Free with editing software' },
    { aspect: 'Flexibility', lens: 'Real-time preview, precise', post: 'Adjust after the fact' },
    { aspect: 'Miniature', lens: 'Good but post often easier', post: 'Very effective, common choice' },
    { aspect: 'Architecture', lens: 'Essential, no substitute', post: 'Transform tool works but loses quality' }
  ];

  const postProcessMiniature = [
    { step: 1, action: 'Choose high angle shot of scene (essential)' },
    { step: 2, action: 'Apply gradient blur top and bottom' },
    { step: 3, action: 'Keep narrow band in middle sharp' },
    { step: 4, action: 'Boost saturation significantly' },
    { step: 5, action: 'Increase contrast and clarity' },
    { step: 6, action: 'Consider adding slight vignette' }
  ];

  const bestSubjects = [
    { subject: 'Aerial City Views', why: 'High angle essential, lots of detail', tip: 'Observation decks, drones' },
    { subject: 'Traffic/Streets', why: 'Cars look like toys', tip: 'Rush hour = more toys' },
    { subject: 'Beaches', why: 'People become tiny figures', tip: 'Lifeguard towers, cliffs' },
    { subject: 'Train Stations', why: 'Platforms, trains = model railroad', tip: 'Elevated position' },
    { subject: 'Sports Events', why: 'Fields, crowds, action', tip: 'Upper deck seating' },
    { subject: 'Construction Sites', why: 'Machinery looks like toys', tip: 'Find elevated viewpoint' }
  ];

  const cameraSettings = [
    { setting: 'Aperture (post method)', value: 'Any - blur added later', reason: 'Shoot sharp, blur in post' },
    { setting: 'Aperture (real T/S)', value: 'f/5.6-8', reason: 'Sweet spot for sharpness' },
    { setting: 'ISO', value: '100-400', reason: 'Maximum quality' },
    { setting: 'Position', value: 'Elevated, looking down', reason: '30-45° angle ideal for miniature' },
    { setting: 'Focal Length', value: '24-85mm', reason: 'Normal perspective, not too wide' }
  ];

  const software = [
    { name: 'Photoshop', feature: 'Tilt-Shift Blur filter', quality: 'Excellent' },
    { name: 'Lightroom', feature: 'Graduated filters + clarity', quality: 'Good' },
    { name: 'Snapseed', feature: 'Lens Blur tool', quality: 'Good (mobile)' },
    { name: 'TiltShiftMaker.com', feature: 'Online, free', quality: 'Basic' }
  ];

  const architectureTips = [
    'T/S lens essential for professional architecture',
    'Shift corrects converging verticals without cropping',
    'Tilt extends DOF for interior shots',
    'Combine shift movements for stitched panoramas',
    'Post perspective correction loses edge pixels'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏙️ Tilt-Shift Photography</h1>
        <p className="text-gray-400 mb-8">Create miniature worlds and correct perspective</p>

        {/* Effects */}
        <h2 className="text-2xl font-bold mb-4">✨ Tilt-Shift Effects</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {effects.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-1">{e.effect}</h3>
              <p className="text-sm text-gray-400 mb-1">{e.desc}</p>
              <p className="text-xs text-blue-400">How: {e.how}</p>
              <p className="text-xs text-green-400">Use: {e.use}</p>
            </div>
          ))}
        </div>

        {/* Lens vs Post */}
        <h2 className="text-2xl font-bold mb-4">🔍 Real Lens vs Post-Processing</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Aspect</div><div>Real T/S Lens</div><div>Post-Processing</div>
          </div>
          {lensVsPost.map((row, i) => (
            <div key={i} className="grid grid-cols-3 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-yellow-400">{row.aspect}</div>
              <div className="text-gray-400">{row.lens}</div>
              <div className="text-gray-400">{row.post}</div>
            </div>
          ))}
        </div>

        {/* Post Process Steps */}
        <h2 className="text-2xl font-bold mb-4">💻 Miniature Effect in Post</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {postProcessMiniature.map((s) => (
            <div key={s.step} className="bg-gray-800 rounded-xl p-4 flex-1 min-w-[180px]">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm mb-2">{s.step}</div>
              <p className="text-sm">{s.action}</p>
            </div>
          ))}
        </div>

        {/* Best Subjects */}
        <h2 className="text-2xl font-bold mb-4">🎯 Best Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bestSubjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{s.subject}</h3>
              <p className="text-sm text-gray-400">{s.why}</p>
              <p className="text-xs text-blue-400">💡 {s.tip}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings & Software */}
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {cameraSettings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{s.setting}</span>
                <span className="text-green-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📱 Software Options</h2>
            {software.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="font-semibold text-purple-400">{s.name}</span>
                <span className="text-gray-400 text-sm ml-2">- {s.feature}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}