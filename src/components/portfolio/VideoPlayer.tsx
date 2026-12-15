import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { getDrivePreviewUrl, getDriveViewUrl, type PortfolioProject } from '../../data/projects';
import { useVideoPlayback } from '../../hooks/useVideoPlayback';

interface VideoPlayerProps {
  project: PortfolioProject;
  autoActivate?: boolean;
}

/**
 * Reusable aspect-ratio-locked video player.
 * Uses native HTML5 <video> when local/CDN MP4/WebM assets are configured,
 * and click-to-load Google Drive embed + direct external link fallback otherwise.
 */
export function VideoPlayer({ project, autoActivate = false }: VideoPlayerProps) {
  const [activated, setActivated] = useState(autoActivate);
  const videoRef = useVideoPlayback(Boolean(project.localVideoSrc && activated));
  const isVertical = project.format === '9:16';

  if (project.localVideoSrc) {
    return (
      <div
        className={`relative mx-auto overflow-hidden border border-[var(--border-subtle)] bg-[#070709] ${
          isVertical ? 'aspect-[9/16] max-h-[72vh] w-auto' : 'aspect-video w-full'
        }`}
      >
        <video
          ref={videoRef}
          src={project.localVideoSrc}
          poster={project.posterSrc}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div
        className={`relative overflow-hidden border border-[var(--border-subtle)] bg-[#070709] ${
          isVertical
            ? 'aspect-[9/16] w-full max-w-[360px] sm:max-w-[400px] max-h-[68vh]'
            : 'aspect-video w-full'
        }`}
      >
        {activated ? (
          <iframe
            key={project.driveFileId}
            src={getDrivePreviewUrl(project.driveFileId)}
            title={`${project.title} video preview`}
            className="h-full w-full border-0"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6 text-center bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.12),#070709_72%)]">
            <div className="font-meta text-[11px] text-[#D4AF37]">
              {project.aspectLabel} · {project.format}
            </div>
            <p className="max-w-[34ch] text-sm text-[#A1A4B0] m-0">
              Stream this edit via Google Drive preview or open the original file directly.
            </p>
            <button
              type="button"
              onClick={() => setActivated(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#070709] hover:bg-[#F3DF9B] transition-colors min-h-[44px]"
            >
              <Play size={14} fill="currentColor" />
              <span>Load Video Preview</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 w-full text-xs text-[#707380]">
        <span>
          Hosted on Google Drive ({project.format} · {project.duration})
        </span>
        <a
          href={getDriveViewUrl(project.driveFileId)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#F3DF9B] hover:underline"
        >
          <span>Open in Google Drive</span>
          <ArrowUpRight size={13} />
        </a>
      </div>
    </div>
  );
}
