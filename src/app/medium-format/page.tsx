import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medium Format | Home Studio Guide',
  description: 'Guide to medium format photography (120 film and digital).',
};

export default function MediumFormatPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Medium Format</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-teal-600">The 120 Look</h2>
            <p className="text-gray-300">
              Why larger sensors/negatives matter. Shallow depth of field at wider angles, insane resolution, and the famous &quot;3D Pop&quot; effect.
            </p>
          </section>

          <div className="bg-slate-700 p-4 rounded text-center">
             <h3 className="text-lg font-bold mb-2">Format Comparison</h3>
             <div className="flex justify-center items-end space-x-4 h-32 pb-2">
                <div className="w-8 h-6 bg-gray-500 flex items-center justify-center text-[8px]">35mm</div>
                <div className="w-16 h-12 bg-teal-600 flex items-center justify-center text-xs">6x4.5</div>
                <div className="w-16 h-16 bg-teal-500 flex items-center justify-center text-xs">6x6</div>
                <div className="w-20 h-16 bg-teal-400 flex items-center justify-center text-xs">6x7</div>
             </div>
             <p className="text-gray-400 text-sm mt-2">More surface area = More detail + smooth tonal transitions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
