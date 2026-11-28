import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forced Perspective | Home Studio Guide',
  description: 'Playing with scale and distance to create optical illusions.',
};

export default function ForcedPerspectivePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Forced Perspective</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-yellow-500">Giants & Lilliputians</h2>
            <p className="text-gray-300">
              An optical illusion that makes objects appear larger, smaller, further, or closer than they actually are.
            </p>
          </section>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-700 p-4 rounded">
               <h3 className="font-bold text-yellow-300 mb-2">Theory</h3>
               <p className="text-sm text-gray-400">Telephoto compression flattens distance, making alignment easier. Wide angle exaggerates distance for &quot;giant&quot; hands.</p>
            </div>
             <div className="bg-slate-700 p-4 rounded">
               <h3 className="font-bold text-yellow-300 mb-2">Critical: Depth of Field</h3>
               <p className="text-sm text-gray-400">To sell the illusion, both the foreground and background subject must be in focus. Use <strong>f/16 or f/22</strong>.</p>
            </div>
             <div className="bg-slate-700 p-4 rounded">
               <h3 className="font-bold text-yellow-300 mb-2">Ideas</h3>
               <p className="text-sm text-gray-400">
                 - Holding the sun<br/>
                 - Leaning on the Tower of Pisa<br/>
                 - Toy car looking like real car<br/>
                 - Eating a cloud
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
