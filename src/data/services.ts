export interface StudioService {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  formatNote: string;
  focusLine: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'short-form',
    index: '01 / 06',
    title: 'Short-form Video Editing',
    summary:
      'High-retention Instagram Reels, YouTube Shorts and social-first content with precise pacing, dynamic captions and engaging visual storytelling.',
    deliverables: ['Instagram Reels', 'YouTube Shorts', 'Retention Pacing'],
    formatNote: '9:16 Vertical · Frame-accurate hook & rhythm design',
    focusLine: 'Built to hold attention from frame one without visual clutter.',
  },
  {
    id: 'long-form',
    index: '02 / 06',
    title: 'Long-form Video Editing',
    summary: 'YouTube videos, educational content, finance content and talking-head productions.',
    deliverables: ['YouTube Essays', 'Finance & Education', 'Talking-Head Productions'],
    formatNote: '16:9 Widescreen · Structured narrative flow & B-roll architecture',
    focusLine: 'Authoritative editorial structure designed for sustained viewer trust.',
  },
  {
    id: 'motion-graphics',
    index: '03 / 06',
    title: 'Motion Graphics',
    summary:
      'Custom 2D animation, kinetic typography, animated infographics, visual explainers and motion-driven compositions.',
    deliverables: ['2D Animation', 'Kinetic Typography', 'Data & UI Motion'],
    formatNote: 'After Effects · Bespoke rigs, charts & visual systems',
    focusLine: 'Complex ideas distilled into clear, tactile motion sequences.',
  },
  {
    id: 'explainer-video',
    index: '04 / 06',
    title: 'Explainer Videos',
    summary:
      'Product walkthroughs, SaaS demos, animated data callouts and presenter-led visual breakdowns engineered for clarity.',
    deliverables: ['SaaS & Product Demos', 'UI Motion Walkthroughs', 'Data Storytelling'],
    formatNote: '16:9 Widescreen · Clean screen choreography & visual hierarchy',
    focusLine: 'Turns technical workflows and studies into effortless visual narratives.',
  },
  {
    id: 'documentary',
    index: '05 / 06',
    title: 'Documentary Editing',
    summary:
      'Narrative-driven editing, archival visuals, cinematic pacing, atmospheric sound design and storytelling.',
    deliverables: ['Narrative Arcs', 'Archival Motion', 'Atmospheric Foley'],
    formatNote: '9:16 & 16:9 · Story-first assembly and textured soundscapes',
    focusLine: 'Every cut serves tension, emotion, and narrative clarity.',
  },
  {
    id: 'post-production',
    index: '06 / 06',
    title: 'Post-Production',
    summary: 'Colour grading, sound design, audio refinement and finishing.',
    deliverables: ['Colour Grading', 'Sound Design', 'Mastering & Finishing'],
    formatNote: 'DaVinci & Sound · Theatrical polish and cohesive tonal balance',
    focusLine: 'The final layer that elevates clean cuts into a signature aesthetic.',
  },
];
