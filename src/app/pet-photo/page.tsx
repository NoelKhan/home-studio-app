import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pet Photography | Home Studio Guide',
  description: 'Capturing personality in dogs, cats, and furry friends.',
};

export default function PetPhotoPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Pet Photography</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Get on Their Level</h2>
            <p className="text-gray-300">
              The #1 rule: <strong>Shoot from the pet&apos;s eye level.</strong> Get down on the floor. This creates an intimate perspective that connects the viewer to the animal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Attention Grabbers</h2>
            <div className="bg-slate-700 p-5 rounded">
              <ul className="space-y-2 text-gray-300">
                <li>🎾 <strong>Squeaky toys</strong> — held near the lens for direct eye contact</li>
                <li>🥓 <strong>Treats</strong> — the universal motivator</li>
                <li>📢 <strong>Strange noises</strong> — whistle, click, meow sounds from your phone</li>
                <li>🪶 <strong>Feather on a stick</strong> — for cats, wave near the camera</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Camera Settings</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-orange-300 mb-2">For Active Pets</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>Shutter: 1/500s+ (freeze the zoomies)</li>
                  <li>Continuous AF with animal eye detection</li>
                  <li>Burst mode (10+ fps)</li>
                </ul>
              </div>
              <div className="bg-slate-700 p-4 rounded">
                <h3 className="font-bold text-orange-300 mb-2">For Portraits</h3>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>Aperture: f/2.8 for soft backgrounds</li>
                  <li>Focus on the eyes (closest eye)</li>
                  <li>85mm or longer to avoid nose distortion</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-orange-400">Black/White Fur Challenge</h2>
            <div className="bg-slate-700 p-4 rounded">
              <p className="text-gray-400 text-sm">
                <strong>Black pets:</strong> Overexpose by +1 stop. Use a bright background. Rim lighting helps define edges.<br/>
                <strong>White pets:</strong> Underexpose by -1 stop. Use a medium-toned background to avoid blowout.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
