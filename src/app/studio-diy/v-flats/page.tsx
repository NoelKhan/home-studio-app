import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DIY V-Flats | Home Studio Guide',
  description: 'Building professional light shapers for cheap.',
};

export default function VFlatsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">DIY V-Flats</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-white">The Swiss Army Knife of Studio</h2>
            <p className="text-gray-300 mb-4">
              A V-Flat is two 4x8 foot foam core boards taped together. They stand on their own. One side is white ( reflector), one side is black (flag/absorber).
            </p>
          </section>

          <div className="bg-slate-700 p-6 rounded-lg">
             <h3 className="text-xl font-bold text-green-400 mb-4">Build Guide</h3>
             <ol className="list-decimal list-inside space-y-3 text-gray-300">
                <li>Buy 2 sheets of 4x8 ft Polystyrene Foam Board (White on one side, Black on other is best).</li>
                <li>Buy wide gaffer tape (White).</li>
                <li>Lay boards side by side with a small gap (1/4 inch).</li>
                <li>Tape the seam vertically.</li>
                <li>Flip them over (like a book) and tape the inside seam.</li>
                <li>Stand it up! The tape hinge acts as a spine.</li>
             </ol>
             <p className="mt-4 text-sm text-gray-400 italic">Total Cost: ~$50 vs Buying Retail: ~$400.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
