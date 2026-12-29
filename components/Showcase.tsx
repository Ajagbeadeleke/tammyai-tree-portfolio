"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Video } from "@/lib/videos";
import { VideoModal } from "./VideoModal";

type Ctx = { videos: Video[]; current: Video | null; open: (slug: string, trigger?: HTMLElement | null) => void };
const ShowcaseContext = createContext<Ctx | null>(null);

export function useShowcase() {
  const ctx = useContext(ShowcaseContext);
  if (!ctx) throw new Error("useShowcase must be used inside <Showcase>");
  return ctx;
}

const PREFIX = "#/work/";
const cleanUrl = () => window.location.pathname + window.location.search;

/** Holds the one open video, and keeps it and the address bar (#/work/slug) in step. */
export function Showcase({ videos, children }: { videos: Video[]; children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const last = useRef<string | null>(null);
  const current = useMemo(() => videos.find((v) => v.slug === slug) ?? null, [videos, slug]);

  const open = useCallback((next: string, from?: HTMLElement | null) => {
    trigger.current = from ?? null;
    window.history.pushState(null, "", PREFIX + next);
    setSlug(next);
  }, []);

  const step = useCallback(
    (by: 1 | -1) => {
      const i = videos.findIndex((v) => v.slug === slug);
      const next = videos[(i + by + videos.length) % videos.length].slug;
      window.history.replaceState(null, "", PREFIX + next);
      setSlug(next);
    },
    [videos, slug],
  );

  const close = useCallback(() => {
    window.history.replaceState(null, "", cleanUrl());
    setSlug(null);
  }, []);

  /** From the player straight to the contact section, taking keyboard focus along. */
  const toContact = useCallback(() => {
    last.current = null;
    trigger.current = null;
    window.history.replaceState(null, "", `${cleanUrl()}#contact`);
    setSlug(null);
    window.setTimeout(() => {
      const title = document.getElementById("contact-title");
      title?.focus({ preventScroll: true });
      document.getElementById("contact")?.scrollIntoView();
    });
  }, []);

  // Shared links (#/work/...) and the browser's Back button.
  useEffect(() => {
    const sync = () => {
      const { hash } = window.location;
      const wanted = hash.startsWith(PREFIX) ? decodeURIComponent(hash.slice(PREFIX.length)).replace(/\/$/, "") : null;
      setSlug(wanted && videos.some((v) => v.slug === wanted) ? wanted : null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [videos]);

  // Focus goes back to whatever opened the video, or to its row in the list.
  useEffect(() => {
    if (slug) {
      last.current = slug;
      return;
    }
    if (!last.current) return;
    const target = trigger.current?.isConnected ? trigger.current : document.querySelector<HTMLElement>(`[data-row="${last.current}"]`);
    target?.focus({ preventScroll: true });
    last.current = null;
    trigger.current = null;
  }, [slug]);

  const value = useMemo(() => ({ videos, current, open }), [videos, current, open]);
  return (
    <ShowcaseContext.Provider value={value}>
      {children}
      {current && <VideoModal video={current} onClose={close} onContact={toContact} onStep={videos.length > 1 ? step : undefined} />}
    </ShowcaseContext.Provider>
  );
}
