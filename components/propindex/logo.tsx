export function Logo({ onInk = false }: { onInk?: boolean }) {
  const c = onInk ? "#fff" : "var(--ink)"
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <rect x="1" y="1" width="24" height="24" rx="7" fill={onInk ? "var(--accent)" : "var(--ink)"} />
        <path
          d="M7 17.5V11l6-4.2L19 11v6.5"
          fill="none"
          stroke={onInk ? "var(--ink)" : "var(--accent)"}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M11 17.5v-3.2h4v3.2"
          fill="none"
          stroke={onInk ? "var(--ink)" : "var(--accent)"}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="serif" style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-.01em", color: c }}>
        Prop<span style={{ color: onInk ? "var(--accent)" : "var(--accent-d)" }}>Index</span>
      </span>
    </div>
  )
}
