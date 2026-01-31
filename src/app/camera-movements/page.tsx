'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraMovementsPage() {
  const movements = [
    { move: 'Pan', description: 'Horizontal rotation' },
    { move: 'Tilt', description: 'Vertical rotation' },
    { move: 'Dolly', description: 'Move toward/away' },
    { move: 'Truck', description: 'Move left/right' },
    { move: 'Crane/Jib', description: 'Vertical rise/fall' }
  ];

  const effects = [
    { movement: 'Push in', emotion: 'Intensity, focus' },
    { movement: 'Pull back', emotion: 'Reveal, context' },
    { movement: 'Tracking', emotion: 'Follow action' },
    { movement: 'Steadicam', emotion: 'Immersive, POV' },
    { movement: 'Handheld', emotion: 'Tension, urgency' }
  ];

  const tips = [
    'Movement with purpose',
    'Start and end static',
    'Smooth is essential',
    'Match emotion to move',
    'Use gimbal or stabilizer',
    'Plan your moves',
    'Practice before shoot',
    'Less is often more'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Camera Movements</h1>
        <p className="text-gray-400 mb-8">Kinetic storytelling</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎥 Movement Types</h2>
            {movements.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{m.move}</span>
                <span className="text-gray-500">{m.description}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">💭 Emotional Effects</h2>
            {effects.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.movement}</span>
                <span className="text-gray-500">{e.emotion}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Movement Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}