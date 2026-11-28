import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Headshot Photography | Home Studio Guide',
  description: 'Pro lighting setups for corporate and acting headshots.',
};

export default function HeadshotPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Headshot Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">The Modern Portrait</h2>
            <p className="text-gray-300">
              Clamshell lighting, expression coaching (&quot;squinch&quot;), and tethering for instant client feedback.
            </p>
          </section>

          <div className="bg-slate-700 p-4 rounded text-center">
            <h3 className="font-bold mb-2">The &quot;Peter Hurley&quot; Setup</h3>
            <div className="flex justify-center items-center space-x-4">
                <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center">Subject</div>
                <div className="text-2xl">←</div>
                <div className="flex flex-col items-center">
                    <div className="w-24 h-4 bg-yellow-400 mb-1">Key Light</div>
                    <div className="w-4 h-4 rounded-full bg-gray-500">Cam</div>
                    <div className="w-24 h-4 bg-yellow-400 mt-1">Fill/Reflector</div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
