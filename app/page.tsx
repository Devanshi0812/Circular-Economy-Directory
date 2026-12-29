"use client"

import { useState, useMemo, useEffect } from "react"

interface LocalCenter {
  name: string
  address: string
  phone: string
  hours: string
  mapQuery: string
  acceptsHazmat?: boolean
}

interface HazardItem {
  name: string
  severity: "high" | "medium" | "low"
  warning: string
}

interface CategoryData {
  id: string
  title: string
  description: string
  ratePerKg: number
  donateNote: string
  recycleNote: string
  items: string[]
  searchKeywords: string[]
  centers: LocalCenter[]
  safetyTip: {
    title: string
    content: string
  }
  hazardItems: HazardItem[]
}

interface DonationRequest {
  id: string
  category: string
  itemName: string
  condition: "Working / Wearable" | "Needs Repair" | "Damaged / Scrap"
  weightKg: string
  address: string
  phone: string
  status: "Pending" | "Scheduled"
}

const CATEGORY_DATA: CategoryData[] = [
  {
    id: "ewaste",
    title: "E-Waste",
    description:
      "Electronic devices contain valuable materials that can be recovered safely without harming the environment.",
    ratePerKg: 35,
    donateNote: "Working phones/laptops: factory reset and donate to local NGOs or student drives.",
    recycleNote: "Dead/damaged electronics: drop off at authorized e-waste hubs; never burn cables.",
    items: [
      "Smartphones & Tablets",
      "Laptops & Computers",
      "Televisions & Monitors",
      "Batteries & Power Banks",
      "Cables & Chargers",
      "Printers & Scanners",
      "Gaming Consoles",
    ],
    searchKeywords: [
      "iphone", "samsung", "phone", "smartphone", "tablet", "ipad", "laptop", "computer",
      "macbook", "dell", "hp", "monitor", "tv", "television", "battery", "charger",
      "cable", "usb", "printer", "scanner", "xbox", "playstation", "nintendo", "mouse",
      "keyboard", "headphones", "earbuds", "airpods", "camera", "drone", "watch",
      "smartwatch", "router", "modem", "hard drive", "ssd", "android", "pixel",
    ],
    centers: [
      {
        name: "Gomti Nagar E-Waste Collection Point",
        address: "Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010",
        phone: "+91 522 555 0123",
        hours: "Mon-Sat: 9:30AM-6:30PM",
        mapQuery: "Vibhuti Khand Gomti Nagar Lucknow",
        acceptsHazmat: true,
      },
      {
        name: "Hazratganj Municipal Drop-Off Hub",
        address: "MG Marg, Hazratganj, Lucknow, UP 226001",
        phone: "+91 522 555 0456",
        hours: "Mon-Fri: 10AM-5:30PM",
        mapQuery: "Hazratganj Lucknow",
        acceptsHazmat: true,
      },
      {
        name: "Aliganj TechCycle Kiosk",
        address: "Sector H, Aliganj, Lucknow, UP 226024",
        phone: "+91 522 555 0789",
        hours: "Tue-Sun: 10AM-7PM",
        mapQuery: "Sector H Aliganj Lucknow",
        acceptsHazmat: false,
      },
    ],
    safetyTip: {
      title: "Lithium Battery Safety",
      content:
        "Never place lithium batteries in regular trash. Tape terminals before drop-off. If swollen or hot, keep in a fireproof container and use hazmat drop-off.",
    },
    hazardItems: [
      { name: "Bloated Battery", severity: "high", warning: "Do not puncture or compress. Keep away from heat." },
      { name: "Cracked Screen", severity: "medium", warning: "Handle carefully with gloves; avoid bare-hand contact." },
    ],
  },
  {
    id: "textiles",
    title: "Textiles",
    description:
      "Donate clean wearable clothes or recycle worn-out fabrics to keep textiles out of landfills.",
    ratePerKg: 8,
    donateNote: "Clean, wearable clothes/shoes: donate to local shelters or community banks.",
    recycleNote: "Torn/faded fabric: send to textile recycling depots for rags or insulation.",
    items: [
      "Clothing & Garments",
      "Shoes & Footwear",
      "Bedding & Linens",
      "Towels & Washcloths",
      "Curtains & Drapes",
      "Bags & Accessories",
    ],
    searchKeywords: [
      "clothes", "clothing", "shirt", "pants", "jeans", "dress", "jacket", "coat",
      "sweater", "hoodie", "socks", "shoes", "sneakers", "boots", "sandals",
      "bedding", "sheets", "blanket", "pillow", "towel", "curtain", "fabric",
      "cotton", "wool", "silk", "bag", "purse", "backpack", "kurti", "saree",
    ],
    centers: [
      {
        name: "Indira Nagar ThreadCycle Center",
        address: "Munshi Pulia, Indira Nagar, Lucknow, UP 226016",
        phone: "+91 522 555 1234",
        hours: "Mon-Sun: 9AM-8PM",
        mapQuery: "Munshi Pulia Indira Nagar Lucknow",
        acceptsHazmat: false,
      },
      {
        name: "Aminabad Community Clothes Bank",
        address: "Aminabad Market Road, Lucknow, UP 226018",
        phone: "+91 522 555 5678",
        hours: "Mon-Sat: 10AM-6PM",
        mapQuery: "Aminabad Lucknow",
        acceptsHazmat: false,
      },
    ],
    safetyTip: {
      title: "Textile Preparation",
      content:
        "Wash items before donating. Separate wearable clothes from worn-out fabrics and avoid oil- or paint-stained items.",
    },
    hazardItems: [
      { name: "Pest-Infested Items", severity: "high", warning: "Do not donate. Seal in a plastic bag before disposal." },
      { name: "Mold-Contaminated Fabrics", severity: "medium", warning: "Cannot be recycled safely." },
    ],
  },
  {
    id: "furniture",
    title: "Furniture",
    description:
      "Refurbish, donate, or dismantle bulky furniture instead of sending it straight to landfills.",
    ratePerKg: 12,
    donateNote: "Sturdy chairs, desks, or wardrobes: schedule pickup with reuse hubs.",
    recycleNote: "Broken frames: dismantle hardware and use municipal bulk waste pickup.",
    items: [
      "Sofas & Couches",
      "Tables & Desks",
      "Chairs & Seating",
      "Beds & Mattresses",
      "Dressers & Cabinets",
      "Bookshelves & Storage",
    ],
    searchKeywords: [
      "sofa", "couch", "table", "desk", "chair", "bed", "mattress", "dresser",
      "cabinet", "bookshelf", "shelf", "wardrobe", "closet", "nightstand", "stool",
      "recliner", "futon", "tv stand", "dining table", "coffee table", "office chair",
    ],
    centers: [
      {
        name: "Jankipuram ReStore & Reuse Hub",
        address: "Sector F, Jankipuram, Lucknow, UP 226021",
        phone: "+91 522 555 3456",
        hours: "Mon-Sat: 9AM-6PM",
        mapQuery: "Jankipuram Lucknow",
        acceptsHazmat: false,
      },
      {
        name: "Alambagh Second Chance Bank",
        address: "Kanpur Road, Alambagh, Lucknow, UP 226005",
        phone: "+91 522 555 7890",
        hours: "Tue-Sun: 10AM-5PM",
        mapQuery: "Alambagh Lucknow",
        acceptsHazmat: false,
      },
      {
        name: "Municipal Bulk Waste Facility",
        address: "Sultanpur Road Bulk Yard, Lucknow, UP 226002",
        phone: "+91 522 555 2345",
        hours: "Mon-Fri: 7AM-3:30PM",
        mapQuery: "Sultanpur Road Lucknow",
        acceptsHazmat: true,
      },
    ],
    safetyTip: {
      title: "Furniture Disposal Tips",
      content:
        "Inspect furniture for pests, dampness, or damage before donating. Schedule pickup before leaving bulky items curbside.",
    },
    hazardItems: [
      { name: "Lead-Painted Wood", severity: "high", warning: "Avoid sanding old paint; use authorized bulk/hazmat channels." },
    ],
  },
  {
    id: "plastics-paper",
    title: "Plastics & Paper",
    description:
      "Sort clean packaging, cartons, books, and rigid plastics for local material recovery hubs.",
    ratePerKg: 14,
    donateNote: "Clean textbooks/notebooks: donate to student drives or community libraries.",
    recycleNote: "Rinse bottles/cans and flatten cardboard cartons before drop-off.",
    items: [
      "Corrugated Cartons",
      "Notebooks & Textbooks",
      "HDPE Containers",
      "PET Bottles (Rinsed)",
      "Metal Cans & Foil",
    ],
    searchKeywords: [
      "plastic", "bottle", "cardboard", "carton", "box", "paper", "book", "books",
      "notebook", "newspaper", "can", "aluminum", "foil", "container", "packaging",
    ],
    centers: [
      {
        name: "Charbagh Material Recovery Point",
        address: "Station Road, Charbagh, Lucknow, UP 226001",
        phone: "+91 522 555 4111",
        hours: "Mon-Sat: 8:30AM-6PM",
        mapQuery: "Charbagh Lucknow",
        acceptsHazmat: false,
      },
      {
        name: "Gomti Extension Paper & Plastic Hub",
        address: "Shaheed Path Service Lane, Lucknow, UP 226010",
        phone: "+91 522 555 4222",
        hours: "Mon-Sun: 9AM-7PM",
        mapQuery: "Shaheed Path Lucknow",
        acceptsHazmat: true,
      },
    ],
    safetyTip: {
      title: "Sorting Basics",
      content:
        "Rinse food containers and flatten boxes. Keep wet or greasy paper separate from dry recyclables.",
    },
    hazardItems: [
      { name: "Chemical Drums", severity: "high", warning: "Do not mix with household plastics; verify hazmat acceptance." },
    ],
  },
]

const QUICK_CHIPS = ["iPhone", "jeans", "sofa", "cardboard", "battery"]
const SAVED_KEY = "circular_saved_centers_v1"
const DONATE_KEY = "circular_donations_v1"
const SUGGESTIONS_KEY = "circular_missing_suggestions_v1"
const DARK_KEY = "circular_dark_mode"

export default function CircularEconomyDirectory() {
  const [activeTab, setActiveTab] = useState<"directory" | "saved" | "donate">("directory")
  const [darkMode, setDarkMode] = useState(false)
  const [copiedSummary, setCopiedSummary] = useState(false)

  // Search & filters
  const [searchQuery, setSearchQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [hazmatOnly, setHazmatOnly] = useState(false)
  const [conditionMode, setConditionMode] = useState<"all" | "working" | "damaged">("all")
  const [weightKg, setWeightKg] = useState(2)

  // Saved centers
  const [savedCenters, setSavedCenters] = useState<string[]>([])

  // Missing item suggestion
  const [missingItemNote, setMissingItemNote] = useState("")
  const [suggestionSaved, setSuggestionSaved] = useState(false)

  // Donate / Pickup form
  const [requests, setRequests] = useState<DonationRequest[]>([])
  const [donateCategory, setDonateCategory] = useState(CATEGORY_DATA[0].title)
  const [itemName, setItemName] = useState("")
  const [condition, setCondition] = useState<DonationRequest["condition"]>("Working / Wearable")
  const [donateWeight, setDonateWeight] = useState("2")
  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")

  useEffect(() => {
    try {
      const isDark = localStorage.getItem(DARK_KEY) === "1"
      setDarkMode(isDark)
      document.documentElement.classList.toggle("dark", isDark)

      const saved = localStorage.getItem(SAVED_KEY)
      if (saved) setSavedCenters(JSON.parse(saved))

      const donations = localStorage.getItem(DONATE_KEY)
      if (donations) setRequests(JSON.parse(donations))
    } catch {
      // ignore storage errors
    }
  }, [])

  const toggleDark = () => {
    setDarkMode((prev) => {
      const next = !prev
      localStorage.setItem(DARK_KEY, next ? "1" : "0")
      document.documentElement.classList.toggle("dark", next)
      return next
    })
  }

  const toggleSaveCenter = (key: string) => {
    setSavedCenters((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  const suggestions = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    if (q.length < 2) return []
    const out: { keyword: string; category: CategoryData }[] = []
    for (const category of CATEGORY_DATA) {
      for (const keyword of category.searchKeywords) {
        if (keyword.includes(q)) {
          out.push({ keyword, category })
          if (out.length >= 6) return out
        }
      }
    }
    return out
  }, [searchQuery])

  const filteredCategories = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    let base = CATEGORY_DATA
    if (selectedCategory !== "all") {
      base = CATEGORY_DATA.filter((c) => c.id === selectedCategory)
    }
    if (!q) return base
    return base.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.items.some((i) => i.toLowerCase().includes(q)) ||
        cat.searchKeywords.some((k) => k.includes(q) || q.includes(k))
    )
  }, [searchQuery, selectedCategory])

  const savedCenterDetails = useMemo(() => {
    return savedCenters
      .map((key) => {
        const [catId, ...rest] = key.split(":")
        const name = rest.join(":")
        const cat = CATEGORY_DATA.find((c) => c.id === catId)
        const center = cat?.centers.find((c) => c.name === name)
        return cat && center ? { key, cat, center } : null
      })
      .filter(Boolean) as { key: string; cat: CategoryData; center: LocalCenter }[]
  }, [savedCenters])

  const totalStats = useMemo(() => {
    const totalItems = CATEGORY_DATA.reduce((s, c) => s + c.items.length, 0)
    const totalKeywords = CATEGORY_DATA.reduce((s, c) => s + c.searchKeywords.length, 0)
    const totalCenters = CATEGORY_DATA.reduce((s, c) => s + c.centers.length, 0)
    return { totalItems, totalKeywords, totalCenters }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % suggestions.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1))
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault()
      const pick = suggestions[activeIndex]
      setSearchQuery(pick.keyword)
      setSelectedCategory(pick.category.id)
      setShowSuggestions(false)
    }
  }

  const submitMissingItem = (e: React.FormEvent) => {
    e.preventDefault()
    const item = (missingItemNote || searchQuery).trim()
    if (!item) return
    try {
      const existing = JSON.parse(localStorage.getItem(SUGGESTIONS_KEY) || "[]")
      existing.unshift({ item, createdAt: new Date().toISOString() })
      localStorage.setItem(SUGGESTIONS_KEY, JSON.stringify(existing))
      setSuggestionSaved(true)
      setMissingItemNote("")
    } catch {
      // ignore
    }
  }

  const submitDonation = (e: React.FormEvent) => {
    e.preventDefault()
    if (!itemName.trim() || !address.trim() || !phone.trim()) return
    const next: DonationRequest[] = [
      {
        id: Date.now().toString(36),
        category: donateCategory,
        itemName: itemName.trim(),
        condition,
        weightKg: donateWeight,
        address: address.trim(),
        phone: phone.trim(),
        status: "Pending",
      },
      ...requests,
    ]
    setRequests(next)
    localStorage.setItem(DONATE_KEY, JSON.stringify(next))
    setItemName("")
    setAddress("")
    setPhone("")
  }

  const toggleRequestStatus = (id: string) => {
    const next: DonationRequest[] = requests.map((r) =>
      r.id === id
        ? { ...r, status: r.status === "Pending" ? "Scheduled" : "Pending" }
        : r
    )
    setRequests(next)
    localStorage.setItem(DONATE_KEY, JSON.stringify(next))
  }

  const deleteRequest = (id: string) => {
    const next = requests.filter((r) => r.id !== id)
    setRequests(next)
    localStorage.setItem(DONATE_KEY, JSON.stringify(next))
  }

  const copySavedSummary = async () => {
    const text = savedCenterDetails
      .map(
        ({ cat, center }) =>
          `${center.name} (${cat.title})\nAddress: ${center.address}\nPhone: ${center.phone} | Hours: ${center.hours}`
      )
      .join("\n\n")
    try {
      await navigator.clipboard.writeText(text)
      setCopiedSummary(true)
      setTimeout(() => setCopiedSummary(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  const downloadSavedCSV = () => {
    const headers = ["Category", "Center Name", "Address", "Phone", "Hours", "Hazmat OK"]
    const rows = savedCenterDetails.map(({ cat, center }) => [
      cat.title,
      center.name,
      center.address,
      center.phone,
      center.hours,
      center.acceptsHazmat ? "Yes" : "No",
    ])
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "saved-recycling-centers.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="bg-[#2D5A27] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("directory")}
            className="text-xl font-bold tracking-tight"
          >
            Circular Economy Directory
          </button>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm">
            <button
              type="button"
              onClick={() => setActiveTab("directory")}
              className={`px-3.5 py-1.5 rounded-lg font-medium ${
                activeTab === "directory" ? "bg-white text-[#2D5A27]" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              Directory
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("saved")}
              className={`px-3.5 py-1.5 rounded-lg font-medium ${
                activeTab === "saved" ? "bg-white text-[#2D5A27]" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              Saved ({savedCenters.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("donate")}
              className={`px-3.5 py-1.5 rounded-lg font-medium ${
                activeTab === "donate" ? "bg-white text-[#2D5A27]" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              Donate / Pickup
            </button>
            <button
              type="button"
              onClick={toggleDark}
              className="px-3 py-1.5 rounded-lg bg-black/25 hover:bg-black/35 text-xs font-medium"
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </nav>
        </div>
      </header>

      {activeTab === "directory" && (
        <>
          <section className="bg-gradient-to-b from-[#2D5A27] to-[#3D7A35] text-white py-12 px-4">
            <div className="max-w-5xl mx-auto text-center">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
                Find a New Life for Your Items
              </h1>
              <p className="text-white/85 text-base sm:text-lg mb-6">
                Search items, compare donate vs recycle options, estimate scrap value (₹/kg), and find Lucknow hubs.
              </p>

              <div className="flex flex-wrap justify-center gap-3 text-xs sm:text-sm mb-6">
                <span className="bg-white/15 px-4 py-1.5 rounded-full">
                  <strong>{totalStats.totalItems}</strong> item types
                </span>
                <span className="bg-white/15 px-4 py-1.5 rounded-full">
                  <strong>{totalStats.totalKeywords}</strong> searchable items
                </span>
                <span className="bg-white/15 px-4 py-1.5 rounded-full">
                  <strong>{totalStats.totalCenters}</strong> Lucknow centers
                </span>
              </div>

              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowSuggestions(true)
                    setActiveIndex(-1)
                    setSuggestionSaved(false)
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search e.g. iPhone, jeans, sofa, cardboard, battery..."
                  className="w-full pl-5 pr-12 py-4 rounded-2xl bg-white text-[#333333] placeholder-[#888888] shadow-xl focus:outline-none text-base sm:text-lg"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("")
                      setActiveIndex(-1)
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#666666] hover:text-black text-xl px-1"
                  >
                    ×
                  </button>
                )}

                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white text-[#333333] border border-[#D4D4D4] rounded-xl overflow-hidden shadow-2xl z-30">
                    {suggestions.map((s, idx) => (
                      <button
                        key={`${s.keyword}-${idx}`}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault()
                          setSearchQuery(s.keyword)
                          setSelectedCategory(s.category.id)
                          setShowSuggestions(false)
                        }}
                        className={`w-full px-5 py-3 flex items-center justify-between text-left border-b border-[#E8E8E8] last:border-b-0 ${
                          idx === activeIndex ? "bg-[#E8F3E6]" : "hover:bg-[#F4F4F4]"
                        }`}
                      >
                        <span className="capitalize font-medium">{s.keyword}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#2D5A27]/10 text-[#2D5A27]">
                          {s.category.title}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setSearchQuery(chip)
                      setSelectedCategory("all")
                    }}
                    className="px-3.5 py-1 rounded-full text-xs bg-white/15 hover:bg-white/25"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 pt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                  selectedCategory === "all"
                    ? "bg-[#2D5A27] text-white border-[#2D5A27]"
                    : "bg-card border-border"
                }`}
              >
                All Categories
              </button>
              {CATEGORY_DATA.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                    selectedCategory === cat.id
                      ? "bg-[#2D5A27] text-white border-[#2D5A27]"
                      : "bg-card border-border"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setHazmatOnly((v) => !v)}
                className={`ml-auto px-4 py-2 rounded-xl text-sm font-medium border ${
                  hazmatOnly
                    ? "bg-amber-300 text-amber-950 border-amber-400"
                    : "bg-card border-border"
                }`}
              >
                {hazmatOnly ? "Hazmat OK: ON" : "Hazmat OK Only"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm bg-card border border-border p-3.5 rounded-2xl">
              <span className="font-medium">Item Condition:</span>
              {(["all", "working", "damaged"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setConditionMode(mode)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                    conditionMode === mode
                      ? "bg-[#2D5A27] text-white border-[#2D5A27]"
                      : "border-border"
                  }`}
                >
                  {mode === "all"
                    ? "All"
                    : mode === "working"
                    ? "Working (Donate)"
                    : "Damaged (Recycle)"}
                </button>
              ))}
              <label className="ml-auto flex items-center gap-2 text-xs sm:text-sm">
                <span>Est. Weight (kg):</span>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Math.max(0.5, Number(e.target.value) || 1))}
                  className="w-20 px-2 py-1 rounded-lg border border-border bg-background"
                />
              </label>
            </div>
          </div>

          <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">
            {filteredCategories.length === 0 ? (
              <form
                onSubmit={submitMissingItem}
                className="bg-card border border-border rounded-2xl p-6 max-w-xl mx-auto space-y-3"
              >
                <h2 className="text-xl font-bold">Item not found in directory</h2>
                <p className="text-sm opacity-75">
                  Suggest it below so we can add a collection center for it.
                </p>
                <input
                  type="text"
                  value={missingItemNote}
                  onChange={(e) => setMissingItemNote(e.target.value)}
                  placeholder={searchQuery || "e.g. medicine strips, tyres"}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2D5A27] text-white text-sm font-semibold"
                >
                  Suggest Item
                </button>
                {suggestionSaved && (
                  <p className="text-sm text-[#2D5A27] font-medium">Saved to local suggestions!</p>
                )}
              </form>
            ) : (
              filteredCategories.map((cat) => {
                const centers = hazmatOnly
                  ? cat.centers.filter((c) => c.acceptsHazmat)
                  : cat.centers
                const estValue = Math.round(cat.ratePerKg * weightKg)

                return (
                  <section key={cat.id} className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-2xl font-bold">{cat.title}</h2>
                        <p className="text-sm opacity-75">{cat.description}</p>
                      </div>
                      <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#2D5A27]/15 text-[#2D5A27]">
                        Est. scrap value ({weightKg} kg): ~₹{estValue}
                      </span>
                    </div>

                    {conditionMode !== "all" && (
                      <div className="p-3.5 rounded-xl bg-amber-50 text-amber-950 border border-amber-200 text-sm">
                        {conditionMode === "working" ? cat.donateNote : cat.recycleNote}
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="bg-card border border-border rounded-2xl p-5">
                        <h3 className="font-bold mb-3">Accepted Items ({cat.items.length})</h3>
                        <ul className="space-y-2 text-sm">
                          {cat.items.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
                        <h3 className="font-bold">Collection Centers ({centers.length})</h3>
                        {centers.length === 0 ? (
                          <p className="text-xs opacity-75">
                            No hazmat-enabled centers in this category. Turn off Hazmat OK Only.
                          </p>
                        ) : (
                          centers.map((center) => {
                            const key = `${cat.id}:${center.name}`
                            const saved = savedCenters.includes(key)
                            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              center.mapQuery
                            )}`
                            return (
                              <div key={key} className="p-3.5 rounded-xl border border-border space-y-1.5">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-semibold text-sm">{center.name}</p>
                                  {center.acceptsHazmat && (
                                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                                      Hazmat OK
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs opacity-75">{center.address}</p>
                                <p className="text-xs opacity-75">
                                  {center.phone} • {center.hours}
                                </p>
                                <div className="flex gap-2 pt-1">
                                  <a
                                    href={mapsUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-3 py-1.5 rounded-lg bg-[#2D5A27] text-white text-xs font-medium"
                                  >
                                    Open in Maps
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => toggleSaveCenter(key)}
                                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${
                                      saved
                                        ? "bg-[#2D5A27]/15 text-[#2D5A27] border-[#2D5A27]"
                                        : "border-border"
                                    }`}
                                  >
                                    {saved ? "Saved" : "Save"}
                                  </button>
                                </div>
                              </div>
                            )
                          })
                        )}
                      </div>

                      <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
                        <div className="p-3.5 rounded-xl bg-amber-50 text-amber-950 border border-amber-200">
                          <p className="font-bold text-sm">{cat.safetyTip.title}</p>
                          <p className="text-xs mt-1">{cat.safetyTip.content}</p>
                        </div>
                        {cat.hazardItems.map((h) => (
                          <div
                            key={h.name}
                            className="p-3 rounded-xl border border-red-200 bg-red-50 text-red-950 text-xs"
                          >
                            <p className="font-bold uppercase">
                              {h.severity} — {h.name}
                            </p>
                            <p className="mt-1">{h.warning}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )
              })
            )}
          </main>
        </>
      )}

      {activeTab === "saved" && (
        <main className="max-w-4xl mx-auto px-4 py-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-bold">
              Saved Collection Centers ({savedCenterDetails.length})
            </h1>
            {savedCenterDetails.length > 0 && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={copySavedSummary}
                  className="px-4 py-2 rounded-xl border border-border bg-card text-sm font-medium hover:bg-secondary"
                >
                  {copiedSummary ? "Copied!" : "Copy Summary"}
                </button>
                <button
                  type="button"
                  onClick={downloadSavedCSV}
                  className="px-4 py-2 rounded-xl bg-[#2D5A27] text-white text-sm font-medium"
                >
                  Download CSV
                </button>
              </div>
            )}
          </div>
          {savedCenterDetails.length === 0 ? (
            <p className="text-sm opacity-75">
              Abhi koi center save nahi hai. Directory tab mein kisi bhi center par Save dabayein.
            </p>
          ) : (
            savedCenterDetails.map(({ key, cat, center }) => (
              <div
                key={key}
                className="bg-card border border-border rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-semibold text-[#2D5A27]">{cat.title}</span>
                  <h2 className="text-lg font-bold">{center.name}</h2>
                  <p className="text-sm opacity-75">{center.address}</p>
                  <p className="text-xs opacity-75">
                    {center.phone} • {center.hours}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      center.mapQuery
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#2D5A27] text-white text-sm font-medium"
                  >
                    Open in Maps
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleSaveCenter(key)}
                    className="px-4 py-2 rounded-xl border border-border text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </main>
      )}

      {activeTab === "donate" && (
        <main className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <form onSubmit={submitDonation} className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h1 className="text-2xl font-bold">Schedule Donation / Pickup</h1>
            <select
              value={donateCategory}
              onChange={(e) => setDonateCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
            >
              {CATEGORY_DATA.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Item name (e.g. old laptop, cotton kurtis)"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
            />
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as DonationRequest["condition"])}
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
            >
              <option value="Working / Wearable">Working / Wearable</option>
              <option value="Needs Repair">Needs Repair</option>
              <option value="Damaged / Scrap">Damaged / Scrap</option>
            </select>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={donateWeight}
              onChange={(e) => setDonateWeight(e.target.value)}
              placeholder="Approx weight (kg)"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
            />
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Pickup address in Lucknow"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#2D5A27] text-white font-semibold"
            >
              Submit Request
            </button>
          </form>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">My Requests ({requests.length})</h2>
            {requests.length === 0 ? (
              <p className="text-sm opacity-75">Abhi koi pickup request submit nahi hui.</p>
            ) : (
              requests.map((r) => (
                <div key={r.id} className="bg-card border border-border rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{r.itemName}</span>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                        r.status === "Scheduled"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-[#2D5A27]/15 text-[#2D5A27]"
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="text-xs opacity-75">
                    {r.category} • {r.condition} • ~{r.weightKg} kg
                  </p>
                  <p className="text-xs opacity-75">
                    {r.address} • {r.phone}
                  </p>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleRequestStatus(r.id)}
                      className="px-3 py-1 rounded-lg border border-border text-xs font-medium hover:bg-secondary"
                    >
                      {r.status === "Pending" ? "Mark Scheduled" : "Mark Pending"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRequest(r.id)}
                      className="px-3 py-1 rounded-lg border border-red-200 text-red-700 text-xs font-medium hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      )}
    </div>
  )
}