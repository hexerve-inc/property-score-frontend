"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { useRouter } from "next/navigation"

declare global {
  interface Window {
    google?: any
  }
}

const STEPS = [
  "Verifying the address",
  "Pulling deed, tax & permit records",
  "Scoring structure, location & community",
  "Cross-checking 40+ data sources",
  "Compiling your PropIndex report",
]

function formatAddressForApi(description: string): string {
  let formatted = description.replace(/,\s*[A-Za-z ]+$/, '').trim()
  const unitWords = ['apt', 'ste', 'suite', 'unit', 'fl', 'bldg', 'lot', 'rm', 'dept']
  formatted = formatted.replace(/\b(\w+)\b/g, (word) =>
    unitWords.includes(word.toLowerCase())
      ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      : word
  )
  return formatted
}

function normalizeUnitInput(value: string): string {
  const cleaned = (value || '').trim().replace(/\s+/g, ' ')
  if (!cleaned) return ''
  if (/^(apt|suite|ste|unit|#)\b/i.test(cleaned)) {
    return cleaned
  }
  return `Apt ${cleaned}`
}

function hasUnitInAddress(value: string): boolean {
  return /\b(?:apt|suite|ste|unit|#)\b/i.test(value)
}

function splitAddressParts(rawAddress: string) {
  const parts = rawAddress.split(',').map((part) => part.trim()).filter(Boolean)
  if (parts.length < 2) return null
  return {
    street: parts[0],
    address2: parts.slice(1).join(', '),
  }
}

function buildAddress1(baseStreet: string, unit: string): string {
  const normalizedUnit = normalizeUnitInput(unit)
  return [baseStreet.trim(), normalizedUnit].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim()
}

export function AddressSearch({ size = "lg" }: { size?: "lg" | "sm" }) {
  const router = useRouter()
  const [value, setValue] = useState("")
  const [unit, setUnit] = useState("")
  const [fullAddress, setFullAddress] = useState("")
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)

  const [selectedStreetAddress, setSelectedStreetAddress] = useState('')
  const [selectedAddress2, setSelectedAddress2] = useState('')
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null)
  const [suggestions, setSuggestions] = useState<any[]>([])
  const autocompleteService = useRef<any>(null)

  useEffect(() => {
    const tryInit = () => {
      if (typeof window !== 'undefined' && window.google?.maps?.places?.AutocompleteService) {
        autocompleteService.current = new window.google.maps.places.AutocompleteService()
        return true
      }
      return false
    }

    if (tryInit()) return

    const onMapsLoad = () => { tryInit() }
    const checkScriptLoaded = () => {
      const scripts = document.querySelectorAll('script[src*="maps.googleapis.com"]')
      if (scripts.length > 0) {
        scripts.forEach(s => s.addEventListener('load', onMapsLoad))
      }
      const interval = setInterval(() => {
        if (tryInit()) clearInterval(interval)
      }, 300)
      return () => {
        clearInterval(interval)
        scripts.forEach(s => s.removeEventListener('load', onMapsLoad))
      }
    }
    return checkScriptLoaded()
  }, [])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [])

  // advance the loading steps, then route to the report
  useEffect(() => {
    if (!loading) return
    if (step >= STEPS.length) {
      return
    }
    const t = setTimeout(() => setStep((s) => s + 1), 760)
    return () => clearTimeout(t)
  }, [loading, step])

  const runSearch = useCallback((address1: string, address2: string, placeId: string | null) => {
    const full = `${address1}, ${address2}`
    setFullAddress(full)
    setValue(full)
    setOpen(false)
    setLoading(true)
    
    // Calculate how many steps are left so we wait appropriately before routing
    // Let's just wait enough for all steps to finish. The step state is handled in useEffect.
    // We already have loading=true. We can check when step reaches STEPS.length in another way,
    // but a fixed timeout of STEPS.length * 760 is fine.
    
    setTimeout(() => {
      let url = `/report?address1=${encodeURIComponent(address1)}&address2=${encodeURIComponent(address2)}`
      if (placeId) url += `&place_id=${placeId}`
      router.push(url)
    }, 760 * STEPS.length + 200)
  }, [router])

  const handleSubmit = async () => {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'
    let addr1: string | null = null
    let addr2: string | null = null

    if (selectedStreetAddress && selectedAddress2) {
      addr1 = buildAddress1(selectedStreetAddress, unit)
      addr2 = selectedAddress2
    } else if (value.trim()) {
      const parsed = splitAddressParts(value)
      if (parsed) {
        addr1 = buildAddress1(parsed.street, unit)
        addr2 = parsed.address2
      } else {
        addr1 = value.trim()
        addr2 = "Unknown"
      }
    }

    if (!addr1) return

    if (addr1 && addr2 && addr2 !== "Unknown") {
      setLoading(true)
      setStep(0)
      setFullAddress(`${addr1}, ${addr2}`)
      try {
        const res = await fetch(`${backendUrl}/property-data`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ address1: addr1, address2: addr2 }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          console.error('Backend error', res.status, err)
          alert(err.detail || 'Failed to verify property address. Please check your inputs.')
          setLoading(false)
          return
        }
        runSearch(addr1, addr2, selectedPlaceId)
      } catch (e) {
        console.error('Network error posting to /api/property-data', e)
        alert('Network error while fetching property data. Please try again.')
        setLoading(false)
      }
      return
    }

    // fallback
    setLoading(true)
    setStep(0)
    runSearch(addr1, addr2 || "", selectedPlaceId)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setValue(val)
    setUnit('')
    setSelectedStreetAddress('')
    setSelectedAddress2('')
    setSelectedPlaceId(null)
    setOpen(true)

    if (val.length > 2 && autocompleteService.current) {
      autocompleteService.current.getPlacePredictions(
        { input: val, componentRestrictions: { country: 'us' }, types: ['address'] },
        (predictions: any, status: any) => {
          if (status === 'OK' && predictions) {
            const showUnits = hasUnitInAddress(val)
            const filtered = showUnits
              ? predictions
              : predictions.filter((prediction: any) => !hasUnitInAddress(prediction.description || ''))
            setSuggestions(filtered)
          } else {
            setSuggestions([])
          }
        }
      )
    } else {
      setSuggestions([])
    }
  }

  const handleSelectSuggestion = (suggestion: any) => {
    if (!suggestion || !suggestion.place_id) return

    const svc = new (window.google.maps.places.PlacesService)(document.createElement('div'))
    svc.getDetails({ placeId: suggestion.place_id, fields: ['address_components', 'formatted_address'] }, (place: any, status: any) => {
      if (status !== window.google.maps.places.PlacesServiceStatus.OK || !place) {
        console.error('Failed to get place details', status)
        const cleaned = formatAddressForApi(suggestion.description || '')
        setValue(cleaned)
        setSuggestions([])
        setOpen(false)
        return
      }

      const getComp = (type: string, short = false) => {
        const comps = place.address_components || []
        const c = comps.find((c: any) => (c.types || []).includes(type))
        if (!c) return ''
        return short ? (c.short_name || '') : (c.long_name || '')
      }

      const number = getComp('street_number')
      const route = getComp('route')
      const subpremise = getComp('subpremise')
      const city = getComp('locality') || getComp('postal_town') || getComp('sublocality')
      const stateShort = getComp('administrative_area_level_1', true)
      const postal = getComp('postal_code')

      if (!number || !route || !city || !stateShort) {
        console.error('Missing address components')
        alert('Could not extract a complete address from Google Places.')
        return
      }

      const streetAddress = `${number} ${route}`.replace(/\s+/g, ' ').trim()
      const address2 = `${city}, ${stateShort} ${postal}`.trim()
      const suggestionHasUnit = hasUnitInAddress(suggestion.description || '')
      const normalizedApt = suggestionHasUnit && subpremise ? normalizeUnitInput(subpremise) : ''

      setSelectedStreetAddress(streetAddress)
      setSelectedAddress2(address2)
      setSelectedPlaceId(suggestion.place_id)
      setUnit(normalizedApt)
      setValue(place.formatted_address || `${streetAddress}${normalizedApt ? ` ${normalizedApt}` : ''}, ${address2}`)
      setSuggestions([])
      setOpen(false)
    })
  }

  return (
    <div ref={wrapRef} style={{ position: "relative", width: "100%", maxWidth: 560 }}>
      <div className={"search-card " + (size === "lg" ? "glass-card" : "card")}>
        {/* line 1 — street address (with autocomplete) */}
        <div className="search-field" style={{ position: "relative" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }} aria-hidden>
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="var(--accent-d)" strokeWidth="1.8" />
            <circle cx="12" cy="10" r="2.6" stroke="var(--accent-d)" strokeWidth="1.8" />
          </svg>
          <input
            className="search-input"
            placeholder="Street address"
            value={value}
            onChange={handleInputChange}
            onFocus={() => {
              if (value.length > 2 && suggestions.length > 0) setOpen(true)
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit()
            }}
            aria-label="Street address"
          />

          {open && suggestions.length > 0 && (
            <div className="suggest">
              {suggestions.map((s) => (
                <button key={s.place_id} type="button" onClick={() => handleSelectSuggestion(s)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }} aria-hidden>
                    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="var(--muted-2)" strokeWidth="1.8" />
                    <circle cx="12" cy="10" r="2.6" stroke="var(--muted-2)" strokeWidth="1.8" />
                  </svg>
                  <span style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink)", textAlign: "left", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "inline-block", maxWidth: "90%" }}>{s.description}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* line 2 — apartment / unit / suite */}
        <div className="search-field">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }} aria-hidden>
            <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2m-2 4h2m4-4h2m-2 4h2" stroke="var(--accent-d)" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
          <input
            className="search-input"
            placeholder="Apt / Unit / Suite (optional)"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            onFocus={() => setOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit()
            }}
            aria-label="Apartment, unit, or suite"
          />
        </div>

        <button className="btn btn-gold search-go" onClick={handleSubmit} disabled={loading}>
          {loading ? "..." : "Get my report"}
        </button>
      </div>

      {loading && <LoadingOverlay step={step} address={fullAddress || value} />}
    </div>
  )
}

function LoadingOverlay({ step, address }: { step: number; address: string }) {
  return (
    <div className="lp-loader">
      <div className="card" style={{ maxWidth: 460, width: "100%", padding: "30px 30px 26px" }}>
        <div className="eyebrow">Generating Report</div>
        <h3 className="serif" style={{ fontSize: 22, marginTop: 8, lineHeight: 1.25, textWrap: "balance" }}>
          {address}
        </h3>
        <hr className="divider" style={{ margin: "18px 0 6px" }} />
        {STEPS.map((label, i) => {
          const done = i < step
          const active = i === step
          return (
            <div key={label} className={"loader-row" + (done || active ? " done" : "")}>
              <span
                className="loader-dot"
                style={{
                  background: done ? "var(--pos)" : active ? "var(--accent)" : "var(--paper-2)",
                  color: done || active ? "#fff" : "var(--muted-2)",
                }}
              >
                {done ? "✓" : active ? <span className="spinner" style={{ width: 13, height: 13 }} /> : i + 1}
              </span>
              {label}
            </div>
          )
        })}
      </div>
    </div>
  )
}
