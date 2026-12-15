export type ProjectCategory = 'short-form' | 'long-form' | 'motion-graphics';
export type ProjectFilterKey = 'all' | ProjectCategory;

export interface PortfolioProject {
  id: number;
  number: string;
  title: string;
  type: 'short' | 'long';
  format: '9:16' | '16:9';
  aspectLabel: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  hook: string;
  duration: string;
  stack: string;
  summary: string;
  driveFileId: string;
  /** Optional native video preview URL when hosted on CDN/local assets */
  localVideoSrc?: string;
  /** Optional poster image URL when available */
  posterSrc?: string;
  visualTone:
    | 'gold-amber'
    | 'obsidian-silver'
    | 'kinetic-gold'
    | 'editorial-slate'
    | 'warm-brass'
    | 'platinum-ink';
}

export const DRIVE_VAULT_URL =
  'https://drive.google.com/drive/folders/12z71H2TzdYrDctWqV7w_JXoGr7SEAAaN';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    number: '01',
    title: 'Documentary Style Edit I',
    type: 'short',
    format: '9:16',
    aspectLabel: 'DOCUMENTARY · 01',
    categoryLabel: 'Short-form · Documentary',
    categories: ['short-form'],
    hook: 'CINEMATIC STORYTELLING & PACING',
    duration: '00:52',
    stack: 'After Effects · Sound Design · Grade',
    summary:
      'Narrative documentary-style edit crafted with atmospheric sound design, archival motion, and sharp visual pacing.',
    driveFileId: '1bPiIB8db1Z1WQximO2xbVXwlOK-RV5Kr',
    visualTone: 'gold-amber',
  },
  {
    id: 2,
    number: '02',
    title: 'Documentary Style Edit II',
    type: 'short',
    format: '9:16',
    aspectLabel: 'DOCUMENTARY · 02',
    categoryLabel: 'Short-form · Documentary',
    categories: ['short-form'],
    hook: 'IMMERSIVE VISUAL NARRATIVE',
    duration: '00:46',
    stack: 'After Effects · Motion Overlays · SFX',
    summary:
      'High-retention documentary edit blending custom map/text callouts, rhythmic cuts, and layered foley SFX.',
    driveFileId: '1VgdGQuHYBIvAaNFjR1gZ_bXE79LPSmeP',
    visualTone: 'obsidian-silver',
  },
  {
    id: 3,
    number: '03',
    title: '2D Animation — Fitness',
    type: 'short',
    format: '9:16',
    aspectLabel: '2D ANIMATION · 03',
    categoryLabel: 'Short-form · Motion Graphics',
    categories: ['short-form', 'motion-graphics'],
    hook: 'DYNAMIC 2D MOTION GRAPHICS',
    duration: '00:58',
    stack: 'After Effects · 2D Motion · SFX',
    summary:
      'Custom 2D animated fitness explainer featuring smooth character/icon rigging, kinetic typography, and punchy audio.',
    driveFileId: '1YjmiivHorQpX2imBWkZ4ytpmaToWlMzk',
    visualTone: 'kinetic-gold',
  },
  {
    id: 4,
    number: '04',
    title: 'High-Retention Motion Edit',
    type: 'long',
    format: '16:9',
    aspectLabel: 'SHOWCASE · 04',
    categoryLabel: 'Long-form · Motion Graphics',
    categories: ['long-form', 'motion-graphics'],
    hook: 'PRECISION MOTION STORYTELLING',
    duration: '12:40',
    stack: 'After Effects · Data Motion · DaVinci',
    summary:
      'Precision-paced visual breakdown enhanced with animated graphics, callout cards, and subtle ambient transitions.',
    driveFileId: '1AwApvOBzzY28QB7RPjA6M6xl1ic16Yt_',
    visualTone: 'editorial-slate',
  },
  {
    id: 5,
    number: '05',
    title: 'Talking Head Edit I',
    type: 'long',
    format: '16:9',
    aspectLabel: 'TALKING HEAD · 01',
    categoryLabel: 'Long-form · Finance & Edu',
    categories: ['long-form'],
    hook: 'AUTHORITATIVE VISUAL CLARITY',
    duration: '14:15',
    stack: 'After Effects · UI Motion · Sound Design',
    summary:
      'Clean talking-head pacing enhanced with custom motion graphics, B-roll anchors, and crisp vocal mastering.',
    driveFileId: '10jxcv2PfRcSM82VZJIK6aGTqsTyfUEYw',
    visualTone: 'warm-brass',
  },
  {
    id: 6,
    number: '06',
    title: 'Talking Head Edit II',
    type: 'long',
    format: '16:9',
    aspectLabel: 'TALKING HEAD · 02',
    categoryLabel: 'Long-form · Post-Production',
    categories: ['long-form'],
    hook: 'WHERE PRECISION MEETS PRESTIGE',
    duration: '10:30',
    stack: 'After Effects · Full Post-Production',
    summary:
      'End-to-end talking-head post-production blending dynamic zoom cuts, bespoke title cards, and theatrical sound design.',
    driveFileId: '1WC947Re1yuIRAaQKIIBi16qA2yZKEyAf',
    visualTone: 'platinum-ink',
  },
];

export interface FilterDefinition {
  key: ProjectFilterKey;
  label: string;
  count: number;
}

export function getPortfolioFilters(projects: PortfolioProject[]): FilterDefinition[] {
  const definitions: Array<{ key: ProjectFilterKey; label: string }> = [
    { key: 'all', label: 'All Work' },
    { key: 'short-form', label: 'Short-form' },
    { key: 'long-form', label: 'Long-form' },
    { key: 'motion-graphics', label: 'Motion Graphics' },
  ];

  return definitions
    .map((def) => {
      const count =
        def.key === 'all'
          ? projects.length
          : projects.filter((project) => project.categories.includes(def.key as ProjectCategory))
              .length;
      return { ...def, count };
    })
    .filter((def) => def.count > 0);
}

export function getDrivePreviewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${driveFileId}/preview`;
}

export function getDriveViewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${driveFileId}/view`;
}
