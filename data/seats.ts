/**
 * The 30 places a fruit can hang. Nobody needs to edit this to add a video.
 *
 * Units are the tree drawing's own grid: 0-1000 across, 0-1000 down.
 * Order is prime-first: seat 1 is the best spot. Seats 1-12 sit at least 178
 * units apart, 1-20 at least 134, and all 30 at least 104, which is what lets
 * fruit shrink in three steps as the tree fills without ever touching.
 *
 * x/y            fruit centre on tablet and desktop
 * xMobile/yMobile fruit centre on phones. Phones show 12 fruit at a time, so
 *                these are 12 slots that repeat (13 = slot 1, 14 = slot 2...).
 * anchorX/anchorY where the stem meets its twig (desktop)
 * sizeTier       the smallest crowd in which this seat is used
 */
export type SizeTier = "large" | "medium" | "small";

export type Seat = {
  id: number;
  x: number;
  y: number;
  xMobile: number;
  yMobile: number;
  anchorX: number;
  anchorY: number;
  sizeTier: SizeTier;
};

export const SEATS: readonly Seat[] = [
  { id: 1, x: 582, y: 342, xMobile: 385, yMobile: 372, anchorX: 582, anchorY: 248, sizeTier: "large" },
  { id: 2, x: 407, y: 311, xMobile: 615, yMobile: 372, anchorX: 407, anchorY: 217, sizeTier: "large" },
  { id: 3, x: 511, y: 505, xMobile: 500, yMobile: 192, anchorX: 511, anchorY: 411, sizeTier: "large" },
  { id: 4, x: 334, y: 489, xMobile: 272, yMobile: 205, anchorX: 334, anchorY: 395, sizeTier: "large" },
  { id: 5, x: 688, y: 490, xMobile: 728, yMobile: 205, anchorX: 688, anchorY: 396, sizeTier: "large" },
  { id: 6, x: 473, y: 123, xMobile: 155, yMobile: 385, anchorX: 473, anchorY: 29, sizeTier: "large" },
  { id: 7, x: 685, y: 152, xMobile: 845, yMobile: 385, anchorX: 685, anchorY: 58, sizeTier: "large" },
  { id: 8, x: 861, y: 275, xMobile: 500, yMobile: 560, anchorX: 861, anchorY: 181, sizeTier: "large" },
  { id: 9, x: 425, y: 661, xMobile: 265, yMobile: 570, anchorX: 425, anchorY: 567, sizeTier: "large" },
  { id: 10, x: 603, y: 657, xMobile: 735, yMobile: 570, anchorX: 603, anchorY: 563, sizeTier: "large" },
  { id: 11, x: 96, y: 376, xMobile: 385, yMobile: 735, anchorX: 96, anchorY: 282, sizeTier: "large" },
  { id: 12, x: 884, y: 480, xMobile: 615, yMobile: 735, anchorX: 884, anchorY: 386, sizeTier: "large" },
  { id: 13, x: 704, y: 285, xMobile: 385, yMobile: 372, anchorX: 704, anchorY: 191, sizeTier: "medium" },
  { id: 14, x: 225, y: 411, xMobile: 615, yMobile: 372, anchorX: 225, anchorY: 317, sizeTier: "medium" },
  { id: 15, x: 782, y: 394, xMobile: 500, yMobile: 192, anchorX: 782, anchorY: 300, sizeTier: "medium" },
  { id: 16, x: 328, y: 148, xMobile: 272, yMobile: 205, anchorX: 328, anchorY: 54, sizeTier: "medium" },
  { id: 17, x: 208, y: 206, xMobile: 728, yMobile: 205, anchorX: 208, anchorY: 112, sizeTier: "medium" },
  { id: 18, x: 731, y: 617, xMobile: 155, yMobile: 385, anchorX: 731, anchorY: 523, sizeTier: "medium" },
  { id: 19, x: 229, y: 596, xMobile: 845, yMobile: 385, anchorX: 229, anchorY: 502, sizeTier: "medium" },
  { id: 20, x: 130, y: 505, xMobile: 500, yMobile: 560, anchorX: 130, anchorY: 411, sizeTier: "medium" },
  { id: 21, x: 431, y: 438, xMobile: 265, yMobile: 570, anchorX: 431, anchorY: 344, sizeTier: "small" },
  { id: 22, x: 535, y: 247, xMobile: 735, yMobile: 570, anchorX: 535, anchorY: 153, sizeTier: "small" },
  { id: 23, x: 321, y: 369, xMobile: 385, yMobile: 735, anchorX: 321, anchorY: 275, sizeTier: "small" },
  { id: 24, x: 413, y: 208, xMobile: 615, yMobile: 735, anchorX: 413, anchorY: 114, sizeTier: "small" },
  { id: 25, x: 293, y: 265, xMobile: 385, yMobile: 372, anchorX: 293, anchorY: 171, sizeTier: "small" },
  { id: 26, x: 787, y: 202, xMobile: 615, yMobile: 372, anchorX: 787, anchorY: 108, sizeTier: "small" },
  { id: 27, x: 133, y: 278, xMobile: 500, yMobile: 192, anchorX: 133, anchorY: 184, sizeTier: "small" },
  { id: 28, x: 886, y: 376, xMobile: 272, yMobile: 205, anchorX: 886, anchorY: 282, sizeTier: "small" },
  { id: 29, x: 324, y: 639, xMobile: 728, yMobile: 205, anchorX: 324, anchorY: 545, sizeTier: "small" },
  { id: 30, x: 819, y: 562, xMobile: 155, yMobile: 385, anchorX: 819, anchorY: 468, sizeTier: "small" },
];

export const SEATS_PER_SEASON = SEATS.length;
export const MOBILE_BATCH = 12;
/** Stem length on phones, from slot centre up to the twig. */
export const MOBILE_STEM = 112;

export function tierForCount(count: number): SizeTier {
  return count <= 12 ? "large" : count <= 20 ? "medium" : "small";
}
