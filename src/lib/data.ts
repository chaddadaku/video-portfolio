export interface Project {
  id: string;
  title: string;
  category: 'Commercial' | 'Narrative' | 'Music Video' | 'Documentary' | 'Experimental' | 'Social';
  thumbnail: string;
  videoUrl?: string;
  description: string;
  role: string[];
  tools: string[];
  duration: string;
  year: number;
  featured?: boolean;
  color: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    category: 'Music Video',
    thumbnail: '/thumbnails/neon-dreams.svg',
    videoUrl: 'https://player.vimeo.com/video/xxx',
    description: 'A synthwave-inspired music video blending practical neon lighting with digital compositing. Shot on RED KOMODO, graded in DaVinci Resolve with custom LUTs.',
    role: ['Editor', 'Colorist', 'VFX Compositor'],
    tools: ['DaVinci Resolve', 'After Effects', 'Premiere Pro'],
    duration: '3:42',
    year: 2024,
    featured: true,
    color: '#f97316',
  },
  {
    id: '2',
    title: 'Urban Pulse',
    category: 'Commercial',
    thumbnail: '/thumbnails/urban-pulse.svg',
    videoUrl: 'https://player.vimeo.com/video/xxx',
    description: 'Fast-paced brand film for a tech startup. Dynamic transitions, motion-tracked graphics, and kinetic typography synced to an original score.',
    role: ['Editor', 'Motion Designer'],
    tools: ['Premiere Pro', 'After Effects', 'Cinema 4D'],
    duration: '1:30',
    year: 2024,
    featured: true,
    color: '#ec4899',
  },
  {
    id: '3',
    title: 'The Last Frame',
    category: 'Narrative',
    thumbnail: '/thumbnails/last-frame.svg',
    videoUrl: 'https://player.vimeo.com/video/xxx',
    description: 'Short film exploring memory and loss. Non-linear editing structure with seamless timeline transitions. Festival selection: SXSW 2024.',
    role: ['Editor', 'Assistant Editor'],
    tools: ['Avid Media Composer', 'DaVinci Resolve', 'Pro Tools'],
    duration: '12:15',
    year: 2023,
    featured: true,
    color: '#22d3ee',
  },
  {
    id: '4',
    title: 'Wild Horizons',
    category: 'Documentary',
    thumbnail: '/thumbnails/wild-horizons.svg',
    videoUrl: 'https://player.vimeo.com/video/xxx',
    description: 'Nature documentary series pilot. Multi-camera workflow, extensive archival integration, and natural sound design.',
    role: ['Editor', 'Story Producer'],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Frame.io'],
    duration: '22:00',
    year: 2023,
    color: '#a855f7',
  },
  {
    id: '5',
    title: 'Glitch Art Collective',
    category: 'Experimental',
    thumbnail: '/thumbnails/glitch-art.svg',
    videoUrl: 'https://player.vimeo.com/video/xxx',
    description: 'Abstract visual piece exploring digital decay. Datamoshing, pixel sorting, and analog video feedback techniques.',
    role: ['Editor', 'Visual Artist'],
    tools: ['After Effects', 'TouchDesigner', 'Processing'],
    duration: '2:18',
    year: 2024,
    color: '#f97316',
  },
  {
    id: '6',
    title: 'Brand Refresh Campaign',
    category: 'Social',
    thumbnail: '/thumbnails/brand-refresh.svg',
    videoUrl: 'https://player.vimeo.com/video/xxx',
    description: 'Series of 15-second spots for Instagram/TikTok. Vertical-first editing, platform-specific pacing, motion graphics templates.',
    role: ['Editor', 'Social Media Strategist'],
    tools: ['Premiere Pro', 'After Effects', 'CapCut Pro'],
    duration: '0:15 x15',
    year: 2024,
    color: '#ec4899',
  },
];

export const categories = ['All', 'Commercial', 'Narrative', 'Music Video', 'Documentary', 'Experimental', 'Social'] as const;

export const skills = [
  { name: 'Non-Linear Editing', level: 95, tools: ['Premiere Pro', 'DaVinci Resolve', 'Avid Media Composer', 'Final Cut Pro'] },
  { name: 'Color Grading', level: 90, tools: ['DaVinci Resolve', 'Baselight', 'LUT Creation'] },
  { name: 'Motion Graphics', level: 85, tools: ['After Effects', 'Cinema 4D', 'Blender'] },
  { name: 'VFX Compositing', level: 80, tools: ['After Effects', 'Nuke', 'Fusion'] },
  { name: 'Sound Design', level: 75, tools: ['Pro Tools', 'Adobe Audition', 'iZotope RX'] },
  { name: 'Visual Effects', level: 70, tools: ['After Effects', 'Houdini', 'TouchDesigner'] },
];

export const testimonials = [
  {
    quote: "Exceptional eye for pacing and rhythm. They elevated our raw footage into something truly cinematic.",
    author: "Sarah Chen",
    role: "Creative Director, Neon Studios",
    project: "Neon Dreams",
  },
  {
    quote: "Fast, collaborative, and technically flawless. Our go-to editor for high-stakes commercial work.",
    author: "Marcus Webb",
    role: "Executive Producer, Pulse Agency",
    project: "Urban Pulse",
  },
  {
    quote: "They understand story structure at a deep level. The edit on 'The Last Frame' was invisible in the best way.",
    author: "Elena Rodriguez",
    role: "Director",
    project: "The Last Frame",
  },
];