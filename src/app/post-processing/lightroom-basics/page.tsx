import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lightroom Basics | Home Studio Guide',
  description: 'Essential workflow for editing RAW photos.',
};

export default function LightroomPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Lightroom Basics</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-blue-400">The 5-Step Logic</h2>
            <ol className="list-decimal list-inside space-y-4 text-gray-300">
              <li>
                <strong className="text-white">Profile Correction:</strong> Enable &quot;Lens Corrections&quot; immediately to fix distortion and vignetting.
              </li>
              <li>
                <strong className="text-white">Crop & Straighten:</strong> Fix your composition before playing with colors.
              </li>
              <li>
                <strong className="text-white">Global Adjustments:</strong> Set Exposure, Contrast, and White Balance. Ideally, use &quot;Auto&quot; then tweak.
              </li>
              <li>
                <strong className="text-white">Local Adjustments:</strong> Use Masks (Linear Gradient for skies, Radial Gradient for faces) to dodge and burn.
              </li>
              <li>
                <strong className="text-white">Color Grading:</strong> Use the Color Grading wheels to inject teal into shadows and orange into highlights (classic look).
              </li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
