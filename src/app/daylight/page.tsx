'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface SunTimes {
  sunrise: string;
  sunset: string;
  goldenHourMorning: { start: string; end: string };
  goldenHourEvening: { start: string; end: string };
  blueHourMorning: { start: string; end: string };
  blueHourEvening: { start: string; end: string };
  solarNoon: string;
  dayLength: string;
}

export default function DaylightPage() {
  const [latitude, setLatitude] = useState(40.7128); // NYC default
  const [longitude, setLongitude] = useState(-74.006);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [sunTimes, setSunTimes] = useState<SunTimes | null>(null);
  const [locationName, setLocationName] = useState('New York, NY');
  const [loading, setLoading] = useState(false);

  const calculateSunTimes = (lat: number, lng: number, dateStr: string): SunTimes => {
    const d = new Date(dateStr);
    const dayOfYear = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000);
    
    // Simplified sun calculation
    const radLat = lat * Math.PI / 180;
    const decl = -23.45 * Math.cos(2 * Math.PI * (dayOfYear + 10) / 365) * Math.PI / 180;
    const hourAngle = Math.acos(-Math.tan(radLat) * Math.tan(decl));
    const hourAngleDeg = hourAngle * 180 / Math.PI;
    
    const solarNoonMinutes = 720 - (lng * 4);
    const sunriseMinutes = solarNoonMinutes - (hourAngleDeg * 4);
    const sunsetMinutes = solarNoonMinutes + (hourAngleDeg * 4);
    
    const formatTime = (minutes: number) => {
      const hrs = Math.floor(minutes / 60);
      const mins = Math.floor(minutes % 60);
      const period = hrs >= 12 ? 'PM' : 'AM';
      const displayHrs = hrs > 12 ? hrs - 12 : hrs === 0 ? 12 : hrs;
      return `${displayHrs}:${mins.toString().padStart(2, '0')} ${period}`;
    };

    const dayLengthMins = sunsetMinutes - sunriseMinutes;
    const hours = Math.floor(dayLengthMins / 60);
    const mins = Math.floor(dayLengthMins % 60);

    return {
      sunrise: formatTime(sunriseMinutes),
      sunset: formatTime(sunsetMinutes),
      goldenHourMorning: {
        start: formatTime(sunriseMinutes),
        end: formatTime(sunriseMinutes + 60)
      },
      goldenHourEvening: {
        start: formatTime(sunsetMinutes - 60),
        end: formatTime(sunsetMinutes)
      },
      blueHourMorning: {
        start: formatTime(sunriseMinutes - 30),
        end: formatTime(sunriseMinutes)
      },
      blueHourEvening: {
        start: formatTime(sunsetMinutes),
        end: formatTime(sunsetMinutes + 30)
      },
      solarNoon: formatTime(solarNoonMinutes),
      dayLength: `${hours}h ${mins}m`
    };
  };

  useEffect(() => {
    setSunTimes(calculateSunTimes(latitude, longitude, date));
  }, [latitude, longitude, date]);

  const getLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
          setLocationName('Your Location');
          setLoading(false);
        },
        () => {
          alert('Could not get location. Using default.');
          setLoading(false);
        }
      );
    }
  };

  const presetLocations = [
    { name: 'New York, NY', lat: 40.7128, lng: -74.006 },
    { name: 'Los Angeles, CA', lat: 34.0522, lng: -118.2437 },
    { name: 'London, UK', lat: 51.5074, lng: -0.1278 },
    { name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503 },
    { name: 'Sydney, Australia', lat: -33.8688, lng: 151.2093 },
    { name: 'Dubai, UAE', lat: 25.2048, lng: 55.2708 },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">🌤️ Daylight Calculator</h1>
        <p className="text-gray-400 mb-8">Find the best times for natural light photography</p>

        {/* Location Input */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">📍 Location</h2>
          
          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Latitude</label>
              <input
                type="number"
                step="0.0001"
                value={latitude}
                onChange={(e) => setLatitude(parseFloat(e.target.value))}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Longitude</label>
              <input
                type="number"
                step="0.0001"
                value={longitude}
                onChange={(e) => setLongitude(parseFloat(e.target.value))}
                className="w-full bg-gray-700 rounded-lg px-4 py-2"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={getLocation}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm"
            >
              {loading ? '📍 Getting...' : '📍 Use My Location'}
            </button>
            {presetLocations.map(loc => (
              <button
                key={loc.name}
                onClick={() => {
                  setLatitude(loc.lat);
                  setLongitude(loc.lng);
                  setLocationName(loc.name);
                }}
                className={`px-3 py-2 rounded-lg text-sm ${
                  locationName === loc.name ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {loc.name}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-gray-700 rounded-lg px-4 py-2"
            />
          </div>
        </div>

        {sunTimes && (
          <>
            {/* Main Sun Times */}
            <div className="grid gap-4 md:grid-cols-3 mb-6">
              <div className="bg-gradient-to-br from-orange-900 to-yellow-900 rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">🌅</div>
                <h3 className="font-semibold mb-1">Sunrise</h3>
                <p className="text-2xl font-bold">{sunTimes.sunrise}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-900 to-cyan-900 rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">☀️</div>
                <h3 className="font-semibold mb-1">Solar Noon</h3>
                <p className="text-2xl font-bold">{sunTimes.solarNoon}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-900 to-red-900 rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">🌇</div>
                <h3 className="font-semibold mb-1">Sunset</h3>
                <p className="text-2xl font-bold">{sunTimes.sunset}</p>
              </div>
            </div>

            {/* Golden & Blue Hours */}
            <div className="bg-gray-800 rounded-xl p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">✨ Best Photography Times</h2>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-400 mb-2">🌅 Morning Golden Hour</h3>
                  <p className="text-xl font-mono">{sunTimes.goldenHourMorning.start} - {sunTimes.goldenHourMorning.end}</p>
                  <p className="text-sm text-gray-400 mt-1">Warm, soft, directional light</p>
                </div>
                <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-400 mb-2">🌇 Evening Golden Hour</h3>
                  <p className="text-xl font-mono">{sunTimes.goldenHourEvening.start} - {sunTimes.goldenHourEvening.end}</p>
                  <p className="text-sm text-gray-400 mt-1">Rich, golden, dramatic light</p>
                </div>
                <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-400 mb-2">🌌 Morning Blue Hour</h3>
                  <p className="text-xl font-mono">{sunTimes.blueHourMorning.start} - {sunTimes.blueHourMorning.end}</p>
                  <p className="text-sm text-gray-400 mt-1">Cool, moody, ethereal light</p>
                </div>
                <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-lg p-4">
                  <h3 className="font-semibold text-indigo-400 mb-2">🌃 Evening Blue Hour</h3>
                  <p className="text-xl font-mono">{sunTimes.blueHourEvening.start} - {sunTimes.blueHourEvening.end}</p>
                  <p className="text-sm text-gray-400 mt-1">Deep blue, magical twilight</p>
                </div>
              </div>
            </div>

            {/* Day Length */}
            <div className="bg-gray-800 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Day Length</h3>
                  <p className="text-gray-400 text-sm">Total daylight hours</p>
                </div>
                <p className="text-3xl font-bold text-yellow-400">{sunTimes.dayLength}</p>
              </div>
            </div>
          </>
        )}

        {/* Tips */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Natural Light Tips</h2>
          <div className="grid gap-4 md:grid-cols-2 text-sm">
            <div>
              <h3 className="font-medium text-yellow-400 mb-2">Golden Hour</h3>
              <ul className="text-gray-300 space-y-1">
                <li>• Best for portraits and landscapes</li>
                <li>• Warm color temperature (~3000K)</li>
                <li>• Soft shadows, flattering skin tones</li>
                <li>• Position subject facing sun for rim light</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-blue-400 mb-2">Blue Hour</h3>
              <ul className="text-gray-300 space-y-1">
                <li>• Great for cityscapes, moody portraits</li>
                <li>• Cool color temperature (~10000K)</li>
                <li>• May need tripod due to low light</li>
                <li>• Mix with artificial lights for contrast</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-400 mb-2">Midday Sun</h3>
              <ul className="text-gray-300 space-y-1">
                <li>• Harsh shadows - use fill or reflector</li>
                <li>• Find open shade for portraits</li>
                <li>• Good for high-contrast B&W</li>
                <li>• Window light is softer indoors</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-green-400 mb-2">Overcast Days</h3>
              <ul className="text-gray-300 space-y-1">
                <li>• Giant softbox - even, diffused light</li>
                <li>• No harsh shadows on faces</li>
                <li>• All-day shooting window</li>
                <li>• May need exposure compensation +1</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
