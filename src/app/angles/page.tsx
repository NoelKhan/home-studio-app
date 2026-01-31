'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function AnglesPage() {
  const [selectedAngle, setSelectedAngle] = useState('eye-level');

  const cameraAngles = [
    {
      id: 'eye-level',
      name: 'Eye Level',
      description: 'Camera at subject eye level - most natural and neutral',
      effect: 'Natural, relatable, equal footing with viewer',
      bestFor: ['Portraits', 'Headshots', 'Conversations', 'Interviews'],
      tips: ['Default angle for most portraits', 'Creates connection with subject', 'Works for all body types'],
      icon: '👁️'
    },
    {
      id: 'high-angle',
      name: 'High Angle (Above)',
      description: 'Camera positioned above subject, looking down',
      effect: 'Makes subject appear smaller, younger, more vulnerable',
      bestFor: ['Children', 'Pets', 'Slimming effect', 'Showing environment'],
      tips: ['Flattering for faces (slims)', 'Can make subject look submissive', 'Good for group shots from above'],
      icon: '⬇️'
    },
    {
      id: 'low-angle',
      name: 'Low Angle (Below)',
      description: 'Camera positioned below subject, looking up',
      effect: 'Makes subject appear powerful, dominant, larger',
      bestFor: ['Athletes', 'Leaders', 'Fashion', 'Architecture'],
      tips: ['Adds authority and power', 'Can distort chin/nose', 'Great for dramatic effect'],
      icon: '⬆️'
    },
    {
      id: 'dutch-angle',
      name: 'Dutch Angle (Tilted)',
      description: 'Camera tilted on its axis for diagonal horizon',
      effect: 'Creates tension, unease, dynamic energy',
      bestFor: ['Creative portraits', 'Action', 'Music/band photos', 'Dramatic effect'],
      tips: ['Use sparingly', 'Be intentional - not accidental', '15-30 degree tilt works best'],
      icon: '↗️'
    },
    {
      id: 'birds-eye',
      name: 'Birds Eye (Overhead)',
      description: 'Camera directly above subject looking straight down',
      effect: 'Abstract, unique perspective, shows patterns',
      bestFor: ['Flat lays', 'Food', 'Products', 'Creative portraits'],
      tips: ['Subject looks up at camera', 'Use tripod or hold securely', 'Careful with depth perception'],
      icon: '🔽'
    }
  ];

  const subjectAngles = [
    { angle: 'Full Frontal', description: 'Subject faces camera directly', use: 'Formal, symmetrical', flattering: 'Less flattering for most' },
    { angle: '3/4 Turn', description: 'Body turned 45 degrees to camera', use: 'Most flattering for portraits', flattering: 'Most universally flattering' },
    { angle: 'Profile (90 deg)', description: 'Subject shows side of face', use: 'Dramatic, artistic', flattering: 'Shows nose/chin shape' },
    { angle: '2/3 Profile', description: 'Between frontal and profile', use: 'Moody, editorial', flattering: 'Can be very dramatic' },
  ];

  const current = cameraAngles.find(a => a.id === selectedAngle);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Camera Angles Guide</h1>
        <p className="text-gray-400 mb-8">Master different perspectives to transform your photos</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {cameraAngles.map(angle => (
            <button
              key={angle.id}
              onClick={() => setSelectedAngle(angle.id)}
              className={`px-4 py-3 rounded-lg flex items-center gap-2 ${selectedAngle === angle.id ? 'bg-yellow-600' : 'bg-gray-800 hover:bg-gray-700'}`}
            >
              <span className="text-xl">{angle.icon}</span>
              {angle.name}
            </button>
          ))}
        </div>
        {current && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl">{current.icon}</span>
              <div>
                <h2 className="text-2xl font-bold">{current.name}</h2>
                <p className="text-gray-400">{current.description}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-bold text-yellow-400 mb-2">Visual Effect</h3>
                <p className="text-gray-300">{current.effect}</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-bold text-green-400 mb-2">Best For</h3>
                <ul className="text-gray-300 text-sm space-y-1">
                  {current.bestFor.map((item, i) => (<li key={i}>• {item}</li>))}
                </ul>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <h3 className="font-bold text-blue-400 mb-2">Tips</h3>
                <ul className="text-gray-300 text-sm space-y-1">
                  {current.tips.map((tip, i) => (<li key={i}>• {tip}</li>))}
                </ul>
              </div>
            </div>
          </div>
        )}
        <h2 className="text-2xl font-bold mb-4">Subject Positioning Angles</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {subjectAngles.map((item, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-5">
              <h3 className="font-bold text-lg mb-2">{item.angle}</h3>
              <p className="text-gray-400 text-sm mb-2">{item.description}</p>
              <div className="flex justify-between text-sm">
                <span className="text-blue-400">Use: {item.use}</span>
                <span className="text-green-400">{item.flattering}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Quick Reference</h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div><h3 className="font-bold text-yellow-400 mb-2">For Flattering Portraits</h3><p>Eye level + 3/4 body turn + slightly above</p></div>
            <div><h3 className="font-bold text-yellow-400 mb-2">For Power/Authority</h3><p>Low angle + frontal or 3/4 + strong pose</p></div>
            <div><h3 className="font-bold text-yellow-400 mb-2">For Creative Impact</h3><p>Dutch angle or extreme high/low + profile</p></div>
          </div>
        </div>
      </main>
    </div>
  );
}
