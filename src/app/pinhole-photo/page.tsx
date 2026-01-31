import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pinhole Photography | Home Studio Guide',
  description: 'Lensless photography guide: building cameras and long exposures.',
};

export default function PinholePhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Pinhole Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-200">The Camera Obscura</h2>
            <p className="text-gray-300">
              Going back to basics. No lens, just a tiny hole and physics. How to build a pinhole camera from a body cap or a shoebox.
            </p>
          </section>

          <div className="bg-slate-700 p-4 border-dashed border-2 border-slate-500 rounded text-center">
             <h3 className="font-bold text-lg mb-2">DIY Body Cap Pinhole</h3>
             <ul className="text-left list-disc list-inside text-gray-300 inline-block">
                <li>Spare Body Cap</li>
                <li>Aluminum Can fragment</li>
                <li>Sewing Needle (Size 10)</li>
                <li>Black Tape</li>
             </ul>
             <p className="mt-4 text-sm font-mono text-yellow-400">Result: dreamy, infinite depth of field images.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
