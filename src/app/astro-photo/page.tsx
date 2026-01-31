import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Astrophotography | Home Studio Guide',
  description: 'Capturing the Milky Way, star trails, and deep sky objects.',
};

export default function AstroPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Astrophotography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-indigo-400">Night Photography</h2>
            <p className="text-gray-300">
              Shooting the Milky Way with the 500 Rule vs NPF Rule. Star trackers vs stacking in Sequator/DeepSkyStacker.
            </p>
          </section>

          <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 text-center">
             <div className="text-yellow-100 text-sm mb-2">Calculator</div>
             <h3 className="text-2xl font-bold mb-4">The 500 Rule</h3>
             <p className="font-mono bg-black p-2 rounded inline-block">500 ÷ Focal Length = Max Shutter Speed</p>
             <p className="text-xs text-gray-500 mt-2">(Example: 500 ÷ 18mm = 27 seconds)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
