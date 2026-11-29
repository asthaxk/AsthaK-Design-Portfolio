"use client";

import { useEffect, useRef, useState } from "react";
import { BLOOMS, Bloom, Drop, OUTLINE, STROKE, WateringCan } from "./shapes";

const VIEW_W = 680;
const VIEW_H = 420;

/** The grass: a rounded strip with a gently waving top edge. */
const GROUND_TOP = 265;
const GROUND =
  `M 20,${GROUND_TOP + 30} ` +
  `C 150,${GROUND_TOP - 10} 330,${GROUND_TOP + 24} 470,${GROUND_TOP - 4} ` +
  `C 545,${GROUND_TOP - 16} 604,${GROUND_TOP + 6} ${VIEW_W - 20},${
    GROUND_TOP + 4
  } ` +
  `L ${VIEW_W - 20},${VIEW_H - 40} ` +
  `Q ${VIEW_W - 20},${VIEW_H - 22} ${VIEW_W - 38},${VIEW_H - 22} ` +
  `L 38,${VIEW_H - 22} ` +
  `Q 20,${VIEW_H - 22} 20,${VIEW_H - 40} Z`;

type Planted = { id: number; x: number; y: number; bloom: number; petals: number };

const SEEDED: Planted[] = [
  { id: 1, x: 150, y: 360, bloom: 1, petals: 7 },
  { id: 2, x: 258, y: 330, bloom: 0, petals: 8 },
  { id: 3, x: 364, y: 364, bloom: 2, petals: 6 },
  { id: 4, x: 468, y: 332, bloom: 3, petals: 7 },
  { id: 5, x: 556, y: 366, bloom: 5, petals: 8 },
];

/** Stem and leaf, drawn beneath the head. */
function Stem({ height }: { height: number }) {
  return (
    <g>
      <path
        d={`M 0,0 L 0,${height}`}
        stroke={OUTLINE}
        strokeWidth={STROKE + 6}
        strokeLinecap="round"
      />
      <path
        d={`M 0,0 L 0,${height}`}
        stroke="#86efac"
        strokeWidth={STROKE}
        strokeLinecap="round"
      />
      <path
        d={`M 0,${height * 0.55} C 20,${height * 0.46} 30,${height * 0.6} 26,${
          height * 0.72
        } C 12,${height * 0.74} 2,${height * 0.68} 0,${height * 0.6}`}
        fill="#86efac"
        stroke={OUTLINE}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function GardenSoft() {
  const [bloom, setBloom] = useState(0);
  const [planted, setPlanted] = useState<Planted[]>(SEEDED);
  const [canAt, setCanAt] = useState<{ x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nextId = useRef(100);

  // The can drifts over to a flower now and then and tips itself.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const visit = () => {
      setPlanted((current) => {
        if (current.length > 0) {
          const pick = current[Math.floor(Math.random() * current.length)];
          setCanAt({ x: pick.x, y: pick.y });
          timer = setTimeout(() => setCanAt(null), 4200);
        }
        return current;
      });
      timer = setTimeout(visit, 12000);
    };
    timer = setTimeout(visit, 2500);
    return () => clearTimeout(timer);
  }, []);

  const plant = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * VIEW_W;
    const y = ((event.clientY - box.top) / box.height) * VIEW_H;
    // Only the grass is plantable.
    if (y < GROUND_TOP + 40 || y > VIEW_H - 40 || x < 60 || x > VIEW_W - 60)
      return;
    setPlanted((current) => [
      ...current,
      {
        id: nextId.current++,
        x,
        y,
        bloom,
        petals: 6 + (Math.floor(x) % 3),
      },
    ]);
  };

  // Nearer flowers draw last so they overlap the ones behind.
  const ordered = [...planted].sort((a, b) => a.y - b.y);

  return (
    <div className="w-full">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="font-round text-[15px] font-semibold text-outline">
          Pick a bloom
        </span>
        {BLOOMS.map((b, i) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setBloom(i)}
            aria-pressed={i === bloom}
            title={b.name}
            className={`grid size-11 place-items-center rounded-full border-[3px] border-outline transition-transform ${
              i === bloom ? "-translate-y-[3px] bg-white" : "bg-white/60"
            }`}
          >
            <svg viewBox="-26 -26 52 52" className="size-7" aria-hidden>
              <Bloom bloom={b} size={44} petals={7} />
            </svg>
          </button>
        ))}
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="w-full cursor-pointer select-none"
        onDoubleClick={plant}
        role="img"
        aria-label="A garden you can plant flowers in by double clicking"
      >
        <defs>
          <clipPath id="soft-shade">
            <rect x={-2} y={-60} width={90} height={130} />
          </clipPath>
          <clipPath id="soft-left">
            <rect x={0} y={0} width={150} height={VIEW_H} />
          </clipPath>
        </defs>

        <path
          d={GROUND}
          fill="#86efac"
          stroke={OUTLINE}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path
          d={GROUND}
          fill="#5fd98a"
          opacity={0.55}
          clipPath="url(#soft-left)"
        />

        {ordered.map((f) => (
          <g key={f.id} transform={`translate(${f.x},${f.y})`}>
            <Stem height={-96} />
            <g transform="translate(0,-96)">
              <Bloom bloom={BLOOMS[f.bloom]} size={78} petals={f.petals} />
            </g>
          </g>
        ))}

        {canAt ? (
          <g
            transform={`translate(${canAt.x - 150},${canAt.y - 250})`}
            className="origin-center"
          >
            <g className="animate-[softbob_2.4s_ease-in-out_infinite]">
              <WateringCan size={150} />
              <g transform="translate(150,96)">
                <g className="animate-[softdrop_1.1s_linear_infinite]">
                  <Drop size={20} />
                </g>
                <g
                  transform="translate(26,18)"
                  className="animate-[softdrop_1.1s_linear_infinite_0.45s]"
                >
                  <Drop size={16} />
                </g>
              </g>
            </g>
          </g>
        ) : null}
      </svg>

      <p className="mt-3 text-center font-soft text-[15px] text-outline/70">
        Double click the grass to plant a flower
      </p>
    </div>
  );
}
