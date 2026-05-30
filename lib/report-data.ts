/* PropIndex — report data for 400 Sunny Isles Blvd Apt 620, Sunny Isles Beach, FL 33160 */

export type HomeStatus = "good" | "watch" | "alert" | "na"

export interface PropertyInfo {
  address1: string
  address2: string
  type: string
  use: string
  beds: number
  baths: number
  sqft: number
  yearBuilt: number
  garage: string
  basement: string
  lotSqft: string
}

export interface ValueInfo {
  estimate: number
  low: number
  high: number
  confidence: number
  rentMo: number
  rentLow: number
  rentHigh: number
  ppsf: number
  compAvg: number
  daysOnMarket: number
}

export interface ScoreBand {
  label: string
  min: number
  color: string
}

export interface ScoreInfo {
  value: number
  max: number
  rating: string
  bands: ScoreBand[]
}

export interface Factor {
  label: string
  pts: number
  max: number
  note: string
}

export interface HomeDetail {
  label: string
  value: string
  status: HomeStatus
}

export interface Rollup {
  key: string
  title: string
  subtitle: string
  pct: number
  pts: number
  ptsMax: number
  blurb: string
  details?: HomeDetail[]
  factors: Factor[]
}

export interface Driver {
  label: string
  weight: number
  detail: string
}

export interface RiskMetric {
  label: string
  value: number
  avg: number
  lowerIsBetter: boolean
}

export interface EconMetric {
  label: string
  value: string
  nat: string
  good: boolean
}

export interface CommunityMetric {
  label: string
  value: string
}

export interface School {
  name: string
  type: string
  grades: string
  dist: string
  grade: string
  score: number
}

export interface Report {
  property: PropertyInfo
  value: ValueInfo
  score: ScoreInfo
  rollups: Rollup[]
  drivers: { lifting: Driver[]; dragging: Driver[] }
  neighborhood: {
    risk: RiskMetric[]
    economics: EconMetric[]
    community: CommunityMetric[]
  }
  schools: School[]
}

export const REPORT: Report = {
  property: {
    address1: "400 Sunny Isles Blvd, Apt 620",
    address2: "Sunny Isles Beach, FL 33160",
    type: "Condominium",
    use: "Residential",
    beds: 1,
    baths: 2,
    sqft: 1091,
    yearBuilt: 2015,
    garage: "1 Car",
    basement: "No",
    lotSqft: "—",
  },
  value: {
    estimate: 852900,
    low: 784700,
    high: 921200,
    confidence: 92,
    rentMo: 7576,
    rentLow: 5946,
    rentHigh: 10114,
    ppsf: 782,
    compAvg: 762365,
    daysOnMarket: 30,
  },
  score: {
    value: 726,
    max: 900,
    rating: "Fair",
    bands: [
      { label: "Excellent", min: 800, color: "#2FB37D" },
      { label: "Good", min: 740, color: "#4FC08A" },
      { label: "Fair", min: 620, color: "#EFA94F" },
      { label: "Poor", min: 480, color: "#EC8A4E" },
      { label: "At Risk", min: 0, color: "#E06A52" },
    ],
  },
  rollups: [
    {
      key: "home",
      title: "The Home",
      subtitle: "Structure, systems & ownership",
      pct: 96,
      pts: 192,
      ptsMax: 200,
      blurb:
        "A newer, well-maintained build with strong square footage, impact-rated for the coastal zone and clean ownership records.",
      details: [
        { label: "Year Built", value: "2015 · 11 yrs", status: "good" },
        { label: "Roof Age (city record)", value: "~11 yrs · Concrete tile", status: "good" },
        { label: "HVAC System", value: "Central A/C · 2015", status: "good" },
        { label: "Water Heater", value: "Electric · ~9 yrs", status: "watch" },
        { label: "Electrical Service", value: "200A · Up to code", status: "good" },
        { label: "Hurricane Windows", value: "Yes · Impact-rated", status: "good" },
        { label: "Flood & Wind Insurance", value: "In force · Zone AE", status: "watch" },
        { label: "Homeowners Insurance", value: "Active · $3,240/yr", status: "good" },
        { label: "Property Tax", value: "$9,380/yr · Paid", status: "good" },
        { label: "Liens on Record", value: "None on record", status: "good" },
        { label: "Private Pool", value: "Building amenity", status: "na" },
        { label: "Private Outdoor Space", value: "Balcony · ~120 sqft", status: "good" },
      ],
      factors: [{ label: "Age & Condition", pts: 192, max: 200, note: "Built 2015 · move-in ready" }],
    },
    {
      key: "location",
      title: "The Location",
      subtitle: "Schools, access & local risk",
      pct: 56,
      pts: 117,
      ptsMax: 210,
      blurb: "Desirable coastal address held back by elevated disaster exposure and walkability.",
      factors: [
        { label: "School Rating", pts: 36, max: 60, note: "Mixed local school ratings" },
        { label: "Days on Market", pts: 27, max: 40, note: "Typical for the area" },
        { label: "Walkability", pts: 20, max: 40, note: "Car-dependent pockets" },
        { label: "Area Valuation", pts: 15, max: 20, note: "Values trending up" },
        { label: "Property Tax", pts: 13, max: 20, note: "1.10% effective rate" },
        { label: "Air Quality", pts: 6, max: 10, note: "Slightly above avg pollution" },
        { label: "Disaster Risk", pts: 0, max: 20, note: "High hurricane exposure" },
      ],
    },
    {
      key: "community",
      title: "The Community",
      subtitle: "Safety, economy & stability",
      pct: 62,
      pts: 118,
      ptsMax: 190,
      blurb: "Educated, white-collar area with safety and economic-mobility soft spots.",
      factors: [
        { label: "Education Quality", pts: 40, max: 40, note: "Top marks for attainment" },
        { label: "Safety", pts: 35, max: 60, note: "Crime slightly below avg" },
        { label: "Housing Stability", pts: 28, max: 50, note: "Higher rental turnover" },
        { label: "Economic Profile", pts: 15, max: 40, note: "Median income under nat'l" },
      ],
    },
  ],
  drivers: {
    lifting: [
      { label: "School rating", weight: 5, detail: "Critical positive driver" },
      { label: "Square footage", weight: 5, detail: "1,091 sqft — strong for class" },
      { label: "Bedrooms & baths", weight: 4, detail: "1 bed / 2 bath layout" },
      { label: "Education attainment", weight: 4, detail: "35% grad/bachelor's nearby" },
      { label: "Recent permits", weight: 3, detail: "Improvements on record" },
      { label: "Residence tenure", weight: 3, detail: "Stable long-term owners" },
    ],
    dragging: [
      { label: "Hurricane exposure", weight: 5, detail: "Risk index 673 vs 100 avg" },
      { label: "Crime index", weight: 4, detail: "84 — near metro average" },
      { label: "Housing vacancy", weight: 4, detail: "8.9% units vacant" },
      { label: "Mortgage rate (30yr)", weight: 4, detail: "6.80% pressures demand" },
      { label: "Median income gap", weight: 3, detail: "$62.1k vs $75k nat'l" },
      { label: "Age of building", weight: 2, detail: "2015 — mid-life systems" },
    ],
  },
  neighborhood: {
    risk: [
      { label: "Crime Index", value: 84, avg: 100, lowerIsBetter: true },
      { label: "Air Pollution", value: 83, avg: 100, lowerIsBetter: true },
      { label: "Hurricane Risk", value: 673, avg: 100, lowerIsBetter: true },
      { label: "Tornado Risk", value: 263, avg: 100, lowerIsBetter: true },
      { label: "Earthquake Risk", value: 13, avg: 100, lowerIsBetter: true },
    ],
    economics: [
      { label: "Median Income", value: "$62,099", nat: "$75,000", good: false },
      { label: "High Income 150k+", value: "15.2%", nat: "20%", good: false },
      { label: "Owner Occupied", value: "52.4%", nat: "64%", good: false },
      { label: "Poverty Rate", value: "13.0%", nat: "12.5%", good: false },
      { label: "Housing Vacant", value: "8.9%", nat: "10%", good: true },
      { label: "Bachelor's Degree", value: "21.6%", nat: "35%", good: false },
      { label: "White Collar", value: "73.5%", nat: "60%", good: true },
      { label: "Blue Collar", value: "26.5%", nat: "20%", good: false },
    ],
    community: [
      { label: "Population", value: "2.80M" },
      { label: "Pop. Density", value: "1,474 /sq mi" },
      { label: "Median Age", value: "42.1 yrs" },
      { label: "Avg Household", value: "2.82 people" },
    ],
  },
  schools: [
    {
      name: "Norman S. Edelcup / Sunny Isles Beach K-8",
      type: "Public",
      grades: "PK–5",
      dist: "1.13 mi",
      grade: "A−",
      score: 9,
    },
    { name: "Highland Oaks Middle School", type: "Public", grades: "6–8", dist: "2.91 mi", grade: "C+", score: 6 },
    { name: "Alonzo & Tracy Mourning Senior High", type: "Public", grades: "9–12", dist: "1.46 mi", grade: "C−", score: 5 },
  ],
}

export const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US")
export const fmtK = (n: number) => "$" + (n / 1000).toFixed(0) + "K"
