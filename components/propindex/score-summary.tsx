"use client"

import { ScoreGauge, Ring } from "./gauge"
import type { ScoreInfo, ScoreBand, Rollup } from "@/lib/report-data"

function rangeText(lo: number, hi: number, max: number, isTop: boolean, isBottom: boolean) {
  if (isTop) return `${lo}+`
  if (isBottom) return `<${hi + 1}`
  return `${lo}–${hi}`
}

function BandScale({ bands, value, max }: { bands: ScoreBand[]; value: number; max: number }) {
  const ordered = [...bands].reverse() // At Risk -> Excellent
  const segs = ordered.map((b, i) => {
    const next = ordered[i + 1]
    const lo = b.min
    const hi = next ? next.min - 1 : max
    return {
      ...b,
      lo,
      hi,
      w: (((next ? next.min : max) - lo) / max) * 100,
      isTop: i === ordered.length - 1,
      isBottom: i === 0,
    }
  })
  const pos = (value / max) * 100
  const activeLabel = (bands.find((b) => value >= b.min) || bands[bands.length - 1]).label
  return (
    <div>
      <div
        style={{
          position: "relative",
          display: "flex",
          height: 12,
          borderRadius: 999,
          overflow: "hidden",
          border: "1px solid var(--line)",
        }}
      >
        {segs.map((s) => (
          <div key={s.label} style={{ width: s.w + "%", background: s.color, opacity: 0.92 }} />
        ))}
        <div
          style={{
            position: "absolute",
            top: -6,
            left: pos + "%",
            transform: "translateX(-50%)",
            width: 4,
            height: 24,
            borderRadius: 4,
            background: "var(--ink)",
            boxShadow: "0 1px 4px rgba(0,0,0,.25)",
          }}
        />
      </div>

      {/* tier legend with ranges */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${segs.length}, 1fr)`,
          gap: 8,
          marginTop: 12,
        }}
      >
        {segs.map((s) => {
          const active = s.label === activeLabel
          return (
            <div
              key={s.label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                padding: "8px 9px",
                borderRadius: 10,
                background: active ? "#fff" : "transparent",
                border: active ? `1px solid ${s.color}` : "1px solid transparent",
                boxShadow: active ? "var(--shadow-sm)" : "none",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 9, height: 9, borderRadius: 999, background: s.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--ink)" }}>{s.label}</span>
              </span>
              <span className="tnum" style={{ fontSize: 11.5, fontWeight: 600, color: "var(--muted-2)" }}>
                {rangeText(s.lo, s.hi, max, s.isTop, s.isBottom)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function RollupCard({ r, i }: { r: Rollup; i: number }) {
  const color = r.pct >= 80 ? "var(--excellent)" : r.pct >= 60 ? "var(--fair)" : "var(--poor)"
  return (
    <div className="card rollup-card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Ring pct={r.pct} color={color} size={84} stroke={9}>
          <span className="serif" style={{ fontSize: 22, fontWeight: 600 }}>
            {r.pct}
            <span style={{ fontSize: 12 }}>%</span>
          </span>
        </Ring>
        <div>
          <div className="eyebrow">Pillar {i + 1}</div>
          <h3 className="serif" style={{ fontSize: 22, marginTop: 2 }}>
            {r.title}
          </h3>
          <div className="mut2" style={{ fontSize: 13.5, marginTop: 1 }}>
            {r.subtitle}
          </div>
        </div>
      </div>
      <p className="muted" style={{ fontSize: 14.5, margin: 0, lineHeight: 1.5, textWrap: "pretty" }}>
        {r.blurb}
      </p>
      <div style={{ marginTop: "auto", fontSize: 12.5, fontWeight: 600, color: "var(--muted-2)" }}>
        {r.pts}
        <span style={{ opacity: 0.6 }}> / {r.ptsMax} pts</span>
      </div>
    </div>
  )
}

export function ScoreSummary({ s, rollups }: { s: ScoreInfo; rollups: Rollup[] }) {
  const band = s.bands.find((b) => s.value >= b.min) || s.bands[s.bands.length - 1]
  return (
    <section id="score" className="ink-band">
      <div className="wrap" style={{ paddingTop: 54, paddingBottom: 56 }}>
        <div
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}
        >
          <div className="eyebrow on-ink">PropIndex Score</div>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>Updated monthly · backed by 40+ data sources</span>
        </div>

        <div className="score-grid" style={{ marginTop: 22 }}>
          {/* gauge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <div className="gauge-light">
              <ScoreGauge value={s.value} max={s.max} bands={s.bands} size={300} />
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 18px",
                borderRadius: 999,
                background: "#fff",
                border: "1px solid var(--line)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: 999, background: band.color }} />
              <span style={{ color: "var(--ink)", fontWeight: 700, fontSize: 16 }}>{band.label} Rating</span>
            </div>
          </div>

          {/* explanation + band scale */}
          <div className="col" style={{ gap: 22, justifyContent: "center" }}>
            <h2 className="serif" style={{ color: "var(--ink)", fontSize: 27, lineHeight: 1.2, fontWeight: 700 }}>
              This home scores in the{" "}
              <span style={{ color: band.color, fontWeight: 800 }}>{band.label.toLowerCase()}</span> range — solid
              bones, but the location and community pull it down.
            </h2>
            <BandScale bands={s.bands} value={s.value} max={s.max} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span className="chip on-ink-chip">🏠 Strong structure</span>
              <span className="chip on-ink-chip">🌀 High disaster risk</span>
              <span className="chip on-ink-chip">🎓 Top education</span>
            </div>
          </div>
        </div>

        {/* roll-up cards */}
        <div className="rollup-grid" style={{ marginTop: 40 }}>
          {rollups.map((r, i) => (
            <RollupCard key={r.key} r={r} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
