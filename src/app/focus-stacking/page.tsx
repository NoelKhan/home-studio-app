import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Focus Stacking | Home Studio Guide',
  description: 'Taking multiple photos at different focal points for infinite depth of field.',
};

export default function FocusStackingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Focus Stacking</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Infinite Sharpness</h2>
            <p className="text-gray-300">
              Essential for macro photography and landscapes where f/22 creates diffraction. Take a slice of focus at the front, middle, and back, then merge them.
            </p>
          </section>

          <div className="grid grid-cols-3 gap-4 text-center">
             <div className="bg-slate-700 p-2 rounded">
                <span className="block text-2xl mb-1">🌷</span>
                <span className="text-xs text-gray-400">Front Focus</span>
             </div>
             <div className="bg-slate-700 p-2 rounded">
                <span className="block text-2xl mb-1">🌿</span>
                <span className="text-xs text-gray-400">Middle Focus</span>
             </div>
             <div className="bg-slate-700 p-2 rounded">
                <span className="block text-2xl mb-1">⛰️</span>
                <span className="text-xs text-gray-400">Back Focus</span>
             </div>
          </div>
          <p className="text-center text-emerald-200 mt-2 text-sm">Combined in Photoshop: Only the sharp parts remain.</p>
        </div>
      </div>
    </div>
  );
}
