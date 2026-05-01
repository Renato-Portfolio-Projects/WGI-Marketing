"use client";

import { useState } from "react";

// ─── Service data ─────────────────────────────────────────────────────────────

interface HexService {
  title: string;
  description: string;
  /** Title split into lines to fit inside the hex tile */
  lines: string[];
  free?: boolean;
}

const SERVICES: HexService[] = [
  {
    title: "Meta Ads Manager Onboarding",
    description:
      "Full ad account setup, pixel installation, campaign structure, and your first campaign built and launched.",
    lines: ["Meta Ads", "Manager", "Onboarding"],
  },
  {
    title: "Meta Business Manager Onboarding",
    description:
      "Business Manager creation, page and ad account linking, permissions setup, and security from day one.",
    lines: ["Business", "Manager", "Onboarding"],
  },
  {
    title: "Page & Asset Setup",
    description:
      "Facebook Business Page and Instagram account created, optimized, and linked to your Business Manager.",
    lines: ["Page &", "Asset Setup"],
  },
  {
    title: "Ad & Campaign Creation",
    description:
      "Audience targeting, ad copy guidance, creative planning, and a fully built launch-ready campaign.",
    lines: ["Ad & Campaign", "Creation"],
  },
  {
    title: "Campaign Optimization",
    description:
      "Ongoing monitoring, budget adjustments, audience refinement, and ad iteration to keep results improving.",
    lines: ["Campaign", "Optimization"],
  },
  {
    title: "Free Meta Business Audit",
    description:
      "Honest review of your setup — identify issues and get clear recommendations. No pressure, no obligation.",
    lines: ["Free Meta", "Business Audit"],
    free: true,
  },
];

// ─── Geometry ─────────────────────────────────────────────────────────────────
//
// Pointy-top hexagons, radius R.
//
// For a 3 × 2 honeycomb:
//   same-row step x  = R√3
//   row-1 x offset   = R√3 / 2
//   row step y        = 1.5 R
//
// Centers are pre-computed so the arrangement is horizontally
// centred in an 860 px-wide SVG viewport.
//
//   Row 0 (y = 160):  [0]  [1]  [2]
//   Row 1 (y = 280):    [3]  [4]  [5]
//
// Adjacent tiles share an exact edge — the geometry tiles perfectly.

const R  = 80;
const RH = R * Math.sqrt(3) / 2; // ≈ 69.28

const CENTERS: [number, number][] = [
  [257, 160], // 0 · Meta Ads Manager
  [395, 160], // 1 · Business Manager
  [534, 160], // 2 · Page & Asset
  [326, 280], // 3 · Ad Creation
  [465, 280], // 4 · Optimization
  [603, 280], // 5 · Free Audit
];

function hexPoints(cx: number, cy: number): string {
  const q = R / 2; // 40
  return [
    `${cx},${cy - R}`,
    `${(cx + RH).toFixed(2)},${cy - q}`,
    `${(cx + RH).toFixed(2)},${cy + q}`,
    `${cx},${cy + R}`,
    `${(cx - RH).toFixed(2)},${cy + q}`,
    `${(cx - RH).toFixed(2)},${cy - q}`,
  ].join(" ");
}

// ─── Colours ──────────────────────────────────────────────────────────────────

const C = {
  fillOff:   "#EEF6FF",
  fillOn:    "#1F4E79",
  strokeOff: "#94bedd",
  strokeOn:  "#0A2540",
  numOff:    "#9bbcd4",
  numOn:     "rgba(255,255,255,0.58)",
  txtOff:    "#0A2540",
  txtOn:     "#ffffff",
  freeOff:   "#1F4E79",
  freeOn:    "rgba(255,255,255,0.78)",
} as const;

const TR = "0.2s ease";

// ─── Single hex tile ──────────────────────────────────────────────────────────

interface HexTileProps {
  idx:      number;
  cx:       number;
  cy:       number;
  isActive: boolean;
  onEnter:  () => void;
  onLeave:  () => void;
  onToggle: () => void;
}

function HexTile({ idx, cx, cy, isActive, onEnter, onLeave, onToggle }: HexTileProps) {
  const svc   = SERVICES[idx];
  const label = String(idx + 1).padStart(2, "0");
  const is3   = svc.lines.length === 3;

  // Vertical layout of text inside the hex.
  // Usable interior ≈ ±55 px from cy; all values stay within that range.
  const numY   = cy + (is3 ? -38 : -31);
  const line1Y = cy + (is3 ? -19 : -10);
  const line2Y = cy + (is3 ?  -3 :   9);
  const line3Y = cy + 14;   // used only when is3
  const freeY  = cy + (is3 ?  34 :  29);

  const fill   = isActive ? C.fillOn   : C.fillOff;
  const stroke = isActive ? C.strokeOn : C.strokeOff;
  const sw     = isActive ? 2          : 1.5;
  const numFil = isActive ? C.numOn    : C.numOff;
  const txtFil = isActive ? C.txtOn    : C.txtOff;
  const freFil = isActive ? C.freeOn   : C.freeOff;

  const sharedTextStyle = {
    userSelect: "none" as const,
    fontFamily: "system-ui, -apple-system, sans-serif",
  };

  return (
    <g
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-label={svc.title}
      filter={isActive ? "url(#hex-glow)" : undefined}
      style={{
        transform:  isActive ? "translateY(-9px)" : "translateY(0px)",
        transition: `transform ${TR}`,
        cursor:     "pointer",
        outline:    "none",
      }}
    >
      {/* Hex body */}
      <polygon
        points={hexPoints(cx, cy)}
        style={{
          fill,
          stroke,
          strokeWidth: sw,
          transition: `fill ${TR}, stroke ${TR}`,
        }}
      />

      {/* Service number */}
      <text
        x={cx}
        y={numY}
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.12em"
        style={{ fill: numFil, transition: `fill ${TR}`, ...sharedTextStyle }}
      >
        {label}
      </text>

      {/* Title lines */}
      {svc.lines.map((line, i) => {
        const y = i === 0 ? line1Y : i === 1 ? line2Y : line3Y;
        return (
          <text
            key={i}
            x={cx}
            y={y}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            style={{ fill: txtFil, transition: `fill ${TR}`, ...sharedTextStyle }}
          >
            {line}
          </text>
        );
      })}

      {/* "FREE" indicator — only on the audit tile */}
      {svc.free && (
        <text
          x={cx}
          y={freeY}
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          letterSpacing="0.12em"
          style={{ fill: freFil, transition: `fill ${TR}`, ...sharedTextStyle }}
        >
          FREE
        </text>
      )}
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
      {/* ── Desktop: honeycomb (md and up) ── */}
      <div className="hidden md:block">
        {/* overflow:visible lets the glow filter bleed outside the SVG box */}
        <div style={{ overflow: "visible" }}>
          <svg
            viewBox="0 20 860 400"
            className="w-full"
            style={{ overflow: "visible", display: "block" }}
            aria-label="Interactive services map — hover each tile to explore"
            role="img"
          >
            <defs>
              <filter id="hex-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="14"
                  floodColor="#1F4E79"
                  floodOpacity="0.45"
                />
              </filter>
            </defs>

            {CENTERS.map(([cx, cy], idx) => (
              <HexTile
                key={idx}
                idx={idx}
                cx={cx}
                cy={cy}
                isActive={activeIdx === idx}
                onEnter={() => setActiveIdx(idx)}
                onLeave={() => setActiveIdx(null)}
                onToggle={() => handleToggle(idx)}
              />
            ))}
          </svg>
        </div>

        {/* Info panel — fades in below the map on hover */}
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
              Hover a tile to explore our services
            </p>
          )}
        </div>
      </div>

      {/* ── Mobile: numbered card list (below md) ── */}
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
