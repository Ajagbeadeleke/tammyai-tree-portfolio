import type { ReactNode } from "react";
import { CANOPY, FALLING, LEAF, LEAF_MARKS, LIMB_PATHS, TIP_LEAVES, TRUNK } from "@/lib/tree-geometry";

/** Each season leans a little greener, then deeper, so trees are easy to tell apart. */
const TINTS = [
  { back: "#2480A4", mid: "#469ABF", front: "#71C1E8", leaf: "#A9DCF3" },
  { back: "#1F7F86", mid: "#45A09F", front: "#7CCBCB", leaf: "#B5E6E2" },
  { back: "#2A6FA8", mid: "#4C8FC6", front: "#84B8E8", leaf: "#BBD9F5" },
  { back: "#2B7F6B", mid: "#4FA08A", front: "#86CDB6", leaf: "#BEE8DA" },
];

/** The drawing without its fruit. Shared by the home tree and the 404 page. */
export function TreeArt({ season = 1, twigs, stems }: { season?: number; twigs?: ReactNode; stems?: ReactNode }) {
  const t = TINTS[(season - 1) % TINTS.length];
  const marks = (tone: 0 | 1) =>
    LEAF_MARKS.filter((m) => m[3] === tone).map(([x, y, a], i) => <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${a})`} />);
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <ellipse cx="505" cy="954" rx="330" ry="22" fill="#E1F3FF" />
      <ellipse cx="505" cy="954" rx="170" ry="12" fill="#C3E3F5" />
      <g className="canopy" data-drift="0.4">
        <path d={CANOPY.back} fill={t.back} />
        <g fill={t.mid}>{marks(0)}</g>
      </g>
      <g className="canopy" data-drift="-0.4">
        <path d={CANOPY.mid} fill={t.mid} />
      </g>
      <g className="canopy" data-drift="0.25">
        <path d={CANOPY.front} fill={t.front} />
        <g fill={t.leaf}>{marks(1)}</g>
      </g>
      <g fill="#0C0F14">
        <path d={LIMB_PATHS} />
        <path d={TRUNK} />
      </g>
      <g fill={t.leaf} stroke="#0C0F14" strokeWidth="3" strokeLinejoin="round">
        {TIP_LEAVES.map(([x, y, a], i) => (
          <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${a}) scale(1.15)`} />
        ))}
      </g>
      <g fill="none" stroke="#0C0F14" strokeLinecap="round">
        <g strokeWidth="6">{twigs}</g>
        <g strokeWidth="4">{stems}</g>
      </g>
      <g fill="none" stroke="#2480A4" strokeWidth="5" strokeLinecap="round">
        <path d="M262 954q-4-22-16-34M262 954q0-28 4-46M262 954q6-20 18-30" />
        <path d="M718 958q-4-20-14-30M718 958q2-26 8-42M718 958q8-16 20-24" />
        <path d="M640 966q-2-12-8-18M640 966q4-14 10-20" />
      </g>
      <g className="leaves" fill={t.mid}>
        {FALLING.map(([x, y], i) => (
          <path key={i} className="leaf" d={LEAF} opacity="0" data-x={x} data-y={y} transform={`translate(${x} ${y})`} />
        ))}
      </g>
    </svg>
  );
}
