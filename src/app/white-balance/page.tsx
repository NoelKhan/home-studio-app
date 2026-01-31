'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function WhiteBalancePage() {
  const [selectedWB, setSelectedWB] = useState('auto');

  const wbPresets = [
    { id: 'auto', name: 'Auto (AWB)', kelvin: '3000-7000K', icon: '🔄', color: '#ffffff', bestFor: ['Mixed lighting', 'Quick shooting', 'Events'], tips: ['Good starting point', 'May shift between shots', 'Shoot RAW to adjust later'] },
    { id: 'daylight', name: 'Daylight', kelvin: '5200K', icon: '☀️', color: '#fff4e0', bestFor: ['Sunny outdoors', 'Flash photography', 'Studio strobes'], tips: ['Standard outdoor setting', 'Flash is similar to daylight', 'Good baseline'] },
    { id: 'shade', name: 'Shade', kelvin: '7000K', icon: '🌳', color: '#ffcc80', bestFor: ['Open shade', 'Overcast days', 'North-facing window'], tips: ['Warms up cool shadows', 'Great for portraits', 'Can be too warm indoors'] },
    { id: 'cloudy', name: 'Cloudy', kelvin: '6000K', icon: '☁️', color: '#ffe0b0', bestFor: ['Cloudy days', 'Golden hour', 'Warm portraits'], tips: ['Between daylight and shade', 'Nice warm tone', 'Popular for portraits'] },
    { id: 'tungsten', name: 'Tungsten', kelvin: '3200K', icon: '💡', color: '#b0d0ff', bestFor: ['Indoor tungsten bulbs', 'Traditional lamps'], tips: ['Makes indoor lights neutral', 'Very blue outdoors', 'Match your bulb type'] },
    { id: 'fluorescent', name: 'Fluorescent', kelvin: '4000K', icon: '🔦', color: '#e0f0ff', bestFor: ['Office lighting', 'Schools', 'Stores', 'Gyms'], tips: ['Adds magenta to counter green', 'Results vary with bulb type'] },
    { id: 'flash', name: 'Flash', kelvin: '5500K', icon: '⚡', color: '#fff8f0', bestFor: ['Flash photography', 'Studio strobes', 'Speedlites'], tips: ['Similar to daylight', 'Consistent with flash'] },
    { id: 'custom', name: 'Custom/Kelvin', kelvin: '2500-10000K', icon: '🎨', color: '#ffffff', bestFor: ['Precise control', 'Matching to meter', 'Creative effects'], tips: ['Use gray card for accuracy', 'Lower K = warmer', 'Higher K = cooler'] }
  ];

  const current = wbPresets.find(wb => wb.id === selectedWB);
  const kelvinScale = [
    { temp: '1800K', source: 'Candle', color: '#ff8000' },
    { temp: '2700K', source: 'Incandescent', color: '#ffb060' },
    { temp: '3200K', source: 'Sunrise/Sunset', color: '#ffc890' },
    { temp: '5200K', source: 'Daylight', color: '#fff8f0' },
    { temp: '6500K', source: 'Cloudy', color: '#f0f8ff' },
    { temp: '7000K', source: 'Shade', color: '#e0f0ff' },
    { temp: '10000K', source: 'Blue sky', color: '#c0e0ff' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">White Balance Guide</h1>
        <p className="text-gray-400 mb-8">Get accurate colors in any lighting situation</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {wbPresets.map(wb => (
            <button key={wb.id} onClick={() => setSelectedWB(wb.id)} className={`px-4 py-3 rounded-lg flex items-center gap-2 ${selectedWB === wb.id ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <span className="text-xl">{wb.icon}</span><span className="font-medium">{wb.name}</span><span className="text-xs text-gray-400">{wb.kelvin}</span>
            </button>
          ))}
        </div>
        {current && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center text-3xl" style={{ backgroundColor: current.color }}>{current.icon}</div>
              <div><h2 className="text-2xl font-bold">{current.name}</h2><p className="text-yellow-400 text-lg">{current.kelvin}</p></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-gray-700 rounded-lg p-4"><h3 className="font-bold text-green-400 mb-2">Best For</h3><ul className="space-y-1 text-sm">{current.bestFor.map((item, i) => (<li key={i}>✓ {item}</li>))}</ul></div>
              <div className="bg-gray-700 rounded-lg p-4"><h3 className="font-bold text-blue-400 mb-2">Tips</h3><ul className="space-y-1 text-sm">{current.tips.map((tip, i) => (<li key={i}>💡 {tip}</li>))}</ul></div>
            </div>
          </div>
        )}
        <h2 className="text-2xl font-bold mb-4">Color Temperature Scale</h2>
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <div className="flex overflow-x-auto gap-1 pb-4">
            {kelvinScale.map((item, idx) => (
              <div key={idx} className="flex-shrink-0 text-center">
                <div className="w-16 h-24 rounded-lg mb-2" style={{ backgroundColor: item.color }} />
                <div className="text-xs font-bold">{item.temp}</div>
                <div className="text-xs text-gray-400 w-16 truncate">{item.source}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 mt-4">← Warmer (orange) | Cooler (blue) →</p>
        </div>
        <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Canon 550D: Set White Balance</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div><h3 className="font-bold text-yellow-400 mb-2">Quick Method</h3><ol className="text-sm space-y-1"><li>1. Press WB button (top)</li><li>2. Rotate main dial</li><li>3. Press SET to confirm</li></ol></div>
            <div><h3 className="font-bold text-yellow-400 mb-2">Custom WB</h3><ol className="text-sm space-y-1"><li>1. Photograph white/gray card</li><li>2. Menu → Custom WB</li><li>3. Select the image</li><li>4. Set WB to Custom</li></ol></div>
          </div>
          <p className="text-sm text-gray-400 mt-4">Pro Tip: Shoot RAW to adjust white balance in post without quality loss</p>
        </div>
      </main>
    </div>
  );
}
