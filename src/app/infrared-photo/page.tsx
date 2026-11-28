import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Infrared Photography | Home Studio Guide',
  description: 'Techniques for shooting infrared light (filters vs modified cameras).',
};

export default function InfraredPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Infrared Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-rose-500">The Invisible Spectrum</h2>
            <p className="text-gray-300">
              Seeing the world in heat and light beyond human vision. Green foliage turns snowy white, and blue skies turn pitch black.
            </p>
          </section>

          <div className="space-y-4">
             <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-rose-300">Option 1: The IR Filter (R72)</h3>
                <p className="text-sm text-gray-400">Cheap ($30), but requires extremely long exposures (30s+). Tripod mandatory.</p>
             </div>
             <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-rose-300">Option 2: Camera Conversion</h3>
                <p className="text-sm text-gray-400">Expensive ($300+), involves removing the sensor&apos;s IR-cut filter. Allows handheld shooting.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
