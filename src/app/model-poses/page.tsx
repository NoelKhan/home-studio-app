'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function ModelPosesPage() {
  const [category, setCategory] = useState('female');

  const poseCategories = {
    female: [
      { name: 'S-Curve', desc: 'Weight on back leg, opposite hip pushed out', tips: ['Creates feminine curves', 'One hand on hip', 'Chin slightly down'] },
      { name: 'Lean Back', desc: 'Lean against wall or rail', tips: ['Arms relaxed or crossed', 'Look away from camera', 'Shows confidence'] },
      { name: 'Walking', desc: 'Mid-stride, natural movement', tips: ['One foot in front', 'Arms swinging', 'Captures energy'] },
      { name: 'Seated Cross', desc: 'Seated with legs crossed', tips: ['Cross at knee', 'Lean slightly forward', 'Hands on knee or chair'] },
      { name: 'Hair Touch', desc: 'Hand in or near hair', tips: ['Gentle touch, not pulling', 'Creates movement', 'Eyes to camera or away'] },
      { name: 'Over Shoulder', desc: 'Looking back over shoulder', tips: ['Turn body away first', 'Mysterious feel', 'Good for profiles'] }
    ],
    male: [
      { name: 'Power Stance', desc: 'Feet shoulder-width apart', tips: ['Arms crossed or at sides', 'Chin up slightly', 'Shows confidence'] },
      { name: 'Lean Forward', desc: 'Slight forward lean', tips: ['Elbows on knees if seated', 'Hands clasped', 'Engaged look'] },
      { name: 'Hand in Pocket', desc: 'One hand in pocket, thumb out', tips: ['Relaxed stance', 'Other hand free', 'Natural feel'] },
      { name: 'Seated Casual', desc: 'Relaxed seated position', tips: ['Ankle on knee', 'Arms on chair arms', 'Confident posture'] },
      { name: 'Walking', desc: 'Caught mid-stride', tips: ['Natural arm swing', 'Looking ahead or at camera', 'Energetic feel'] },
      { name: 'Jacket Adjust', desc: 'Adjusting collar or sleeve', tips: ['Creates action', 'Shows style', 'Hands stay busy'] }
    ],
    couples: [
      { name: 'Forehead Touch', desc: 'Foreheads gently touching', tips: ['Eyes closed', 'Intimate and romantic', 'Works standing or seated'] },
      { name: 'Walking Together', desc: 'Hand in hand walking', tips: ['Natural conversation', 'Looking at each other', 'Capture mid-step'] },
      { name: 'Back Hug', desc: 'One person hugging from behind', tips: ['Arms around waist', 'Cheeks close', 'Both facing camera or each other'] },
      { name: 'Dip Kiss', desc: 'Classic romantic dip', tips: ['One supports other', 'Dramatic and playful', 'Practice first'] },
      { name: 'Nose to Nose', desc: 'Noses nearly touching', tips: ['Eyes on each other or closed', 'Playful intimacy', 'Great close-up'] },
      { name: 'Piggyback', desc: 'Piggyback ride pose', tips: ['Fun and playful', 'Both smiling/laughing', 'Shows connection'] }
    ],
    group: [
      { name: 'Staggered Heights', desc: 'Vary heights with sitting/standing', tips: ['Tallest in back', 'Creates visual interest', 'Fill the frame'] },
      { name: 'V Formation', desc: 'Arranges in V shape', tips: ['Main person at point', 'Others fan out', 'Classic formal pose'] },
      { name: 'All Looking Away', desc: 'Everyone looks different direction', tips: ['Artistic feel', 'Creates intrigue', 'Works for fashion'] },
      { name: 'Walking Together', desc: 'Group walking as unit', tips: ['Conversation natural', 'Some looking at camera', 'Candid feel'] },
      { name: 'Close Huddle', desc: 'Tight group, arms around each other', tips: ['Shows connection', 'Heads close together', 'Fill frame'] },
      { name: 'Action Shot', desc: 'Jumping, dancing, celebrating', tips: ['Capture energy', 'Multiple tries needed', 'Use burst mode'] }
    ]
  };

  const poses = poseCategories[category as keyof typeof poseCategories];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Model Posing Guide</h1>
        <p className="text-gray-400 mb-8">Essential poses for portrait photography</p>

        <div className="flex gap-2 mb-8">
          {['female', 'male', 'couples', 'group'].map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} className={`px-5 py-3 rounded-lg capitalize ${category === cat ? 'bg-pink-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {poses.map((pose, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-5">
              <h3 className="font-bold text-lg mb-2 text-pink-400">{pose.name}</h3>
              <p className="text-gray-400 text-sm mb-3">{pose.desc}</p>
              <ul className="text-sm space-y-1">{pose.tips.map((tip, i) => (<li key={i}>💡 {tip}</li>))}</ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">General Posing Tips</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <ul className="space-y-2"><li>✓ Keep hands relaxed, not tense</li><li>✓ Create angles with elbows</li><li>✓ Weight on back foot</li><li>✓ Chin out and down slightly</li></ul>
            <ul className="space-y-2"><li>✓ Turn body 45 degrees to camera</li><li>✓ Separate limbs from body</li><li>✓ Breathe and relax shoulders</li><li>✓ Eyes follow the light</li></ul>
          </div>
        </div>
      </main>
    </div>
  );
}
