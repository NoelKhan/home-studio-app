import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Social Reels | Home Studio Guide',
  description: 'Strategies for creating engaging Reels and TikToks for photographers.',
};

export default function SocialReelsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Social Reels Strategy</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-pink-500">Short-Form Video</h2>
            <p className="text-gray-300">
              Reels and TikToks are the fastest way to grow a photography audience. Learn the hooks, trends, and editing styles that convert views to clients.
            </p>
          </section>

          <div className="space-y-4">
             <h3 className="text-xl font-bold">Content Ideas</h3>
             <div className="flex flex-wrap gap-2">
                <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">Before & After Edit</span>
                <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">Posing Tips</span>
                <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">Outfit Inspo</span>
                <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">Location Scouting</span>
                <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">&quot;What I See vs Camera&quot;</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
