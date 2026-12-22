export type ProjectCategory = 'documentary' | 'motion-graphics' | 'talking-head' | 'explainer';
export type ProjectFilterKey = 'all' | ProjectCategory;

export interface PortfolioProject {
  id: number;
  title: string;
  orientation: 'landscape' | 'portrait' | 'square';
  width: number;
  height: number;
  format: '16:9' | '9:16' | '1:1';
  categoryLabel: string;
  categories: ProjectCategory[];
  duration: string;
  stack: string;
  summary: string;
  driveFileId: string;
  posterSrc: string;
  previewSrc: string;
  /** Optional full-length native MP4/WebM URL when CDN-hosted */
  localVideoSrc?: string;
}

export const DRIVE_VAULT_URL =
  'https://drive.google.com/drive/folders/12z71H2TzdYrDctWqV7w_JXoGr7SEAAaN';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    title: 'Documentary Style Edit I',
    orientation: 'landscape',
    width: 1920,
    height: 1080,
    format: '16:9',
    categoryLabel: 'Documentary · 16:9',
    categories: ['documentary'],
    duration: '01:02',
    stack: 'After Effects · Sound Design · Grade',
    summary:
      'Narrative documentary-style edit crafted with atmospheric sound design, archival motion, and sharp visual pacing.',
    driveFileId: '1bPiIB8db1Z1WQximO2xbVXwlOK-RV5Kr',
    posterSrc: '/thumbnails/project-1.webp',
    previewSrc: '/previews/preview-1.mp4',
  },
  {
    id: 2,
    title: 'Documentary Style Edit II',
    orientation: 'landscape',
    width: 1920,
    height: 1080,
    format: '16:9',
    categoryLabel: 'Documentary · 16:9',
    categories: ['documentary'],
    duration: '00:46',
    stack: 'After Effects · Motion Overlays · SFX',
    summary:
      'High-retention documentary edit blending custom map/text callouts, rhythmic cuts, and layered foley SFX.',
    driveFileId: '1VgdGQuHYBIvAaNFjR1gZ_bXE79LPSmeP',
    posterSrc: '/thumbnails/project-2.webp',
    previewSrc: '/previews/preview-2.mp4',
  },
  {
    id: 3,
    title: '2D Animation — Fitness',
    orientation: 'landscape',
    width: 1920,
    height: 1080,
    format: '16:9',
    categoryLabel: 'Motion Graphics · 16:9',
    categories: ['motion-graphics'],
    duration: '00:23',
    stack: 'After Effects · 2D Motion · SFX',
    summary:
      'Custom 2D animated fitness explainer featuring smooth character/icon rigging, kinetic typography, and punchy audio.',
    driveFileId: '1YjmiivHorQpX2imBWkZ4ytpmaToWlMzk',
    posterSrc: '/thumbnails/project-3.webp',
    previewSrc: '/previews/preview-3.mp4',
  },
  {
    id: 4,
    title: 'High-Retention Motion Edit',
    orientation: 'landscape',
    width: 1920,
    height: 1080,
    format: '16:9',
    categoryLabel: 'Motion Graphics · 16:9',
    categories: ['motion-graphics'],
    duration: '00:12',
    stack: 'After Effects · Data Motion · DaVinci',
    summary:
      'Precision-paced visual breakdown enhanced with animated graphics, callout cards, and subtle ambient transitions.',
    driveFileId: '1AwApvOBzzY28QB7RPjA6M6xl1ic16Yt_',
    posterSrc: '/thumbnails/project-4.webp',
    previewSrc: '/previews/preview-4.mp4',
  },
  {
    id: 5,
    title: 'Talking Head Edit I',
    orientation: 'landscape',
    width: 1280,
    height: 720,
    format: '16:9',
    categoryLabel: 'Talking Head · 16:9',
    categories: ['talking-head'],
    duration: '01:59',
    stack: 'After Effects · UI Motion · Sound Design',
    summary:
      'Clean talking-head pacing enhanced with custom motion graphics, B-roll anchors, and crisp vocal mastering.',
    driveFileId: '10jxcv2PfRcSM82VZJIK6aGTqsTyfUEYw',
    posterSrc: '/thumbnails/project-5.webp',
    previewSrc: '/previews/preview-5.mp4',
  },
  {
    id: 6,
    title: 'Talking Head Edit II',
    orientation: 'portrait',
    width: 1080,
    height: 1920,
    format: '9:16',
    categoryLabel: 'Talking Head · 9:16',
    categories: ['talking-head'],
    duration: '00:14',
    stack: 'After Effects · Full Post-Production',
    summary:
      'End-to-end vertical talking-head post-production blending dynamic cuts, bespoke kinetic captions, and sound design.',
    driveFileId: '1WC947Re1yuIRAaQKIIBi16qA2yZKEyAf',
    posterSrc: '/thumbnails/project-6.webp',
    previewSrc: '/previews/preview-6.mp4',
  },
  {
    id: 7,
    title: 'SaaS & SEO Explainer',
    orientation: 'landscape',
    width: 1920,
    height: 1080,
    format: '16:9',
    categoryLabel: 'Explainer Video · 16:9',
    categories: ['explainer'],
    duration: '01:40',
    stack: 'After Effects · Screen Motion · Kinetic Type',
    summary:
      'Structured product and SEO explainer combining animated data callouts, clean UI walkthroughs, and split-screen presenter pacing.',
    driveFileId: '1ujUSVXNDQMxsd9CqhgQMYqTe65p0QwDU',
    posterSrc: '/thumbnails/project-7.webp',
    previewSrc: '/previews/preview-7.mp4',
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
    { key: 'documentary', label: 'Documentary' },
    { key: 'motion-graphics', label: 'Motion Graphics' },
    { key: 'talking-head', label: 'Talking Head' },
    { key: 'explainer', label: 'Explainer Video' },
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
