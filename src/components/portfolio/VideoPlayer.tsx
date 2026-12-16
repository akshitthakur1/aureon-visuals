import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { getDrivePreviewUrl, getDriveViewUrl, type PortfolioProject } from '../../data/projects';
import { useVideoPlayback } from '../../hooks/useVideoPlayback';

interface VideoPlayerProps {
  project: PortfolioProject;
  autoActivate?: boolean;
}

/**
 * Reusable aspect-ratio-locked video player preserving the authentic video dimensions.
 */
export function VideoPlayer({ project, autoActivate = false }: VideoPlayerProps) {
  const [activated, setActivated] = useState(autoActivate);
  const videoRef = useVideoPlayback(Boolean(project.localVideoSrc && activated));
  const isVertical = project.orientation === 'portrait';

  if (project.localVideoSrc) {
    return (
      <div
        style={{ aspectRatio: `${project.width} / ${project.height}` }}
        className={`relative mx-auto overflow-hidden border border-[var(--border-subtle)] bg-[#070709] ${
          isVertical ? 'max-h-[72vh] w-auto' : 'w-full'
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
        style={{ aspectRatio: `${project.width} / ${project.height}` }}
        className={`relative overflow-hidden border border-[var(--border-subtle)] bg-[#070709] ${
          isVertical ? 'w-full max-w-[360px] sm:max-w-[400px] max-h-[68vh]' : 'w-full'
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
          <div className="relative flex h-full w-full items-center justify-center">
            <img
              src={project.posterSrc}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setActivated(true)}
              className="relative z-10 inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#070709] hover:bg-[#F3DF9B] transition-colors min-h-[44px]"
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
