import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Underwater Photography | Home Studio Guide',
  description: 'Gear and techniques for shooting beneath the surface.',
};

export default function UnderwaterPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Underwater Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">Beneath the Surface</h2>
            <p className="text-gray-300">
              From snorkel snaps to deep dives. Understanding light refraction, color loss at depth, and managing housing leaks.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-cyan-200">The Red Filter</h3>
                <p className="text-xs mt-1 text-gray-300">Essential for restoring red tones lost below 15 feet of water.</p>
            </div>
             <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-cyan-200">Strobes</h3>
                <p className="text-xs mt-1 text-gray-300">On-camera flash creates backscatter (illuminated dust). Use off-camera strobes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
