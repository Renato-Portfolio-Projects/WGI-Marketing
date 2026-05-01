"use client";

import { useState } from "react";

// ─── Service data ────────────────────────────────────────────────────────────

interface ServiceDef {
  title: string;
  description: string;
  free?: boolean;
}

const SERVICES: ServiceDef[] = [
  {
    title: "Meta Ads Manager Onboarding",
    description:
      "Full ad account setup, pixel installation, campaign structure, and your first campaign built and launched.",
  },
  {
    title: "Meta Business Manager Onboarding",
    description:
      "Business Manager creation, page and ad account linking, permissions setup, and security from day one.",
  },
  {
    title: "Page & Asset Setup",
    description:
      "Facebook Business Page and Instagram account created, optimized, and linked to your Business Manager.",
  },
  {
    title: "Ad & Campaign Creation",
    description:
      "Audience targeting, ad copy guidance, creative planning, and a fully built launch-ready campaign.",
  },
  {
    title: "Campaign Optimization",
    description:
      "Ongoing monitoring, budget adjustments, audience refinement, and ad iteration to keep results improving.",
  },
  {
    title: "Free Meta Business Audit",
    description:
      "Honest review of your setup — identify issues and get clear recommendations. No pressure, no obligation.",
    free: true,
  },
];

// ─── Isometric geometry ───────────────────────────────────────────────────────
//
// Coordinate system (2:1 isometric projection, S = tile edge length):
//   Top face = rhombus with width S, height S/2
//   Left face & right face descend by building height h
//
// Grid layout (col, row) → screen position:
//   cx = centerX + (col - row) * (S/2)
//   cy = centerY + (col + row) * (S/4)
//
//  Diagram (col→, row↓):
//    col 0     col 1     col 2
//  row 0: [0]           [1]           [2]
//  row 1:      [3]           [4]           [5]
//
// Draw order (back-to-front, painter's algorithm):
//   Sorted by (col+row) ascending. Ties broken by ascending col.
//   Result: [0, 1, 2, 3, 4, 5]

const S  = 160;
const HS = S / 2; // 80  — half width of top face
const QS = S / 4; // 40  — quarter width (isometric y-step)

// cx, cy = top-center of building's roof; h = wall height in SVG pixels
const CONFIGS = [
  { cx: 390, cy: 150, h: 85  }, // 0 → (col 0, row 0)
  { cx: 470, cy: 190, h: 70  }, // 1 → (col 1, row 0)
  { cx: 550, cy: 230, h: 55  }, // 2 → (col 2, row 0)
  { cx: 310, cy: 190, h: 65  }, // 3 → (col 0, row 1)
  { cx: 390, cy: 230, h: 100 }, // 4 → (col 1, row 1) — tallest, centre
  { cx: 470, cy: 270, h: 50  }, // 5 → (col 2, row 1)
] as const;

const DRAW_ORDER = [0, 1, 2, 3, 4, 5] as const;

// Polygon point strings ───────────────────────────────────────────────────────

function roofPts(cx: number, cy: number): string {
  return [
    `${cx},${cy}`,
    `${cx + HS},${cy + QS}`,
    `${cx},${cy + HS}`,
    `${cx - HS},${cy + QS}`,
  ].join(" ");
}

function leftPts(cx: number, cy: number, h: number): string {
  return [
    `${cx - HS},${cy + QS}`,
    `${cx},${cy + HS}`,
    `${cx},${cy + HS + h}`,
    `${cx - HS},${cy + QS + h}`,
  ].join(" ");
}

function rightPts(cx: number, cy: number, h: number): string {
  return [
    `${cx},${cy + HS}`,
    `${cx + HS},${cy + QS}`,
    `${cx + HS},${cy + QS + h}`,
    `${cx},${cy + HS + h}`,
  ].join(" ");
}

// ─── Colors ───────────────────────────────────────────────────────────────────

const C = {
  roof:  { off: "#b5cce8", on: "#E6F0FA" },
  left:  { off: "#14375a", on: "#1F4E79" },
  right: { off: "#08192d", on: "#0A2540" },
  label: { off: "#7eaacf", on: "#1F4E79" },
} as const;

// ─── Building sub-component ───────────────────────────────────────────────────

interface BuildingProps {
  idx:      number;
  cx:       number;
  cy:       number;
  h:        number;
  isActive: boolean;
  onEnter:  () => void;
  onLeave:  () => void;
  onToggle: () => void;
}

function IsoBuilding({
  idx, cx, cy, h, isActive, onEnter, onLeave, onToggle,
}: BuildingProps) {
  const label = String(idx + 1).padStart(2, "0");
  const fill = (c: { off: string; on: string }) => (isActive ? c.on : c.off);
  const tr = "fill 0.18s ease";

  return (
    <g
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onToggle}
      filter={isActive ? "url(#iso-glow)" : undefined}
      role="button"
      tabIndex={0}
      aria-label={SERVICES[idx].title}
      style={{
        transform: isActive ? "translateY(-8px)" : "translateY(0px)",
        transition: "transform 0.2s ease",
        cursor: "pointer",
        outline: "none",
      }}
    >
      {/* Right wall — drawn first so left wall renders on top */}
      <polygon
        points={rightPts(cx, cy, h)}
        style={{ fill: fill(C.right), transition: tr }}
      />
      {/* Left wall */}
      <polygon
        points={leftPts(cx, cy, h)}
        style={{ fill: fill(C.left), transition: tr }}
      />
      {/* Roof */}
      <polygon
        points={roofPts(cx, cy)}
        style={{ fill: fill(C.roof), transition: tr }}
      />
      {/* Number label centred on roof face at (cx, cy + QS) */}
      <text
        x={cx}
        y={cy + QS}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="13"
        fontWeight="700"
        letterSpacing="0.08em"
        style={{
          fill: fill(C.label),
          transition: tr,
          userSelect: "none",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {label}
      </text>
    </g>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ServicesMap() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  function handleToggle(idx: number) {
    setActiveIdx((prev) => (prev === idx ? null : idx));
  }

  const active = activeIdx !== null ? SERVICES[activeIdx] : null;

  return (
    <>
      {/* ── Desktop: isometric map (md and up) ── */}
      <div className="hidden md:block">
        {/* SVG scene
            viewBox crops to scene content: y = 80–460 (scene sits y = 150–410)
            overflow visible so glow filter doesn't clip at the SVG boundary */}
        <div style={{ overflow: "visible" }}>
          <svg
            viewBox="0 80 860 380"
            className="w-full"
            style={{ overflow: "visible", display: "block" }}
            aria-label="Interactive services map — hover each building to explore"
            role="img"
          >
            <defs>
              {/* Soft blue glow for active building */}
              <filter
                id="iso-glow"
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feDropShadow
                  dx="0"
                  dy="-3"
                  stdDeviation="11"
                  floodColor="#1F4E79"
                  floodOpacity="0.42"
                />
              </filter>
            </defs>

            {DRAW_ORDER.map((idx) => {
              const { cx, cy, h } = CONFIGS[idx];
              return (
                <IsoBuilding
                  key={idx}
                  idx={idx}
                  cx={cx}
                  cy={cy}
                  h={h}
                  isActive={activeIdx === idx}
                  onEnter={() => setActiveIdx(idx)}
                  onLeave={() => setActiveIdx(null)}
                  onToggle={() => handleToggle(idx)}
                />
              );
            })}
          </svg>
        </div>

        {/* Info panel — appears below the map */}
        <div className="mt-1 min-h-[96px] flex flex-col items-center justify-center text-center px-6 py-3">
          {active !== null ? (
            <div key={activeIdx} className="fade-in-up">
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <h3 className="font-bold text-brand-deep text-lg leading-snug">
                  {active.title}
                </h3>
                {active.free && (
                  <span className="text-xs font-semibold bg-brand-mid text-white px-2.5 py-0.5 rounded-full flex-shrink-0">
                    Free
                  </span>
                )}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm mx-auto">
                {active.description}
              </p>
            </div>
          ) : (
            <p className="text-gray-400 text-sm">
              Hover over a building to explore our services
            </p>
          )}
        </div>
      </div>

      {/* ── Mobile: styled card list (below md) ── */}
      <div className="md:hidden flex flex-col gap-4">
        {SERVICES.map((svc, i) => (
          <div
            key={i}
            className="bg-white rounded-xl px-6 py-5 shadow-sm border-t border-r border-b border-gray-100 border-l-4 border-l-brand-mid"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl font-black text-brand-mid/20 leading-none flex-shrink-0 pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-brand-deep">{svc.title}</h3>
                  {svc.free && (
                    <span className="text-xs font-semibold bg-brand-mid text-white px-2 py-0.5 rounded-full">
                      Free
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {svc.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
