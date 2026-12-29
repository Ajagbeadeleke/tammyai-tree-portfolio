"use client";

import { Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MOBILE_STEM, SEATS, tierForCount } from "@/data/seats";
import { FALLING, twig } from "@/lib/tree-geometry";
import { useShowcase } from "./Showcase";
import { TreeArt } from "./TreeArt";

type Gsap = (typeof import("gsap"))["gsap"];
const RINGS = ["#013A80", "#71C1E8"];
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Tree() {
  const { videos, open, current } = useShowcase();
  const [season, setSeason] = useState(1);
  const [batch, setBatch] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<Gsap | null>(null);
  const master = useRef<gsap.core.Timeline | null>(null);
  const visible = useRef(true);
  const modalOpen = useRef(false);
  const shaking = useRef(false);

  const seasons = useMemo(() => Math.max(...videos.map((v) => v.season)), [videos]);
  const batches = useMemo(() => Math.max(...videos.filter((v) => v.season === season).map((v) => v.batch)) + 1, [videos, season]);
  const fruit = useMemo(() => {
    const here = videos.filter((v) => v.season === season);
    const tier = tierForCount(here.length);
    return here.map((v) => {
      const seat = SEATS[v.seatId - 1];
      const slot = SEATS[v.slot];
      return { v, seat, tier, mx: slot.xMobile, my: slot.yMobile, ring: RINGS[(v.seatId - 1) % 2] };
    });
  }, [videos, season]);

  /** Movement runs only when the tree is on screen, the tab is open and no video is playing. */
  const updatePlayState = () => {
    const go = visible.current && !document.hidden && !modalOpen.current;
    master.current?.[go ? "resume" : "pause"]();
  };

  useEffect(() => {
    modalOpen.current = !!current;
    updatePlayState();
  }, [current]);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    let cancelled = false;
    let mm: gsap.MatchMedia | undefined;

    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      updatePlayState();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", updatePlayState);

    // GSAP arrives after the page is readable, so it never delays the headline.
    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      gsapRef.current = gsap;
      mm = gsap.matchMedia(root);
      mm.add(
        { desktop: "(min-width: 768px)", mobile: "(max-width: 767.98px)", calm: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { desktop, calm } = ctx.conditions as { desktop: boolean; calm: boolean };
          if (calm) return;
          const tl = gsap.timeline();
          master.current = tl;

          // Fruit and its stem swing together, like a pendulum, from the twig.
          root.querySelectorAll<HTMLElement>(".fruit").forEach((el) => {
            if (!desktop && el.dataset.shown === "false") return;
            const stem = root.querySelector<SVGElement>(`.${desktop ? "stems-desktop" : "stems-mobile"} [data-stem="${el.dataset.slug}"]`);
            const swing = desktop ? gsap.utils.random(2, 4) : gsap.utils.random(2, 2.6);
            const dir = gsap.utils.random([-1, 1]);
            const duration = gsap.utils.random(2.4, 4.2);
            const delay = gsap.utils.random(0, 1.6);
            const add = (target: Element, extra: gsap.TweenVars) =>
              tl
                .to(target, { rotation: -swing * dir, duration: duration / 2, ease: "sine.out", ...extra }, delay)
                .fromTo(
                  target,
                  { rotation: -swing * dir, ...extra },
                  { rotation: swing * dir, duration, ease: "sine.inOut", repeat: -1, yoyo: true, immediateRender: false, ...extra },
                  delay + duration / 2,
                );
            add(el, {});
            if (stem) add(stem, { svgOrigin: stem.dataset.pivot });
          });

          // Canopy layers drift at different speeds for a little depth.
          root.querySelectorAll<SVGElement>(".canopy").forEach((el, i) => {
            tl.to(el, { rotation: Number(el.dataset.drift), svgOrigin: "500 900", duration: 3.6 + i * 1.3, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
          });

          root.querySelectorAll<SVGElement>(".leaf").forEach((el, i) => {
            const [x, y, drift, spin, duration] = FALLING[i];
            const at = i * 1.7;
            tl.fromTo(el, { x, y, rotation: 0 }, { x: x + drift, y: 945, rotation: spin, duration, ease: "none", repeat: -1, immediateRender: false }, at);
            tl.to(el, { keyframes: { opacity: [0, 0.45, 0.45, 0], easeEach: "none" }, duration, repeat: -1 }, at);
          });

          updatePlayState();
          return () => {
            master.current = null;
          };
        },
      );
    });

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", updatePlayState);
      mm?.revert();
    };
  }, [fruit, batch]);

  // A fresh handful of fruit pops into place after a shake.
  useEffect(() => {
    const gsap = gsapRef.current;
    if (!shaking.current || !stage.current) return;
    shaking.current = false;
    if (!gsap || reduced()) return;
    const tween = gsap.from(stage.current.querySelectorAll('.fruit[data-shown="true"] .fruit-btn'), {
      scale: 0,
      duration: 0.45,
      ease: "back.out(1.6)",
      stagger: 0.03,
      clearProps: "transform",
    });
    return () => {
      tween.revert();
    };
  }, [batch]);

  const pick = (slug: string, el: HTMLButtonElement) => {
    const gsap = gsapRef.current;
    if (!gsap || reduced()) return open(slug, el);
    gsap.killTweensOf(el);
    gsap
      .timeline({ onComplete: () => open(slug, el) })
      .to(el, { y: 16, duration: 0.17, ease: "power2.in" })
      .set(el, { clearProps: "transform" }, "+=0.03");
  };

  const shake = () => {
    if (shaking.current) return;
    shaking.current = true;
    const next = () => setBatch((b) => (b + 1) % batches);
    const gsap = gsapRef.current;
    const root = stage.current;
    if (!gsap || !root || reduced()) return next();
    const falling = root.querySelectorAll('.fruit[data-shown="true"] .fruit-btn');
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(falling, { clearProps: "transform,opacity" });
          next();
        },
      })
      .fromTo(root, { rotation: 0 }, { keyframes: { rotation: [0, -2, 2.2, -1.6, 1, 0] }, transformOrigin: "50% 95%", duration: 0.5, ease: "none", clearProps: "transform" })
      .to(falling, { y: 220, opacity: 0, duration: 0.38, ease: "power2.in", stagger: 0.02 }, 0.18);
  };

  return (
    <div className="tree-col">
      {seasons > 1 && (
        <div role="group" aria-label="Choose a tree" className="relative z-10 mb-3 flex flex-wrap justify-center gap-2 lg:justify-end">
          {Array.from({ length: seasons }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === season}
              onClick={() => {
                setSeason(n);
                setBatch(0);
              }}
              className={`btn !min-h-11 !px-4 !py-1.5 ${n === season ? "btn-solid" : "btn-line"}`}
            >
              Season {n}
            </button>
          ))}
        </div>
      )}

      <div ref={stage} className="stage" data-season={season}>
        <TreeArt
          season={season}
          twigs={
            <>
              <g className="stems-desktop">{fruit.map(({ v, seat }) => <path key={v.slug} d={twig(seat.anchorX, seat.anchorY)} />)}</g>
              <g className="stems-mobile">
                {fruit.map(({ v, mx, my }) => (
                  <path key={v.slug} className="stem" data-shown={v.batch === batch} d={twig(mx, my - MOBILE_STEM)} />
                ))}
              </g>
            </>
          }
          stems={
            <>
              <g className="stems-desktop">
                {fruit.map(({ v, seat }) => (
                  <path key={v.slug} data-stem={v.slug} data-pivot={`${seat.anchorX} ${seat.anchorY}`} d={`M${seat.anchorX} ${seat.anchorY}L${seat.x} ${seat.y}`} />
                ))}
              </g>
              <g className="stems-mobile">
                {fruit.map(({ v, mx, my }) => (
                  <path key={v.slug} className="stem" data-shown={v.batch === batch} data-stem={v.slug} data-pivot={`${mx} ${my - MOBILE_STEM}`} d={`M${mx} ${my - MOBILE_STEM}V${my}`} />
                ))}
              </g>
            </>
          }
        />
        <ul aria-label="Videos on the tree">
          {fruit.map(({ v, seat, tier, mx, my, ring }) => (
            <li
              key={v.slug}
              className="fruit"
              data-slug={v.slug}
              data-seat={v.seatId}
              data-tier={tier}
              data-shown={v.batch === batch}
              data-edge={seat.x > 800 ? "right" : undefined}
              style={
                {
                  "--x": seat.x,
                  "--y": seat.y,
                  "--stem": seat.y - seat.anchorY,
                  "--mx": mx,
                  "--my": my,
                  "--mstem": MOBILE_STEM,
                  "--ring": ring,
                } as CSSProperties
              }
            >
              <button type="button" className="fruit-btn" aria-label={`Play video: ${v.title}`} onClick={(e) => pick(v.slug, e.currentTarget)}>
                <span className="fruit-skin">
                  {v.thumb ? (
                    <img src={v.thumb} alt="" width={270} height={480} decoding="async" fetchPriority="low" />
                  ) : (
                    <span className="fruit-title">{v.title}</span>
                  )}
                </span>
                <span className="fruit-play">
                  <Play className="size-1/2 translate-x-[6%]" fill="currentColor" strokeWidth={1.75} aria-hidden="true" focusable="false" />
                </span>
                <span className="fruit-chip" aria-hidden="true">
                  {v.brand} · {v.category}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {batches > 1 && (
        <div className="mt-1 flex justify-center md:hidden">
          <button type="button" onClick={shake} className="btn btn-solid">
            Shake the tree
          </button>
          <p className="sr-only" aria-live="polite">
            Showing group {batch + 1} of {batches}
          </p>
        </div>
      )}
    </div>
  );
}
