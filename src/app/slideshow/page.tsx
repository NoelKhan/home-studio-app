import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Slideshows | Home Studio Guide',
  description: 'Interactive photo slideshows for client proofing and sharing.',
};

export default function SlideshowPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Client Slideshows</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <p className="text-xl text-gray-300">
            Beautifully curated slideshows set to music for the ultimate reveal experience.
          </p>
          
          <div className="bg-slate-700 p-8 rounded-lg text-center border-2 border-dashed border-slate-500">
            <h3 className="text-2xl font-bold text-gray-400 mb-2">Slideshow Player Placeholder</h3>
            <p className="text-gray-500">Select a gallery to preview slideshow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-teal-400">Features</h3>
                <ul className="list-disc list-inside mt-2 text-sm text-gray-300">
                   <li>4K resolution playback</li>
                   <li>Licensed music library</li>
                   <li>Client selection tools</li>
                   <li>One-click sharing</li>
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
