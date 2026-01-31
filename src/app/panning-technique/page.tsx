import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Panning Technique | Home Studio Guide',
  description: 'Mastering motion blur using the panning technique.',
};

export default function PanningPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Panning Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Speed & Blur</h2>
            <p className="text-gray-300">
              The art of tracking a moving subject while using a slow shutter speed. The result? A sharp subject against a beautifully streaked, blurry background.
            </p>
          </section>

          <div className="bg-slate-700 p-4 rounded border-l-4 border-yellow-400">
             <h3 className="font-bold text-white mb-2">The Formula</h3>
             <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li><strong>Shutter Speed:</strong> 1/30 to 1/60 (start here)</li>
                <li><strong>Focus:</strong> AI Servo / Continuous AF</li>
                <li><strong>Motion:</strong> Move your hips, not just your hands. Follow through even after the click.</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
