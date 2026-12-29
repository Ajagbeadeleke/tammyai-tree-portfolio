"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import type { Video } from "@/lib/videos";
import { Poster } from "./Poster";

/** Nothing downloads until someone asks to watch: preload="none", or a click-to-load YouTube frame. */
export function Player({ video, autoPlay = false }: { video: Video; autoPlay?: boolean }) {
  const [started, setStarted] = useState(autoPlay);
  const box = "aspect-[9/16] h-full w-full rounded-xl";

  if (video.src) {
    return (
      <video
        key={video.slug}
        className={`${box} bg-[linear-gradient(155deg,#71C1E8,#013A80_72%)] object-contain`}
        controls
        autoPlay={autoPlay}
        playsInline
        preload="none"
        poster={video.poster}
        width={720}
        height={1280}
        aria-label={video.title}
      >
        <source src={video.src} type="video/mp4" />
      </video>
    );
  }
  if (started) {
    return (
      <iframe
        className={`${box} border-0 bg-ink`}
        src={`${video.embed}?autoplay=1&playsinline=1&rel=0`}
        title={video.title}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setStarted(true)} aria-label={`Play video: ${video.title}`} className={`${box} relative overflow-hidden`}>
      <Poster video={video} decorative className="h-full w-full" />
      <span className="absolute inset-0 m-auto grid size-18 place-items-center rounded-full bg-deep text-white">
        <Play size={28} fill="currentColor" aria-hidden="true" focusable="false" />
      </span>
    </button>
  );
}
