import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Behind The Scenes | Home Studio Guide',
  description: 'A look behind the curtain at our studio setup and workflow.',
};

export default function BehindScenesPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Behind The Scenes</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <p className="text-xl text-gray-300">
            Clients love to see how the magic happens. This section showcases lighting diagrams, set building, and the reality of a home studio.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-600 rounded p-4 h-64 flex items-center justify-center bg-slate-700/50">
                <span className="text-gray-500">Image Placeholders: Studio Setup</span>
            </div>
             <div className="border border-slate-600 rounded p-4 h-64 flex items-center justify-center bg-slate-700/50">
                <span className="text-gray-500">Image Placeholders: Lighting Rigs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
