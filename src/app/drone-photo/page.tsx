import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Drone Photography | Home Studio Guide',
  description: 'Aerial photography tips, regulations, and composition guides.',
};

export default function DronePhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Drone Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-sky-400">Sky High Perspectives</h2>
            <p className="text-gray-300">
              Elevate your portfolio with aerial shots. Learn about Part 107 certification, ND filters for cinematic video, and safe flight planning.
            </p>
          </section>
          
          <div className="bg-slate-700 p-4 rounded text-sm text-gray-300">
            <strong>Key Tips:</strong>
            <ul className="list-disc list-inside mt-2">
                <li>Always use ND filters for video (180-degree shutter rule)</li>
                <li>Shoot RAW/D-Log for maximum dynamic range</li>
                <li>Check B4UFLY app before every takeoff</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
