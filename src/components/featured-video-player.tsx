"use client";

import { useEffect, useRef, useState } from "react";

/**
 * FeaturedVideoPlayer — Rise to Thrive standard click-to-play video player.
 *
 * - Shows an approved custom thumbnail before playback (no YouTube code loads on page load).
 * - Loads the privacy-enhanced (youtube-nocookie) embed only after the visitor presses play.
 * - Responsive 16:9, fullscreen-capable, mobile friendly (playsinline).
 * - Includes a thumbnail disclosure and a direct "watch on YouTube" fallback link.
 * - No third-party scripts: a single iframe is injected on demand.
 *
 * If `videoId` is omitted (video not supplied yet), only the approved thumbnail is shown,
 * with no play button and a "coming soon" note under the frame, so nothing looks clickable.
 *
 * Other pages or sites can trigger playback via the `featured-video:play` window
 * event, e.g. window.dispatchEvent(new CustomEvent("featured-video:play", { detail: id })).
 */
export type FeaturedVideoPlayerProps = {
  /** YouTube video id. Omit while the video is not yet available. */
  videoId?: string;
  title: string;
  /** Local path to the approved thumbnail in /public. */
  thumbnailSrc: string;
  thumbnailAlt: string;
  /** Short disclosure shown under the player. */
  disclosure?: string;
  /** Note shown under the frame while there is no video. */
  pendingNote?: string;
  /** Text colour classes for the disclosure line (e.g. for dark backgrounds). */
  captionClassName?: string;
  /** Id of the wrapper element, used for in-page CTA links. */
  anchorId?: string;
  className?: string;
};

export const PLAY_EVENT = "featured-video:play";

export function FeaturedVideoPlayer({
  videoId,
  title,
  thumbnailSrc,
  thumbnailAlt,
  disclosure,
  pendingNote = "Video coming soon",
  captionClassName = "text-slate-500",
  anchorId,
  className = "",
}: FeaturedVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  useEffect(() => {
    if (!videoId) return;
    const onPlay = (e: Event) => {
      const detail = (e as CustomEvent<string | undefined>).detail;
      if (detail && detail !== videoId) return;
      setPlaying(true);
      wrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [videoId]);

  return (
    <div id={anchorId} ref={wrapperRef} className={`w-full scroll-mt-24 ${className}`}>
      <div className="relative w-full overflow-hidden rounded-xl bg-[#202A30] shadow-2xl ring-1 ring-black/10 aspect-video">
        {!videoId ? (
          // biome-ignore lint/a11y/useAltText: alt provided via prop
          <img
            src={thumbnailSrc}
            alt={thumbnailAlt}
            className="absolute inset-0 h-full w-full object-contain"
            decoding="async"
          />
        ) : playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DB910F]"
            aria-label={`Play video: ${title}`}
          >
            {/* biome-ignore lint/a11y/useAltText: alt provided via prop */}
            <img
              src={thumbnailSrc}
              alt={thumbnailAlt}
              className="absolute inset-0 h-full w-full object-contain"
              decoding="async"
            />
            <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#DB910F] shadow-xl ring-4 ring-white/80 transition-transform group-hover:scale-110 md:h-24 md:w-24">
              <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 fill-white md:h-11 md:w-11" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className={`mt-3 flex flex-col items-center gap-1 text-center text-xs ${captionClassName} sm:flex-row sm:justify-between sm:text-left`}>
        {disclosure ? <p>{disclosure}</p> : <span />}
        {!videoId ? (
          <p className="font-semibold uppercase tracking-[0.2em] text-[#0097B2]">{pendingNote}</p>
        ) : (
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#0097B2] underline-offset-2 hover:underline"
        >
          Trouble playing? Watch directly on YouTube ↗
        </a>
        )}
      </div>
    </div>
  );
}

/** Button that starts a FeaturedVideoPlayer elsewhere on the page. */
export function PlayVideoButton({
  videoId,
  children,
  className = "",
}: {
  videoId: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: videoId }))}
      className={className}
    >
      {children}
    </button>
  );
}
