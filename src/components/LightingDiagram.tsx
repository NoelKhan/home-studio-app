'use client';

interface LightingDiagramProps {
  setupName: string;
  style: string;
  placements: Array<{
    position: string;
    distance: string;
    angle: string;
  }>;
}

export default function LightingDiagram({ setupName, style, placements }: LightingDiagramProps) {
  // Simple visual diagram for lighting setup
  const getColorByStyle = (style: string) => {
    switch (style) {
      case 'natural': return 'from-yellow-500 to-orange-500';
      case 'one-light': return 'from-blue-500 to-cyan-500';
      case 'two-light': return 'from-purple-500 to-pink-500';
      case 'three-light': return 'from-green-500 to-teal-500';
      case 'product': return 'from-amber-500 to-yellow-500';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-4 border border-slate-600">
      <div className="text-center mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-semibold bg-gradient-to-r ${getColorByStyle(style)}`}>
          {style.replace('-', ' ').toUpperCase()}
        </span>
      </div>
      
      {/* Simple diagram representation */}
      <div className="relative bg-slate-900 rounded-lg p-6 min-h-[180px]">
        {/* Subject (center) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-12 h-12 rounded-full bg-slate-700 border-2 border-slate-500 flex items-center justify-center">
            <span className="text-2xl">👤</span>
          </div>
          <p className="text-gray-400 text-xs text-center mt-1">Subject</p>
        </div>

        {/* Light positions */}
        {placements.map((placement, idx) => {
          const positions: Record<string, { top?: string; left?: string; right?: string; bottom?: string }> = {
            'Front': { top: '10%', left: '50%' },
            'Front-Left': { top: '15%', left: '20%' },
            'Front-Right': { top: '15%', right: '20%' },
            'Left': { top: '50%', left: '5%' },
            'Right': { top: '50%', right: '5%' },
            'Back-Left': { bottom: '15%', left: '20%' },
            'Back-Right': { bottom: '15%', right: '20%' },
            'Above': { top: '5%', left: '50%' },
            'Window': { top: '50%', left: '5%' },
          };

          const pos = positions[placement.position] || positions['Front'];
          const transform = pos.left === '50%' ? 'translateX(-50%)' : '';

          return (
            <div
              key={idx}
              className="absolute"
              style={{ ...pos, transform }}
            >
              <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${getColorByStyle(style)} flex items-center justify-center shadow-lg`}>
                <span className="text-white text-xs">💡</span>
              </div>
              <p className="text-gray-400 text-xs text-center mt-1 whitespace-nowrap">
                {placement.distance}
              </p>
            </div>
          );
        })}

        {/* Camera position */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
          <div className="w-8 h-8 rounded bg-slate-700 border border-slate-500 flex items-center justify-center">
            <span className="text-lg">📷</span>
          </div>
          <p className="text-gray-400 text-xs text-center mt-1">Camera</p>
        </div>
      </div>

      {/* Placement details */}
      <div className="mt-4 space-y-2">
        {placements.map((placement, idx) => (
          <div key={idx} className="flex justify-between text-sm">
            <span className="text-gray-400">Light {idx + 1}: {placement.position}</span>
            <span className="text-gray-300">{placement.angle}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
