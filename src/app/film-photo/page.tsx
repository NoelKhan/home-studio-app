import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Film Photography | Home Studio Guide',
  description: 'Analog photography guide: 35mm stocks, developing, and scanning.',
};

export default function FilmPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Film Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-amber-600">Analog Soul</h2>
            <p className="text-gray-300">
              The resurgence of 35mm. Understanding film latitude (Portra 400 loves light), C-41 home developing kits, and DSLR scanning.
            </p>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-yellow-900/30 p-4 rounded border border-yellow-800">
                <h3 className="font-bold text-amber-500">Kodak Portra</h3>
                <p className="text-xs text-gray-400">Warm skin tones, huge dynamic range.</p>
            </div>
            <div className="bg-green-900/30 p-4 rounded border border-green-800">
                <h3 className="font-bold text-green-500">Fujifilm Superia</h3>
                <p className="text-xs text-gray-400">Cooler tones, great for street/nature.</p>
            </div>
            <div className="bg-gray-700/30 p-4 rounded border border-gray-600">
                <h3 className="font-bold text-gray-400">Ilford HP5</h3>
                <p className="text-xs text-gray-500">Classic B&W, easy to push to 1600.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
