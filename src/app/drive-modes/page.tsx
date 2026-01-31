'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function DriveModesPage() {
  const [selectedMode, setSelectedMode] = useState('single');

  const driveModes = [
    { id: 'single', name: 'Single Shooting', icon: '🔘', fps: '1 shot per press', bestFor: ['Portraits', 'Landscapes', 'Products', 'Architecture'], tips: ['Default for controlled shooting', 'Quality over quantity', 'Full control of each frame'], buffer: 'N/A - single shot' },
    { id: 'continuous', name: 'Continuous (High)', icon: '📸', fps: '3.7 fps', bestFor: ['Action', 'Sports', 'Kids', 'Pets', 'Wildlife', 'Events'], tips: ['Hold shutter for burst', 'Watch buffer filling', 'Use fast SD card', 'Combine with AI Servo AF'], buffer: 'JPEG: ~34 shots / RAW: ~6 shots' },
    { id: 'timer-2', name: '2-Second Timer', icon: '⏱️', fps: '2 sec delay', bestFor: ['Tripod shots', 'Self-portraits', 'Low light', 'Macro'], tips: ['Quick self-timer', 'Reduces mirror shake', 'Good for night photography'], buffer: 'Single shot after delay' },
    { id: 'timer-10', name: '10-Second Timer', icon: '⏱️', fps: '10 sec delay', bestFor: ['Group selfies', 'Getting in frame', 'Remote situations'], tips: ['Time to run into frame', 'LED blinks faster near end', 'Use with tripod'], buffer: 'Single shot after delay' },
    { id: 'timer-cont', name: 'Timer + Continuous', icon: '⏱️📸', fps: '10 sec then burst', bestFor: ['Group photos', 'Self-portraits with options'], tips: ['Set shot count in menu', 'Multiple chances for best shot', 'Great for groups'], buffer: 'Set 2-10 shots in menu' }
  ];

  const current = driveModes.find(m => m.id === selectedMode);
  const useCases = [
    { situation: 'Portrait session', rec: 'Single', reason: 'Control each shot' },
    { situation: 'Kids birthday', rec: 'Continuous', reason: 'Capture unpredictable moments' },
    { situation: 'Night cityscape', rec: '2-Second Timer', reason: 'Eliminate shutter shake' },
    { situation: 'Family group photo', rec: '10-Sec Timer', reason: 'Get in the shot yourself' },
    { situation: 'Sports/action', rec: 'Continuous', reason: 'Catch peak moments' },
    { situation: 'Macro flowers', rec: '2-Second Timer', reason: 'Prevent any vibration' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Drive Modes Guide</h1>
        <p className="text-gray-400 mb-8">Control how your Canon 550D captures photos</p>
        <div className="flex flex-wrap gap-3 mb-8">
          {driveModes.map(mode => (
            <button key={mode.id} onClick={() => setSelectedMode(mode.id)} className={`px-4 py-3 rounded-lg text-left ${selectedMode === mode.id ? 'bg-purple-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <div className="flex items-center gap-2"><span className="text-lg">{mode.icon}</span><span className="font-bold">{mode.name}</span></div>
              <div className="text-xs text-gray-400">{mode.fps}</div>
            </button>
          ))}
        </div>
        {current && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-4"><span className="text-4xl">{current.icon}</span><div><h2 className="text-2xl font-bold">{current.name}</h2><p className="text-yellow-400">{current.fps}</p></div></div>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-green-900/30 rounded-lg p-4"><h3 className="font-bold text-green-400 mb-2">Best For</h3><ul className="text-sm space-y-1">{current.bestFor.map((item, i) => (<li key={i}>✓ {item}</li>))}</ul></div>
              <div className="bg-blue-900/30 rounded-lg p-4"><h3 className="font-bold text-blue-400 mb-2">Tips</h3><ul className="text-sm space-y-1">{current.tips.map((tip, i) => (<li key={i}>💡 {tip}</li>))}</ul></div>
              <div className="bg-yellow-900/30 rounded-lg p-4"><h3 className="font-bold text-yellow-400 mb-2">Buffer</h3><p className="text-sm">{current.buffer}</p></div>
            </div>
          </div>
        )}
        <h2 className="text-2xl font-bold mb-4">Quick Reference: Which Mode?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {useCases.map((item, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-4">
              <h3 className="font-bold mb-2">{item.situation}</h3>
              <p className="text-purple-400 font-medium">→ {item.rec}</p>
              <p className="text-sm text-gray-400">{item.reason}</p>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Canon 550D Specs</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center"><div className="text-3xl font-bold text-yellow-400">3.7</div><div className="text-sm text-gray-400">fps continuous</div></div>
            <div className="text-center"><div className="text-3xl font-bold text-green-400">~34</div><div className="text-sm text-gray-400">JPEG buffer</div></div>
            <div className="text-center"><div className="text-3xl font-bold text-blue-400">~6</div><div className="text-sm text-gray-400">RAW buffer</div></div>
          </div>
          <p className="text-sm text-gray-400 mt-4">Change drive mode: Press drive button (left side) + rotate dial</p>
        </div>
      </main>
    </div>
  );
}
