import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'uz2S8a2r5j8';
const TRACK_LABEL = 'Ephemera — Scott Buckley';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface BackgroundMusicContextValue {
  enabled: boolean;
  isPlaying: boolean;
  isPausedForVideo: boolean;
  toggleMusic: () => void;
  pauseForVideo: () => void;
  resumeFromVideo: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextValue>({
  enabled: false,
  isPlaying: false,
  isPausedForVideo: false,
  toggleMusic: () => {},
  pauseForVideo: () => {},
  resumeFromVideo: () => {},
});

export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevReady) prevReady();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API failed to initialize'));
      }
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPausedForVideo, setIsPausedForVideo] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const readyRef = useRef(false);
  const enabledRef = useRef(false);
  const videoDuckCountRef = useRef(0);

  const syncPlayback = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;

    const shouldPlay = enabledRef.current && videoDuckCountRef.current === 0 && !document.hidden;

    if (shouldPlay) {
      player.setVolume(30);
      player.playVideo();
      setIsPlaying(true);
    } else {
      player.pauseVideo();
      setIsPlaying(false);
    }
  }, []);

  const ensurePlayerAndPlay = useCallback(async () => {
    if (playerRef.current && readyRef.current) {
      syncPlayback();
      return;
    }

    try {
      const YT = await loadYouTubeIframeApi();
      if (!hostRef.current || playerRef.current) return;

      const mountNode = document.createElement('div');
      hostRef.current.appendChild(mountNode);

      playerRef.current = new YT.Player(mountNode, {
        videoId: YOUTUBE_VIDEO_ID,
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            readyRef.current = true;
            event.target.setVolume(30);
            if (enabledRef.current && videoDuckCountRef.current === 0 && !document.hidden) {
              event.target.playVideo();
              setIsPlaying(true);
            } else {
              event.target.pauseVideo();
              setIsPlaying(false);
            }
          },
          onStateChange: (event) => {
            const endedState = YT.PlayerState?.ENDED ?? 0;
            if (event.data === endedState && enabledRef.current) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            setUnavailable(true);
            setIsPlaying(false);
          },
        },
      });
    } catch {
      setUnavailable(true);
      setIsPlaying(false);
    }
  }, [syncPlayback]);

  const toggleMusic = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);

    if (next) {
      void ensurePlayerAndPlay();
    } else {
      syncPlayback();
    }
  }, [ensurePlayerAndPlay, syncPlayback]);

  const pauseForVideo = useCallback(() => {
    videoDuckCountRef.current += 1;
    setIsPausedForVideo(true);
    syncPlayback();
  }, [syncPlayback]);

  const resumeFromVideo = useCallback(() => {
    videoDuckCountRef.current = Math.max(0, videoDuckCountRef.current - 1);
    if (videoDuckCountRef.current === 0) {
      setIsPausedForVideo(false);
      syncPlayback();
    }
  }, [syncPlayback]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (enabledRef.current) {
        syncPlayback();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, [syncPlayback]);

  return (
    <BackgroundMusicContext.Provider
      value={{
        enabled,
        isPlaying,
        isPausedForVideo,
        toggleMusic,
        pauseForVideo,
        resumeFromVideo,
      }}
    >
      {children}

      {/* Off-screen accessible YouTube audio host */}
      <div
        ref={hostRef}
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-16 -left-16 h-px w-px overflow-hidden opacity-0"
      />

      {/* Minimalist Editorial Sound Toggle */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-7 z-[45]">
        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={enabled}
          aria-label={
            unavailable
              ? `Background music unavailable (${TRACK_LABEL})`
              : enabled
                ? `Mute background music (${TRACK_LABEL})`
                : `Play background music (${TRACK_LABEL})`
          }
          title={TRACK_LABEL}
          className={`frosted-obsidian inline-flex items-center gap-2.5 rounded-full px-3.5 py-2.5 min-h-[44px] text-[11px] font-meta transition-colors duration-300 ${
            enabled && !isPausedForVideo && !unavailable
              ? 'border-[var(--border-gold)] text-[#F3DF9B]'
              : 'text-[#A1A4B0] hover:border-[var(--border-gold)] hover:text-[#F4F4F6]'
          }`}
        >
          {enabled && !isPausedForVideo && !unavailable ? (
            <Volume2 size={14} className="text-[#D4AF37]" aria-hidden="true" />
          ) : (
            <VolumeX size={14} aria-hidden="true" />
          )}
          <span>
            {unavailable
              ? 'Sound · Unavailable'
              : enabled
                ? isPausedForVideo
                  ? 'Sound · Paused'
                  : 'Sound · On'
                : 'Sound · Off'}
          </span>
        </button>
      </div>
    </BackgroundMusicContext.Provider>
  );
}
