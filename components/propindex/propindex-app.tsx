"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { TopNav, Hero } from "./nav-hero"
import { ScoreSummary } from "./score-summary"
import { Breakdown, Drivers, Neighborhood, Schools } from "./report-sections"
import { PaywallOverlay, Checkout, type CheckoutProduct } from "./paywall"
import { DownloadCta, Footer } from "./footer"
import { mapBackendToReport } from "@/lib/mapper"
import { type Report } from "@/lib/report-data"

const PRICE = "$19.99"
const PREMIUM_PRICE = "$279"

export function PropIndexApp() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const address1 = searchParams.get("address1") || ""
  const address2 = searchParams.get("address2") || ""
  const address = searchParams.get("address") || ""
  const placeId = searchParams.get("place_id") || ""

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [reportData, setReportData] = useState<Report | null>(null)
  const [photos, setPhotos] = useState<string[]>([])

  const [unlocked, setUnlocked] = useState(false)
  const [satelliteOwned, setSatelliteOwned] = useState(false)
  const [checkoutProduct, setCheckoutProduct] = useState<CheckoutProduct | null>(null)

  useEffect(() => {
    if (!address && !(address1 && address2)) {
      router.push("/")
      return
    }

    async function fetchData() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'
        const payload: any = {}
        if (address1 && address2) {
          payload.address1 = address1
          payload.address2 = address2
        } else {
          payload.address = address
        }

        const res = await fetch(`${apiUrl}/predict`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })

        if (!res.ok) throw new Error("Failed to fetch property report")
        
        const result = await res.json()
        const mapped = mapBackendToReport(result)
        setReportData(mapped)
      } catch (err: any) {
        setError(err.message || "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    let fetchedPhotos: string[] = []
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY
    const addressForPhotos = address || (address1 && address2 ? `${address1}, ${address2}` : '')
    if (apiKey && addressForPhotos) {
      const encodedAddress = encodeURIComponent(addressForPhotos)
      const streetViewUrl = `https://maps.googleapis.com/maps/api/streetview?size=800x600&location=${encodedAddress}&key=${apiKey}&return_error_code=true`
      fetchedPhotos.push(streetViewUrl)
    }

    if (placeId && typeof window !== 'undefined') {
      const tryFetchPlacePhotos = () => {
        if (window.google?.maps?.places?.PlacesService) {
          const map = new window.google.maps.Map(document.createElement('div'))
          const service = new window.google.maps.places.PlacesService(map)
          
          service.getDetails({ placeId, fields: ['photos'] }, (place: any, status: any) => {
            if (status === window.google.maps.places.PlacesServiceStatus.OK && place?.photos) {
              const placePhotoUrls = place.photos.map((p: any) => p.getUrl({ maxWidth: 1200, maxHeight: 800 }))
              setPhotos((prev) => {
                const newPhotos = [...prev]
                placePhotoUrls.forEach((url: string) => {
                  if (!newPhotos.includes(url)) newPhotos.push(url)
                })
                return newPhotos
              })
            }
          })
          return true
        }
        return false
      }

      if (!tryFetchPlacePhotos()) {
        const interval = setInterval(() => {
          if (tryFetchPlacePhotos()) clearInterval(interval)
        }, 500)
        setTimeout(() => clearInterval(interval), 10000)
      }
    }
    
    setPhotos(fetchedPhotos)
    fetchData()
  }, [address, address1, address2, placeId, router])

  // hydrate unlock state from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (localStorage.getItem("pi_unlocked") === "1") setUnlocked(true)
      if (localStorage.getItem("pi_satellite") === "1") setSatelliteOwned(true)
    }
  }, [])

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--paper)", flexDirection: "column", gap: 16 }}>
        <div className="spinner" style={{ width: 32, height: 32 }} />
        <div className="serif" style={{ fontSize: 20 }}>Analyzing Property...</div>
      </div>
    )
  }

  if (error || !reportData) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--paper)", flexDirection: "column", gap: 16 }}>
        <div className="serif" style={{ fontSize: 24, color: "var(--risk)" }}>Analysis Failed</div>
        <p className="muted">{error}</p>
        <button onClick={() => router.push("/")} className="btn btn-gold">Try another address</button>
      </div>
    )
  }

  const R = reportData
  const displayAddress = R.property.address1

  const REPORT_PRODUCT: CheckoutProduct = {
    title: "Unlock your full report",
    lineItem: "PropIndex Full Report",
    price: PRICE,
    address: displayAddress,
    unlocksReport: true,
  }
  const PREMIUM_PRODUCT: CheckoutProduct = {
    title: "Report + HD Satellite Imagery",
    lineItem: "Complete Package (Report + 4K Satellite)",
    price: PREMIUM_PRICE,
    address: displayAddress,
    unlocksReport: true,
    grantsSatellite: true,
  }
  const SATELLITE_PRODUCT: CheckoutProduct = {
    title: "HD Satellite Imagery",
    lineItem: "HD Satellite Imagery (4K)",
    price: PREMIUM_PRICE,
    address: displayAddress,
    grantsSatellite: true,
  }

  const openCheckout = () => setCheckoutProduct(REPORT_PRODUCT)
  const buyPremium = () => setCheckoutProduct(PREMIUM_PRODUCT)
  const buySatellite = () => setCheckoutProduct(SATELLITE_PRODUCT)

  const onPaid = () => {
    const p = checkoutProduct
    setCheckoutProduct(null)
    if (!p) return
    if (p.grantsSatellite) {
      setSatelliteOwned(true)
      localStorage.setItem("pi_satellite", "1")
    }
    if (p.unlocksReport) {
      setUnlocked(true)
      localStorage.setItem("pi_unlocked", "1")
      setTimeout(
        () => document.getElementById("report")?.scrollIntoView({ behavior: "smooth", block: "start" }),
        100,
      )
    }
  }

  return (
    <>
      <TopNav unlocked={unlocked} onUnlock={openCheckout} />
      <Hero p={R.property} v={R.value} s={R.score} rollups={R.rollups} photos={photos} />
      <ScoreSummary s={R.score} rollups={R.rollups} />

      <div id="report" className={"full-report " + (unlocked ? "unlocked" : "locked")}>
        <div className="teaser-clip">
          <div className="locked-inner">
            <Breakdown rollups={R.rollups} />
            <Drivers d={R.drivers} />
            <Neighborhood n={R.neighborhood} />
            <Schools schools={R.schools} />
          </div>
        </div>
        {!unlocked && (
          <PaywallOverlay
            reportPrice={PRICE}
            premiumPrice={PREMIUM_PRICE}
            onUnlock={openCheckout}
            onPremium={buyPremium}
          />
        )}
      </div>

      {unlocked && <DownloadCta satelliteOwned={satelliteOwned} onBuySatellite={buySatellite} />}
      <Footer />

      {checkoutProduct && (
        <Checkout product={checkoutProduct} onClose={() => setCheckoutProduct(null)} onPaid={onPaid} />
      )}
    </>
  )
}
