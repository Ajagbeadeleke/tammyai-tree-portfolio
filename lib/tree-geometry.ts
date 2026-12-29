/** Pure maths for the drawing. Same input, same path, on server and browser. */
type P = readonly [number, number];
const r = (n: number) => Math.round(n * 10) / 10;

/** A cloud outline: points round an oval, joined by arcs that bulge outward. */
function cloud(cx: number, cy: number, rx: number, ry: number, angles: number[], puff = 0.56): string {
  const pts = angles.map((a): P => {
    const t = (a * Math.PI) / 180;
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
  });
  return (
    pts
      .map(([x, y], i) => {
        if (i === 0) return `M${r(x)} ${r(y)}`;
        const [px, py] = pts[i - 1];
        const rad = r(Math.hypot(x - px, y - py) * puff);
        return `A${rad} ${rad} 0 0 1 ${r(x)} ${r(y)}`;
      })
      .join("") +
    (() => {
      const [px, py] = pts[pts.length - 1];
      const [x, y] = pts[0];
      const rad = r(Math.hypot(x - px, y - py) * puff);
      return `A${rad} ${rad} 0 0 1 ${r(x)} ${r(y)}Z`;
    })()
  );
}

export const CANOPY = {
  back: cloud(520, 335, 425, 285, [-172, -128, -92, -48, -12, 30, 72, 118, 158]),
  mid: cloud(470, 392, 446, 268, [-160, -112, -70, -34, 8, 44, 84, 128, 170]),
  front: cloud(505, 440, 372, 222, [-178, -138, -96, -58, -18, 20, 58, 100, 142]),
};

type Limb = { c: [P, P, P, P]; from: number; to: number };
const LIMBS: Limb[] = [
  { c: [[492, 800], [440, 670], [280, 640], [150, 470]], from: 30, to: 7 },
  { c: [[494, 750], [470, 580], [320, 480], [232, 250]], from: 34, to: 7 },
  { c: [[500, 730], [500, 540], [430, 380], [450, 130]], from: 42, to: 7 },
  { c: [[506, 730], [520, 530], [650, 400], [668, 150]], from: 36, to: 7 },
  { c: [[508, 760], [560, 620], [740, 540], [850, 280]], from: 34, to: 7 },
  { c: [[510, 810], [580, 700], [740, 690], [850, 540]], from: 24, to: 6 },
];

const at = ([a, b, c, d]: Limb["c"], t: number): P => {
  const u = 1 - t;
  const f = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
  return [f(0), f(1)];
};

/** A branch that is thick at the trunk and thin at the tip. */
function taper({ c, from, to }: Limb): string {
  const left: string[] = [];
  const right: string[] = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const [x, y] = at(c, t);
    const [x2, y2] = at(c, Math.min(1, t + 0.01));
    const [x1, y1] = at(c, Math.max(0, t - 0.01));
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const w = (from + (to - from) * Math.sqrt(t)) / 2;
    const nx = (-(y2 - y1) / len) * w;
    const ny = ((x2 - x1) / len) * w;
    left.push(`${r(x + nx)} ${r(y + ny)}`);
    right.unshift(`${r(x - nx)} ${r(y - ny)}`);
  }
  return `M${left.join("L")}L${right.join("L")}Z`;
}

export const LIMB_PATHS = LIMBS.map(taper).join("");
export const TRUNK =
  "M436 952C462 944 470 900 474 850C478 800 476 760 482 716L518 716C524 760 524 800 530 850C536 900 548 942 582 952C560 956 540 950 526 942C514 956 498 956 486 942C472 952 454 957 436 952Z";

const SAMPLES: P[] = LIMBS.flatMap(({ c }) => Array.from({ length: 24 }, (_, i) => at(c, 0.16 + (i / 23) * 0.84)));

/** A pair of leaves at the end of every branch, so none stops as a bare stick. */
export const TIP_LEAVES = LIMBS.flatMap(({ c }) => {
  const [x, y] = c[3];
  const lean = (Math.atan2(y - c[2][1], x - c[2][0]) * 180) / Math.PI;
  return [-38, 34].map((turn): [number, number, number] => [x, y, r(lean + turn)]);
});

/** A twig from the closest sensible point on a branch up to where a stem hangs. */
export function twig(ax: number, ay: number): string {
  let best = SAMPLES[0];
  let score = Infinity;
  for (const s of SAMPLES) {
    const below = s[1] - ay;
    const d = Math.hypot(s[0] - ax, below) + (below < 0 ? 60 : 0);
    if (d < score) {
      score = d;
      best = s;
    }
  }
  const [sx, sy] = best;
  return `M${r(sx)} ${r(sy)}Q${r(sx + (ax - sx) * 0.45)} ${r(ay - 6)} ${ax} ${ay}`;
}

/** Little leaf marks scattered on the canopy: x, y, turn, tone. */
export const LEAF_MARKS: [number, number, number, 0 | 1][] = [
  [92, 300, -30, 1], [170, 170, 20, 0], [262, 130, -10, 0], [350, 60, 35, 0], [585, 70, -25, 0], [610, 170, 15, 0],
  [780, 118, 40, 0], [870, 175, -15, 0], [935, 330, 25, 0], [940, 430, -40, 0], [800, 300, 10, 1], [640, 408, -20, 1],
  [500, 330, 30, 1], [300, 372, -35, 1], [160, 420, 15, 1], [240, 500, -10, 1], [415, 560, 25, 1],
  [600, 560, -30, 1], [800, 440, 20, 1], [720, 610, -15, 1], [345, 640, 35, 1],
  [505, 215, 50, 1], [300, 240, 10, 1], [710, 350, -45, 1], [500, 610, 5, 1],
];
export const LEAF = "M0 0C8 -12 26 -14 36 -4C28 8 10 10 0 0Z";

/** Falling leaves: start x, start y, drift, turn, seconds. */
export const FALLING: [number, number, number, number, number][] = [
  [140, 560, 50, 200, 9], [230, 640, -40, -160, 11], [330, 680, 60, 240, 10], [410, 700, -50, -220, 12.5], [560, 700, 45, 180, 9.5],
  [640, 690, -60, -240, 11.5], [720, 660, 40, 210, 10.5], [800, 620, -45, -190, 12], [870, 560, 30, 170, 9.8], [90, 500, -30, -200, 13],
];
