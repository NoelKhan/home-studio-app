import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BTS Content Strategy | Home Studio Guide',
  description: 'How to capture and utilize BTS content for marketing.',
};

export default function BTSContentPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">BTS Content Strategy</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-green-400">Why BTS Matters</h2>
            <p className="text-gray-300">
              Behind-the-scenes content builds trust. It shows your professionalism, your personality, and the effort you put into every image.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg mb-2">Capture Checklist</h3>
            <ul className="list-check space-y-2 text-gray-300">
                <li>✓ Time-lapse of setup</li>
                <li>✓ Video of direction/posing coaching</li>
                <li>✓ Detail shots of props and gear</li>
                <li>✓ Client reaction to back-of-camera</li>
                <li>✓ Coffee/Editing workflow vibes</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
