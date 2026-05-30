"use client"

import { useMemo, type ReactNode } from "react"
import type { ScoreBand } from "@/lib/report-data"

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

interface ScoreGaugeProps {
  value: number
  max: number
  bands: ScoreBand[]
  size?: number
  stroke?: number
}

// Big 270° score gauge
export function ScoreGauge({ value, max, bands, size = 300, stroke = 16 }: ScoreGaugeProps) {
  const cx = size / 2
  const cy = size / 2
  const r = (size - stroke) / 2 - 14
  const C = 2 * Math.PI * r
  const ARC = 0.75 // 270°
  const START = 135 // screen degrees (bottom-left)
  const SWEEP = 270
  const p = Math.max(0, Math.min(1, value / max))

  const band = useMemo(() => bands.find((b) => value >= b.min) || bands[bands.length - 1], [value, bands])

  const ticks = bands
    .filter((b) => b.min > 0)
    .map((b) => {
      const tp = b.min / max
      const ang = START + tp * SWEEP
      const [x1, y1] = polar(cx, cy, r - stroke / 2 - 3, ang)
      const [x2, y2] = polar(cx, cy, r + stroke / 2 + 3, ang)
      return { x1, y1, x2, y2, key: b.label }
    })

  const [mx, my] = polar(cx, cy, r, START + p * SWEEP)

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block" }}>
      <defs>
        <linearGradient id="gaugeFill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={band.color} stopOpacity="0.65" />
          <stop offset="1" stopColor={band.color} />
        </linearGradient>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="var(--paper-2)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${ARC * C} ${(1 - ARC) * C}`}
        transform={`rotate(${START} ${cx} ${cy})`}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="url(#gaugeFill)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${p * ARC * C} ${C}`}
        transform={`rotate(${START} ${cx} ${cy})`}
        style={{ transition: "stroke-dasharray 1.1s cubic-bezier(.2,.7,.2,1)" }}
      />
      {ticks.map((t) => (
        <line key={t.key} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="var(--paper)" strokeWidth="3" />
      ))}
      <circle cx={mx} cy={my} r={stroke / 2 + 3} fill="#fff" stroke={band.color} strokeWidth="3" />
      <text x={cx} y={cy - 6} textAnchor="middle" className="serif" fontSize={size * 0.3} fontWeight="600" fill="var(--ink)">
        {value}
      </text>
      <text
        x={cx}
        y={cy + size * 0.105}
        textAnchor="middle"
        fontSize={size * 0.052}
        fill="var(--muted-2)"
        fontWeight="600"
        letterSpacing="1"
      >
        of {max}
      </text>
    </svg>
  )
}

interface RingProps {
  pct: number
  color?: string
  size?: number
  stroke?: number
  children?: ReactNode
}

// Small progress ring for roll-up cards
export function Ring({ pct, color = "var(--accent)", size = 92, stroke = 9, children }: RingProps) {
  const cx = size / 2
  const r = (size - stroke) / 2
  const C = 2 * Math.PI * r
  const p = Math.max(0, Math.min(1, pct / 100))
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="var(--paper-2)" strokeWidth={stroke} />
        <circle
          cx={cx}
          cy={cx}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${p * C} ${C}`}
          style={{ transition: "stroke-dasharray 1s cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  )
}
