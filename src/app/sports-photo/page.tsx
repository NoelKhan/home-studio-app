import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sports Photography | Home Studio Guide',
  description: 'Freezing fast action at games and athletic events.',
};

export default function SportsPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Sports Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-red-400">The Holy Trinity of Sports</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-700 p-4 rounded text-center">
                <span className="text-3xl block mb-2">⚡</span>
                <h3 className="font-bold">Speed</h3>
                <p className="text-sm text-gray-400">1/1000s - 1/2000s minimum</p>
              </div>
              <div className="bg-slate-700 p-4 rounded text-center">
                <span className="text-3xl block mb-2">🔭</span>
                <h3 className="font-bold">Reach</h3>
                <p className="text-sm text-gray-400">70-200mm f/2.8 or 100-400mm</p>
              </div>
              <div className="bg-slate-700 p-4 rounded text-center">
                <span className="text-3xl block mb-2">🎯</span>
                <h3 className="font-bold">Focus</h3>
                <p className="text-sm text-gray-400">Fast, reliable tracking AF</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-red-400">Anticipation is Everything</h2>
            <p className="text-gray-300 mb-4">
              Know the sport. Predict where the action will happen. Pre-focus on that spot. The ball goes to the goal, the runner slides into home plate.
            </p>
            <div className="bg-slate-700 p-4 rounded">
              <h3 className="font-bold text-red-300 mb-2">Peak Action Moments</h3>
              <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
                <li>Basketball: The apex of a jump shot</li>
                <li>Soccer: The moment of impact with the ball</li>
                <li>Baseball: Bat connecting with ball, sliding into base</li>
                <li>Football: The catch, the tackle, the touchdown celebration</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-red-400">Indoor Sports (Low Light)</h2>
            <div className="bg-amber-900/30 border border-amber-500/50 p-4 rounded">
              <p className="text-gray-300 text-sm">
                Gyms are notoriously dark. You&apos;ll need:
              </p>
              <ul className="list-disc list-inside text-gray-400 text-sm mt-2">
                <li>f/2.8 lens (or faster)</li>
                <li>ISO 3200-6400 (accept some noise)</li>
                <li>Monopod for stability</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
