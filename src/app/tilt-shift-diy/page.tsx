import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Freelensing & DIY Tilt-Shift | Home Studio Guide',
  description: 'Achieve the miniature effect or selective focus without expensive lenses.',
};

export default function TiltShiftPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Freelensing & DIY Tilt-Shift</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-emerald-500">Breaking the Focal Plane</h2>
            <p className="text-gray-300">
              Disconnecting the lens from the body to tilt the plane of focus, making cities look like toys or isolating subjects unrealistically.
            </p>
          </section>

          <div className="bg-red-900/30 border border-red-500/50 p-4 rounded">
            <h3 className="font-bold text-red-300">Warning: Sensor Dust</h3>
            <p className="text-sm text-red-200">
              Freelensing exposes your sensor to the open air. Do this in a clean environment, not a windy beach.
            </p>
          </div>

          <div className="bg-slate-700 p-4 rounded">
            <h3 className="font-bold text-emerald-300 text-lg mb-2">The Technique</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li>Set lens to infinity focus.</li>
              <li>Detach lens from camera body.</li>
              <li>Hold it just barely in front of the mount.</li>
              <li>Tilt the lens left, right, up, or down to shift the slice of focus.</li>
              <li>Light leaks are common and desired!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
