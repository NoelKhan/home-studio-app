import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Exposure Triangle | Home Studio Guide',
  description: 'Mastering the relationship between Aperture, Shutter Speed, and ISO.',
};

export default function ExposureTrianglePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">The Exposure Triangle</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <p className="text-gray-300 text-lg">
            Three settings control how much light hits your sensor. Change one, and you must compensate with another.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-b from-blue-900/50 to-slate-700 p-5 rounded-lg border border-blue-500/50">
              <h2 className="text-xl font-bold text-blue-400 mb-3">Aperture (f/stop)</h2>
              <p className="text-sm text-gray-300 mb-3">Size of the lens opening.</p>
              <div className="text-sm space-y-1">
                <p><strong>f/1.8</strong> — Wide open. Lots of light. Blurry background.</p>
                <p><strong>f/8</strong> — Sweet spot for sharpness.</p>
                <p><strong>f/16</strong> — Small opening. Deep focus. Less light.</p>
              </div>
            </div>

            <div className="bg-gradient-to-b from-green-900/50 to-slate-700 p-5 rounded-lg border border-green-500/50">
              <h2 className="text-xl font-bold text-green-400 mb-3">Shutter Speed</h2>
              <p className="text-sm text-gray-300 mb-3">How long the sensor is exposed.</p>
              <div className="text-sm space-y-1">
                <p><strong>1/1000s</strong> — Freezes action. Sports.</p>
                <p><strong>1/125s</strong> — General handheld minimum.</p>
                <p><strong>1s+</strong> — Motion blur. Light trails. Tripod required.</p>
              </div>
            </div>

            <div className="bg-gradient-to-b from-yellow-900/50 to-slate-700 p-5 rounded-lg border border-yellow-500/50">
              <h2 className="text-xl font-bold text-yellow-400 mb-3">ISO</h2>
              <p className="text-sm text-gray-300 mb-3">Sensor sensitivity to light.</p>
              <div className="text-sm space-y-1">
                <p><strong>ISO 100</strong> — Cleanest image. Bright light.</p>
                <p><strong>ISO 800</strong> — Indoor. Some grain.</p>
                <p><strong>ISO 6400+</strong> — Low light. Noisy. Use sparingly.</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-700 p-4 rounded">
            <h3 className="font-bold text-lg mb-2">The Rule</h3>
            <p className="text-gray-300">
              If you <strong>open</strong> the aperture by one stop (f/4 → f/2.8), you must <strong>increase</strong> shutter speed by one stop (1/125 → 1/250) OR <strong>decrease</strong> ISO by one stop (400 → 200) to maintain the same exposure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
