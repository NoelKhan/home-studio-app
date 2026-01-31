'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function FocusModesPage() {
  const [selectedMode, setSelectedMode] = useState('one-shot');

  const focusModes = [
    { id: 'one-shot', name: 'One Shot AF', canonName: 'One Shot', description: 'Focus locks when shutter half-pressed', icon: '🎯', bestFor: ['Still subjects', 'Portraits', 'Landscapes', 'Products'], notFor: ['Moving subjects', 'Sports', 'Wildlife'], howTo: ['Half-press shutter to focus', 'Green focus confirmation', 'Recompose if needed', 'Full press to capture'], tips: ['Use focus-recompose technique', 'Listen for confirmation beep', 'Best with single AF point'] },
    { id: 'ai-servo', name: 'AI Servo', canonName: 'AI Servo', description: 'Continuously tracks moving subjects', icon: '🏃', bestFor: ['Moving subjects', 'Sports', 'Wildlife', 'Kids playing'], notFor: ['Static subjects', 'Low light', 'Precise focus'], howTo: ['Half-press to start tracking', 'Keep subject under AF point', 'Camera continuously adjusts', 'No focus confirmation beep'], tips: ['Use continuous shooting', 'Keep subject in frame', 'Works best with predictable motion'] },
    { id: 'ai-focus', name: 'AI Focus', canonName: 'AI Focus', description: 'Automatically switches between One Shot and AI Servo', icon: '🔄', bestFor: ['Unpredictable subjects', 'Events', 'Street photography'], notFor: ['Fast action', 'Precise work'], howTo: ['Set AF mode to AI Focus', 'Camera detects if subject moves', 'Switches modes automatically'], tips: ['Good for beginners', 'May not switch fast enough', 'Useful for events'] },
    { id: 'manual', name: 'Manual Focus', canonName: 'MF', description: 'You control focus by rotating the focus ring', icon: '✋', bestFor: ['Macro', 'Low light', 'Through glass', 'Creative effects'], notFor: ['Fast action'], howTo: ['Switch lens to MF', 'Use viewfinder or Live View', 'Rotate focus ring', 'Use magnification in Live View'], tips: ['Use Live View with 10x zoom', 'Take multiple shots at different focus'] }
  ];

  const afPoints = { canon550d: 9, center: 'Cross-type (most accurate)', others: 'Horizontal line sensors' };
  const current = focusModes.find(m => m.id === selectedMode);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Focus Modes Guide</h1>
        <p className="text-gray-400 mb-8">Master autofocus on your Canon 550D</p>
        <div className="flex flex-wrap gap-3 mb-8">
          {focusModes.map(mode => (
            <button key={mode.id} onClick={() => setSelectedMode(mode.id)} className={`px-5 py-4 rounded-lg flex items-center gap-3 ${selectedMode === mode.id ? 'bg-green-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <span className="text-2xl">{mode.icon}</span>
              <div className="text-left"><div className="font-bold">{mode.name}</div><div className="text-xs text-gray-400">{mode.canonName}</div></div>
            </button>
          ))}
        </div>
        {current && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-4"><span className="text-5xl">{current.icon}</span><div><h2 className="text-2xl font-bold">{current.name}</h2><p className="text-gray-400">{current.description}</p></div></div>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-green-900/30 rounded-lg p-4"><h3 className="font-bold text-green-400 mb-2">Best For</h3><ul className="space-y-1 text-sm">{current.bestFor.map((item, i) => (<li key={i}>• {item}</li>))}</ul></div>
              <div className="bg-red-900/30 rounded-lg p-4"><h3 className="font-bold text-red-400 mb-2">Not Ideal For</h3><ul className="space-y-1 text-sm">{current.notFor.map((item, i) => (<li key={i}>• {item}</li>))}</ul></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-gray-700 rounded-lg p-4"><h3 className="font-bold text-blue-400 mb-2">How to Use</h3><ol className="space-y-1 text-sm">{current.howTo.map((step, i) => (<li key={i}>{i + 1}. {step}</li>))}</ol></div>
              <div className="bg-gray-700 rounded-lg p-4"><h3 className="font-bold text-yellow-400 mb-2">Pro Tips</h3><ul className="space-y-1 text-sm">{current.tips.map((tip, i) => (<li key={i}>💡 {tip}</li>))}</ul></div>
            </div>
          </div>
        )}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Canon 550D AF System</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-700 rounded-lg p-4 text-center"><div className="text-3xl font-bold text-yellow-400">{afPoints.canon550d}</div><div className="text-sm text-gray-400">AF Points</div></div>
            <div className="bg-gray-700 rounded-lg p-4 text-center"><div className="text-xl font-bold text-green-400">{afPoints.center}</div><div className="text-sm text-gray-400">Center Point</div></div>
            <div className="bg-gray-700 rounded-lg p-4 text-center"><div className="text-lg font-bold text-blue-400">{afPoints.others}</div><div className="text-sm text-gray-400">Other 8 Points</div></div>
          </div>
          <p className="text-sm text-gray-400 mt-4">Tip: Center point is most accurate. Use it for focus-lock-recompose technique.</p>
        </div>
        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Which Mode Should I Use?</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3"><span className="text-2xl">🎯</span><span><strong>Subject still?</strong> → One Shot AF</span></div>
            <div className="flex items-center gap-3"><span className="text-2xl">🏃</span><span><strong>Subject moving?</strong> → AI Servo</span></div>
            <div className="flex items-center gap-3"><span className="text-2xl">🔄</span><span><strong>Not sure?</strong> → AI Focus</span></div>
            <div className="flex items-center gap-3"><span className="text-2xl">✋</span><span><strong>AF struggling?</strong> → Manual Focus</span></div>
          </div>
        </div>
      </main>
    </div>
  );
}
