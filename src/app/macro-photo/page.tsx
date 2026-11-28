import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Macro Photography | Home Studio Guide',
  description: 'Extreme close-up photography of tiny subjects.',
};

export default function MacroPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Macro Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-lime-400">What is &quot;True&quot; Macro?</h2>
            <p className="text-gray-300">
              1:1 magnification ratio means the subject is projected onto the sensor at life-size. A 1cm bug appears 1cm on a full-frame sensor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-lime-400">Gear Options</h2>
            <div className="space-y-3">
              <div className="bg-slate-700 p-4 rounded flex items-start gap-4">
                <span className="text-2xl">🔬</span>
                <div>
                  <h3 className="font-bold">Dedicated Macro Lens</h3>
                  <p className="text-sm text-gray-400">Best quality. 90mm-105mm is ideal for insects (more working distance).</p>
                </div>
              </div>
              <div className="bg-slate-700 p-4 rounded flex items-start gap-4">
                <span className="text-2xl">🔗</span>
                <div>
                  <h3 className="font-bold">Extension Tubes</h3>
                  <p className="text-sm text-gray-400">Cheap rings between lens and body. Allows closer focusing. No glass, no quality loss.</p>
                </div>
              </div>
              <div className="bg-slate-700 p-4 rounded flex items-start gap-4">
                <span className="text-2xl">🔄</span>
                <div>
                  <h3 className="font-bold">Reverse Ring</h3>
                  <p className="text-sm text-gray-400">Mount a lens backwards on the camera. Extreme magnification. Manual everything.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-lime-400">The Depth of Field Problem</h2>
            <div className="bg-red-900/30 border border-red-500/50 p-4 rounded">
              <p className="text-gray-300 text-sm">
                At macro distances, depth of field becomes <strong>paper thin</strong>—often less than 1mm even at f/16. Solutions:
              </p>
              <ul className="list-disc list-inside text-gray-400 text-sm mt-2">
                <li><strong>Focus Stacking:</strong> Take many shots at different focus points, merge in software.</li>
                <li><strong>Smaller Aperture:</strong> f/16-f/22 (but diffraction softens the image).</li>
                <li><strong>Parallel to Subject:</strong> Keep the camera sensor parallel to the subject&apos;s plane.</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
