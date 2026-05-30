"use client"

import { useState, type CSSProperties, type ReactNode } from "react"
import { Logo } from "./logo"

/* The gradient + cards that float over the truncated, blurred report.
   Presents the two download options — choose either to unlock. */
export function PaywallOverlay({
  reportPrice,
  premiumPrice,
  onUnlock,
  onPremium,
}: {
  reportPrice: string
  premiumPrice: string
  onUnlock: () => void
  onPremium: () => void
}) {
  const reportIncludes = [
    "Full score breakdown — all 3 pillars",
    "40+ ranked scoring factors",
    "Neighborhood, risk & school data",
    "Downloadable PDF report",
  ]
  const premiumIncludes = [
    "Everything in the full report",
    "4K orthorectified satellite imagery",
    "Parcel boundaries & lot dimensions",
    "Print-ready GeoTIFF + PNG download",
  ]

  return (
    <div className="paywall-overlay">
      <div className="paywall-card card">
        <div className="eyebrow" style={{ textAlign: "center" }}>
          Full Report
        </div>
        <h2 className="serif" style={{ fontSize: 28, textAlign: "center", marginTop: 8, lineHeight: 1.14 }}>
          You&apos;re seeing a glimpse.
          <br />
          Choose how to download.
        </h2>
        <p
          className="muted"
          style={{ textAlign: "center", fontSize: 15, marginTop: 10, maxWidth: 460, marginInline: "auto" }}
        >
          One payment, instant access. Pick the report on its own, or the complete package with high-resolution
          satellite imagery.
        </p>

        <div className="paywall-options">
          {/* Option A — report only */}
          <div className="pw-option">
            <div className="eyebrow">Full Report</div>
            <h3 className="serif" style={{ fontSize: 19, marginTop: 6 }}>
              PropIndex PDF Report
            </h3>
            <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginTop: 8 }}>
              <span className="serif" style={{ fontSize: 30, fontWeight: 700 }}>
                {reportPrice}
              </span>
              <span className="mut2" style={{ fontSize: 13, fontWeight: 600 }}>
                one-time
              </span>
            </div>
            <ul className="pw-list">
              {reportIncludes.map((t) => (
                <li key={t}>
                  <span className="pw-check">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <button
              className="btn"
              style={{
                marginTop: "auto",
                width: "100%",
                background: "#fff",
                color: "var(--ink)",
                border: "1px solid var(--accent)",
              }}
              onClick={onUnlock}
            >
              Download report — {reportPrice}
            </button>
          </div>

          {/* Option B — premium package */}
          <div className="pw-option pw-option-premium">
            <span className="pw-badge">Best value</span>
            <div className="eyebrow">Complete Package</div>
            <h3 className="serif" style={{ fontSize: 19, marginTop: 6 }}>
              Report + HD Satellite
            </h3>
            <div style={{ display: "flex", alignItems: "baseline", gap: 7, marginTop: 8 }}>
              <span className="serif" style={{ fontSize: 30, fontWeight: 700 }}>
                {premiumPrice}
              </span>
              <span className="mut2" style={{ fontSize: 13, fontWeight: 600 }}>
                one-time
              </span>
            </div>
            <ul className="pw-list">
              {premiumIncludes.map((t) => (
                <li key={t}>
                  <span className="pw-check">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <button className="btn btn-gold" style={{ marginTop: "auto", width: "100%" }} onClick={onPremium}>
              Get complete package — {premiumPrice}
            </button>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 18,
            fontSize: 12.5,
            color: "var(--muted-2)",
            fontWeight: 600,
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: 22,
          }}
        >
          <span>🔒 Secure checkout</span>
          <span>⚡ Instant access</span>
          <span>↩ 7-day money-back</span>
        </div>
      </div>
    </div>
  )
}

const inp: CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid var(--line)",
  borderRadius: 10,
  fontFamily: "var(--sans)",
  fontSize: 15,
  background: "#fff",
  outline: "none",
  color: "var(--ink)",
}
const closeBtn: CSSProperties = {
  border: "none",
  background: "var(--paper)",
  width: 34,
  height: 34,
  borderRadius: 999,
  fontSize: 14,
  color: "var(--muted)",
}
const cardMark = (c: string, ml = 0): CSSProperties => ({
  width: 22,
  height: 14,
  borderRadius: 3,
  background: c,
  marginLeft: ml,
  opacity: 0.9,
})

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 5 }}>
        {label}
      </span>
      {children}
    </label>
  )
}

/* ---- Checkout modal ---- */
export type CheckoutProduct = {
  title: string
  lineItem: string
  price: string
  address?: string
  unlocksReport?: boolean
  grantsSatellite?: boolean
}

export function Checkout({
  product,
  onClose,
  onPaid,
}: {
  product: CheckoutProduct
  onClose: () => void
  onPaid: () => void
}) {
  const price = product.price
  const [card, setCard] = useState("")
  const [exp, setExp] = useState("")
  const [cvc, setCvc] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle" | "processing" | "done">("idle")
  const [err, setErr] = useState("")

  const onCard = (v: string) =>
    setCard(
      v
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim(),
    )
  const onExp = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4)
    setExp(d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d)
  }
  const valid =
    card.replace(/\s/g, "").length === 16 &&
    exp.length === 5 &&
    cvc.length >= 3 &&
    name.trim() !== "" &&
    /\S+@\S+\.\S+/.test(email)

  const pay = () => {
    if (!valid) {
      setErr("Please complete all fields with valid details.")
      return
    }
    setErr("")
    setState("processing")
    setTimeout(() => {
      setState("done")
      setTimeout(() => onPaid(), 900)
    }, 1500)
  }

  return (
    <div
      className="modal-scrim"
      onClick={(e) => {
        if (e.target === e.currentTarget && state === "idle") onClose()
      }}
    >
      <div className="modal card" role="dialog" aria-modal="true">
        {state === "done" ? (
          <div style={{ padding: "54px 40px", textAlign: "center" }}>
            <div className="success-check">✓</div>
            <h2 className="serif" style={{ fontSize: 27, marginTop: 18 }}>
              Payment complete
            </h2>
            <p className="muted" style={{ fontSize: 15, marginTop: 8 }}>
              Preparing your download…
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "24px 28px 0" }}>
              <div>
                <Logo />
                <h2 className="serif" style={{ fontSize: 22, marginTop: 14 }}>
                  {product.title}
                </h2>
                <div className="muted" style={{ fontSize: 14, marginTop: 3 }}>
                  {product.address ?? "400 Sunny Isles Blvd, Apt 620"}
                </div>
              </div>
              <button onClick={onClose} aria-label="Close" style={closeBtn}>
                ✕
              </button>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                margin: "18px 28px",
                padding: "14px 18px",
                background: "var(--paper)",
                borderRadius: "var(--r)",
                border: "1px solid var(--line)",
              }}
            >
              <span style={{ fontWeight: 600 }}>{product.lineItem}</span>
              <span className="serif" style={{ fontSize: 24, fontWeight: 600 }}>
                {price}
              </span>
            </div>

            <div style={{ padding: "0 28px 26px", display: "grid", gap: 13 }}>
              <Field label="Email for receipt">
                <input
                  style={inp}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  inputMode="email"
                />
              </Field>
              <Field label="Card number">
                <div style={{ position: "relative" }}>
                  <input
                    style={inp}
                    value={card}
                    onChange={(e) => onCard(e.target.value)}
                    placeholder="1234 1234 1234 1234"
                    inputMode="numeric"
                  />
                  <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 4 }}>
                    <span style={cardMark("#1A1F71")} />
                    <span style={cardMark("#EB001B")} />
                    <span style={cardMark("#F79E1B", -8)} />
                  </div>
                </div>
              </Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
                <Field label="Expiry">
                  <input style={inp} value={exp} onChange={(e) => onExp(e.target.value)} placeholder="MM/YY" inputMode="numeric" />
                </Field>
                <Field label="CVC">
                  <input
                    style={inp}
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="123"
                    inputMode="numeric"
                  />
                </Field>
              </div>
              <Field label="Name on card">
                <input style={inp} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
              </Field>

              {err && <div style={{ color: "var(--neg)", fontSize: 13, fontWeight: 600 }}>{err}</div>}

              <button
                className="btn btn-gold"
                style={{ marginTop: 4, padding: "15px", fontSize: 16, opacity: state === "processing" ? 0.7 : 1 }}
                disabled={state === "processing"}
                onClick={pay}
              >
                {state === "processing" ? <span className="spinner" /> : `Pay ${price}`}
              </button>
              <div style={{ textAlign: "center", fontSize: 12, color: "var(--muted-2)", fontWeight: 600 }}>
                🔒 Encrypted &amp; secure · Powered by PropIndex Pay
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
