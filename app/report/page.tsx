import { Suspense } from "react"
import { PropIndexApp } from "@/components/propindex/propindex-app"

export default function ReportPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "var(--paper)" }}><div className="spinner" style={{ width: 32, height: 32 }} /></div>}>
      <PropIndexApp />
    </Suspense>
  )
}
