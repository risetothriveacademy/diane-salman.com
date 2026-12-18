/**
 * VideoPlaceholder — reserves a responsive 16:9 slot (same frame as FeaturedVideoPlayer)
 * for a video that has not been supplied yet. Static by design: no play button, no artwork,
 * no third-party code. Swap for <FeaturedVideoPlayer /> once the video and thumbnail exist.
 */
type VideoPlaceholderProps = {
  label: string;
  note?: string;
  className?: string;
};

export function VideoPlaceholder({ label, note = "Video Coming Soon", className = "" }: VideoPlaceholderProps) {
  return (
    <figure
      className={`relative w-full aspect-video overflow-hidden rounded-xl border-2 border-[#0097B2] bg-[#182126] shadow-2xl ${className}`}
      aria-label={`${label} — ${note}`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="mb-4 h-1 w-12 rounded bg-[#DB910F]" aria-hidden="true" />
        <figcaption className="text-xl font-semibold text-white md:text-3xl">{label}</figcaption>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#CBD5E1] md:text-sm">{note}</p>
      </div>
    </figure>
  );
}
