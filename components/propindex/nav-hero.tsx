"use client"

import { type CSSProperties, useState } from "react"
import { Logo } from "./logo"
import { Ring } from "./gauge"
import { fmt, fmtK, type PropertyInfo, type ValueInfo, type ScoreInfo, type Rollup } from "@/lib/report-data"

const navLink: CSSProperties = {
  textDecoration: "none",
  color: "var(--muted)",
  fontSize: 14.5,
  fontWeight: 600,
}

export function TopNav({ unlocked, onUnlock }: { unlocked: boolean; onUnlock: () => void }) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(255,255,255,.82)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        className="wrap"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}
      >
        <a href="/" style={{ textDecoration: "none" }} aria-label="PropIndex home">
          <Logo />
        </a>
        <nav style={{ display: "flex", alignItems: "center", gap: 26 }} className="nav-links">
          <a href="/" style={navLink}>
            New address
          </a>
          <a href="#score" style={navLink}>
            Score
          </a>
          <a href="#report" style={navLink}>
            Full Report
          </a>
          {unlocked ? (
            <span
              className="chip"
              style={{ color: "var(--pos)", borderColor: "rgba(46,125,85,.3)", background: "rgba(46,125,85,.08)" }}
            >
              ✓ Unlocked
            </span>
          ) : (
            <button className="btn btn-gold" style={{ padding: "10px 20px", fontSize: 14 }} onClick={onUnlock}>
              Unlock report
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

function ValueRange({ v }: { v: ValueInfo }) {
  const pos = ((v.estimate - v.low) / (v.high - v.low)) * 100
  return (
    <div style={{ marginTop: 14, maxWidth: 360 }}>
      <div
        style={{
          position: "relative",
          height: 6,
          borderRadius: 999,
          background: "linear-gradient(90deg, var(--paper-2), var(--accent-soft), var(--paper-2))",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: pos + "%",
            transform: "translate(-50%,-50%)",
            width: 14,
            height: 14,
            borderRadius: 999,
            background: "var(--accent)",
            border: "2px solid #fff",
            boxShadow: "0 1px 4px rgba(0,0,0,.2)",
          }}
        />
      </div>
      <div
        style={{ display: "flex", justifyContent: "space-between", marginTop: 7, fontSize: 12.5 }}
        className="mut2 tnum"
      >
        <span>{fmt(v.low)}</span>
        <span>{fmt(v.high)}</span>
      </div>
    </div>
  )
}

export function Hero({
  p,
  v,
  s,
  rollups,
  photos = [],
}: {
  p: PropertyInfo
  v: ValueInfo
  s: ScoreInfo
  rollups: Rollup[]
  photos?: string[]
}) {
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0)
  const [hasPhotoFailed, setHasPhotoFailed] = useState<Record<number, boolean>>({})

  const handleImageError = () => {
    setHasPhotoFailed(prev => ({ ...prev, [currentPhotoIdx]: true }))
  }

  const nextPhoto = () => setCurrentPhotoIdx(prev => (prev + 1) % photos.length)
  const prevPhoto = () => setCurrentPhotoIdx(prev => (prev - 1 + photos.length) % photos.length)

  const isPlaceholder = photos.length === 0 || hasPhotoFailed[currentPhotoIdx] || photos[currentPhotoIdx] === '/property-placeholder.png'
  const currentPhoto = isPlaceholder ? '/images/property-hero.png' : photos[currentPhotoIdx]
  const facts: [string, string | number][] = [
    ["Beds", p.beds],
    ["Baths", p.baths],
    ["Sq Ft", p.sqft.toLocaleString()],
    ["Year", p.yearBuilt],
    ["Garage", p.garage],
    ["Type", p.type],
  ]
  const band = s.bands.find((b) => s.value >= b.min) || s.bands[s.bands.length - 1]
  const scorePct = Math.round((s.value / s.max) * 100)

  return (
    <section id="value" className="wrap" style={{ paddingTop: 40, paddingBottom: 8 }}>
      <div className="hero-grid">
        {/* photo */}
        <div
          style={{
            position: "relative",
            borderRadius: "var(--r-lg)",
            overflow: "hidden",
            boxShadow: "var(--shadow)",
            minHeight: 360,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentPhoto}
            alt={`Property at ${p.address1}`}
            onError={handleImageError}
            style={{ width: "100%", height: "100%", minHeight: 360, objectFit: "cover", display: "block" }}
          />

          {photos.length > 1 && (
            <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 8, zIndex: 10 }}>
               <button onClick={prevPhoto} className="chip" style={{ background: "rgba(17,32,46,.78)", color: "#fff", border: "none", cursor: "pointer", padding: "4px 10px", backdropFilter: "blur(6px)" }}>&larr;</button>
               <div className="chip" style={{ background: "rgba(17,32,46,.78)", color: "#fff", border: "none", backdropFilter: "blur(6px)" }}>{currentPhotoIdx + 1} / {photos.length}</div>
               <button onClick={nextPhoto} className="chip" style={{ background: "rgba(17,32,46,.78)", color: "#fff", border: "none", cursor: "pointer", padding: "4px 10px", backdropFilter: "blur(6px)" }}>&rarr;</button>
            </div>
          )}
          <div style={{ position: "absolute", left: 16, top: 16, display: "flex", gap: 8 }}>
            <span
              className="chip"
              style={{ background: "rgba(17,32,46,.78)", color: "#fff", border: "none", backdropFilter: "blur(6px)" }}
            >
              {p.use}
            </span>
            <span
              className="chip"
              style={{ background: "rgba(17,32,46,.78)", color: "#fff", border: "none", backdropFilter: "blur(6px)" }}
            >
              ● Verified address
            </span>
          </div>

          {/* score + tier overlay on photo */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              padding: "44px 18px 18px",
              background: "linear-gradient(to top, rgba(15,23,42,.86) 0%, rgba(15,23,42,.55) 45%, transparent 100%)",
              display: "flex",
              alignItems: "flex-end",
              gap: 14,
            }}
          >
            <Ring pct={scorePct} color={band.color} size={68} stroke={8}>
              <span className="serif tnum" style={{ fontSize: 20, fontWeight: 700, color: "#fff", lineHeight: 1 }}>
                {s.value}
              </span>
            </Ring>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.7)",
                }}
              >
                PropIndex Score
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2 }}>
                <span className="serif tnum" style={{ fontSize: 26, fontWeight: 700, color: "#fff" }}>
                  {s.value}
                </span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,.65)" }}>/ {s.max}</span>
              </div>
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "7px 13px",
                borderRadius: 999,
                background: band.color,
                color: "#fff",
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
                boxShadow: "0 6px 16px -6px rgba(0,0,0,.5)",
              }}
            >
              {band.label} Rating
            </span>
          </div>
        </div>

        {/* details */}
        <div className="col" style={{ justifyContent: "flex-start", gap: 18 }}>
          <div>
            <div className="eyebrow">Confirmed Address</div>
            <h1 className="serif" style={{ fontSize: 31, lineHeight: 1.16, marginTop: 8, textWrap: "balance" }}>
              {p.address1}
            </h1>
            <div className="muted" style={{ fontSize: 17, marginTop: 7 }}>
              {p.address2}
            </div>
          </div>

          {/* PropIndex score + tier */}
          <div
            className="card"
            style={{
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              background: "var(--grad-soft)",
            }}
          >
            <Ring pct={scorePct} color={band.color} size={78} stroke={9}>
              <span className="serif tnum" style={{ fontSize: 23, fontWeight: 700, lineHeight: 1 }}>
                {s.value}
              </span>
            </Ring>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="eyebrow">PropIndex Score</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 3 }}>
                <span className="serif tnum" style={{ fontSize: 22, fontWeight: 700 }}>
                  {s.value}
                </span>
                <span className="mut2" style={{ fontSize: 14, fontWeight: 600 }}>
                  / {s.max}
                </span>
              </div>
              <div style={{ marginTop: 7 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "4px 11px",
                    borderRadius: 999,
                    background: "#fff",
                    border: "1px solid var(--line)",
                    fontSize: 13,
                    fontWeight: 700,
                    color: "var(--ink)",
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: band.color }} />
                  {band.label} Rating
                </span>
              </div>
            </div>
          </div>

          {/* pillars */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {rollups.map((r, i) => {
              const c = r.pct >= 80 ? "var(--excellent)" : r.pct >= 60 ? "var(--fair)" : "var(--poor)"
              return (
                <div
                  key={r.key}
                  className="card"
                  style={{ padding: "13px 14px", display: "flex", flexDirection: "column", gap: 8 }}
                >
                  <div
                    className="mut2"
                    style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}
                  >
                    Pillar {i + 1}
                  </div>
                  <div className="serif" style={{ fontSize: 15.5, fontWeight: 600, lineHeight: 1.15 }}>
                    {r.title}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: "auto" }}>
                    <span className="serif tnum" style={{ fontSize: 20, fontWeight: 700, color: c }}>
                      {r.pct}
                    </span>
                    <span className="mut2" style={{ fontSize: 12, fontWeight: 600 }}>
                      %
                    </span>
                  </div>
                  <div className="bar">
                    <i style={{ width: r.pct + "%", background: c }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* property facts */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 1,
              background: "var(--line)",
              border: "1px solid var(--line)",
              borderRadius: "var(--r)",
              overflow: "hidden",
            }}
          >
            {facts.map(([k, val]) => (
              <div key={k} style={{ background: "var(--surface)", padding: "11px 14px" }}>
                <div
                  className="mut2"
                  style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}
                >
                  {k}
                </div>
                <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 2 }}>
                  {val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* value strip */}
      <div
        className="value-strip card"
        style={{
          marginTop: 18,
          padding: "22px 26px",
          display: "flex",
          alignItems: "center",
          gap: 30,
          flexWrap: "wrap",
        }}
      >
        <div style={{ minWidth: 260, flex: "1 1 280px" }}>
          <div className="eyebrow">Estimated Value</div>
          <div
            style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 6, flexWrap: "wrap", rowGap: 8 }}
          >
            <span className="serif" style={{ fontSize: 42, fontWeight: 600, lineHeight: 1 }}>
              {fmt(v.estimate)}
            </span>
            <span
              className="chip"
              style={{
                color: "var(--accent-d)",
                background: "var(--accent-soft)",
                borderColor: "rgba(190,156,94,.4)",
                flexShrink: 0,
              }}
            >
              {v.confidence}% confidence
            </span>
          </div>
          <ValueRange v={v} />
        </div>
        <div style={{ width: 1, alignSelf: "stretch", background: "var(--line)" }} className="vstrip-div" />
        <div>
          <div className="eyebrow">Rental Estimate</div>
          <div className="serif" style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>
            {fmt(v.rentMo)}
            <span style={{ fontSize: 16, color: "var(--muted)", fontWeight: 600 }}> /mo</span>
          </div>
          <div className="mut2" style={{ fontSize: 13, marginTop: 2 }}>
            {fmtK(v.rentLow).replace("K", "k")}–{fmtK(v.rentHigh).replace("K", "k")} range
          </div>
        </div>
        <div className="vstrip-div" style={{ width: 1, alignSelf: "stretch", background: "var(--line)" }} />
        <div>
          <div className="eyebrow">Price / Sq Ft</div>
          <div className="serif" style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>
            ${v.ppsf}
          </div>
          <div className="mut2" style={{ fontSize: 13, marginTop: 2 }}>
            Comps avg {fmt(v.compAvg)}
          </div>
        </div>
      </div>
    </section>
  )
}
