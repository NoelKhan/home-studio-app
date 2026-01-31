'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function GroupPhotosPage() {
  const [groupSize, setGroupSize] = useState('small');

  const sizeGuides = {
    small: { label: '2-5 People', aperture: 'f/4-5.6', arrangement: 'Single row or triangle', focusOn: 'Front person\'s eyes' },
    medium: { label: '6-15 People', aperture: 'f/5.6-8', arrangement: 'Two rows, stagger heads', focusOn: '1/3 into group' },
    large: { label: '15+ People', aperture: 'f/8-11', arrangement: 'Multiple rows, risers/stairs', focusOn: 'Middle row, center' }
  };

  const arrangements = [
    { name: 'Triangle', desc: 'Tallest in center back, others descend', best: '3-7 people' },
    { name: 'Staggered Rows', desc: 'Heads between heads of row in front', best: '6-20 people' },
    { name: 'V-Shape', desc: 'Main subjects center front, others spread back', best: 'Wedding party, VIPs' },
    { name: 'Stairs/Bleachers', desc: 'Each row elevated, all faces visible', best: 'Large groups 15+' },
    { name: 'Diagonal', desc: 'Group arranged on diagonal line', best: 'Casual, dynamic feel' },
    { name: 'Circle', desc: 'Shot from above, heads arranged in circle', best: 'Creative shots' }
  ];

  const technicalSettings = [
    { setting: 'Focal Length', value: '35-50mm (APS-C)', reason: 'Minimize distortion on edge faces' },
    { setting: 'Aperture', value: 'f/8 for 2+ rows', reason: 'Enough DOF for all faces sharp' },
    { setting: 'Shutter', value: '1/125 minimum', reason: 'Someone always moves' },
    { setting: 'ISO', value: 'As needed for shutter', reason: 'Prioritize sharpness over noise' },
    { setting: 'Focus Point', value: '1/3 into group depth', reason: 'DOF extends more behind focus than in front' },
    { setting: 'Drive Mode', value: 'Continuous burst', reason: 'Multiple shots catches everyone\'s best' }
  ];

  const poseTips = [
    'Stagger heights - no one directly behind another',
    'Angles - bodies at slight angle, not straight on',
    'Arms - keep away from body, hands visible',
    'Lean in - creates connection, fills frame better',
    'Touch points - arm around shoulder, linked arms',
    'Variety - formal shot, then fun/candid shot'
  ];

  const directingTips = [
    'Be loud and clear - project your voice',
    'Count down: "3, 2, 1, smile!"',
    'Tell jokes - genuine smiles beat posed ones',
    'Eyes here! - point to camera with two fingers',
    'Close eyes, open on 3 - reduces blinking',
    'Take 5+ shots minimum - blinks happen'
  ];

  const commonProblems = [
    { problem: 'Blinking', fix: 'Multiple shots, eyes closed then open technique' },
    { problem: 'Bad lighting on some faces', fix: 'Reposition group or use fill flash' },
    { problem: 'Height differences', fix: 'Stairs, chairs, kneel some people' },
    { problem: 'Someone looking away', fix: 'Assistant holds attention getter at camera' },
    { problem: 'Edge distortion', fix: 'Use longer lens, don\'t place people at edges' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👥 Group Photos</h1>
        <p className="text-gray-400 mb-8">Get everyone looking great together</p>

        {/* Size Selector */}
        <div className="flex gap-3 mb-6">
          {Object.entries(sizeGuides).map(([key, val]) => (
            <button key={key} onClick={() => setGroupSize(key)} className={`px-4 py-2 rounded-lg transition ${groupSize === key ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'}`}>{val.label}</button>
          ))}
        </div>

        {/* Size-specific Guide */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">{sizeGuides[groupSize as keyof typeof sizeGuides].label} Settings</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><span className="text-gray-400">Aperture:</span> <span className="text-green-400">{sizeGuides[groupSize as keyof typeof sizeGuides].aperture}</span></div>
            <div><span className="text-gray-400">Arrangement:</span> <span className="text-blue-400">{sizeGuides[groupSize as keyof typeof sizeGuides].arrangement}</span></div>
            <div><span className="text-gray-400">Focus on:</span> <span className="text-yellow-400">{sizeGuides[groupSize as keyof typeof sizeGuides].focusOn}</span></div>
          </div>
        </div>

        {/* Arrangements */}
        <h2 className="text-2xl font-bold mb-4">📐 Arrangements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {arrangements.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400 mb-1">{item.name}</h3>
              <p className="text-sm text-gray-400 mb-1">{item.desc}</p>
              <p className="text-xs text-blue-400">Best for: {item.best}</p>
            </div>
          ))}
        </div>

        {/* Technical Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Technical Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {technicalSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-40">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Posing & Directing */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎭 Pose Tips</h2>
            {poseTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-purple-400">•</span>
                {tip}
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎤 Directing Tips</h2>
            {directingTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-blue-400">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* Problems */}
        <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Problems</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonProblems.map((item, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-red-400 text-sm mb-1">❌ {item.problem}</p>
                <p className="text-green-400 text-sm">✓ {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}