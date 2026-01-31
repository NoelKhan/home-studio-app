'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function WeatherPage() {
  const [conditions, setConditions] = useState('sunny');

  const weatherConditions = [
    {
      id: 'sunny',
      name: 'Bright Sun',
      icon: '☀️',
      ev: '15-16',
      settings: { iso: 100, aperture: 'f/11-16', shutter: '1/200-1/500' },
      tips: [
        'Use lens hood to prevent flare',
        'Shoot during golden hour for softer light',
        'Find open shade for portraits',
        'Use fill flash to reduce harsh shadows',
        'Polarizer can help with sky contrast'
      ],
      challenges: ['Harsh shadows', 'Squinting subjects', 'High contrast'],
      bestFor: ['Landscapes', 'Architecture', 'Street photography']
    },
    {
      id: 'partly-cloudy',
      name: 'Partly Cloudy',
      icon: '⛅',
      ev: '13-15',
      settings: { iso: 100, aperture: 'f/8-11', shutter: '1/125-1/250' },
      tips: [
        'Wait for cloud to soften sun for portraits',
        'Clouds act as natural diffuser',
        'Great for landscapes with dramatic skies',
        'Watch for changing light conditions',
        'Be ready to adjust settings quickly'
      ],
      challenges: ['Rapidly changing light', 'Inconsistent exposures'],
      bestFor: ['Portraits', 'Landscapes', 'Product photography outdoors']
    },
    {
      id: 'overcast',
      name: 'Overcast',
      icon: '☁️',
      ev: '12-14',
      settings: { iso: 200, aperture: 'f/5.6-8', shutter: '1/125-1/250' },
      tips: [
        'Perfect natural softbox for portraits',
        'Even lighting, no harsh shadows',
        'Great for macro photography',
        'Colors appear more saturated',
        'Add contrast in post-processing'
      ],
      challenges: ['Flat lighting', 'Grey skies', 'May need exposure compensation'],
      bestFor: ['Portraits', 'Macro', 'Product', 'Forest scenes']
    },
    {
      id: 'golden-hour',
      name: 'Golden Hour',
      icon: '🌅',
      ev: '11-14',
      settings: { iso: 100, aperture: 'f/2.8-8', shutter: '1/60-1/250' },
      tips: [
        'Warm, directional light ideal for portraits',
        'Shoot backlit for rim lighting effect',
        'Long shadows add depth to landscapes',
        'Fast-changing light - work quickly',
        'White balance: shade or cloudy for extra warmth'
      ],
      challenges: ['Short window of time', 'Rapidly changing light'],
      bestFor: ['Portraits', 'Landscapes', 'Silhouettes', 'Everything!']
    },
    {
      id: 'blue-hour',
      name: 'Blue Hour',
      icon: '🌆',
      ev: '4-8',
      settings: { iso: 400, aperture: 'f/4-8', shutter: '1/30-2s' },
      tips: [
        'Tripod essential for sharp images',
        'City lights balance with sky',
        'Cool tones create mood',
        '15-30 minutes before sunrise/after sunset',
        'Use remote release or timer'
      ],
      challenges: ['Low light', 'Camera shake', 'Short duration'],
      bestFor: ['Cityscapes', 'Architecture', 'Long exposures']
    },
    {
      id: 'rain',
      name: 'Rain',
      icon: '🌧️',
      ev: '10-12',
      settings: { iso: 400, aperture: 'f/4-5.6', shutter: '1/125-1/500' },
      tips: [
        'Protect camera with rain cover or bag',
        'Reflections create interesting compositions',
        'Fast shutter to freeze raindrops',
        'Slow shutter for rain streaks',
        'Shoot from covered areas'
      ],
      challenges: ['Protecting gear', 'Low light', 'Wet subjects'],
      bestFor: ['Street photography', 'Reflections', 'Moody portraits']
    },
    {
      id: 'fog',
      name: 'Fog/Mist',
      icon: '🌫️',
      ev: '11-13',
      settings: { iso: 200, aperture: 'f/5.6-8', shutter: '1/60-1/125' },
      tips: [
        'Creates depth and mystery',
        'Overexpose slightly (+0.5 to +1 EV)',
        'Simple compositions work best',
        'Silhouettes are very effective',
        'Moisture can affect lens - check frequently'
      ],
      challenges: ['Low contrast', 'Autofocus struggles', 'Lens fogging'],
      bestFor: ['Landscapes', 'Portraits', 'Silhouettes', 'Minimalist']
    },
    {
      id: 'snow',
      name: 'Snow',
      icon: '❄️',
      ev: '14-16',
      settings: { iso: 100, aperture: 'f/8-11', shutter: '1/250-1/500' },
      tips: [
        'Overexpose +1 to +2 EV for white snow',
        'Use lens hood to block falling snow',
        'Keep batteries warm (pocket)',
        'Let camera acclimate to avoid condensation',
        'Cold drains batteries fast'
      ],
      challenges: ['Exposure metering fooled by white', 'Cold batteries', 'Condensation'],
      bestFor: ['Landscapes', 'Portraits', 'Wildlife']
    },
    {
      id: 'night',
      name: 'Night',
      icon: '🌙',
      ev: '-2 to 8',
      settings: { iso: 1600, aperture: 'f/2.8-4', shutter: '1/30-30s' },
      tips: [
        'Tripod absolutely essential',
        'Use mirror lock-up or timer',
        'Manual focus with live view magnification',
        'High ISO noise acceptable',
        'Experiment with long exposures'
      ],
      challenges: ['Very low light', 'Noise', 'Focusing difficulty'],
      bestFor: ['Cityscapes', 'Star trails', 'Light painting', 'Astro']
    }
  ];

  const currentCondition = weatherConditions.find(w => w.id === conditions);

  const shootingTimes = [
    { time: 'Sunrise - 30min', quality: 'Blue Hour', ev: '4-8', icon: '🌌' },
    { time: 'Sunrise - 15min', quality: 'Pre-dawn glow', ev: '8-10', icon: '🌅' },
    { time: 'Sunrise ± 30min', quality: 'Golden Hour', ev: '11-14', icon: '☀️' },
    { time: 'Mid-morning', quality: 'Good light', ev: '14-15', icon: '🌤️' },
    { time: 'Midday', quality: 'Harsh overhead', ev: '15-16', icon: '☀️' },
    { time: 'Afternoon', quality: 'Good light', ev: '14-15', icon: '🌤️' },
    { time: 'Sunset ± 30min', quality: 'Golden Hour', ev: '11-14', icon: '🌅' },
    { time: 'Sunset + 15min', quality: 'Post-sunset glow', ev: '8-10', icon: '🌆' },
    { time: 'Sunset + 30min', quality: 'Blue Hour', ev: '4-8', icon: '🌌' },
    { time: 'Night', quality: 'Dark', ev: '-2 to 4', icon: '🌙' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Weather & Lighting Guide</h1>
        <p className="text-gray-400 mb-8">Camera settings and tips for different conditions</p>

        {/* Condition Selector */}
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2 mb-8">
          {weatherConditions.map(w => (
            <button
              key={w.id}
              onClick={() => setConditions(w.id)}
              className={`p-3 rounded-lg text-center transition-all ${
                conditions === w.id
                  ? 'bg-yellow-600 ring-2 ring-yellow-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{w.icon}</div>
              <div className="text-xs">{w.name}</div>
            </button>
          ))}
        </div>

        {/* Current Condition Details */}
        {currentCondition && (
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">{currentCondition.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold">{currentCondition.name}</h2>
                  <p className="text-gray-400">EV: {currentCondition.ev}</p>
                </div>
              </div>

              {/* Recommended Settings */}
              <div className="bg-gray-700 rounded-lg p-4 mb-4">
                <h3 className="font-semibold mb-3 text-yellow-400">📷 Canon 550D Settings</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-xs text-gray-400">ISO</div>
                    <div className="text-lg font-bold">{currentCondition.settings.iso}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Aperture</div>
                    <div className="text-lg font-bold">{currentCondition.settings.aperture}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Shutter</div>
                    <div className="text-lg font-bold">{currentCondition.settings.shutter}</div>
                  </div>
                </div>
              </div>

              {/* Best For */}
              <div className="mb-4">
                <h3 className="font-semibold mb-2 text-gray-400">Best For:</h3>
                <div className="flex flex-wrap gap-2">
                  {currentCondition.bestFor.map((item, i) => (
                    <span key={i} className="bg-green-900/50 px-3 py-1 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges */}
              <div>
                <h3 className="font-semibold mb-2 text-gray-400">Challenges:</h3>
                <div className="flex flex-wrap gap-2">
                  {currentCondition.challenges.map((item, i) => (
                    <span key={i} className="bg-red-900/50 px-3 py-1 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="font-semibold mb-4 text-yellow-400">💡 Pro Tips</h3>
              <ul className="space-y-3">
                {currentCondition.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-400">✓</span>
                    <span className="text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Daily Light Schedule */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🌅 Daily Light Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-700">
                  <th className="py-2 px-3">Time</th>
                  <th className="py-2 px-3">Quality</th>
                  <th className="py-2 px-3">EV Range</th>
                  <th className="py-2 px-3">Rating</th>
                </tr>
              </thead>
              <tbody>
                {shootingTimes.map((time, i) => (
                  <tr key={i} className="border-b border-gray-700">
                    <td className="py-2 px-3">
                      <span className="mr-2">{time.icon}</span>
                      {time.time}
                    </td>
                    <td className="py-2 px-3">{time.quality}</td>
                    <td className="py-2 px-3 font-mono">{time.ev}</td>
                    <td className="py-2 px-3">
                      {time.quality.includes('Golden') || time.quality.includes('Blue') ? (
                        <span className="text-yellow-400">⭐⭐⭐</span>
                      ) : time.quality.includes('Harsh') ? (
                        <span className="text-red-400">⭐</span>
                      ) : (
                        <span className="text-green-400">⭐⭐</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Reference */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-900/30 rounded-lg p-6">
            <h3 className="font-bold text-blue-400 mb-3">📷 Indoor vs Outdoor</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Bright indoor (window)</span>
                <span className="font-mono">EV 8-10</span>
              </div>
              <div className="flex justify-between">
                <span>Indoor artificial light</span>
                <span className="font-mono">EV 5-7</span>
              </div>
              <div className="flex justify-between">
                <span>Open shade outdoors</span>
                <span className="font-mono">EV 12-13</span>
              </div>
              <div className="flex justify-between">
                <span>Full sun outdoors</span>
                <span className="font-mono">EV 15-16</span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-900/30 rounded-lg p-6">
            <h3 className="font-bold text-yellow-400 mb-3">⚠️ Canon 550D Limits</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Max usable ISO (clean)</span>
                <span>ISO 800</span>
              </div>
              <div className="flex justify-between">
                <span>Acceptable noise</span>
                <span>ISO 1600</span>
              </div>
              <div className="flex justify-between">
                <span>Emergency only</span>
                <span>ISO 3200+</span>
              </div>
              <div className="flex justify-between">
                <span>Min shutter handheld</span>
                <span>1/focal length</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
