import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Concert Photography | Home Studio Guide',
  description: 'Shooting live music in low light conditions.',
};

export default function ConcertPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Concert Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-purple-500">Pit Etiquette & Settings</h2>
            <p className="text-gray-300">
              Surviving the &quot;First 3 Songs, No Flash&quot; rule. High ISO performance, fast primes, and anticipating the beat drop.
            </p>
          </section>

          <div className="bg-slate-700 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold">Golden Settings</h3>
            <p className="font-mono text-sm mt-2">Mode: Manual | Aperture: f/1.8 - f/2.8 | Shutter: 1/160+ | ISO: Auto (Max 6400) | AF: Continuous Point</p>
          </div>
        </div>
      </div>
    </div>
  );
}
