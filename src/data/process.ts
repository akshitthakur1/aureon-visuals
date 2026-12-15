export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  emphasis: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the creator, audience, objectives and visual direction.',
    emphasis: 'Alignment on voice, retention goals & tonal references.',
  },
  {
    number: '02',
    title: 'Develop',
    description: 'Establish pacing, narrative structure, editing style and creative approach.',
    emphasis: 'Story blueprint, rhythmic cadence & motion language.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Execute the edit, motion graphics, sound design and visual refinement.',
    emphasis: 'Frame-by-frame assembly, custom animation & layered audio.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Collaborate on revisions and deliver the final project.',
    emphasis: 'Colour finishing, sound mix & platform-ready masters.',
  },
];
