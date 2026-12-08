"use client";

import { useEffect, useRef } from "react";
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  mapCities,
  mapRoads,
  mapStates,
  marker,
} from "@/lib/udaipurMapData";

type Props = {
  className?: string;
  href?: string;
};

const DEFAULT_HREF =
  "https://www.google.com/maps/place/Udaipur,+Rajasthan,+India/@24.571728,73.705664,10z?hl=en";

// 1 = original view, bigger number = more zoomed in
const ZOOM = 1;

// Crop the map around its center (Udaipur is at the center)
const viewW = MAP_WIDTH / ZOOM;
const viewH = MAP_HEIGHT / ZOOM;
const viewX = (MAP_WIDTH - viewW) / 2;
const viewY = (MAP_HEIGHT - viewH) / 2;
const centerX = viewX + viewW / 2;
const centerY = viewY + viewH / 2;

// Fade settings
// START: distance from the center where fading begins (0 = right at the center)
// POWER: higher = fades faster near the edge, lower = fades more evenly
const FADE_START = 0.15;
const FADE_POWER = 1.3;

// Build a smooth falloff curve: 1 at the center, exactly 0 at the edge
const fadeStops = Array.from({ length: 14 }, (_, i) => {
  const t = i / 13;
  const x = Math.min(Math.max((t - FADE_START) / (1 - FADE_START), 0), 1);
  const smooth = x * x * (3 - 2 * x);
  return { offset: t, opacity: Math.pow(1 - smooth, FADE_POWER) };
});

// --k = user units per real screen pixel (viewW / rendered width).
// rem(n) = n rem on screen, regardless of how the viewBox scales.
const rem = (value: number) => `calc(${value}rem*var(--k,1))`;

// Split roads once so each group gets a single stroke width
const majorRoads = mapRoads.filter((r) => r.major);
const minorRoads = mapRoads.filter((r) => !r.major);

// Black outline behind text keeps it readable over roads and borders
const textOutline = "[paint-order:stroke] stroke-black";

export function UdaipurMap({ className = "", href = DEFAULT_HREF }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const update = () => {
      const width = svg.getBoundingClientRect().width;
      if (width > 0) svg.style.setProperty("--k", String(viewW / width));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Udaipur, Rajasthan in Google Maps"
      className={`mx-auto block w-full max-w-[60rem] cursor-pointer outline-none ${className}`}
    >
      <svg
        ref={svgRef}
        viewBox={`${viewX} ${viewY} ${viewW} ${viewH}`}
        role="img"
        aria-label="Map around Udaipur, Rajasthan with state borders, highways and cities"
        className="block h-auto w-full"
      >
        <defs>
          {/* Elliptical fade that reaches zero exactly at the edges of the view */}
          <radialGradient
            id="udaipur-fade-grad"
            gradientUnits="userSpaceOnUse"
            cx={centerX}
            cy={centerY}
            r={viewW / 2}
            gradientTransform={`translate(${centerX} ${centerY}) scale(1 ${viewH / viewW}) translate(${-centerX} ${-centerY})`}
          >
            {fadeStops.map((s) => (
              <stop
                key={s.offset}
                offset={s.offset}
                stopColor="white"
                stopOpacity={s.opacity}
              />
            ))}
          </radialGradient>

          <mask
            id="udaipur-fade"
            maskUnits="userSpaceOnUse"
            x={viewX}
            y={viewY}
            width={viewW}
            height={viewH}
          >
            <rect
              x={viewX}
              y={viewY}
              width={viewW}
              height={viewH}
              fill="url(#udaipur-fade-grad)"
            />
          </mask>

          {/* Soft pink glow behind the marker */}
          <radialGradient id="udaipur-glow">
            <stop offset="0" stopColor="#f87fb0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#f87fb0" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g mask="url(#udaipur-fade)">
          {/* State shapes and borders */}
          <g style={{ strokeWidth: rem(0.0625) }}>
            {mapStates.map((s) => (
              <path
                key={s.name}
                d={s.d}
                className="fill-white/4 stroke-white/18 transition-colors duration-200 hover:fill-white/10"
              />
            ))}
          </g>

          {/* Minor roads */}
          <g
            style={{ strokeWidth: rem(0.04375) }}
            className="pointer-events-none fill-none stroke-white/14 [stroke-linejoin:round]"
          >
            {minorRoads.map((r, i) => (
              <path key={i} d={r.d} />
            ))}
          </g>

          {/* Highways: brighter and thicker */}
          <g
            style={{ strokeWidth: rem(0.0875) }}
            className="pointer-events-none fill-none stroke-white/30 [stroke-linejoin:round]"
          >
            {majorRoads.map((r, i) => (
              <path key={i} d={r.d} />
            ))}
          </g>

          {/* State names */}
          {mapStates.map(
            (s) =>
              s.label && (
                <text
                  key={s.name}
                  x={s.label[0]}
                  y={s.label[1]}
                  textAnchor="middle"
                  style={{
                    fontSize: rem(0.9375),
                    strokeWidth: rem(0.1875),
                  }}
                  className={`pointer-events-none fill-white/35 font-semibold tracking-[0.2em] ${textOutline}`}
                >
                  {s.name.toUpperCase()}
                </text>
              ),
          )}

          {/* Nearby cities */}
          {mapCities.map((c) => (
            <g key={c.name} className="pointer-events-none">
              <circle
                cx={c.x}
                cy={c.y}
                r={2}
                style={{ r: rem(0.125) }}
                className="fill-white/70"
              />
              <text
                x={c.x}
                y={c.y}
                style={{
                  fontSize: rem(0.6875),
                  strokeWidth: rem(0.1875),
                  transform: `translate(${rem(0.3125)}, ${rem(0.1875)})`,
                }}
                className={`fill-white/60 ${textOutline}`}
              >
                {c.name}
              </text>
            </g>
          ))}

          {/* Udaipur marker */}
          <g transform={`translate(${marker.x} ${marker.y})`}>
            <circle
              r={5}
              style={{ r: rem(0.25), strokeWidth: rem(0.15) }}
              className="fill-none stroke-brand-pink"
            />
            <text
              x={0}
              y={0}
              textAnchor="middle"
              style={{
                fontSize: rem(0.75),
                strokeWidth: rem(0.21875),
                transform: `translateY(${rem(1.25)})`,
              }}
              className={`pointer-events-none fill-white font-bold ${textOutline}`}
            >
              {marker.name}
            </text>
          </g>
        </g>
      </svg>
    </a>
  );
}
