import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Video Slideshows | Home Studio Guide',
  description: 'Mixed media slideshows combining photos and video clips.',
};

export default function VideoSlideshowPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Video Slideshows (Fusion)</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-red-400">Fusion Films</h2>
            <p className="text-gray-300">
              Combine the best of both worlds with our Fusion Films. We mix high-resolution still photography with short video clips and audio snippets to tell a complete story.
            </p>
          </section>
          
          <section className="bg-slate-700 p-6 rounded-lg">
             <h3 className="font-bold text-lg mb-3">Perfect For:</h3>
             <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-300">
                <li className="flex items-center space-x-2"><span>👶</span><span>Newborn sessions (capturing movement)</span></li>
                <li className="flex items-center space-x-2"><span>💍</span><span>Weddings and proposals</span></li>
                <li className="flex items-center space-x-2"><span>🎂</span><span>Birthday milestones</span></li>
                <li className="flex items-center space-x-2"><span>🏢</span><span>Brand stories</span></li>
             </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
