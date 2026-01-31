import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Photo Books | Home Studio Guide',
  description: 'Premium photo books options, paper types, and cover materials.',
};

export default function PhotoBookPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Photo Books</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-purple-400">Book Options</h2>
            <p className="text-gray-300">
              High-quality printed photo books perfect for family sessions and portfolios.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-700 p-4 rounded border border-slate-600">
              <h3 className="font-bold text-lg mb-2">Hardcover Layflat</h3>
              <ul className="text-sm text-gray-300 list-disc list-inside">
                <li>Thick archival paper</li>
                <li>Seamless panoramic spreads</li>
                <li>Matte or glossy finish</li>
              </ul>
            </div>
            <div className="bg-slate-700 p-4 rounded border border-slate-600">
              <h3 className="font-bold text-lg mb-2">Softcover Magazine</h3>
              <ul className="text-sm text-gray-300 list-disc list-inside">
                <li>Flexible binding</li>
                <li>Editorial style layout</li>
                <li>Perfect for casual shoots</li>
              </ul>
            </div>
            <div className="bg-slate-700 p-4 rounded border border-slate-600">
              <h3 className="font-bold text-lg mb-2">Portfolio Book</h3>
              <ul className="text-sm text-gray-300 list-disc list-inside">
                <li>Professional presentation</li>
                <li>Leather or linen cover</li>
                <li>Custom embossing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
