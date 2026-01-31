'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

export default function GoldenHourPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const magicHours = [
    { name: 'Blue Hour (Morning)', time: '30-45 min before sunrise', color: 'from-blue-900 to-indigo-800', light: 'Deep blue, mystical', best: 'Cityscapes, seascapes, moody portraits' },
    { name: 'Golden Hour (Morning)', time: 'First hour after sunrise', color: 'from-orange-400 to-yellow-300', light: 'Warm, soft, directional', best: 'Portraits, landscapes, everything!' },
    { name: 'Harsh Midday', time: '10am - 4pm', color: 'from-gray-200 to-white', light: 'Hard, overhead, contrasty', best: 'Avoid or use fill flash, seek shade' },
    { name: 'Golden Hour (Evening)', time: 'Last hour before sunset', color: 'from-orange-500 to-red-400', light: 'Warm, golden, magical', best: 'Portraits, landscapes, silhouettes' },
    { name: 'Blue Hour (Evening)', time: '30-45 min after sunset', color: 'from-indigo-800 to-purple-900', light: 'Cool blue, ambient lights balance', best: 'Cityscapes, architecture, night transitions' }
  ];

  const goldenHourTips = [
    { tip: 'Arrive 30 min early', detail: 'Scout location, set up, best light is brief' },
    { tip: 'Shoot into the sun', detail: 'Backlight creates rim light and lens flare' },
    { tip: 'Use a reflector', detail: 'Fill shadows when sun is behind subject' },
    { tip: 'Lower your white balance', detail: '5000-5500K enhances golden tones' },
    { tip: 'Expose for highlights', detail: 'Preserve sunset colors, lift shadows in post' },
    { tip: 'Move quickly', detail: 'Light changes fast - have your shots planned' }
  ];

  const settingsGuide = [
    { condition: 'Backlit Portrait', aperture: 'f/2.8', shutter: '1/200', iso: '100-400', notes: 'Expose for face, let background blow' },
    { condition: 'Golden Landscape', aperture: 'f/8-11', shutter: '1/60-1/125', iso: '100', notes: 'Tripod helpful for sharpness' },
    { condition: 'Silhouette', aperture: 'f/8', shutter: '1/250+', iso: '100', notes: 'Expose for sky, subject goes black' },
    { condition: 'Lens Flare', aperture: 'f/8-11', shutter: 'varies', iso: '100', notes: 'Smaller aperture = star flare' },
    { condition: 'Blue Hour City', aperture: 'f/8', shutter: '1-10s', iso: '100-400', notes: 'Tripod required' }
  ];

  const comparisonData = [
    { aspect: 'Light Direction', golden: 'Low, angled, directional', midday: 'Overhead, straight down' },
    { aspect: 'Shadow Quality', golden: 'Long, soft, flattering', midday: 'Short, harsh, unflattering' },
    { aspect: 'Color Temperature', golden: 'Warm (3000-4000K)', midday: 'Neutral (5500K+)' },
    { aspect: 'Contrast', golden: 'Lower, manageable', midday: 'High, difficult' },
    { aspect: 'Skin Tones', golden: 'Glowing, healthy', midday: 'Harsh, needs work' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 Golden Hour Guide</h1>
        <p className="text-gray-400 mb-8">Master the magic hours of photography</p>

        {/* Current Time */}
        <div className="bg-gray-800 rounded-xl p-4 mb-8 text-center">
          <div className="text-3xl font-bold">{currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
          <p className="text-gray-400 text-sm">Check sunrise/sunset times for your location</p>
        </div>

        {/* Magic Hours Timeline */}
        <h2 className="text-2xl font-bold mb-4">⏰ The Magic Hours</h2>
        <div className="space-y-4 mb-8">
          {magicHours.map((hour, i) => (
            <div key={i} className={`bg-gradient-to-r ${hour.color} rounded-xl p-4`}>
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <h3 className="font-bold text-lg">{hour.name}</h3>
                  <p className="text-sm opacity-90">{hour.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm"><strong>Light:</strong> {hour.light}</p>
                  <p className="text-sm"><strong>Best for:</strong> {hour.best}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Settings Guide */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <table className="w-full text-sm">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-3 py-2 text-left">Situation</th>
                <th className="px-3 py-2">Aperture</th>
                <th className="px-3 py-2">Shutter</th>
                <th className="px-3 py-2">ISO</th>
                <th className="px-3 py-2 text-left hidden sm:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {settingsGuide.map((row, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 font-medium">{row.condition}</td>
                  <td className="px-3 py-2 text-center text-blue-400">{row.aperture}</td>
                  <td className="px-3 py-2 text-center text-green-400">{row.shutter}</td>
                  <td className="px-3 py-2 text-center text-yellow-400">{row.iso}</td>
                  <td className="px-3 py-2 text-gray-400 hidden sm:table-cell">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tips */}
        <h2 className="text-2xl font-bold mb-4">💡 Golden Hour Tips</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {goldenHourTips.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400 mb-1">{item.tip}</h3>
              <p className="text-sm text-gray-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="bg-gradient-to-r from-orange-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">🌅 vs ☀️ Golden Hour vs Midday</h2>
          <div className="space-y-3">
            {comparisonData.map((item, i) => (
              <div key={i} className="grid grid-cols-3 gap-4 text-sm">
                <div className="font-medium">{item.aspect}</div>
                <div className="text-orange-400">{item.golden}</div>
                <div className="text-gray-400">{item.midday}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}