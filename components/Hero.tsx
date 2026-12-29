"use client";

import { Play } from "lucide-react";
import { useShowcase } from "./Showcase";
import { Tree } from "./Tree";

export function Hero() {
  const { videos, open } = useShowcase();
  const first = videos[0];
  const tab = "inline-flex min-h-11 items-center rounded-full px-4 text-base font-medium";
  return (
    <section id="tree" aria-labelledby="hero-title" className="wrap hero">
      <div className="relative z-10 lg:pb-10">
        <p className="eyebrow">AI UGC creator for beauty brands</p>
        <h1 id="hero-title" className="display mt-3 lg:mt-5">
          AI UGC ads that <em>grow</em> beauty brands.
        </h1>
        <p className="mt-3 text-lg text-ink lg:mt-6 lg:text-xl">Every fruit is a real ad. Pick one.</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 lg:mt-7">
          <a
            href={`/work/${first.slug}/`}
            className="btn btn-solid"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              open(first.slug, e.currentTarget);
            }}
          >
            <Play size={18} strokeWidth={1.75} fill="currentColor" aria-hidden="true" focusable="false" />
            Watch the work
          </a>
          <nav aria-label="How to browse the work" className="inline-flex rounded-full border border-line p-0.5">
            <a href="#tree" aria-current="true" className={`${tab} max-sm:!hidden bg-tint text-deep`}>
              Tree view
            </a>
            <a href="#work" className={`${tab} text-ink hover:text-deep`}>
              List view
            </a>
          </nav>
        </div>
      </div>
      <Tree />
    </section>
  );
}
