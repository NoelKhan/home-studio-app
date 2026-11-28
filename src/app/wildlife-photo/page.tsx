import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wildlife Photography | Home Studio Guide',
  description: 'Techniques for photographing animals in their natural habitat.',
};

export default function WildlifePhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Wildlife Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-amber-400">Patience & Preparation</h2>
            <p className="text-gray-300">
              Wildlife photography is 90% waiting, 9% being in the right place, and 1% clicking the shutter. Research animal behavior before you go.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-amber-400">Essential Gear</h2>
            <div className="space-y-3">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold">Telephoto Lens (400mm+)</h3>
                <p className="text-sm text-gray-400">You can&apos;t get close. 100-400mm zoom is versatile. 600mm primes are the gold standard.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold">Fast Continuous AF</h3>
                <p className="text-sm text-gray-400">Animals move unpredictably. Modern mirrorless with animal eye-AF is a game changer.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold">High Frame Rate</h3>
                <p className="text-sm text-gray-400">10+ fps to capture the decisive moment in a burst.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-amber-400">Camera Settings</h2>
            <div className="bg-slate-700 p-5 rounded">
              <ul className="space-y-2 text-gray-300">
                <li><strong>Shutter Speed:</strong> 1/1000s minimum for birds in flight. 1/500s for walking mammals.</li>
                <li><strong>Aperture:</strong> Wide open (f/4-f/5.6) for subject isolation and faster shutter.</li>
                <li><strong>ISO:</strong> Auto ISO with a max limit (e.g., 6400). Let the camera adapt.</li>
                <li><strong>Focus Mode:</strong> Continuous AF (AF-C) with animal/bird detection ON.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
