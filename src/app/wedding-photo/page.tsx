import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wedding Photography | Home Studio Guide',
  description: 'Capturing the big day: poses, shot lists, and workflow.',
};

export default function WeddingPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Wedding Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-rose-400">The Big Day</h2>
            <p className="text-gray-300">
              A high-pressure, high-reward niche. Mastery of timeline management, off-camera flash for receptions, and candid emotion capture.
            </p>
          </section>

          <div className="space-y-2">
             <h3 className="font-bold">Essential Shot List</h3>
             <ul className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                <li>⬜ The Rings / Details</li>
                <li>⬜ Getting Ready</li>
                <li>⬜ First Look</li>
                <li>⬜ The Kiss</li>
                <li>⬜ Family Formals</li>
                <li>⬜ First Dance</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
