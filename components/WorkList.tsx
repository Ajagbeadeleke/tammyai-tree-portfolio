"use client";

import { Play } from "lucide-react";
import type { MouseEvent } from "react";
import { clock, two } from "@/lib/format";
import { Poster } from "./Poster";
import { useShowcase } from "./Showcase";

/** Real links to real pages. The pop-up player is an extra on top. */
export function WorkList() {
  const { videos, open } = useShowcase();

  const onClick = (slug: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    open(slug, e.currentTarget);
  };

  return (
    <ol className="border-t border-ink">
      {videos.map((v) => (
        <li key={v.slug}>
          <a href={`/work/${v.slug}/`} data-row={v.slug} onClick={onClick(v.slug)} className="row">
            <span className="text-[0.9375rem] text-grey tabular-nums">{two(v.number)}</span>
            <Poster video={v} small decorative className="aspect-[3/4] h-auto w-full rounded-md" />
            <span className="row-meta">
              <h3 className="row-title">{v.title}</h3>
              <span className="row-brand">{v.brand}</span>
              <span className="row-dot text-grey" aria-hidden="true">
                {" "}·{" "}
              </span>
              <span className="row-cat">{v.category}</span>
            </span>
            <span className="row-time text-[0.9375rem] text-grey tabular-nums">{clock(v.seconds)}</span>
            <span className="row-go size-11 place-items-center rounded-full border border-line bg-white text-deep" aria-hidden="true">
              <Play size={18} strokeWidth={1.75} fill="currentColor" focusable="false" />
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
