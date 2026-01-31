import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hyperlapse | Home Studio Guide',
  description: 'Techniques for creating moving timelapse videos (hyperlapse).',
};

export default function HyperlapsePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Hyperlapse</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Moving Through Time</h2>
            <p className="text-gray-300">
              Unlike a static timelapse, a hyperlapse involves moving the camera between each shot. This creates a dynamic, flying effect.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Technique 1: The Anchor Point</h3>
                <p className="text-sm text-gray-300">
                    Pick a fixed point in the scene (e.g., top of a building). Keep that point in the exact same spot in your frame for every single photo while you walk.
                </p>
            </div>
            <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold mb-2">Technique 2: Stabilization</h3>
                <p className="text-sm text-gray-300">
                    Post-processing is key. Use After Effects Warp Stabilizer or dedicated hyperlapse software to smooth out the handheld jitter.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
