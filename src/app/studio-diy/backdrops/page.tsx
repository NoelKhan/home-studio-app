import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DIY Backdrops | Home Studio Guide',
  description: 'Creating custom textures for portraits and products.',
};

export default function BackdropsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">DIY Backdrops</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">Hand-Painted Canvas</h2>
            <p className="text-gray-300">
              The &quot;Oliphant&quot; look costs thousands. You can do it for $60.
            </p>
            <ul className="list-disc list-inside mt-4 text-gray-300 space-y-2">
               <li><strong>Material:</strong> Heavy canvas drop cloth (Home Depot). 9x12 ft.</li>
               <li><strong>Base:</strong> Primer or Gesso (prevents paint from soaking in too much).</li>
               <li><strong>Paint:</strong> Acrylic wall paint mixed with water. Use a sponge or roller.</li>
               <li><strong>Technique:</strong> Start darker on edges, lighter in center. Layer different colors while wet for blending.</li>
            </ul>
          </section>

          <div className="border-t border-slate-700 pt-6">
             <h2 className="text-xl font-semibold mb-4 text-white">Product Photography Surfaces</h2>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700 p-3 rounded">
                    <span className="font-bold block text-pink-300">Tile</span>
                    <span className="text-xs text-gray-400">Buy single large ceramic tiles ($5) from hardware store. Marble, slate, concrete looks.</span>
                </div>
                <div className="bg-slate-700 p-3 rounded">
                    <span className="font-bold block text-pink-300">Evaluating Paper</span>
                    <span className="text-xs text-gray-400">Art supply stores sell large colored paper sheets. perfect for small objects.</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
