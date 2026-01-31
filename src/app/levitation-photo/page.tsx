import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Levitation Photography | Home Studio Guide',
  description: 'How to make subjects float using composite techniques.',
};

export default function LevitationPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Levitation Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-indigo-500">Defying Gravity</h2>
            <p className="text-gray-300">
              Creating the illusion of floating without wires. This requires a tripod, a subject on a stool, and some Photoshop magic.
            </p>
          </section>

          <div className="space-y-4">
             <div className="bg-slate-700 p-4 rounded">
                <span className="bg-indigo-600 text-xs px-2 py-1 rounded text-white font-bold uppercase mr-2">Step 1</span>
                <span className="font-bold">The Base Shot</span>
                <p className="text-sm mt-1 text-gray-400">Set up your tripod. Frame your scene. Take a photo of the EMPTY background.</p>
             </div>
             <div className="bg-slate-700 p-4 rounded">
                <span className="bg-indigo-600 text-xs px-2 py-1 rounded text-white font-bold uppercase mr-2">Step 2</span>
                <span className="font-bold">The Subject Shot</span>
                <p className="text-sm mt-1 text-gray-400">Place a stool or box. Have your model pose on it (dresses or loose clothing help hide the support). Take the photo without moving the camera.</p>
             </div>
             <div className="bg-slate-700 p-4 rounded">
                <span className="bg-indigo-600 text-xs px-2 py-1 rounded text-white font-bold uppercase mr-2">Step 3</span>
                <span className="font-bold">The Masking</span>
                <p className="text-sm mt-1 text-gray-400">Open both images as layers in Photoshop. Mask out the stool from the Subject Shot to reveal the empty background from the Base Shot.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
