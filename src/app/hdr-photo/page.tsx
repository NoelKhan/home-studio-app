import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HDR Photography | Home Studio Guide',
  description: 'High Dynamic Range photography techniques (bracketing).',
};

export default function HDRPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">HDR (High Dynamic Range)</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-500">Beyond the Sensor</h2>
            <p className="text-gray-300">
              When the sky is too bright and the shadows are too dark. Bracketing involves taking 3-5 shots at different exposures (-2, 0, +2) and merging them.
            </p>
          </section>

          <div className="flex justify-between items-center bg-black p-4 rounded border border-gray-700">
             <div className="text-center w-1/3 border-r border-gray-800">
                <span className="block font-bold text-gray-500">Highlights</span>
                <span className="text-xs text-gray-600">Underexposed Shot</span>
             </div>
             <div className="text-center w-1/3 border-r border-gray-800">
                <span className="block font-bold text-gray-400">Midtones</span>
                <span className="text-xs text-gray-600">Normal Shot</span>
             </div>
             <div className="text-center w-1/3">
                <span className="block font-bold text-white">Shadows</span>
                <span className="text-xs text-gray-600">Overexposed Shot</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
