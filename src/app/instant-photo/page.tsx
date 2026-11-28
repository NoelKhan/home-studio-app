import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Instant Photography | Home Studio Guide',
  description: 'Polaroid and Instax creative techniques.',
};

export default function InstantPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Instant Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-400">The Magic of Now</h2>
            <p className="text-gray-300">
              Creative techniques for Polaroid and Instax: emulsion lifts, double exposures, and creating physical collages.
            </p>
          </section>

          <div className="bg-white text-black p-4 rotate-1 rounded shadow-lg w-64 mx-auto">
             <div className="bg-black aspect-square mb-4"></div>
             <p className="font-handwriting text-center">Shake it like a...</p>
             <p className="text-xs text-center text-gray-500">(Actually don&apos;t shake it, it ruins the chemistry)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
