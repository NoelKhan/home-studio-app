import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Testimonials | Home Studio Guide',
  description: 'What our clients say about their experience.',
};

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Client Love</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Testimonial Card 1 */}
              <div className="bg-slate-700 p-6 rounded relative">
                <span className="text-4xl text-blue-400 absolute top-2 left-2">&quot;</span>
                <p className="text-gray-300 italic mb-4 pt-4">
                    I was worried about the small space, but the photos look like they were taken in a massive professional studio. Absolute magic!
                </p>
                <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-500 rounded-full mr-3"></div>
                    <div>
                        <p className="font-bold">Sarah Jenkins</p>
                        <p className="text-xs text-gray-400">Headshot Session</p>
                    </div>
                </div>
              </div>

              {/* Testimonial Card 2 */}
              <div className="bg-slate-700 p-6 rounded relative">
                <span className="text-4xl text-blue-400 absolute top-2 left-2">&quot;</span>
                <p className="text-gray-300 italic mb-4 pt-4">
                    The printed album is stunning. The layout design perfectly captured the emotion of our day. Highly recommended.
                </p>
                <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-500 rounded-full mr-3"></div>
                    <div>
                        <p className="font-bold">Mike & Emma</p>
                        <p className="text-xs text-gray-400">Engagement Shoot</p>
                    </div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
