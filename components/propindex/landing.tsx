"use client"

import { useState, type CSSProperties } from "react"
import { Logo } from "./logo"
import { AddressSearch } from "./address-search"
import { Footer } from "./footer"
import { REPORT } from "@/lib/report-data"

const PRICE = "$19.99"
const PREMIUM_PRICE = "$279"

export function Landing() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <Inside />
      <Satellite />
      <Tiers />
      <Pricing />
      <Faq />
      <CtaBand />
      <Footer />
    </>
  )
}

/* ---------------- Hero ---------------- */
function Hero() {
  const navLink: CSSProperties = {}
  return (
    <section className="lp-hero">
      {/* nav */}
      <div className="lp-nav">
        <div
          className="wrap"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}
        >
          <Logo onInk />
          <nav style={{ display: "flex", alignItems: "center", gap: 28 }} className="nav-links">
            <a href="#how" className="lp-navlink" style={navLink}>
              How it works
            </a>
            <a href="#inside" className="lp-navlink">
              What&apos;s inside
            </a>
            <a href="#satellite" className="lp-navlink">
              Satellite
            </a>
            <a href="#pricing" className="lp-navlink">
              Pricing
            </a>
            <a href="#faq" className="lp-navlink">
              FAQ
            </a>
          </nav>
        </div>
      </div>

      <div className="wrap" style={{ position: "relative", zIndex: 10, paddingTop: 70, paddingBottom: 40 }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", color: "#fff" }}>
          <span
            className="glass"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 15px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 600,
              color: "#fff",
              marginBottom: 22,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: 999, background: "var(--accent)" }} />
            Backed by 40+ public &amp; private data sources
          </span>
          <h1
            className="serif"
            style={{ fontSize: 52, lineHeight: 1.06, letterSpacing: "-.02em", textWrap: "balance" }}
          >
            Know any home&apos;s true score before you buy, sell or insure.
          </h1>
          <p
            style={{
              fontSize: 19,
              lineHeight: 1.55,
              color: "rgba(255,255,255,.88)",
              marginTop: 18,
              maxWidth: 600,
              marginInline: "auto",
              textWrap: "pretty",
            }}
          >
            PropIndex grades the home, its location and its community into one clear 0–900 score — with the full
            breakdown behind every point. Just enter an address.
          </p>

          <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
            <AddressSearch />
          </div>

          <div
            style={{
              display: "flex",
              gap: 22,
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: 20,
              fontSize: 13.5,
              fontWeight: 600,
              color: "rgba(255,255,255,.82)",
            }}
          >
            <span>● Instant preview, free</span>
            <span>● Full report {PRICE}</span>
            <span>● + HD satellite imagery {PREMIUM_PRICE}</span>
          </div>
        </div>

        {/* stats */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
            marginTop: 48,
          }}
        >
          {[
            ["2.3M+", "Reports generated"],
            ["40+", "Data sources"],
            ["900", "Point scoring scale"],
            ["4.8★", "Average rating"],
          ].map(([n, l]) => (
            <div
              key={l}
              className="glass lp-stat"
              style={{ borderRadius: 16, padding: "16px 26px", textAlign: "center", color: "#fff", minWidth: 150 }}
            >
              <strong className="serif" style={{ display: "block", fontWeight: 700 }}>
                {n}
              </strong>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,.82)", fontWeight: 600 }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Trust strip ---------------- */
function TrustStrip() {
  const items = ["County Records", "MLS Comps", "FEMA Flood", "NOAA Climate", "Census Bureau", "GreatSchools"]
  return (
    <div style={{ borderBottom: "1px solid var(--line)", background: "#fff" }}>
      <div
        className="wrap"
        style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, flexWrap: "wrap", padding: "22px 28px" }}
      >
        <span className="mut2" style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>
          Sources include
        </span>
        {items.map((i) => (
          <span key={i} className="muted" style={{ fontSize: 15, fontWeight: 700 }}>
            {i}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- How it works ---------------- */
function HowItWorks() {
  const steps = [
    {
      n: "1",
      t: "Enter the address",
      d: "Type any U.S. residential address. We instantly verify it against county and postal records.",
    },
    {
      n: "2",
      t: "We pull the data",
      d: "Deeds, permits, tax, climate risk, schools, crime and economics — 40+ sources, scored in seconds.",
    },
    {
      n: "3",
      t: "Read your report",
      d: "Get the 0–900 PropIndex score, three pillar grades and the full point-by-point breakdown.",
    },
  ]
  return (
    <section id="how" style={{ padding: "84px 0", background: "var(--paper)" }}>
      <div className="wrap">
        <Head eyebrow="How it works" title="From address to insight in seconds" />
        <div className="step-grid" style={{ marginTop: 40 }}>
          {steps.map((s) => (
            <div key={s.n} className="card" style={{ padding: 30 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: "var(--ink)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 20,
                  fontWeight: 700,
                }}
                className="serif"
              >
                {s.n}
              </div>
              <h3 className="serif" style={{ fontSize: 21, marginTop: 18 }}>
                {s.t}
              </h3>
              <p className="muted" style={{ marginTop: 8, fontSize: 15.5, lineHeight: 1.6 }}>
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- What's inside ---------------- */
function Inside() {
  const colorFor = (pct: number) => (pct >= 80 ? "var(--excellent)" : pct >= 60 ? "var(--fair)" : "var(--poor)")
  return (
    <section id="inside" style={{ padding: "84px 0", background: "#fff" }}>
      <div className="wrap">
        <Head
          eyebrow="What's inside"
          title="Three pillars. One honest score."
          sub="Every PropIndex report scores the property across three weighted pillars, then rolls them into a single 0–900 number."
        />
        <div className="inside-grid" style={{ marginTop: 40 }}>
          {REPORT.rollups.map((r, i) => {
            const c = colorFor(r.pct)
            return (
              <div key={r.key} className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className="eyebrow">Pillar {i + 1}</span>
                  <span
                    className="serif tnum"
                    style={{ fontSize: 26, fontWeight: 700, color: c }}
                  >
                    {r.pct}%
                  </span>
                </div>
                <h3 className="serif" style={{ fontSize: 22 }}>
                  {r.title}
                </h3>
                <p className="muted" style={{ fontSize: 14.5, lineHeight: 1.55 }}>
                  {r.subtitle}
                </p>
                <div className="bar" style={{ marginTop: 2 }}>
                  <i style={{ width: r.pct + "%", background: c }} />
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: "6px 0 0", display: "flex", flexDirection: "column", gap: 9 }}>
                  {r.factors.slice(0, 4).map((f) => (
                    <li key={f.label} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: "var(--muted)" }}>
                      <span style={{ width: 6, height: 6, borderRadius: 999, background: c, flexShrink: 0 }} />
                      {f.label}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Satellite ---------------- */
function Satellite() {
  const points = [
    {
      t: "4K orthorectified imagery",
      d: "Crystal-clear top-down satellite photos color-corrected and aligned to true scale.",
    },
    {
      t: "Parcel boundaries & lot size",
      d: "See exact property lines, lot dimensions and how the structure sits on the land.",
    },
    {
      t: "Roof, pool & structure detail",
      d: "Inspect roof condition, pool, driveway, outbuildings and landscaping from above.",
    },
    {
      t: "Print-ready downloads",
      d: "Export as high-resolution GeoTIFF and PNG — ready for reports, listings or records.",
    },
  ]
  return (
    <section id="satellite" style={{ padding: "84px 0", background: "var(--paper)" }}>
      <div className="wrap">
        <div className="sat-grid">
          <div style={{ position: "relative" }}>
            <div className="card" style={{ padding: 10, overflow: "hidden" }}>
              <img
                src="/images/satellite-preview.png"
                alt="High-resolution overhead satellite view of a property showing rooftop, pool and parcel boundaries"
                style={{ width: "100%", borderRadius: "var(--r)", display: "block", aspectRatio: "4 / 3", objectFit: "cover" }}
              />
            </div>
            <span
              className="chip"
              style={{
                position: "absolute",
                top: 22,
                left: 22,
                background: "rgba(15,23,42,.82)",
                color: "#fff",
                border: "none",
                backdropFilter: "blur(6px)",
              }}
            >
              ◎ High quality · 4K
            </span>
          </div>
          <div>
            <div className="eyebrow">Premium add-on · {PREMIUM_PRICE}</div>
            <h2 className="serif" style={{ fontSize: 36, marginTop: 10, letterSpacing: "-.02em", textWrap: "balance" }}>
              See the whole property from above
            </h2>
            <p className="muted" style={{ fontSize: 17, marginTop: 12, lineHeight: 1.55, textWrap: "pretty" }}>
              Add high-resolution satellite imagery to any report for a true overhead view — perfect for inspecting
              land, structures and surroundings before you commit.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "grid", gap: 18 }}>
              {points.map((p) => (
                <li key={p.t} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <Tick tone="gold" />
                  <div>
                    <div className="serif" style={{ fontSize: 17, fontWeight: 600 }}>
                      {p.t}
                    </div>
                    <div className="muted" style={{ fontSize: 14.5, marginTop: 3, lineHeight: 1.5 }}>
                      {p.d}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <a href="#pricing" className="btn btn-gold" style={{ marginTop: 28 }}>
              Add satellite imagery — {PREMIUM_PRICE}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Tiers ---------------- */
function Tiers() {
  const tiers = [
    { label: "Excellent", range: "800+", color: "var(--excellent)" },
    { label: "Good", range: "740–799", color: "var(--good)" },
    { label: "Fair", range: "620–739", color: "var(--fair)" },
    { label: "Poor", range: "480–619", color: "var(--poor)" },
    { label: "At Risk", range: "<480", color: "var(--risk)" },
  ]
  return (
    <section style={{ padding: "84px 0", background: "var(--grad-soft)" }}>
      <div className="wrap">
        <Head
          eyebrow="The scale"
          title="Every score maps to a clear tier"
          sub="From At Risk to Excellent, the PropIndex tier tells you instantly where a property stands."
        />
        <div className="tier-grid" style={{ marginTop: 40 }}>
          {tiers.map((t) => (
            <div key={t.label} className="card" style={{ padding: "22px 20px", textAlign: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 999, background: t.color, margin: "0 auto" }} />
              <h3 className="serif" style={{ fontSize: 19, marginTop: 14 }}>
                {t.label}
              </h3>
              <div className="tnum mut2" style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>
                {t.range}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Pricing ---------------- */
function Pricing() {
  const reportFeats = [
    "Full 0–900 PropIndex score & tier",
    "Three pillar breakdowns with every factor",
    "Estimated value & rent range",
    "What's lifting & dragging the score",
    "Neighborhood risk, economics & schools",
    "Download as PDF & shareable link",
  ]
  const premiumFeats = [
    "Everything in the Full Report",
    "4K orthorectified satellite imagery",
    "Parcel boundaries & lot dimensions",
    "Roof, pool & structure detail",
    "Print-ready GeoTIFF + PNG download",
  ]
  return (
    <section id="pricing" style={{ padding: "84px 0", background: "#fff" }}>
      <div className="wrap" style={{ maxWidth: 980 }}>
        <Head
          eyebrow="Pricing"
          title="Pick your report. No subscription."
          sub="Start with the full report, or add high-resolution satellite imagery for the complete property package."
        />
        <div className="pricing-grid" style={{ marginTop: 40 }}>
          {/* Full report */}
          <div className="card" style={{ padding: "34px 32px", display: "flex", flexDirection: "column" }}>
            <h3 className="serif" style={{ fontSize: 23 }}>
              Full Property Report
            </h3>
            <p className="muted" style={{ marginTop: 8, fontSize: 15 }}>
              Everything you need to evaluate a home with confidence.
            </p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 18 }}>
              <span className="serif tnum" style={{ fontSize: 46, fontWeight: 700 }}>
                {PRICE}
              </span>
              <span className="mut2" style={{ fontSize: 14, fontWeight: 600 }}>
                one-time
              </span>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 26px", display: "flex", flexDirection: "column", gap: 11 }}>
              {reportFeats.map((f) => (
                <li key={f} style={{ display: "flex", gap: 11, fontSize: 14.5, color: "var(--ink)" }}>
                  <Tick tone="green" />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#top" onClick={scrollTop} className="btn btn-ghost" style={{ marginTop: "auto", width: "100%" }}>
              Search an address
            </a>
          </div>

          {/* Complete package with satellite */}
          <div
            className="card"
            style={{
              padding: "34px 32px",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              border: "1.5px solid var(--accent)",
              background: "var(--grad-soft)",
              boxShadow: "var(--shadow)",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: -12,
                right: 24,
                background: "var(--accent)",
                color: "#fff",
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: ".04em",
                padding: "5px 13px",
                borderRadius: 999,
              }}
            >
              Best value
            </span>
            <h3 className="serif" style={{ fontSize: 23 }}>
              Report + HD Satellite
            </h3>
            <p className="muted" style={{ marginTop: 8, fontSize: 15 }}>
              The full report plus high-resolution overhead satellite imagery of the property.
            </p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 18 }}>
              <span className="serif tnum" style={{ fontSize: 46, fontWeight: 700 }}>
                {PREMIUM_PRICE}
              </span>
              <span className="mut2" style={{ fontSize: 14, fontWeight: 600 }}>
                one-time
              </span>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 26px", display: "flex", flexDirection: "column", gap: 11 }}>
              {premiumFeats.map((f) => (
                <li key={f} style={{ display: "flex", gap: 11, fontSize: 14.5, color: "var(--ink)" }}>
                  <Tick tone="gold" />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#top" onClick={scrollTop} className="btn btn-gold" style={{ marginTop: "auto", width: "100%" }}>
              Get the complete package
            </a>
          </div>
        </div>
        <div className="mut2" style={{ fontSize: 12.5, marginTop: 16, textAlign: "center" }}>
          Free instant preview before you pay · no subscription
        </div>
      </div>
    </section>
  )
}

function Tick({ tone }: { tone: "green" | "gold" }) {
  const bg = tone === "gold" ? "var(--accent-soft)" : "var(--green-soft)"
  const fg = tone === "gold" ? "var(--accent-d)" : "var(--green)"
  return (
    <span
      style={{
        width: 20,
        height: 20,
        borderRadius: 999,
        background: bg,
        color: fg,
        display: "grid",
        placeItems: "center",
        fontWeight: 800,
        fontSize: 12,
        flexShrink: 0,
      }}
    >
      ✓
    </span>
  )
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const items = [
    {
      q: "What is the PropIndex score?",
      a: "It's a single 0–900 grade that combines three weighted pillars — the home itself, its location, and its surrounding community — into one easy-to-read number, with the full breakdown behind every point.",
    },
    {
      q: "Where does the data come from?",
      a: "We aggregate 40+ public and private sources including county deed and tax records, building permits, FEMA flood maps, NOAA climate data, the U.S. Census, crime statistics and school ratings.",
    },
    {
      q: "Do I need an account?",
      a: "No. Enter any address to see a free instant preview with the headline score. You only pay when you want to unlock the full point-by-point report.",
    },
    {
      q: "Can I use this for any home?",
      a: "Yes — any U.S. residential address, whether you're a buyer, seller, agent, or homeowner curious about your own property.",
    },
    {
      q: "Can I download or share the report?",
      a: "Absolutely. Every unlocked report can be downloaded as a PDF or shared via a private link.",
    },
    {
      q: "What is the HD satellite imagery add-on?",
      a: `For ${PREMIUM_PRICE} you can add high-resolution 4K satellite imagery to any report — orthorectified overhead photos with parcel boundaries, lot dimensions and roof, pool and structure detail, exported as print-ready GeoTIFF and PNG files. Add it from the report's download options or choose the complete package at checkout.`,
    },
  ]
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" style={{ padding: "84px 0", background: "var(--paper)" }}>
      <div className="wrap" style={{ maxWidth: 860 }}>
        <Head eyebrow="FAQ" title="Questions, answered" />
        <div style={{ marginTop: 32 }}>
          {items.map((it, i) => (
            <div key={it.q} className="faq-item">
              <button className="faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                {it.q}
                <span style={{ color: "var(--accent-d)", fontSize: 22, fontWeight: 400, flexShrink: 0 }}>
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && <div className="faq-a">{it.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- CTA band ---------------- */
function CtaBand() {
  return (
    <section style={{ padding: "20px 0 90px", background: "var(--paper)" }}>
      <div className="wrap">
        <div
          style={{
            borderRadius: "var(--r-lg)",
            background: "var(--ink)",
            color: "#fff",
            padding: "52px 40px",
            textAlign: "center",
          }}
        >
          <h2 className="serif" style={{ fontSize: 34, letterSpacing: "-.02em", textWrap: "balance" }}>
            Pull your first report now
          </h2>
          <p style={{ color: "rgba(255,255,255,.82)", marginTop: 12, fontSize: 17, maxWidth: 520, marginInline: "auto" }}>
            Enter any address and see the headline score free — unlock the full breakdown for {PRICE}, or add HD
            satellite imagery for {PREMIUM_PRICE}.
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 26 }}>
            <AddressSearch />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- shared ---------------- */
function Head({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="serif" style={{ fontSize: 36, marginTop: 10, letterSpacing: "-.02em", textWrap: "balance" }}>
        {title}
      </h2>
      {sub && (
        <p className="muted" style={{ fontSize: 17, marginTop: 12, lineHeight: 1.55, textWrap: "pretty" }}>
          {sub}
        </p>
      )}
    </div>
  )
}

function scrollTop(e: React.MouseEvent) {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: "smooth" })
}
