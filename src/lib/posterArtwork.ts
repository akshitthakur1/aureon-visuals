import type { PortfolioProject } from '../data/projects';

const artworkCache = new Map<string, string>();

function drawGrain(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  seedOffset: number,
) {
  ctx.save();
  for (let i = 0; i < 1600; i++) {
    const rx = ((i * 9301 + seedOffset * 173 + 49297) % 233280) / 233280;
    const ry = ((i * 7919 + seedOffset * 311 + 12347) % 233280) / 233280;
    const alpha = (((i * 3571) % 100) / 100) * 0.045;
    ctx.fillStyle = `rgba(244, 244, 246, ${alpha})`;
    ctx.fillRect(rx * width, ry * height, 1.5, 1.5);
  }
  ctx.restore();
}

/**
 * Generates bespoke, art-directed editorial cinema poster artwork per project
 * using the authentic Aureon Visuals obsidian/platinum/champagne-gold palette.
 * Avoids fake timelines, fake timecodes, and stock imagery.
 */
export function renderProjectArtworkCanvas(
  project: PortfolioProject,
  scale = 1,
): HTMLCanvasElement {
  const isVertical = project.format === '9:16';
  const width = Math.round((isVertical ? 540 : 960) * scale);
  const height = Math.round((isVertical ? 960 : 540) * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Base obsidian ground
  ctx.fillStyle = '#070709';
  ctx.fillRect(0, 0, width, height);

  // Subtle surface depth wash
  const bgGrad = ctx.createRadialGradient(
    width * (isVertical ? 0.5 : 0.62),
    height * (isVertical ? 0.36 : 0.45),
    width * 0.04,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.85,
  );

  if (project.id === 1) {
    bgGrad.addColorStop(0, 'rgba(212, 175, 55, 0.30)');
    bgGrad.addColorStop(0.45, 'rgba(32, 27, 16, 0.55)');
    bgGrad.addColorStop(1, '#070709');
  } else if (project.id === 2) {
    bgGrad.addColorStop(0, 'rgba(244, 244, 246, 0.16)');
    bgGrad.addColorStop(0.42, 'rgba(22, 24, 32, 0.72)');
    bgGrad.addColorStop(1, '#070709');
  } else if (project.id === 3) {
    bgGrad.addColorStop(0, 'rgba(243, 223, 155, 0.28)');
    bgGrad.addColorStop(0.48, 'rgba(24, 22, 18, 0.7)');
    bgGrad.addColorStop(1, '#070709');
  } else if (project.id === 4) {
    bgGrad.addColorStop(0, 'rgba(212, 175, 55, 0.24)');
    bgGrad.addColorStop(0.48, 'rgba(18, 20, 28, 0.82)');
    bgGrad.addColorStop(1, '#070709');
  } else if (project.id === 5) {
    bgGrad.addColorStop(0, 'rgba(212, 175, 55, 0.22)');
    bgGrad.addColorStop(0.45, 'rgba(25, 22, 18, 0.75)');
    bgGrad.addColorStop(1, '#070709');
  } else {
    bgGrad.addColorStop(0, 'rgba(244, 244, 246, 0.18)');
    bgGrad.addColorStop(0.5, 'rgba(19, 21, 27, 0.78)');
    bgGrad.addColorStop(1, '#070709');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Project-specific architectural & motion compositions
  ctx.save();
  if (project.id === 1) {
    // Anamorphic gold light streak + stacked archival monoliths
    const streak = ctx.createLinearGradient(0, height * 0.42, width, height * 0.48);
    streak.addColorStop(0, 'rgba(212, 175, 55, 0)');
    streak.addColorStop(0.5, 'rgba(243, 223, 155, 0.52)');
    streak.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = streak;
    ctx.fillRect(0, height * 0.43, width, height * 0.012);

    for (let i = 0; i < 4; i++) {
      const inset = width * (0.14 + i * 0.045);
      const top = height * (0.22 + i * 0.04);
      const boxW = width - inset * 2;
      const boxH = height * (0.48 - i * 0.07);
      ctx.strokeStyle =
        i === 0 ? 'rgba(243, 223, 155, 0.35)' : `rgba(244, 244, 246, ${0.14 - i * 0.02})`;
      ctx.lineWidth = 1.25 * scale;
      ctx.strokeRect(inset, top, boxW, boxH);
    }
  } else if (project.id === 2) {
    // Topographic narrative rings & sweeping arc
    for (let i = 1; i <= 6; i++) {
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.48, width * (0.12 * i), 0, Math.PI * 2);
      ctx.strokeStyle = i === 3 ? 'rgba(212, 175, 55, 0.42)' : 'rgba(244, 244, 246, 0.11)';
      ctx.lineWidth = (i === 3 ? 1.5 : 1) * scale;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(width * 0.12, height * 0.72);
    ctx.bezierCurveTo(
      width * 0.35,
      height * 0.34,
      width * 0.65,
      height * 0.58,
      width * 0.88,
      height * 0.24,
    );
    ctx.strokeStyle = 'rgba(243, 223, 155, 0.62)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
  } else if (project.id === 3) {
    // Kinetic 2D motion geometry: dynamic ascending arcs & Bauhaus spheres
    for (let i = 0; i < 5; i++) {
      const y = height * (0.28 + i * 0.09);
      const r = width * (0.16 + i * 0.045);
      ctx.beginPath();
      ctx.arc(width * 0.5, y, r, Math.PI * 1.08, Math.PI * 1.92);
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(243, 223, 155, 0.62)' : 'rgba(244, 244, 246, 0.26)';
      ctx.lineWidth = (2.2 - i * 0.2) * scale;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.42, width * 0.09, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
    ctx.fill();
  } else if (project.id === 4) {
    // Widescreen high-retention motion prism & optical lens aperture
    for (let i = 0; i < 7; i++) {
      const x = width * (0.14 + i * 0.12);
      ctx.beginPath();
      ctx.moveTo(x, height * 0.18);
      ctx.lineTo(x + width * 0.08, height * 0.82);
      ctx.strokeStyle = i === 3 ? 'rgba(243, 223, 155, 0.48)' : 'rgba(244, 244, 246, 0.10)';
      ctx.lineWidth = (i === 3 ? 1.8 : 1) * scale;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(width * 0.62, height * 0.46, height * 0.28, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.48)';
    ctx.lineWidth = 1.6 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(width * 0.62, height * 0.46, height * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.12)';
    ctx.fill();
  } else if (project.id === 5) {
    // Authoritative Talking Head I: Studio key-light pillars & golden ratio frame
    const keyLight = ctx.createLinearGradient(width * 0.2, 0, width * 0.8, height);
    keyLight.addColorStop(0, 'rgba(243, 223, 155, 0.24)');
    keyLight.addColorStop(0.5, 'rgba(212, 175, 55, 0.06)');
    keyLight.addColorStop(1, 'rgba(7, 7, 9, 0)');
    ctx.fillStyle = keyLight;
    ctx.beginPath();
    ctx.moveTo(width * 0.54, 0);
    ctx.lineTo(width * 0.82, height);
    ctx.lineTo(width * 0.34, height);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(244, 244, 246, 0.18)';
    ctx.lineWidth = 1.2 * scale;
    ctx.strokeRect(width * 0.12, height * 0.14, width * 0.76, height * 0.72);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
    ctx.beginPath();
    ctx.moveTo(width * 0.618, height * 0.14);
    ctx.lineTo(width * 0.618, height * 0.86);
    ctx.stroke();
  } else {
    // Talking Head II: Sculptural diptych split & radial spotlight
    ctx.strokeStyle = 'rgba(244, 244, 246, 0.14)';
    ctx.lineWidth = 1.2 * scale;
    ctx.beginPath();
    ctx.moveTo(width * 0.5, height * 0.12);
    ctx.lineTo(width * 0.5, height * 0.88);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.5, height * 0.3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(243, 223, 155, 0.45)';
    ctx.lineWidth = 1.5 * scale;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.5, height * 0.19, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(244, 244, 246, 0.2)';
    ctx.stroke();
  }
  ctx.restore();

  // Architectural editorial typography watermark inside canvas
  ctx.save();
  ctx.fillStyle = 'rgba(244, 244, 246, 0.08)';
  ctx.font = `400 ${Math.round((isVertical ? 148 : 132) * scale)}px "Cormorant Garamond", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(project.number, width * 0.5, height * 0.5);
  ctx.restore();

  drawGrain(ctx, width, height, project.id * 17);

  // Subtle corner matte vignette
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    Math.min(width, height) * 0.25,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72,
  );
  vignette.addColorStop(0, 'rgba(7, 7, 9, 0)');
  vignette.addColorStop(1, 'rgba(7, 7, 9, 0.65)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  return canvas;
}

export function getProjectArtworkUrl(project: PortfolioProject): string {
  const key = `${project.id}-${project.format}`;
  const existing = artworkCache.get(key);
  if (existing) return existing;
  if (typeof document === 'undefined') return '';
  const canvas = renderProjectArtworkCanvas(project, 1);
  const url = canvas.toDataURL('image/png');
  artworkCache.set(key, url);
  return url;
}
