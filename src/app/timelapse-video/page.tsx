import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Timelapse Video | Home Studio Guide',
  description: 'Setup guides and examples for creating stunning timelapse videos.',
};

export default function TimelapsePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Timelapse Video</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Capturing Time</h2>
            <p className="text-gray-300">
              Timelapse photography compresses hours into seconds. Learn how to setup your camera, calculate intervals, and process sequences.
            </p>
          </section>

          <div className="bg-slate-700 p-5 rounded border border-slate-600">
            <h3 className="font-bold text-lg text-yellow-200 mb-3">Calculator: Interval Settings</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <span className="block text-gray-400">Clouds / Sky</span>
                    <span className="font-mono">2-5 seconds</span>
                </div>
                <div>
                    <span className="block text-gray-400">City Traffic</span>
                    <span className="font-mono">1-2 seconds</span>
                </div>
                <div>
                    <span className="block text-gray-400">Stars / Astro</span>
                    <span className="font-mono">20-30 seconds</span>
                </div>
                 <div>
                    <span className="block text-gray-400">Construction</span>
                    <span className="font-mono">5-10 minutes</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
