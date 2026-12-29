import { altFor, type PosterVideo } from "@/lib/alt";

/** A video's cover. No image yet? A branded gradient with the title instead. */
export function Poster({ video, small = false, className = "", decorative = false }: {
  video: PosterVideo;
  small?: boolean;
  className?: string;
  decorative?: boolean;
}) {
  const src = small ? (video.thumb ?? video.poster) : video.poster;
  if (src) {
    return (
      <img
        src={src}
        alt={decorative ? "" : altFor(video)}
        width={small ? 270 : 720}
        height={small ? 480 : 1280}
        loading="lazy"
        decoding="async"
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : altFor(video)}
      aria-hidden={decorative || undefined}
      className={`flex items-end bg-[linear-gradient(155deg,#71C1E8,#013A80_72%)] text-white ${small ? "p-1.5" : "p-6"} ${className}`}
    >
      {!small && <span className="font-display text-3xl leading-none font-semibold">{video.title}</span>}
    </span>
  );
}
