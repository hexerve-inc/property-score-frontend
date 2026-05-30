"use client"

import { Ring } from "./gauge"
import type {
  Rollup,
  Factor,
  HomeDetail,
  HomeStatus,
  Driver,
  RiskMetric,
  School,
  Report,
} from "@/lib/report-data"

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="serif" style={{ fontSize: 28, marginTop: 7 }}>
        {title}
      </h2>
      {sub && (
        <p className="muted" style={{ fontSize: 15.5, marginTop: 6, maxWidth: 620, textWrap: "pretty" }}>
          {sub}
        </p>
      )}
    </div>
  )
}

const HOME_STATUS: Record<HomeStatus, { label: string; color: string; bg: string }> = {
  good: { label: "Good", color: "var(--pos)", bg: "var(--green-soft)" },
  watch: { label: "Watch", color: "#B5781F", bg: "var(--orange-soft)" },
  alert: { label: "Alert", color: "var(--neg)", bg: "#FBEAE6" },
  na: { label: "N/A", color: "var(--muted-2)", bg: "var(--paper-2)" },
}

function HomeDetailGrid({ details }: { details: HomeDetail[] }) {
  return (
    <div className="home-detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      {details.map((d) => {
        const s = HOME_STATUS[d.status] || HOME_STATUS.na
        return (
          <div
            key={d.label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              padding: "11px 13px",
              border: "1px solid var(--line)",
              borderRadius: 12,
              background: "#fff",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                className="mut2"
                style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}
              >
                {d.label}
              </div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  marginTop: 3,
                  color: "var(--ink)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {d.value}
              </div>
            </div>
            <span
              style={{
                flexShrink: 0,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 11,
                fontWeight: 700,
                color: s.color,
                background: s.bg,
                padding: "4px 9px",
                borderRadius: 999,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: 999, background: s.color }} />
              {s.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function FactorRow({ f }: { f: Factor }) {
  const p = (f.pts / f.max) * 100
  const color = p >= 80 ? "var(--excellent)" : p >= 50 ? "var(--fair)" : "var(--poor)"
  return (
    <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 64px", alignItems: "center", gap: 16 }} className="factor-row">
      <div>
        <div style={{ fontWeight: 600, fontSize: 14.5 }}>{f.label}</div>
        <div className="mut2" style={{ fontSize: 12.5 }}>
          {f.note}
        </div>
      </div>
      <div className="bar">
        <i style={{ width: p + "%", background: color }} />
      </div>
      <div className="serif tnum" style={{ textAlign: "right", fontSize: 15, fontWeight: 600, color: "var(--muted)" }}>
        {f.pts}
        <span className="mut2" style={{ fontSize: 12 }}>
          /{f.max}
        </span>
      </div>
    </div>
  )
}

function BreakdownCard({ r }: { r: Rollup }) {
  const color = r.pct >= 80 ? "var(--excellent)" : r.pct >= 60 ? "var(--fair)" : "var(--poor)"
  return (
    <div
      className="card breakdown-split"
      style={{ padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: "260px 1fr" }}
    >
      <div
        style={{
          background: "var(--paper-2)",
          padding: "26px 24px",
          color: "var(--ink)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 12,
          borderRight: "1px solid var(--line)",
        }}
      >
        <Ring pct={r.pct} color={color} size={96} stroke={10}>
          <span className="serif" style={{ fontSize: 26, fontWeight: 700, color: "var(--ink)" }}>
            {r.pct}
            <span style={{ fontSize: 13 }}>%</span>
          </span>
        </Ring>
        <div>
          <h3 className="serif" style={{ fontSize: 23, color: "var(--ink)" }}>
            {r.title}
          </h3>
          <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{r.subtitle}</div>
        </div>
      </div>
      <div style={{ padding: "20px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 13 }}>
        {r.details ? (
          <HomeDetailGrid details={r.details} />
        ) : (
          r.factors.map((f) => <FactorRow key={f.label} f={f} />)
        )}
      </div>
    </div>
  )
}

export function Breakdown({ rollups }: { rollups: Rollup[] }) {
  return (
    <section className="wrap" style={{ paddingTop: 56, paddingBottom: 10 }}>
      <SectionHead
        eyebrow="Score Breakdown"
        title="How the 726 was built"
        sub="Every pillar broken into the factors that moved it — so you know exactly where the points came from and where they leaked."
      />
      <div style={{ display: "grid", gap: 18 }}>
        {rollups.map((r) => (
          <BreakdownCard key={r.key} r={r} />
        ))}
      </div>
    </section>
  )
}

function DriverColumn({ title, items, positive }: { title: string; items: Driver[]; positive?: boolean }) {
  const color = positive ? "var(--pos)" : "var(--neg)"
  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 999,
            background: positive ? "rgba(46,125,85,.12)" : "rgba(192,73,47,.12)",
            color,
            display: "grid",
            placeItems: "center",
            fontWeight: 800,
            fontSize: 17,
          }}
        >
          {positive ? "↑" : "↓"}
        </span>
        <h3 style={{ fontSize: 16.5, fontWeight: 700 }}>{title}</h3>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map((it) => (
          <div key={it.label} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{it.label}</div>
              <div className="mut2" style={{ fontSize: 12.5 }}>
                {it.detail}
              </div>
            </div>
            <div style={{ display: "flex", gap: 3 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  style={{ width: 7, height: 18, borderRadius: 2, background: n <= it.weight ? color : "var(--paper-2)" }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Drivers({ d }: { d: Report["drivers"] }) {
  return (
    <section className="wrap" style={{ paddingTop: 50, paddingBottom: 10 }}>
      <SectionHead
        eyebrow="Feature Impact"
        title="What's driving your score"
        sub="We analyzed 40+ signals and ranked the ones that matter. Here are the forces lifting your score — and the ones holding it back."
      />
      <div className="drivers-grid">
        <DriverColumn title="Lifting your score" items={d.lifting} positive />
        <DriverColumn title="Holding it back" items={d.dragging} />
      </div>
    </section>
  )
}

function RiskCard({ r }: { r: RiskMetric }) {
  const ratio = r.value / r.avg
  const high = ratio > 1.25
  const low = ratio < 0.8
  const color = high ? "var(--neg)" : low ? "var(--pos)" : "var(--fair)"
  const label = high ? "Elevated" : low ? "Low" : "Average"
  const fillW = Math.min(100, (r.value / (r.avg * 3)) * 100)
  return (
    <div className="card" style={{ padding: "16px 18px" }}>
      <div className="mut2" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>
        {r.label}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
        <span className="serif tnum" style={{ fontSize: 28, fontWeight: 600 }}>
          {r.value}
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, color }}>{label}</span>
      </div>
      <div className="bar" style={{ marginTop: 10 }}>
        <i style={{ width: fillW + "%", background: color }} />
      </div>
      <div className="mut2" style={{ fontSize: 11.5, marginTop: 6 }}>
        Avg {r.avg}
      </div>
    </div>
  )
}

export function Neighborhood({ n }: { n: Report["neighborhood"] }) {
  return (
    <section className="ink-band">
      <div className="wrap" style={{ paddingTop: 52, paddingBottom: 54 }}>
        <div className="eyebrow on-ink">Neighborhood Data</div>
        <h2 className="serif" style={{ fontSize: 28, marginTop: 7, color: "var(--ink)" }}>
          The area around your home
        </h2>
        <p style={{ fontSize: 15.5, marginTop: 6, color: "var(--muted)", maxWidth: 620 }}>
          Environmental risk, the local economy, and who lives here — benchmarked against national averages.
        </p>

        <div style={{ marginTop: 26 }}>
          <div className="eyebrow on-ink" style={{ marginBottom: 14 }}>
            Environmental &amp; Locality Risk
          </div>
          <div className="risk-grid">
            {n.risk.map((r) => (
              <RiskCard key={r.label} r={r} />
            ))}
          </div>
        </div>

        <div className="neigh-2col" style={{ marginTop: 30 }}>
          <div>
            <div className="eyebrow on-ink" style={{ marginBottom: 14 }}>
              Demographics &amp; Economics
            </div>
            <div className="card" style={{ overflow: "hidden" }}>
              {n.economics.map((e, i) => (
                <div
                  key={e.label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto auto",
                    gap: 14,
                    alignItems: "center",
                    padding: "11px 18px",
                    borderTop: i ? "1px solid var(--line)" : "none",
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{e.label}</span>
                  <span
                    className="serif tnum"
                    style={{ fontSize: 16, fontWeight: 600, color: e.good ? "var(--pos)" : "var(--ink)" }}
                  >
                    {e.value}
                  </span>
                  <span className="mut2 tnum" style={{ fontSize: 12.5, minWidth: 70, textAlign: "right" }}>
                    nat&apos;l {e.nat}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow on-ink" style={{ marginBottom: 14 }}>
              Community Profile
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {n.community.map((c) => (
                <div key={c.label} className="card" style={{ padding: "18px 18px" }}>
                  <div className="serif" style={{ fontSize: 26, fontWeight: 600 }}>
                    {c.value}
                  </div>
                  <div
                    className="mut2"
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: ".05em",
                      marginTop: 4,
                    }}
                  >
                    {c.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Schools({ schools }: { schools: School[] }) {
  const gColor = (s: number) => (s >= 8 ? "var(--excellent)" : s >= 6 ? "var(--fair)" : "var(--poor)")
  return (
    <section className="wrap" style={{ paddingTop: 52, paddingBottom: 30 }}>
      <SectionHead
        eyebrow="Education Insights"
        title="Schools near this home"
        sub="Assigned and nearby public schools, with ratings and distance from the property."
      />
      <div style={{ display: "grid", gap: 12 }}>
        {schools.map((s) => (
          <div
            key={s.name}
            className="card school-row"
            style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 20 }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "var(--paper-2)",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
                border: `2px solid ${gColor(s.score)}`,
              }}
            >
              <span className="serif" style={{ fontSize: 20, fontWeight: 700, color: gColor(s.score) }}>
                {s.grade}
              </span>
            </div>
            <div className="grow">
              <div style={{ fontWeight: 600, fontSize: 16 }}>{s.name}</div>
              <div className="mut2" style={{ fontSize: 13, marginTop: 2 }}>
                {s.type} · Grades {s.grades} · {s.dist}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="serif tnum" style={{ fontSize: 22, fontWeight: 600, color: gColor(s.score) }}>
                {s.score}
                <span className="mut2" style={{ fontSize: 13 }}>
                  /10
                </span>
              </div>
              <div
                className="mut2"
                style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 700 }}
              >
                Rating
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
