import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Camera Basics | Home Studio Guide',
  description: 'Understanding your camera body, sensor types, and essential controls.',
};

export default function CameraBasicsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Camera Basics</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Sensor Sizes</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-4 bg-slate-700 p-3 rounded">
                <div className="w-20 h-14 bg-orange-500/50 border-2 border-orange-500 rounded flex items-center justify-center text-xs">Full Frame</div>
                <div><strong>Full Frame (35mm)</strong> — Best low light, shallowest depth of field. Pro cameras.</div>
              </div>
              <div className="flex items-center gap-4 bg-slate-700 p-3 rounded">
                <div className="w-16 h-11 bg-blue-500/50 border-2 border-blue-500 rounded flex items-center justify-center text-xs">APS-C</div>
                <div><strong>APS-C (Crop)</strong> — 1.5x crop factor. Good balance of price/performance. Most enthusiast cameras.</div>
              </div>
              <div className="flex items-center gap-4 bg-slate-700 p-3 rounded">
                <div className="w-12 h-9 bg-purple-500/50 border-2 border-purple-500 rounded flex items-center justify-center text-xs">M43</div>
                <div><strong>Micro 4/3</strong> — 2x crop. Smaller, lighter bodies. Great for video. Deeper depth of field.</div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Essential Controls</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Shooting Modes</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li><strong className="text-white">M</strong> — Manual (you control everything)</li>
                  <li><strong className="text-white">A/Av</strong> — Aperture Priority (you set aperture, camera sets shutter)</li>
                  <li><strong className="text-white">S/Tv</strong> — Shutter Priority (you set shutter, camera sets aperture)</li>
                  <li><strong className="text-white">P</strong> — Program (camera decides, but you can shift)</li>
                </ul>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Focus Modes</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li><strong className="text-white">AF-S / One-Shot</strong> — For stationary subjects</li>
                  <li><strong className="text-white">AF-C / AI Servo</strong> — For moving subjects (tracks continuously)</li>
                  <li><strong className="text-white">MF</strong> — Manual focus for precision work</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
