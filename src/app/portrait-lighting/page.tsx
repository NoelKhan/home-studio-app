import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portrait Lighting Patterns | Home Studio Guide',
  description: 'Classic lighting setups: Rembrandt, Loop, Butterfly, Split, and Broad vs Short.',
};

export default function PortraitLightingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Portrait Lighting Patterns</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <p className="text-gray-300">
            These classic patterns have been used for centuries. Master them, and you can light any face.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-700 p-5 rounded">
              <h3 className="text-xl font-bold text-amber-400 mb-2">Rembrandt</h3>
              <p className="text-sm text-gray-400 mb-2">Named after the painter. Dramatic and moody.</p>
              <p className="text-gray-300 text-sm">
                <strong>Signature:</strong> A triangle of light on the shadow-side cheek. Created by placing light at 45° to the side and above.
              </p>
            </div>

            <div className="bg-slate-700 p-5 rounded">
              <h3 className="text-xl font-bold text-amber-400 mb-2">Loop</h3>
              <p className="text-sm text-gray-400 mb-2">Most versatile and flattering.</p>
              <p className="text-gray-300 text-sm">
                <strong>Signature:</strong> A small shadow of the nose loops down toward the cheek (but doesn&apos;t touch it). Light slightly higher and to the side.
              </p>
            </div>

            <div className="bg-slate-700 p-5 rounded">
              <h3 className="text-xl font-bold text-amber-400 mb-2">Butterfly (Paramount)</h3>
              <p className="text-sm text-gray-400 mb-2">Glamorous, classic Hollywood.</p>
              <p className="text-gray-300 text-sm">
                <strong>Signature:</strong> A butterfly-shaped shadow under the nose. Light is directly in front and above the face.
              </p>
            </div>

            <div className="bg-slate-700 p-5 rounded">
              <h3 className="text-xl font-bold text-amber-400 mb-2">Split</h3>
              <p className="text-sm text-gray-400 mb-2">Dramatic, edgy, mysterious.</p>
              <p className="text-gray-300 text-sm">
                <strong>Signature:</strong> Half the face is lit, half is in shadow. Light is directly to the side (90°).
              </p>
            </div>
          </div>

          <section className="border-t border-slate-600 pt-6">
            <h2 className="text-xl font-bold text-white mb-4">Broad vs Short Lighting</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-teal-300">Broad Lighting</h3>
                <p className="text-sm text-gray-400">The side of the face <em>toward</em> the camera is lit. Makes faces appear wider. Good for thin faces.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-teal-300">Short Lighting</h3>
                <p className="text-sm text-gray-400">The side of the face <em>away</em> from the camera is lit. Slimming effect. Good for round faces.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
