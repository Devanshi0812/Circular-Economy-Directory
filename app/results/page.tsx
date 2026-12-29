"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useMemo, Suspense } from "react"
import Link from "next/link"

// Data structure for categories with local centers and safety tips
interface LocalCenter {
  name: string
  address: string
  phone: string
  hours: string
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
  icon: string
  items: string[]
  searchKeywords: string[]
  centers: LocalCenter[]
  safetyTip: {
    title: string
    content: string
  }
  hazardItems: HazardItem[]
}

// Category data array containing E-waste, Textiles, and Furniture
const categoryData: CategoryData[] = [
  {
    id: "ewaste",
    title: "E-Waste",
    description: "Electronic devices contain valuable materials that can be recovered. Proper disposal prevents hazardous substances from contaminating our environment.",
    icon: "laptop",
    items: [
      "Smartphones & Tablets",
      "Laptops & Computers",
      "Televisions & Monitors",
      "Batteries & Power Banks",
      "Cables & Chargers",
      "Printers & Scanners",
      "Gaming Consoles"
    ],
    searchKeywords: [
      "iphone", "samsung", "phone", "smartphone", "tablet", "ipad", "laptop", "computer",
      "macbook", "dell", "hp", "monitor", "tv", "television", "battery", "charger",
      "cable", "usb", "printer", "scanner", "xbox", "playstation", "nintendo", "mouse",
      "keyboard", "headphones", "earbuds", "airpods", "camera", "drone", "watch",
      "smartwatch", "router", "modem", "hard drive", "ssd", "android", "pixel"
    ],
    centers: [
      {
        name: "GreenTech Recycling Center",
        address: "1250 Innovation Drive, Suite 100, Eco Park, CA 94102",
        phone: "(415) 555-0123",
        hours: "Mon-Sat: 8AM-6PM",
        acceptsHazmat: true
      },
      {
        name: "City E-Waste Drop-Off Facility",
        address: "890 Sustainability Blvd, Downtown, CA 94103",
        phone: "(415) 555-0456",
        hours: "Mon-Fri: 9AM-5PM",
        acceptsHazmat: true
      },
      {
        name: "TechCycle Hub",
        address: "456 Circuit Lane, Tech District, CA 94104",
        phone: "(415) 555-0789",
        hours: "Tue-Sun: 10AM-7PM",
        acceptsHazmat: false
      }
    ],
    safetyTip: {
      title: "Lithium Battery Safety",
      content: "Never place lithium batteries in regular trash or recycling bins. Tape terminals with non-conductive tape before drop-off. If a battery is swollen, damaged, or hot, place it in a fireproof container and contact your local hazmat facility."
    },
    hazardItems: [
      { name: "Bloated Battery", severity: "high", warning: "Do not puncture or compress. Store in fireproof container away from heat." },
      { name: "Cracked Screen", severity: "medium", warning: "Handle with gloves. Contains hazardous materials that can leach." },
      { name: "Leaking Battery", severity: "high", warning: "Evacuate area, ventilate, and call hazmat. Do not touch with bare hands." }
    ]
  },
  {
    id: "textiles",
    title: "Textiles",
    description: "Textiles are one of the fastest-growing waste streams. Donate wearable items or recycle worn textiles to give fabrics a second life.",
    icon: "shirt",
    items: [
      "Clothing & Garments",
      "Shoes & Footwear",
      "Bedding & Linens",
      "Towels & Washcloths",
      "Curtains & Drapes",
      "Fabric Scraps",
      "Bags & Accessories"
    ],
    searchKeywords: [
      "clothes", "clothing", "shirt", "pants", "jeans", "dress", "jacket", "coat",
      "sweater", "hoodie", "socks", "underwear", "shoes", "sneakers", "boots", "sandals",
      "bedding", "sheets", "blanket", "pillow", "towel", "curtain", "drapes", "fabric",
      "cotton", "wool", "silk", "polyester", "bag", "purse", "backpack", "hat", "scarf",
      "gloves", "belt", "tie", "uniform", "sportswear", "swimwear", "linen"
    ],
    centers: [
      {
        name: "ThreadCycle Donation Center",
        address: "234 Fashion Avenue, Garment District, CA 94105",
        phone: "(415) 555-1234",
        hours: "Mon-Sun: 9AM-8PM",
        acceptsHazmat: false
      },
      {
        name: "Community Clothes Closet",
        address: "567 Charity Lane, Midtown, CA 94106",
        phone: "(415) 555-5678",
        hours: "Mon-Sat: 10AM-6PM",
        acceptsHazmat: false
      },
      {
        name: "EcoFabric Recycling Depot",
        address: "789 Textile Road, Industrial Zone, CA 94107",
        phone: "(415) 555-9012",
        hours: "Mon-Fri: 7AM-4PM",
        acceptsHazmat: false
      }
    ],
    safetyTip: {
      title: "Textile Preparation",
      content: "Wash all items before donating to prevent mold and odors. Separate wearable items from worn-out textiles as they go through different recycling processes. Do not donate items contaminated with oil, paint, or chemicals."
    },
    hazardItems: [
      { name: "Bed Bug Infested Items", severity: "high", warning: "Do not donate. Seal in plastic bag and contact pest control for disposal." },
      { name: "Mold-Contaminated Fabrics", severity: "medium", warning: "Cannot be recycled. Dispose in sealed bags to prevent spore spread." }
    ]
  },
  {
    id: "furniture",
    title: "Furniture",
    description: "Large furniture items can often be refurbished, donated, or broken down into raw materials rather than taking up landfill space.",
    icon: "couch",
    items: [
      "Sofas & Couches",
      "Tables & Desks",
      "Chairs & Seating",
      "Beds & Mattresses",
      "Dressers & Cabinets",
      "Bookshelves & Storage",
      "Outdoor Furniture"
    ],
    searchKeywords: [
      "sofa", "couch", "table", "desk", "chair", "bed", "mattress", "dresser",
      "cabinet", "bookshelf", "shelf", "wardrobe", "closet", "nightstand", "ottoman",
      "bench", "stool", "recliner", "futon", "crib", "bunk bed", "tv stand",
      "entertainment center", "dining table", "coffee table", "patio furniture",
      "outdoor chair", "lawn chair", "office chair", "filing cabinet", "armchair"
    ],
    centers: [
      {
        name: "Habitat for Humanity ReStore",
        address: "123 Builder Boulevard, North Side, CA 94108",
        phone: "(415) 555-3456",
        hours: "Mon-Sat: 9AM-6PM",
        acceptsHazmat: false
      },
      {
        name: "Second Chance Furniture Bank",
        address: "456 Renewal Street, Eastside, CA 94109",
        phone: "(415) 555-7890",
        hours: "Tue-Sun: 10AM-5PM",
        acceptsHazmat: false
      },
      {
        name: "Municipal Bulk Waste Facility",
        address: "999 Disposal Drive, South Industrial, CA 94110",
        phone: "(415) 555-2345",
        hours: "Mon-Fri: 6AM-3PM",
        acceptsHazmat: true
      }
    ],
    safetyTip: {
      title: "Furniture Disposal Tips",
      content: "Check furniture for bed bugs, mold, or structural damage before donating. Mattresses require special handling due to bed bug concerns. Never leave furniture curbside without scheduling a pickup first."
    },
    hazardItems: [
      { name: "Lead Paint Furniture", severity: "high", warning: "Pre-1978 painted furniture may contain lead. Contact hazmat for proper disposal." },
      { name: "Asbestos-Containing Materials", severity: "high", warning: "Do not disturb. Contact certified asbestos removal professionals." },
      { name: "Fire-Damaged Items", severity: "medium", warning: "May contain toxic residues. Dispose through municipal hazardous waste program." }
    ]
  }
]

// FontAwesome-style icon components
function LaptopIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 640 512">
      <path d="M128 32C92.7 32 64 60.7 64 96V352h64V96H512V352h64V96c0-35.3-28.7-64-64-64H128zM19.2 384C8.6 384 0 392.6 0 403.2C0 445.6 34.4 480 76.8 480H563.2c42.4 0 76.8-34.4 76.8-76.8c0-10.6-8.6-19.2-19.2-19.2H19.2z"/>
    </svg>
  )
}

function ShirtIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 640 512">
      <path d="M211.8 0c7.8 0 14.3 5.7 16.7 13.2C240.8 51.9 277.1 80 320 80s79.2-28.1 91.5-66.8C413.9 5.7 420.4 0 428.2 0h12.6c22.8 0 44.2 10.2 58.8 27.7l89.5 107.4c16 19.2 13.3 47.6-5.9 63.6l-89.5 74.6c-12.8 10.6-31.5 8.8-42.1-4l-35.9-43.1V448c0 35.3-28.7 64-64 64H288c-35.3 0-64-28.7-64-64V226.1l-35.9 43.1c-10.6 12.8-29.4 14.7-42.1 4L56.5 198.6c-19.2-16-21.9-44.4-5.9-63.6L140.1 27.7C154.7 10.2 176.1 0 198.9 0h12.9z"/>
    </svg>
  )
}

function CouchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 640 512">
      <path d="M64 160C64 89.3 121.3 32 192 32H448c70.7 0 128 57.3 128 128v33.6c-36.5 7.4-64 39.7-64 78.4v48H128V272c0-38.7-27.5-71-64-78.4V160zM544 272c0-20.9 13.4-38.7 32-45.3c5-1.8 10.4-2.7 16-2.7c26.5 0 48 21.5 48 48V448c0 17.7-14.3 32-32 32H576V352c0-17.7-14.3-32-32-32zM0 272c0-20.9 13.4-38.7 32-45.3c5-1.8 10.4-2.7 16-2.7c26.5 0 48 21.5 48 48V320c0 17.7-14.3 32-32 32H32V448c0 17.7-14.3 32-32 32V272zM560 320H576V480H64V320h16 64V352c0 17.7 14.3 32 32 32H464c17.7 0 32-14.3 32-32V320h64z"/>
    </svg>
  )
}

function getIcon(iconName: string, className?: string) {
  switch (iconName) {
    case "laptop": return <LaptopIcon className={className} />
    case "shirt": return <ShirtIcon className={className} />
    case "couch": return <CouchIcon className={className} />
    default: return <LaptopIcon className={className} />
  }
}

function getSeverityColor(severity: "high" | "medium" | "low") {
  switch (severity) {
    case "high": return "bg-red-100 text-red-800 border-red-300"
    case "medium": return "bg-amber-100 text-amber-800 border-amber-300"
    case "low": return "bg-blue-100 text-blue-800 border-blue-300"
  }
}

function getSeverityBadge(severity: "high" | "medium" | "low") {
  switch (severity) {
    case "high": return "bg-red-600 text-white"
    case "medium": return "bg-amber-500 text-white"
    case "low": return "bg-blue-500 text-white"
  }
}

function ResultsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const query = searchParams.get("q") || ""
  const categoryId = searchParams.get("category") || ""

  // Get search results with counts
  const searchResults = useMemo(() => {
    if (categoryId) {
      const category = categoryData.find(c => c.id === categoryId)
      if (category) {
        return {
          categories: [category],
          totalItems: category.items.length,
          totalKeywords: category.searchKeywords.length,
          totalCenters: category.centers.length,
          matchingKeywords: category.searchKeywords
        }
      }
    }

    if (!query.trim()) return null

    const normalizedQuery = query.toLowerCase().trim()
    const matchingCategories: CategoryData[] = []
    let totalMatchingKeywords: string[] = []
    let totalMatchingItems = 0

    for (const category of categoryData) {
      const matchingKeywords = category.searchKeywords.filter(keyword =>
        keyword.includes(normalizedQuery) || normalizedQuery.includes(keyword)
      )
      const matchingItems = category.items.filter(item =>
        item.toLowerCase().includes(normalizedQuery)
      )

      if (matchingKeywords.length > 0 || matchingItems.length > 0) {
        matchingCategories.push(category)
        totalMatchingKeywords = [...totalMatchingKeywords, ...matchingKeywords]
        totalMatchingItems += matchingItems.length
      }
    }

    if (matchingCategories.length === 0) return null

    return {
      categories: matchingCategories,
      totalItems: totalMatchingItems,
      totalKeywords: totalMatchingKeywords.length,
      totalCenters: matchingCategories.reduce((sum, cat) => sum + cat.centers.length, 0),
      matchingKeywords: totalMatchingKeywords
    }
  }, [query, categoryId])

  return (
    <div className="min-h-screen bg-[#F4F4F4] font-sans">
      {/* Header */}
      <header className="bg-[#2D5A27] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">Circular Economy Directory</span>
            </Link>
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Search
            </button>
          </div>
        </div>
      </header>

      {/* Results Summary Banner */}
      <section className="bg-gradient-to-b from-[#2D5A27] to-[#3D7A35] text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {searchResults ? (
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {query && (
                  <span className="px-4 py-2 bg-white/20 rounded-full text-sm">
                    Search: <strong>&quot;{query}&quot;</strong>
                  </span>
                )}
                {categoryId && (
                  <span className="px-4 py-2 bg-white/20 rounded-full text-sm">
                    Category: <strong>{searchResults.categories[0]?.title}</strong>
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                {searchResults.categories.length === 1 
                  ? `${searchResults.categories[0].title} Disposal Options`
                  : `Found ${searchResults.categories.length} Categories`
                }
              </h1>
              
              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm">
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span><strong>{searchResults.totalItems || searchResults.categories.reduce((s, c) => s + c.items.length, 0)}</strong> item types</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span><strong>{searchResults.matchingKeywords.length}</strong> matching items</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  <span><strong>{searchResults.totalCenters}</strong> collection centers</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <h1 className="text-3xl font-bold mb-4">No Results Found</h1>
              <p className="text-white/80 mb-6">We couldn&apos;t find any disposal options for &quot;{query}&quot;</p>
              <button
                onClick={() => router.push("/")}
                className="px-6 py-3 bg-white text-[#2D5A27] rounded-xl font-semibold hover:bg-white/90 transition-colors"
              >
                Try Another Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Results Content */}
      {searchResults && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {searchResults.categories.map((category) => (
            <div key={category.id} className="mb-12 last:mb-0">
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#2D5A27] flex items-center justify-center shadow-lg">
                  {getIcon(category.icon, "w-7 h-7 text-white")}
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#333333]">{category.title}</h2>
                  <p className="text-[#666666] text-sm">{category.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Accepted Items Card */}
                <div className="bg-white rounded-2xl border border-[#D4D4D4] shadow-md overflow-hidden">
                  <div className="px-6 py-4 bg-[#F4F4F4] border-b border-[#E8E8E8]">
                    <h3 className="font-bold text-[#333333] flex items-center gap-2">
                      <svg className="w-5 h-5 text-[#2D5A27]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Accepted Items
                      <span className="ml-auto text-xs font-normal bg-[#2D5A27] text-white px-2 py-0.5 rounded-full">
                        {category.items.length}
                      </span>
                    </h3>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-3">
                      {category.items.map((item, index) => (
                        <li key={index} className="flex items-center gap-3 text-[#333333] text-sm">
                          <span className="w-2 h-2 rounded-full bg-[#2D5A27] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Collection Centers Card */}
                <div className="bg-white rounded-2xl border border-[#D4D4D4] shadow-md overflow-hidden">
                  <div className="px-6 py-4 bg-[#F4F4F4] border-b border-[#E8E8E8]">
                    <h3 className="font-bold text-[#333333] flex items-center gap-2">
                      <svg className="w-5 h-5 text-[#2D5A27]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Collection Centers
                      <span className="ml-auto text-xs font-normal bg-[#2D5A27] text-white px-2 py-0.5 rounded-full">
                        {category.centers.length}
                      </span>
                    </h3>
                  </div>
                  <div className="p-6 space-y-4">
                    {category.centers.map((center, index) => (
                      <div key={index} className="p-4 bg-[#F9F9F9] rounded-xl border border-[#E8E8E8]">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-semibold text-[#333333] text-sm">{center.name}</h4>
                          {center.acceptsHazmat && (
                            <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-800 rounded-full whitespace-nowrap">
                              Hazmat OK
                            </span>
                          )}
                        </div>
                        <div className="space-y-1 text-xs text-[#666666]">
                          <p className="flex items-start gap-2">
                            <svg className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            {center.address}
                          </p>
                          <p className="flex items-center gap-2">
                            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            {center.phone}
                          </p>
                          <p className="flex items-center gap-2">
                            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {center.hours}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Safety & Hazards Card */}
                <div className="bg-white rounded-2xl border border-[#D4D4D4] shadow-md overflow-hidden">
                  <div className="px-6 py-4 bg-amber-50 border-b border-amber-200">
                    <h3 className="font-bold text-amber-900 flex items-center gap-2">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      Safety First
                    </h3>
                  </div>
                  <div className="p-6">
                    {/* Safety Tip */}
                    <div className="p-4 bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A] rounded-xl mb-4">
                      <h4 className="font-semibold text-[#92400E] text-sm mb-2">{category.safetyTip.title}</h4>
                      <p className="text-[#78350F] text-xs leading-relaxed">{category.safetyTip.content}</p>
                    </div>

                    {/* Hazard Items */}
                    <h4 className="font-semibold text-[#333333] text-sm mb-3 flex items-center gap-2">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      Hazardous Items
                    </h4>
                    <div className="space-y-3">
                      {category.hazardItems.map((item, index) => (
                        <div key={index} className={`p-3 rounded-lg border ${getSeverityColor(item.severity)}`}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getSeverityBadge(item.severity)}`}>
                              {item.severity}
                            </span>
                            <span className="font-semibold text-sm">{item.name}</span>
                          </div>
                          <p className="text-xs leading-relaxed opacity-80">{item.warning}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Quick Actions */}
          <div className="mt-12 p-6 bg-[#2D5A27] rounded-2xl text-white">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold mb-1">Need More Help?</h3>
                <p className="text-white/80 text-sm">Browse all categories or search for a different item</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push("/")}
                  className="px-6 py-3 bg-white text-[#2D5A27] rounded-xl font-semibold hover:bg-white/90 transition-colors text-sm"
                >
                  New Search
                </button>
                <button
                  onClick={() => router.push("/#categories")}
                  className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-colors text-sm"
                >
                  All Categories
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-[#333333] text-white py-8 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
            <span className="font-semibold">Circular Economy Directory</span>
          </div>
          <p className="text-white/60 text-sm">Building a sustainable future, one item at a time.</p>
        </div>
      </footer>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F4F4F4] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2D5A27] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#666666]">Loading results...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
