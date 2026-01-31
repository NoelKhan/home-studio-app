import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Album Design Services | Home Studio Guide',
  description: 'Professional photo album design services and templates for clients.',
};

export default function AlbumDesignPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Album Design</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Design Services</h2>
            <p className="text-gray-300">
              Custom layout design for wedding, portrait, and event albums. We offer modern, minimalist, and classic styles.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold">Wedding Classic</h3>
                <p className="text-sm text-gray-400">Timeless elegance with ample whitespace.</p>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold">Modern Storybook</h3>
                <p className="text-sm text-gray-400">Full-bleed images and narrative flow.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
