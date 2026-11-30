// The calculators, in the order the tools page lists them.
export const TOOLS = [
  { id: 'exposure', name: 'Exposure calculator', blurb: 'Equivalent exposures, scene EVs and ND filter times.' },
  { id: 'depth-of-field', name: 'Depth of field', blurb: 'Near and far limits, hyperfocal distance, what is sharp.' },
  {
    id: 'lens',
    name: 'Lens and room fit',
    blurb: 'Angle of view, crop equivalents, and whether a shot fits your room.',
  },
  {
    id: 'sun',
    name: 'Golden hour and sun times',
    blurb: 'Golden and blue hour, sunrise, sunset and where the light comes from.',
  },
  { id: 'stars', name: 'Sharp stars', blurb: 'Longest exposure before star trails, by the NPF and 500 rules.' },
  { id: 'flash', name: 'Flash guide numbers', blurb: 'Power, aperture or reach for a speedlight at a distance.' },
  { id: 'print', name: 'Print size', blurb: 'How large your camera’s files print at 300, 240 and 150 DPI.' },
  { id: 'timelapse', name: 'Time-lapse planner', blurb: 'Shots, shooting time, clip length and card space.' },
] as const;

export type ToolId = (typeof TOOLS)[number]['id'];

export const toolById = (id: string) => TOOLS.find((t) => t.id === id);
