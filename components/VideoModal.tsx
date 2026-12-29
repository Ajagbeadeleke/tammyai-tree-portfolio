"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Video } from "@/lib/videos";
import { Player } from "./Player";

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], iframe, [tabindex]:not([tabindex="-1"])';
const icon = { size: 20, strokeWidth: 1.75, "aria-hidden": true, focusable: false } as const;

export function VideoModal({ video, onClose, onContact, onStep }: { video: Video; onClose: () => void; onContact: () => void; onStep?: (by: 1 | -1) => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Lock the page behind, without it jumping sideways when the scrollbar goes.
  useEffect(() => {
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    const before = { overflow: root.style.overflow, pad: document.body.style.paddingRight };
    root.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = before.overflow;
      document.body.style.paddingRight = before.pad;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    // Leaving a YouTube frame skips our key handler, so catch focus landing outside too.
    const onFocus = (e: FocusEvent) => {
      if (panel.current && !panel.current.contains(e.target as Node)) closeBtn.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [onClose]);

  const round = "grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-deep";

  return (
    <div
      className="fixed inset-0 z-50 grid justify-items-center overflow-y-auto overscroll-contain bg-ink/92 sm:p-5"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-title"
        aria-describedby="video-desc"
        className="modal-in m-auto flex w-full max-w-[460px] flex-col gap-4 bg-panel p-4 text-white max-sm:min-h-full sm:rounded-3xl sm:p-5"
      >
        <div className="flex items-center justify-between">
          <p className="text-[0.9375rem] text-white/75">
            Fruit {video.number}
            <span className="sr-only">, now playing</span>
          </p>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close video" className={round}>
            <X {...icon} />
          </button>
        </div>

        <div className="mx-auto aspect-[9/16] h-[min(56svh,680px)] sm:h-[min(62svh,680px)] max-w-full">
          <Player key={video.slug} video={video} autoPlay />
        </div>

        <div>
          <h2 id="video-title" className="text-xl leading-snug font-semibold">
            {video.title}
          </h2>
          <p className="mt-0.5 text-[0.9375rem] text-sky">
            {video.brand} · {video.category}
          </p>
          <p id="video-desc" className="mt-2 text-base leading-normal text-white/85">
            {video.description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/15 pt-4">
          {onStep && (
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous fruit" className={round}>
              <ChevronLeft {...icon} />
            </button>
          )}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onContact();
            }}
            className="btn bg-white !min-h-11 !px-4.5 whitespace-nowrap text-deep hover:bg-sky hover:text-ink"
          >
            Make one for me
          </a>
          {onStep && (
            <button type="button" onClick={() => onStep(1)} aria-label="Next fruit" className={round}>
              <ChevronRight {...icon} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
