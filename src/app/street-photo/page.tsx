import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Street Photography | Home Studio Guide',
  description: 'Capturing candid moments in public spaces.',
};

export default function StreetPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Street Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-rose-400">The Art of the Candid</h2>
            <p className="text-gray-300">
              Documenting life as it happens. Unposed, unscripted, authentic. The best street photos capture decisive moments that tell a story.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-rose-400">Gear Philosophy</h2>
            <div className="bg-slate-700 p-5 rounded">
              <p className="text-gray-300 mb-3"><strong>Less is more.</strong> A big DSLR intimidates subjects. Consider:</p>
              <ul className="list-disc list-inside text-gray-400 space-y-1">
                <li>Small mirrorless camera (Fuji X100V, Ricoh GR III)</li>
                <li>One prime lens (28mm, 35mm, or 50mm)</li>
                <li>No flash (blend in)</li>
                <li>Quiet shutter (electronic or leaf shutter)</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-rose-400">Techniques</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-rose-300 mb-2">Zone Focusing</h3>
                <p className="text-sm text-gray-400">Pre-focus to a set distance (3 meters). Set f/8-f/11. Everything in that zone is sharp. React instantly.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-rose-300 mb-2">Shooting from the Hip</h3>
                <p className="text-sm text-gray-400">Hold camera at waist level. Tilt screen up. Shoot without raising to eye. Less intimidating.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-rose-300 mb-2">The Fishing Spot</h3>
                <p className="text-sm text-gray-400">Find an interesting background. Wait for the right person to walk into frame. Patience.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-rose-300 mb-2">Layers</h3>
                <p className="text-sm text-gray-400">Look for foreground, midground, and background elements that interact to create depth.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
