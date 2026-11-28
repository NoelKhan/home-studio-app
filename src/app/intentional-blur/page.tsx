import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Intentional Blur (ICM) | Home Studio Guide',
  description: 'Using Intentional Camera Movement for painterly effects.',
};

export default function IntentionalBlurPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Intentional Camera Movement (ICM)</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-500">Painting with the Sensor</h2>
            <p className="text-gray-300">
              Abandoning sharpness for abstract impressionism. moving the camera during a long exposure.
            </p>
          </section>

          <div className="space-y-4">
            <div className="border border-slate-600 p-4 rounded bg-slate-700/50">
               <h3 className="font-bold text-orange-300">The Vertical Pan</h3>
               <p className="text-gray-400 text-sm">Great for forests. Set shutter to 1/2s or 1s. Pan vertically while shooting to turn trees into streaks requiring imagination.</p>
            </div>
             <div className="border border-slate-600 p-4 rounded bg-slate-700/50">
               <h3 className="font-bold text-orange-300">The Zoom Burst</h3>
               <p className="text-gray-400 text-sm">Zoom your lens in or out while the shutter is open (1/15s - 1/2s). Creates a &quot;warp speed&quot; tunnel effect.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
