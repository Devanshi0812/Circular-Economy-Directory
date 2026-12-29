export interface LocalCenter {
  name: string
  address: string
  phone: string
  hours: string
  mapQuery: string
  acceptsHazmat?: boolean
}

export interface HazardItem {
  name: string
  severity: "high" | "medium" | "low"
  warning: string
}

export interface CategoryData {
  id: string
  title: string
  description: string
  icon: "laptop" | "shirt" | "couch" | "recycle"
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

export const categoryData: CategoryData[] = [
  {
    id: "ewaste",
    title: "E-Waste",
    description:
      "Electronic devices contain valuable materials that can be recovered. Proper disposal prevents hazardous substances from contaminating our environment.",
    icon: "laptop",
    ratePerKg: 35,
    donateNote: "Working phones/laptops: wipe data (factory reset) and route to NGOs or refurbishers.",
    recycleNote: "Dead/damaged electronics: use authorized e-waste hubs; never burn cables.",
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
        "Never place lithium batteries in regular trash or recycling bins. Tape terminals with non-conductive tape before drop-off. If a battery is swollen, damaged, or hot, keep it in a fireproof container and contact your local hazmat facility.",
    },
    hazardItems: [
      { name: "Bloated Battery", severity: "high", warning: "Do not puncture or compress. Keep in a fireproof container away from heat." },
      { name: "Cracked Screen", severity: "medium", warning: "Handle with gloves. Contains hazardous materials that can leach." },
      { name: "Leaking Battery", severity: "high", warning: "Ventilate the area and avoid bare-hand contact. Use hazmat drop-off." },
    ],
  },
  {
    id: "textiles",
    title: "Textiles",
    description:
      "Textiles are one of the fastest-growing waste streams. Donate wearable items or recycle worn textiles to give fabrics a second life.",
    icon: "shirt",
    ratePerKg: 8,
    donateNote: "Clean, wearable clothes/shoes: donate to local shelters or community banks.",
    recycleNote: "Torn/faded fabric: send to textile recycling depots for rags or insulation.",
    items: [
      "Clothing & Garments",
      "Shoes & Footwear",
      "Bedding & Linens",
      "Towels & Washcloths",
      "Curtains & Drapes",
      "Fabric Scraps",
      "Bags & Accessories",
    ],
    searchKeywords: [
      "clothes", "clothing", "shirt", "pants", "jeans", "dress", "jacket", "coat",
      "sweater", "hoodie", "socks", "underwear", "shoes", "sneakers", "boots", "sandals",
      "bedding", "sheets", "blanket", "pillow", "towel", "curtain", "drapes", "fabric",
      "cotton", "wool", "silk", "polyester", "bag", "purse", "backpack", "hat", "scarf",
      "gloves", "belt", "tie", "uniform", "sportswear", "swimwear", "linen", "kurti",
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
      {
        name: "Amausi EcoFabric Depot",
        address: "Transport Nagar, Amausi, Lucknow, UP 226008",
        phone: "+91 522 555 9012",
        hours: "Mon-Fri: 8AM-4:30PM",
        mapQuery: "Transport Nagar Lucknow",
        acceptsHazmat: false,
      },
    ],
    safetyTip: {
      title: "Textile Preparation",
      content:
        "Wash all items before donating to prevent mold and odors. Separate wearable items from worn-out textiles. Do not donate items contaminated with oil, paint, or chemicals.",
    },
    hazardItems: [
      { name: "Pest-Infested Items", severity: "high", warning: "Do not donate. Seal in a plastic bag before disposal." },
      { name: "Mold-Contaminated Fabrics", severity: "medium", warning: "Cannot be recycled safely. Dispose in sealed bags." },
    ],
  },
  {
    id: "furniture",
    title: "Furniture",
    description:
      "Large furniture items can often be refurbished, donated, or broken down into raw materials rather than taking up landfill space.",
    icon: "couch",
    ratePerKg: 12,
    donateNote: "Sturdy chairs, desks, or wardrobes: schedule donation pickup with reuse hubs.",
    recycleNote: "Broken frames: dismantle hardware and use municipal bulk waste pickup.",
    items: [
      "Sofas & Couches",
      "Tables & Desks",
      "Chairs & Seating",
      "Beds & Mattresses",
      "Dressers & Cabinets",
      "Bookshelves & Storage",
      "Outdoor Furniture",
    ],
    searchKeywords: [
      "sofa", "couch", "table", "desk", "chair", "bed", "mattress", "dresser",
      "cabinet", "bookshelf", "shelf", "wardrobe", "closet", "nightstand", "ottoman",
      "bench", "stool", "recliner", "futon", "crib", "bunk bed", "tv stand",
      "entertainment center", "dining table", "coffee table", "patio furniture",
      "outdoor chair", "lawn chair", "office chair", "filing cabinet", "armchair",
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
        "Inspect furniture for pests, dampness, or structural damage before donating. Never leave bulky items curbside without scheduling a pickup.",
    },
    hazardItems: [
      { name: "Lead-Painted Wood", severity: "high", warning: "Avoid sanding old paint; use authorized bulk/hazmat channels." },
      { name: "Water-Damaged MDF", severity: "medium", warning: "Swollen boards rarely reuse well; check local bulk disposal rules." },
    ],
  },
  {
    id: "plastics-paper",
    title: "Plastics & Paper",
    description:
      "Clean packaging, cartons, and rigid plastics can be sorted and routed to local aggregators instead of mixed municipal waste.",
    icon: "recycle",
    ratePerKg: 14,
    donateNote: "Clean textbooks/notebooks: donate to student drives or libraries.",
    recycleNote: "Rinse bottles/cans and flatten cartons before drop-off.",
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
        "Rinse food containers and flatten cardboard boxes so they occupy less transport volume. Keep wet or greasy paper separate from dry recyclables.",
    },
    hazardItems: [
      { name: "Chemical Drums", severity: "high", warning: "Do not mix with household plastics; verify hazmat acceptance first." },
    ],
  },
]