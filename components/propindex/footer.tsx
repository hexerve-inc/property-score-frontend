"use client"

import { Logo } from "./logo"

export function DownloadCta({
  satelliteOwned = false,
  onBuySatellite,
}: {
  satelliteOwned?: boolean
  onBuySatellite?: () => void
}) {
  const share = () => {
    if (navigator.share) {
      navigator.share({ title: "PropIndex Report", url: window.location.href }).catch(() => {})
    } else {
      navigator.clipboard?.writeText(window.location.href)
    }
  }

  const satFeatures = [
    "4K orthorectified overhead imagery",
    "Parcel boundaries & lot dimensions",
    "Roof, pool & structure detail",
    "Print-ready GeoTIFF + PNG download",
  ]

  return (
    <section className="ink-band">
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 52 }}>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 28px" }}>
          <div className="eyebrow on-ink">Your report is ready</div>
          <h2 className="serif" style={{ fontSize: 28, color: "var(--ink)", marginTop: 8 }}>
            Download your PropIndex report
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 15, marginTop: 8 }}>
            Choose a download below. Add high-resolution satellite imagery for the complete property package.
          </p>
        </div>

        <div className="download-grid">
          {/* Report PDF — $19.99 (already unlocked) */}
          <div className="card" style={{ padding: 26, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <div className="eyebrow">Full Report</div>
                <h3 className="serif" style={{ fontSize: 21, marginTop: 6 }}>
                  PropIndex PDF Report
                </h3>
              </div>
              <span className="chip" style={{ background: "var(--green-soft)", color: "var(--green)", border: "none" }}>
                ✓ Included
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className="serif" style={{ fontSize: 30, fontWeight: 700 }}>
                $19.99
              </span>
              <span className="mut2" style={{ fontSize: 13, fontWeight: 600 }}>
                one-time · paid
              </span>
            </div>
            <p className="muted" style={{ fontSize: 14, lineHeight: 1.5, margin: 0 }}>
              The complete scored report — all 3 pillars, 40+ ranked factors, neighborhood, risk and school data.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto" }}>
              <button className="btn btn-gold" style={{ padding: "13px 24px" }} onClick={() => window.print()}>
                ⬇ Download PDF
              </button>
              <button
                className="btn"
                style={{ padding: "13px 24px", background: "#fff", color: "var(--ink)", border: "1px solid var(--line)" }}
                onClick={share}
              >
                ↗ Share
              </button>
            </div>
          </div>

          {/* Satellite imagery — $279 add-on */}
          <div
            className="card"
            style={{
              padding: 0,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              border: "1px solid var(--accent)",
              boxShadow: "var(--shadow)",
            }}
          >
            <div style={{ position: "relative", height: 150 }}>
              <img
                src="/images/satellite-preview.png"
                alt="High-resolution overhead satellite view of the property"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <span
                className="chip"
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  background: "rgba(15,23,42,.82)",
                  color: "#fff",
                  border: "none",
                  backdropFilter: "blur(6px)",
                }}
              >
                ◎ High quality · 4K
              </span>
            </div>
            <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div>
                  <div className="eyebrow">Premium Add-on</div>
                  <h3 className="serif" style={{ fontSize: 21, marginTop: 6 }}>
                    HD Satellite Imagery
                  </h3>
                </div>
                <span className="chip" style={{ background: "var(--accent-soft)", color: "var(--accent-d)", border: "none" }}>
                  Optional
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span className="serif" style={{ fontSize: 30, fontWeight: 700 }}>
                  $279
                </span>
                <span className="mut2" style={{ fontSize: 13, fontWeight: 600 }}>
                  one-time
                </span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 9 }}>
                {satFeatures.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14 }}>
                    <span
                      style={{
                        flexShrink: 0,
                        width: 19,
                        height: 19,
                        borderRadius: 999,
                        background: "var(--accent-soft)",
                        color: "var(--accent-d)",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 800,
                        fontSize: 11,
                        marginTop: 1,
                      }}
                    >
                      ✓
                    </span>
                    <span style={{ fontWeight: 500 }}>{f}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "auto", paddingTop: 4 }}>
                {satelliteOwned ? (
                  <button
                    className="btn btn-gold"
                    style={{ padding: "14px 26px", width: "100%" }}
                    onClick={() => window.print()}
                  >
                    ⬇ Download satellite imagery
                  </button>
                ) : (
                  <button
                    className="btn btn-gold"
                    style={{ padding: "14px 26px", width: "100%" }}
                    onClick={onBuySatellite}
                  >
                    Add HD satellite imagery — $279
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="mut2" style={{ textAlign: "center", fontSize: 12.5, fontWeight: 600, marginTop: 22 }}>
          🔒 Secure checkout · ⚡ Instant download · Updated monthly — we&apos;ll email you when this home&apos;s score
          changes.
        </p>
      </div>
    </section>
  )
}

export function Footer() {
  const cols: [string, string[]][] = [
    ["Product", ["How it works", "Score factors", "Pricing", "For agents", "API access"]],
    ["Company", ["About", "Blog", "Press", "Careers", "Contact"]],
    ["Legal", ["Privacy policy", "Terms of service", "Data sources", "FCRA notice", "Dispute a record"]],
  ]
  return (
    <footer style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)" }}>
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 36 }}>
        <div className="footer-grid">
          <div style={{ maxWidth: 280 }}>
            <Logo />
            <p className="muted" style={{ fontSize: 14, marginTop: 14, lineHeight: 1.55 }}>
              The authoritative property intelligence platform. Know your home&apos;s true score — updated monthly,
              backed by 40+ data sources.
            </p>
          </div>
          {cols.map(([h, items]) => (
            <div key={h}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>
                {h}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 9 }}>
                {items.map((it) => (
                  <li key={it}>
                    <a href="#" style={{ textDecoration: "none", color: "var(--muted)", fontSize: 14 }}>
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <hr className="divider" style={{ margin: "32px 0 18px" }} />
        <div
          style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, fontSize: 13 }}
          className="mut2"
        >
          <span>© 2026 PropIndex Inc. All rights reserved.</span>
          <span>Estimates are informational and not an appraisal or offer.</span>
        </div>
      </div>
    </footer>
  )
}
