/**
 * Soft-style drawing primitives.
 *
 * Everything here shares one heavy outline and flat pastel fills, which is
 * what holds the style together — the reference sticker draws a petal, a
 * droplet and a watering can with the same pen.
 */
export const OUTLINE = "#2f2a28";
export const STROKE = 6;

/** Petal colours, each with a deeper tone for the shaded half. */
export const BLOOMS = [
  { name: "Blush", petal: "#f9a8d4", shade: "#f286c0", centre: "#fde68a" },
  { name: "Butter", petal: "#fde68a", shade: "#f7d46b", centre: "#f9a8d4" },
  { name: "Tangerine", petal: "#fb923c", shade: "#f27d22", centre: "#fde68a" },
  { name: "Lilac", petal: "#c4b5fd", shade: "#a78bfa", centre: "#fde68a" },
  { name: "Sky", petal: "#bae6fd", shade: "#93d5fb", centre: "#fde68a" },
  { name: "Mint", petal: "#86efac", shade: "#5fd98a", centre: "#fde68a" },
];

/**
 * A scalloped flower head: points on an inner circle joined by curves that
 * bulge out to an outer radius, so the petals read as one soft blob rather
 * than separate circles overlapping.
 */
export function bloomPath(petals: number, inner: number, outer: number) {
  const step = (Math.PI * 2) / petals;
  const at = (r: number, a: number) =>
    `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;

  let d = `M ${at(inner, -Math.PI / 2)}`;
  for (let i = 0; i < petals; i++) {
    const a = -Math.PI / 2 + i * step;
    // Control points sit well outside the lobe's tip and a quarter-step in
    // from each side, which rounds the petal instead of pulling it to a point.
    d += ` C ${at(outer, a + step * 0.25)} ${at(outer, a + step * 0.75)} ${at(
      inner,
      a + step,
    )}`;
  }
  return `${d} Z`;
}

export function Bloom({
  bloom,
  size = 46,
  petals = 7,
}: {
  bloom: (typeof BLOOMS)[number];
  size?: number;
  petals?: number;
}) {
  const r = size / 2;
  return (
    <g>
      <path
        d={bloomPath(petals, r * 0.58, r * 1.22)}
        fill={bloom.petal}
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* A shaded half, as in the reference's two-tone fills. */}
      <path
        d={bloomPath(petals, r * 0.58, r * 1.22)}
        fill={bloom.shade}
        clipPath="url(#soft-shade)"
        opacity={0.7}
      />
      <circle
        r={r * 0.34}
        fill={bloom.centre}
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
    </g>
  );
}

/** A single teardrop of water. */
export function Drop({ size = 22 }: { size?: number }) {
  const s = size / 22;
  return (
    <path
      d={`M 0,${-11 * s} C ${7 * s},${-3 * s} ${9 * s},${3 * s} ${
        4 * s
      },${8 * s} C ${-1 * s},${12 * s} ${-9 * s},${9 * s} ${-8 * s},${
        1 * s
      } C ${-7 * s},${-4 * s} ${-3 * s},${-7 * s} 0,${-11 * s} Z`}
      fill="#bae6fd"
      stroke={OUTLINE}
      strokeWidth={STROKE}
      strokeLinejoin="round"
    />
  );
}

/**
 * The watering can from the reference, face and all. It stands in for the
 * pixel gardener: a person drawn in this style would need a character design,
 * while the can is already the mascot of the picture.
 */
export function WateringCan({ size = 150 }: { size?: number }) {
  const k = size / 150;
  return (
    <g transform={`scale(${k})`}>
      {/* handle */}
      <path
        d="M 26,34 C 20,-2 86,-10 92,22"
        fill="none"
        stroke="#86efac"
        strokeWidth={STROKE * 2.6}
        strokeLinecap="round"
      />
      {/* spout */}
      <path
        d="M 96,52 L 134,36 L 142,74 L 104,86 Z"
        fill="#fde68a"
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <path
        d="M 88,50 L 112,56 L 104,88 L 84,78 Z"
        fill="#86efac"
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      {/* body */}
      <rect
        x={8}
        y={18}
        width={88}
        height={84}
        rx={22}
        fill="#fde68a"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M 30,22 L 30,98 C 14,92 12,30 30,22 Z"
        fill="#f7d46b"
        opacity={0.8}
      />
      {/* face */}
      <path
        d="M 38,52 L 38,60"
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinecap="round"
      />
      <path
        d="M 72,52 L 72,60"
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinecap="round"
      />
      <path
        d="M 46,70 C 50,78 60,78 64,70"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinecap="round"
      />
    </g>
  );
}
