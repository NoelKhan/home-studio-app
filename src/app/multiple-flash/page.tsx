import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Multi-Flash (Stroboscopic) | Home Studio Guide',
  description: 'Capturing motion in a single frame using repeating flash bursts.',
};

export default function MultipleFlashPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Multi-Flash (Stroboscopic)</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-500">Freezing Motion Over Time</h2>
            <p className="text-gray-300">
              Unlike a standard long exposure which blurs motion, stroboscopic flash freezes the subject multiple times in the same frame, showing a clear trajectory.
            </p>
          </section>

          <div className="bg-slate-700 p-6 rounded-lg">
             <h3 className="text-xl font-bold mb-4">Required Settings</h3>
             <ul className="space-y-3">
                <li className="flex items-center">
                   <span className="bg-blue-600 w-24 py-1 text-center rounded text-sm font-bold mr-4">Mode</span>
                   <span>&quot;Multi&quot; or &quot;RPT&quot; (Repeating) mode on your speedlight.</span>
                </li>
                 <li className="flex items-center">
                   <span className="bg-blue-600 w-24 py-1 text-center rounded text-sm font-bold mr-4">Hz (Frequency)</span>
                   <span>Number of flashes per second. 10Hz = 10 flashes per second.</span>
                </li>
                 <li className="flex items-center">
                   <span className="bg-blue-600 w-24 py-1 text-center rounded text-sm font-bold mr-4">Count</span>
                   <span>Total number of flashes to fire.</span>
                </li>
                <li className="flex items-center">
                   <span className="bg-blue-600 w-24 py-1 text-center rounded text-sm font-bold mr-4">Shutter</span>
                   <span>Must be long enough to capture the sequence. (Count / Hz = Minimum Shutter Speed).</span>
                </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
