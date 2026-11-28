import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Onboarding | Home Studio Guide',
  description: 'Our process for welcoming new photography clients.',
};

export default function ClientOnboardingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Client Onboarding</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">The Experience</h2>
            <p className="text-gray-300">
              From inquiry to final delivery, our process is designed to be seamless and stress-free.
            </p>
          </section>

          <div className="relative border-l-2 border-slate-600 ml-4 space-y-8 py-4">
             <div className="pl-8 relative">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-500"></div>
                <h3 className="font-bold text-lg">1. The Inquiry</h3>
                <p className="text-sm text-gray-400">Initial consultation call to discuss vision and pricing.</p>
             </div>
             <div className="pl-8 relative">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-500"></div>
                <h3 className="font-bold text-lg">2. Booking & Guide</h3>
                <p className="text-sm text-gray-400">Contract signing and delivery of the &quot;Style Guide&quot; PDF.</p>
             </div>
             <div className="pl-8 relative">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-500"></div>
                <h3 className="font-bold text-lg">3. The Session</h3>
                <p className="text-sm text-gray-400">Relaxed, guided shoot with music and refreshments.</p>
             </div>
             <div className="pl-8 relative">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-500"></div>
                <h3 className="font-bold text-lg">4. The Reveal</h3>
                <p className="text-sm text-gray-400">In-person or Zoom reveal of the best images.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
