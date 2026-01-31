import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Flash Basics | Home Studio Guide',
  description: 'Understanding speedlights, TTL, manual flash, and bounce techniques.',
};

export default function FlashBasicsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Flash Basics</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Why Flash?</h2>
            <p className="text-gray-300">
              Natural light is beautiful but uncontrollable. Flash lets you <strong>add</strong> light exactly where you need it, overpower harsh sun, or shoot in complete darkness.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">TTL vs Manual</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded border-l-4 border-green-500">
                <h3 className="font-bold text-green-300 mb-2">TTL (Through The Lens)</h3>
                <p className="text-sm text-gray-400">
                  The flash fires a pre-flash, the camera meters it, and automatically sets flash power. Great for run-and-gun events. Can be inconsistent.
                </p>
              </div>
              <div className="bg-slate-700 p-4 rounded border-l-4 border-blue-500">
                <h3 className="font-bold text-blue-300 mb-2">Manual Flash</h3>
                <p className="text-sm text-gray-400">
                  You set the power (1/1, 1/2, 1/4, 1/8...). Consistent results. Requires a light meter or trial-and-error. Preferred for studio.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Bounce Technique</h2>
            <div className="bg-slate-700 p-4 rounded">
              <p className="text-gray-300 mb-3">
                <strong>Never point flash directly at your subject.</strong> It creates harsh, flat light with ugly shadows.
              </p>
              <ul className="list-disc list-inside text-gray-400 space-y-2">
                <li><strong>Ceiling Bounce:</strong> Tilt flash head up 45-90°. Creates soft overhead light. Avoid colored ceilings.</li>
                <li><strong>Wall Bounce:</strong> Point flash at a white wall beside you. Creates directional soft light.</li>
                <li><strong>Bounce Card:</strong> Attach a white card to reflect some light forward for catchlights in eyes.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
