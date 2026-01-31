import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Light Trails | Home Studio Guide',
  description: 'Capturing the flow of traffic, stars, or moving lights over time.',
};

export default function LightTrailsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Light Trails</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-amber-500">Rivers of Light</h2>
            <p className="text-gray-300">
              Using long shutter speeds to turn moving light sources into continuous streaks.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-amber-300 mb-2">Technique: Traffic</h3>
                <ul className="text-sm text-gray-400 list-disc list-inside space-y-1">
                   <li>Tripod is mandatory.</li>
                   <li>Shutter: 10s - 30s.</li>
                   <li>Aperture: f/11 - f/16 (creates starbursts on streetlights).</li>
                   <li>ISO: 100 (lowest noise).</li>
                   <li>Timing: Blue hour (just after sunset) balances the sky with the car lights.</li>
                </ul>
             </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-amber-300 mb-2">Technique: Steel Wool</h3>
                <ul className="text-sm text-gray-400 list-disc list-inside space-y-1">
                   <li><strong>DANGER: Fire hazard! Do not do in dry areas.</strong></li>
                   <li>Stuff 0000 grade steel wool into a whisk attached to a string.</li>
                   <li>Light it, spin it.</li>
                   <li>Sparks fly off in trails.</li>
                   <li>Shutter: 15s. f/8. ISO 200.</li>
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
