'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function PanningPage() {
  const [subjectSpeed, setSubjectSpeed] = useState('car');

  const speedGuide = [
    { subject: 'Walking Person', speed: '5 km/h', shutter: '1/15 - 1/30', difficulty: 'Easy' },
    { subject: 'Running Person', speed: '15 km/h', shutter: '1/30 - 1/60', difficulty: 'Easy' },
    { subject: 'Cyclist', speed: '25 km/h', shutter: '1/60 - 1/125', difficulty: 'Medium' },
    { subject: 'City Car', speed: '50 km/h', shutter: '1/60 - 1/125', difficulty: 'Medium' },
    { subject: 'Race Car', speed: '200+ km/h', shutter: '1/125 - 1/250', difficulty: 'Hard' },
    { subject: 'Bird in Flight', speed: 'Variable', shutter: '1/250 - 1/500', difficulty: 'Very Hard' }
  ];

  const technique = [
    { step: 1, title: 'Position Yourself', detail: 'Stand parallel to subject path, pick a spot where subject will pass' },
    { step: 2, title: 'Pre-focus', detail: 'Focus on spot where subject will be, or use AI Servo continuous AF' },
    { step: 3, title: 'Start Tracking Early', detail: 'Begin following subject before it reaches your shooting position' },
    { step: 4, title: 'Smooth Pan', detail: 'Rotate from hips, keep arms steady, match subject speed' },
    { step: 5, title: 'Fire While Moving', detail: 'Press shutter while panning, don\'t stop movement' },
    { step: 6, title: 'Follow Through', detail: 'Continue pan after shutter closes, like golf swing' }
  ];

  const settings550d = [
    { setting: 'Mode', value: 'Shutter Priority (Tv)', reason: 'Control motion blur amount' },
    { setting: 'Shutter Speed', value: '1/30 - 1/125', reason: 'Slow enough for blur, fast enough for sharp subject' },
    { setting: 'AF Mode', value: 'AI Servo', reason: 'Continuous tracking focus' },
    { setting: 'AF Point', value: 'Center point', reason: 'Most accurate for tracking' },
    { setting: 'Drive Mode', value: 'Continuous', reason: 'Multiple shots increase success rate' },
    { setting: 'ISO', value: 'Auto or 100-400', reason: 'Let camera adjust for slow shutter' },
    { setting: 'IS Mode', value: 'Mode 2 (if available)', reason: 'Stabilizes vertical, allows horizontal pan' }
  ];

  const tips = [
    'Shoot many frames - panning has low success rate',
    'Use burst mode and pick best shot',
    'Practice with consistent speed subjects first (cars on road)',
    'Cloudy days = easier (slower shutter without ND filter)',
    'Monopod helps stabilize vertical movement',
    'Keep background interesting - blur patterns matter'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏎️ Panning Photography</h1>
        <p className="text-gray-400 mb-8">Sharp subject, motion-blurred background</p>

        {/* Speed Guide */}
        <h2 className="text-2xl font-bold mb-4">⏱️ Shutter Speed by Subject</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Subject</th>
                <th className="px-4 py-3">Speed</th>
                <th className="px-4 py-3">Shutter</th>
                <th className="px-4 py-3">Difficulty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {speedGuide.map((row, i) => (
                <tr key={i} className={subjectSpeed === row.subject.toLowerCase().split(' ')[0] ? 'bg-blue-900/30' : ''}>
                  <td className="px-4 py-3 font-medium">{row.subject}</td>
                  <td className="px-4 py-3 text-center text-gray-400">{row.speed}</td>
                  <td className="px-4 py-3 text-center text-blue-400 font-mono">{row.shutter}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 rounded text-xs ${row.difficulty === 'Easy' ? 'bg-green-900 text-green-400' : row.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-400' : 'bg-red-900 text-red-400'}`}>{row.difficulty}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Technique Steps */}
        <h2 className="text-2xl font-bold mb-4">📋 Panning Technique</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {technique.map((item) => (
            <div key={item.step} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center font-bold">{item.step}</div>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm text-gray-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Canon 550D Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {settings550d.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-32">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-green-400">✦</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}