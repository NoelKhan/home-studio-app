import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Photoshop Compositing | Home Studio Guide',
  description: 'Merging multiple images into a single seamless scene.',
};

export default function CompositingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Photoshop Compositing</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-blue-400">The Golden Rules of Compositing</h2>
             <div className="grid gap-4">
                <div className="bg-slate-700 p-4 rounded">
                    <h3 className="font-bold text-white mb-1">1. Match the Perspective</h3>
                    <p className="text-gray-400 text-sm">You cannot put a model shot from above onto a background shot from below. The horizon lines must align.</p>
                </div>
                 <div className="bg-slate-700 p-4 rounded">
                    <h3 className="font-bold text-white mb-1">2. Match the Light Direction</h3>
                    <p className="text-gray-400 text-sm">If the background sun is on the left, your subject needs a shadow on the right. Paint shadows manually if needed.</p>
                </div>
                 <div className="bg-slate-700 p-4 rounded">
                    <h3 className="font-bold text-white mb-1">3. Color Harmony</h3>
                    <p className="text-gray-400 text-sm">Use a &quot;Color Lookup&quot; adjustment layer on top of everything to unify all layers with a single grade.</p>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
