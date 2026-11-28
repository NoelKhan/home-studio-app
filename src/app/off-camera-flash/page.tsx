import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Off-Camera Flash | Home Studio Guide',
  description: 'Taking flash off the camera for professional lighting setups.',
};

export default function OffCameraFlashPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Off-Camera Flash (OCF)</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-purple-400">Why Go Off-Camera?</h2>
            <p className="text-gray-300">
              Light from the camera axis is flat and boring. Moving the flash to the side, above, or behind creates dimension, drama, and separation from backgrounds.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-purple-400">Triggering Methods</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Sync Cable</h3>
                <p className="text-sm text-gray-400">Cheap but limits mobility. Flash connects to camera via wire.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Optical (CLS/eTTL)</h3>
                <p className="text-sm text-gray-400">Built-in camera flash triggers off-camera units. Line of sight required. TTL possible.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-pink-300 mb-2">Radio Triggers</h3>
                <p className="text-sm text-gray-400">Most reliable. Works through walls. Godox, Pocket Wizard, Profoto. TTL or Manual.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-purple-400">Basic Setup: One Light Portrait</h2>
            <div className="bg-slate-700 p-5 rounded">
              <ol className="list-decimal list-inside space-y-3 text-gray-300">
                <li>Place flash on a light stand at <strong>45° to the side</strong> and <strong>45° above</strong> the subject&apos;s eye level.</li>
                <li>Attach a <strong>softbox or umbrella</strong> to diffuse the light.</li>
                <li>Set camera to Manual: ISO 100, f/5.6, 1/200s (sync speed).</li>
                <li>Set flash to Manual: Start at 1/8 power.</li>
                <li>Take a test shot. Adjust flash power up/down until exposure is correct.</li>
              </ol>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
