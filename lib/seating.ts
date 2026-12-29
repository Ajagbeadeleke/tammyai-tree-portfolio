import { MOBILE_BATCH, SEATS, SEATS_PER_SEASON } from "@/data/seats";

type Seatable = { seat?: number; featured?: boolean };
export type Placed = { season: number; seatId: number; batch: number; slot: number };

/**
 * Hands every video a fruit. Pinned videos keep their seat on the first tree;
 * everyone else fills the free seats in list order, then a new tree starts.
 * On phones each tree is split into groups of 12, featured videos first.
 */
export function assignSeats(videos: readonly Seatable[]): Placed[] {
  const pinned = new Set(videos.map((v) => v.seat).filter(Boolean));
  const free = SEATS.map((s) => s.id).filter((id) => !pinned.has(id));
  let next = 0;
  const placed: Placed[] = videos.map((v) => {
    if (v.seat) return { season: 1, seatId: v.seat, batch: 0, slot: 0 };
    const n = next++;
    if (n < free.length) return { season: 1, seatId: free[n], batch: 0, slot: 0 };
    const rest = n - free.length;
    return {
      season: 2 + Math.floor(rest / SEATS_PER_SEASON),
      seatId: SEATS[rest % SEATS_PER_SEASON].id,
      batch: 0,
      slot: 0,
    };
  });

  const seasons = new Set(placed.map((p) => p.season));
  for (const season of seasons) {
    videos
      .map((v, i) => ({ v, i }))
      .filter(({ i }) => placed[i].season === season)
      .sort((a, b) => Number(!!b.v.featured) - Number(!!a.v.featured) || a.i - b.i)
      .forEach(({ i }, order) => {
        placed[i].batch = Math.floor(order / MOBILE_BATCH);
        placed[i].slot = order % MOBILE_BATCH;
      });
  }
  return placed;
}
