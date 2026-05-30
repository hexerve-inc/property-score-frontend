import { type Report, type PropertyInfo, type ValueInfo, type ScoreInfo, type Rollup, type Driver, type RiskMetric, type EconMetric, type CommunityMetric, type School } from "./report-data"

function formatLabel(key: string): string {
  return key
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, c => c.toUpperCase())
}

function colorScore(pct: number) {
  if (pct >= 80) return "good"
  if (pct >= 60) return "watch"
  return "alert"
}

export function mapBackendToReport(data: any): Report {
  const t = data.target_features || {}
  const n = data.neighborhood_features || {}
  const scoreBreakdown = data.score_breakdown || {}

  const property: PropertyInfo = {
    address1: data.address?.split(',')[0] || "Unknown Address",
    address2: data.address?.split(',').slice(1).join(',').trim() || "",
    type: data.property_sub_type || data.property_type || "Residential",
    use: data.property_type || "Residential",
    beds: t.bedrooms || 0,
    baths: t.bathrooms || 0,
    sqft: t.sqft || 0,
    yearBuilt: t.year_built || 0,
    garage: t.garage_capacity ? `${t.garage_capacity} Car` : "0 Car",
    basement: t.has_basement ? "Yes" : "No",
    lotSqft: t.lot_size_sqft ? t.lot_size_sqft.toLocaleString() : "—",
  }

  const rent = data.rental_avm || {}
  const value: ValueInfo = {
    estimate: data.predicted_price_usd || 0,
    low: data.confidence_interval?.low || 0,
    high: data.confidence_interval?.high || 0,
    confidence: data.confidence_pct || 0,
    rentMo: rent.value || 0,
    rentLow: rent.min_value || 0,
    rentHigh: rent.max_value || 0,
    ppsf: t.sqft && data.predicted_price_usd ? Math.round(data.predicted_price_usd / t.sqft) : 0,
    compAvg: data.comps_avg_price || 0,
    daysOnMarket: 30, // Mocked as not directly in response
  }

  const score: ScoreInfo = {
    value: data.property_score || 0,
    max: 1000,
    rating: data.resilience_label || "Fair",
    bands: [
      { label: "Fortress", min: 850, color: "#2E7D4F" },
      { label: "Resilient", min: 700, color: "#4FC08A" },
      { label: "Moderate Risk", min: 550, color: "#C8882A" },
      { label: "High Risk", min: 400, color: "#B83A2E" },
      { label: "Critical", min: 0, color: "#B83A2E" },
    ],
  }

  const rollups: Rollup[] = []
  let homePts = 0, homeMax = 0, locPts = 0, locMax = 0, comPts = 0, comMax = 0
  const homeFactors: any[] = []
  const locFactors: any[] = []
  const comFactors: any[] = []

  // Iterate over score breakdown
  for (const [cat, factors] of Object.entries(scoreBreakdown)) {
    if (cat === '_meta' || !Array.isArray(factors)) continue
    
    for (const f of factors) {
      if (typeof f.awarded === 'number') {
        const factorObj = { label: formatLabel(f.name), pts: Math.round(f.awarded), max: Math.round(f.max_points), note: "" }
        if (cat.toLowerCase().includes('property') || cat.toLowerCase().includes('structure') || cat.toLowerCase().includes('home')) {
          homePts += f.awarded; homeMax += f.max_points; homeFactors.push(factorObj)
        } else if (cat.toLowerCase().includes('location') || cat.toLowerCase().includes('neighborhood') || cat.toLowerCase().includes('environment')) {
          locPts += f.awarded; locMax += f.max_points; locFactors.push(factorObj)
        } else {
          comPts += f.awarded; comMax += f.max_points; comFactors.push(factorObj)
        }
      }
    }
  }

  // Fallbacks if mapping is sparse
  if (homeMax === 0) homeMax = 1; if (locMax === 0) locMax = 1; if (comMax === 0) comMax = 1;

  rollups.push({
    key: "home",
    title: "The Home",
    subtitle: "Structure, systems & condition",
    pct: Math.round((homePts / homeMax) * 100),
    pts: Math.round(homePts),
    ptsMax: Math.round(homeMax),
    blurb: "Detailed breakdown of the property's structural resilience and condition.",
    details: [
      { label: "Year Built", value: `${t.year_built || 'N/A'}`, status: colorScore(Math.round((homePts/homeMax)*100)) as any },
      { label: "Square Footage", value: `${t.sqft || 'N/A'} sqft`, status: "good" },
      { label: "Bedrooms/Baths", value: `${t.bedrooms || '-'} / ${t.bathrooms || '-'}`, status: "good" },
    ],
    factors: homeFactors,
  })

  rollups.push({
    key: "location",
    title: "The Location",
    subtitle: "Local risks & environment",
    pct: Math.round((locPts / locMax) * 100),
    pts: Math.round(locPts),
    ptsMax: Math.round(locMax),
    blurb: "Evaluation of environmental risks, walkability, and location-specific metrics.",
    factors: locFactors,
  })

  rollups.push({
    key: "community",
    title: "The Community",
    subtitle: "Economy, education & safety",
    pct: Math.round((comPts / comMax) * 100),
    pts: Math.round(comPts),
    ptsMax: Math.round(comMax),
    blurb: "Assessment of the broader community including demographics and schools.",
    factors: comFactors,
  })

  // Mocking drivers for now based on feature breakdown
  const lifting: Driver[] = []
  const dragging: Driver[] = []
  const fb = data.feature_breakdown || {}
  
  for (const [k, v] of Object.entries(fb)) {
    const vd = v as any;
    if (vd.impact === 'High Positive' || vd.impact === 'Medium Positive') {
      lifting.push({ label: formatLabel(k), weight: vd.impact === 'High Positive' ? 5 : 3, detail: `${vd.value}` })
    } else if (vd.impact === 'High Negative' || vd.impact === 'Medium Negative') {
      dragging.push({ label: formatLabel(k), weight: vd.impact === 'High Negative' ? 5 : 3, detail: `${vd.value}` })
    }
  }

  // Sort by weight
  lifting.sort((a, b) => b.weight - a.weight)
  dragging.sort((a, b) => b.weight - a.weight)

  const risk: RiskMetric[] = [
    { label: "Crime Index", value: n.crime_index || 0, avg: 100, lowerIsBetter: true },
    { label: "Air Pollution", value: n.air_pollution_index || 0, avg: 100, lowerIsBetter: true },
    { label: "Hurricane Risk", value: n.hurricane_index || 0, avg: 100, lowerIsBetter: true },
    { label: "Tornado Risk", value: n.tornado_index || 0, avg: 100, lowerIsBetter: true },
    { label: "Earthquake Risk", value: n.earthquake_index || 0, avg: 100, lowerIsBetter: true },
  ]

  const formatPct = (val: number) => (val || 0).toFixed(1) + "%"
  const formatCur = (val: number) => "$" + Math.round(val || 0).toLocaleString()

  const economics: EconMetric[] = [
    { label: "Median Income", value: formatCur(n.median_household_income), nat: "$75,000", good: (n.median_household_income || 0) > 75000 },
    { label: "Poverty Rate", value: formatPct(n.poverty_pct), nat: "12.5%", good: (n.poverty_pct || 0) < 12.5 },
    { label: "Owner Occupied", value: formatPct(n.owner_occupied_pct), nat: "64%", good: (n.owner_occupied_pct || 0) > 64 },
    { label: "Housing Vacant", value: formatPct(n.housing_vacant_pct), nat: "10%", good: (n.housing_vacant_pct || 0) < 10 },
  ]

  const community: CommunityMetric[] = [
    { label: "Population", value: n.population ? Math.round(n.population).toLocaleString() : "N/A" },
    { label: "Pop. Density", value: n.population_density ? `${Math.round(n.population_density).toLocaleString()} /sq mi` : "N/A" },
    { label: "Median Age", value: n.median_age ? `${n.median_age} yrs` : "N/A" },
    { label: "Avg Household", value: n.household_size_avg ? `${n.household_size_avg.toFixed(2)} people` : "N/A" },
  ]

  const schools: School[] = (data.detailed_schools || []).slice(0, 3).map((s: any) => ({
    name: s.name,
    type: "Public",
    grades: s.grades || "N/A",
    dist: s.distance_miles ? `${s.distance_miles.toFixed(2)} mi` : "N/A",
    grade: s.rating ? `${s.rating}/10` : "N/A",
    score: s.rating || 0,
  }))

  return {
    property,
    value,
    score,
    rollups,
    drivers: { lifting: lifting.slice(0, 6), dragging: dragging.slice(0, 6) },
    neighborhood: {
      risk,
      economics,
      community,
    },
    schools: schools.length > 0 ? schools : [
      { name: "Local Schools Data Unavailable", type: "N/A", grades: "N/A", dist: "N/A", grade: "N/A", score: 0 }
    ],
  }
}
