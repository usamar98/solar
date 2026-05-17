export type ProductCategoryId = "plates" | "inverters" | "batteries" | "water"

export type Product = {
  brand: string
  model: string
  price: string
  specs: string
  description: string
  bestFor: string
  image: {
    src: string
    alt: string
    source: string
    sourceLabel: string
  }
}

export type ProductCategory = {
  id: ProductCategoryId
  label: string
  summary: string
  brands: string[]
  products: Product[]
}

export const navItems = [
  { label: "Products", href: "#products" },
  { label: "Packages", href: "#packages" },
  { label: "Installation", href: "#installation" },
  { label: "Brands", href: "#brands" },
  { label: "Contact", href: "#quote" },
]

export const productCategories: ProductCategory[] = [
  {
    id: "plates",
    label: "Solar Plates",
    summary:
      "A-grade N-type and TOPCon panels selected for hot rooftops, long warranties, and strong per-watt value in Pakistan.",
    brands: ["Longi", "Jinko", "Trina", "Canadian Solar", "JA Solar"],
    products: [
      {
        brand: "Longi",
        model: "Hi-MO 7 / Hi-MO X10",
        price: "Rs. 40-41 / watt",
        specs: "585W to 645W, N-type, bifacial or monofacial",
        description:
          "Strong everyday recommendation for homes that need dependable output, lower degradation, and easy resale confidence.",
        bestFor: "Homes, shops, and net-metering systems",
        image: {
          src: "https://static.longi.com/Hi_MO_X10_product_home_page_1134x487_951d63c179.jpg",
          alt: "LONGi Hi-MO X10 solar panel product image",
          source: "https://www.longi.com/au/products/modules-series/hi-mo-x10/",
          sourceLabel: "LONGi",
        },
      },
      {
        brand: "Jinko",
        model: "Tiger Neo N-type",
        price: "Rs. 42-42.50 / watt",
        specs: "585W to 635W, documented Tier 1 panels",
        description:
          "High-yield panel range for rooftops where the client wants premium brand recognition and stable generation.",
        bestFor: "Premium rooftops and commercial arrays",
        image: {
          src: "https://ecdn6.globalso.com/upload/p/18/image_other/2026-01/jinko_590w_solar_panels.jpg",
          alt: "Jinko Tiger Neo N-type solar panel product image",
          source: "https://www.essolx.com/jinko-590w-tiger-neo-n-type-solar-panel-jkm590n-72hl4-bdv-product/",
          sourceLabel: "ESSOLX",
        },
      },
      {
        brand: "Trina",
        model: "Vertex N-type",
        price: "Rs. 38-40 / watt",
        specs: "585W to 610W, monocrystalline or bifacial",
        description:
          "Balanced cost-to-output choice when a client wants Tier 1 panels without pushing the package price too high.",
        bestFor: "Budget-smart residential installs",
        image: {
          src: "https://ecdn6.globalso.com/upload/p/18/image_other/2025-11/715w_trina_solar_panels.jpg",
          alt: "Trina Solar Vertex N solar panel product image",
          source: "https://www.essolx.com/trina-solar-vertex-n-715w-bifacial-perc-solar-panels-product/",
          sourceLabel: "ESSOLX",
        },
      },
      {
        brand: "Canadian Solar",
        model: "TOPCon / HJT",
        price: "Rs. 42-43 / watt",
        specs: "585W to 710W, double-glass options",
        description:
          "Premium panel option for larger roofs and businesses that want durable modules with a strong global reputation.",
        bestFor: "Large rooftops and commercial clients",
        image: {
          src: "https://static.wixstatic.com/media/efa336_be204812a96d4c38a83f05bbe3153751~mv2.png/v1/fill/w_3375,h_3375,al_c,q_95,enc_avif,quality_auto/efa336_be204812a96d4c38a83f05bbe3153751~mv2.png",
          alt: "Canadian Solar HJT panel product image",
          source: "https://www.thesolarcompany.ie/product-page/canadian-solar-panel-hjt-435wp",
          sourceLabel: "The Solar Company",
        },
      },
      {
        brand: "JA Solar",
        model: "N-type Bifacial",
        price: "Rs. 40-42 / watt",
        specs: "585W to 710W, documented A-grade stock",
        description:
          "Good availability and clean pricing make JA Solar a practical option for fast-moving residential jobs.",
        bestFor: "Fast installs and replacement panels",
        image: {
          src: "https://www.jasolar.eu/fileadmin/_processed_/e/2/csm_JAM_72_D40_LB_frontal_vorne_1_ce831bd93f.webp",
          alt: "JA Solar JAM72D40 LB solar panel product image",
          source: "https://www.jasolar.eu/en/products/jam72d40-lb",
          sourceLabel: "JA Solar",
        },
      },
    ],
  },
  {
    id: "inverters",
    label: "Inverters",
    summary:
      "Hybrid, on-grid, and IP-rated inverters matched to load profile, battery plan, and net-metering goals.",
    brands: ["Knox", "Inverex", "CoreTech", "Huawei", "Sungrow", "GoodWe"],
    products: [
      {
        brand: "Knox",
        model: "Xenon / Krypton Hybrid",
        price: "Rs. 120K-355K",
        specs: "3kW to 8kW, 48V battery support, MPPT charging",
        description:
          "Local-market favorite for hybrid setups where budget, replacement access, and backup operation matter.",
        bestFor: "Budget hybrid homes",
        image: {
          src: "https://axipower.com.pk/cdn/shop/files/knox-xenon-8kw-hybrid-solar-inverter-1-550x550_jpg_1024x1024.webp?v=1760613894",
          alt: "Knox Xenon 11000 hybrid inverter product image",
          source: "https://axipower.com.pk/products/knox-xenon-8kw-ip54-pv11000w-hybrid-solar-inverter",
          sourceLabel: "Axi Power",
        },
      },
      {
        brand: "Inverex",
        model: "Nitrox / Infini",
        price: "Rs. 130K-700K",
        specs: "3kW to 12kW, hybrid and solar-ready models",
        description:
          "Trusted after-sales presence across Pakistan with practical options from small homes to heavy loads.",
        bestFor: "Warranty-aware home buyers",
        image: {
          src: "https://c-power.pk/cdn/shop/files/Inverex_Nitrox_3KW_Single_Phase_Hybrid_Solar_Inverter.webp?v=1767852973",
          alt: "Inverex Nitrox hybrid inverter product image",
          source: "https://c-power.pk/products/inverex-nitrox-3kw-24v-single-phase-hybrid-solar-inverter",
          sourceLabel: "C Power",
        },
      },
      {
        brand: "CoreTech",
        model: "ProGen / NexGEN",
        price: "Rs. 52K+",
        specs: "1.6kW budget units to 8kW hybrid systems",
        description:
          "Good for clients comparing installment-friendly or starter hybrid systems, subject to model availability.",
        bestFor: "Entry and upgrade systems",
        image: {
          src: "https://coretechsolar.pk/wp-content/uploads/2026/03/CoreTECH-NexGen-PV16000-8KW-Hybrid-Inverter.jpg",
          alt: "CoreTECH NexGen hybrid inverter product image",
          source: "https://coretechsolar.pk/product/coretech-nexgen-pv16000-8kw-hybrid-inverter/",
          sourceLabel: "CoreTECH Solar",
        },
      },
      {
        brand: "Huawei",
        model: "SUN2000",
        price: "Rs. 280K-350K",
        specs: "5kW to 6kW, high efficiency, smart monitoring",
        description:
          "Premium on-grid choice where app monitoring, safety, and long-term reliability are the headline.",
        bestFor: "Premium net-metering clients",
        image: {
          src: "https://www.wattuneed.com/42051-large_default/onduleur-hybride-huawei-monophase-5-kw-sun2000-5ktl-l1.jpg",
          alt: "Huawei SUN2000 hybrid inverter product image",
          source: "https://www.wattuneed.com/en/hybrid-inverters/26583-huawei-5-kva-single-phase-hybrid-inverter-sun2000-5ktl-l1-0768563821332.html",
          sourceLabel: "Wattuneed",
        },
      },
      {
        brand: "Sungrow",
        model: "SH / SG Series",
        price: "Rs. 230K-385K+",
        specs: "5kW to 10kW, strong MPPT and outdoor performance",
        description:
          "Serious inverter option for heat-heavy cities and commercial rooftops needing stable yield.",
        bestFor: "Hot-city rooftops",
        image: {
          src: "https://ik.imagekit.io/sunstoreprod/product_image/l48elvbE/sungrow-sh50rs.jpg",
          alt: "Sungrow SH5.0RS hybrid inverter product image",
          source: "https://sun.store/es/product/sungrow-sh5.0rs-12632",
          sourceLabel: "sun.store",
        },
      },
      {
        brand: "GoodWe",
        model: "ES / ET / Hybrid",
        price: "Rs. 180K-513K",
        specs: "5kW to 10kW, IP-rated hybrid models",
        description:
          "A strong fit for lithium-ready hybrid systems with polished monitoring and robust outdoor performance.",
        bestFor: "Lithium-ready hybrid homes",
        image: {
          src: "https://us.goodwe.com/Public/Uploads/uploadfile25/images/20240816/ES-US.png",
          alt: "GoodWe ES-US hybrid inverter product image",
          source: "https://us.goodwe.com/es-us",
          sourceLabel: "GoodWe",
        },
      },
    ],
  },
  {
    id: "batteries",
    label: "Batteries",
    summary:
      "Tubular, lead-acid, maintenance-free, and lithium backup choices sized around actual evening load.",
    brands: ["AGS", "Phoenix", "Osaka", "Exide", "Daewoo", "Lithium LFP"],
    products: [
      {
        brand: "Osaka",
        model: "Tubular HT 1800 / 2500",
        price: "Rs. 41,890-54,044",
        specs: "185Ah to 250Ah, deep-cycle tubular",
        description:
          "Value battery pick for UPS and solar hybrid backup when maintenance is handled properly.",
        bestFor: "4 to 6 hour backup plans",
        image: {
          src: "https://www.osaka.com.pk/wp-content/uploads/2025/12/Tubular-Product.jpg",
          alt: "Osaka HT tubular battery product image",
          source: "https://www.osaka.com.pk/products/ta-2500/",
          sourceLabel: "Osaka",
        },
      },
      {
        brand: "Phoenix",
        model: "TX Tubular Series",
        price: "Rs. 50K-70K+",
        specs: "Deep-cycle tubular options for UPS and solar",
        description:
          "Premium local tubular option often chosen for longer backup and slightly stronger perceived build.",
        bestFor: "Heavy evening backup",
        image: {
          src: "https://rasolar.pk/cdn/shop/files/phoenix-tx2500-tubular-battery-550x550_jpg.webp?v=1749554739&width=1445",
          alt: "Phoenix TX2500 tubular battery product image",
          source: "https://rasolar.pk/products/phoenix-tx2500-tubular-battery",
          sourceLabel: "RA Solar",
        },
      },
      {
        brand: "AGS",
        model: "GL / GX / WS Series",
        price: "Rs. 11K-45K+",
        specs: "Lead-acid and UPS-friendly models",
        description:
          "Well-known Pakistani battery line for clients needing accessible replacement and common service support.",
        bestFor: "UPS, small backup, and starter budgets",
        image: {
          src: "https://nadeemelectricstore.pk/cdn/shop/files/ags-washi-ws-220-140-ah-23-plate-ags-battery-ws-220-without-acidbatteryagsnadeem-electric-store-831383_1200x.jpg?v=1736621536",
          alt: "AGS WS-220 lead acid battery product image",
          source: "https://nadeemelectricstore.pk/products/ags-washi-ws-220-140-ah-23-plate-ags-battery-ws-220-without-acid",
          sourceLabel: "Nadeem Electric",
        },
      },
      {
        brand: "Exide",
        model: "Solar / NS / Tubular",
        price: "Rs. 39K-53K+",
        specs: "Flat plate and solar battery ranges",
        description:
          "Reliable mainstream choice when clients ask for a long-established battery brand.",
        bestFor: "Traditional UPS and solar backup",
        image: {
          src: "https://docs.exideindustries.com/images/exide-invatubular-big-new7.jpg",
          alt: "Exide Home InvaTubular battery product image",
          source: "https://www.exideindustries.com/products/inverter-batteries/exide-home-inva-tubular.aspx",
          sourceLabel: "Exide",
        },
      },
      {
        brand: "Daewoo",
        model: "DIB / Tubular",
        price: "Rs. 23K-35K+",
        specs: "Maintenance-free and tubular options",
        description:
          "Good fit where the client wants low-maintenance operation and sealed construction options.",
        bestFor: "Low-maintenance backup",
        image: {
          src: "https://daewoobattery.com/cdn/shop/files/DIB_110_800x.png?v=1777026596",
          alt: "Daewoo DIB UPS solar battery product image",
          source: "https://daewoobattery.com/products/dib-110",
          sourceLabel: "Daewoo Battery",
        },
      },
      {
        brand: "Lithium LFP",
        model: "51.2V Wall Battery",
        price: "Rs. 175K-280K+",
        specs: "5kWh class, high cycle life, BMS controlled",
        description:
          "Higher upfront cost, better usable capacity, and cleaner long-term economics for daily cycling.",
        bestFor: "Premium hybrid systems",
        image: {
          src: "https://storage.amperex.pk/amp51.2100ah.webp",
          alt: "51.2V 100Ah lithium wall battery product image",
          source: "https://amperex.pk/amperex-51-2v-100ah-wall-mounted-lifepo4-battery",
          sourceLabel: "AmpereX",
        },
      },
    ],
  },
  {
    id: "water",
    label: "Acid Water",
    summary:
      "Battery-grade distilled and demineralized water support for tubular and flooded lead-acid maintenance.",
    brands: ["Daewoo", "Osaka", "Exide", "Guard", "Local battery dealers"],
    products: [
      {
        brand: "Battery Grade",
        model: "Distilled Water 1L",
        price: "Rs. 50-140 / litre",
        specs: "0 TDS, no minerals, no chlorine",
        description:
          "Use only distilled or demineralized water for flooded batteries. Tap water damages plates and shortens life.",
        bestFor: "Monthly tubular battery top-up",
        image: {
          src: "https://www.exideindustries.com/static-files/images/estilo-big-pic.png",
          alt: "Exide Distillo demineralised battery water product image",
          source: "https://www.exideindustries.com/products/demineralised-water/exide-distillo.aspx",
          sourceLabel: "Exide Distillo",
        },
      },
      {
        brand: "Exide / Osaka Care",
        model: "Maintenance Check",
        price: "Service quote",
        specs: "Water level, gravity, terminal cleaning",
        description:
          "Maintenance visit checks electrolyte level, charging voltage, corrosion, and weak cells before failure.",
        bestFor: "Battery banks already installed",
        image: {
          src: "https://www.exideindustries.com/static-files/images/estilo-big-pic.png",
          alt: "Battery water maintenance product image",
          source: "https://www.exideindustries.com/products/demineralised-water/exide-distillo.aspx",
          sourceLabel: "Exide Distillo",
        },
      },
      {
        brand: "Acid Service",
        model: "Electrolyte Support",
        price: "After SG test",
        specs: "Specific gravity and health inspection",
        description:
          "Acid replacement should only follow testing. Random acid filling can permanently damage a battery bank.",
        bestFor: "Flooded battery troubleshooting",
        image: {
          src: "https://www.exideindustries.com/static-files/images/estilo-big-pic.png",
          alt: "Battery electrolyte support product image",
          source: "https://www.exideindustries.com/products/demineralised-water/exide-distillo.aspx",
          sourceLabel: "Exide Distillo",
        },
      },
    ],
  },
]

export const marketRates = [
  {
    category: "Solar plates",
    item: "Longi Hi-MO 7 / X10",
    rate: "Rs. 40-41 / watt",
    note: "Tier 1 N-type and HPBC stock",
  },
  {
    category: "Solar plates",
    item: "Jinko Tiger Neo",
    rate: "Rs. 42-42.50 / watt",
    note: "N-type monofacial or bifacial",
  },
  {
    category: "Solar plates",
    item: "Canadian TOPCon",
    rate: "Rs. 42-43 / watt",
    note: "585W to 710W options",
  },
  {
    category: "Inverters",
    item: "Knox 8kW hybrid",
    rate: "Rs. 322K-355K",
    note: "Model and dealer dependent",
  },
  {
    category: "Inverters",
    item: "GoodWe 5kW-10kW hybrid",
    rate: "Rs. 180K-513K",
    note: "Hybrid, IP-rated options",
  },
  {
    category: "Batteries",
    item: "Osaka HT tubular",
    rate: "Rs. 41,890-69,030",
    note: "185Ah to 280Ah range",
  },
  {
    category: "Battery water",
    item: "Distilled water",
    rate: "Rs. 50-140 / litre",
    note: "Use only distilled or demineralized water",
  },
]

export const packages = [
  {
    name: "3kW Home Saver",
    price: "Rs. 280K-555K",
    subtitle: "For 250-400 units per month",
    details: ["6 panels", "3kW inverter", "1-2 batteries optional", "Basic net-metering path"],
    savings: "Est. Rs. 8K-12K monthly saving",
  },
  {
    name: "5kW Family Load",
    price: "Rs. 550K-1.3M",
    subtitle: "For average homes with one AC",
    details: ["8-10 panels", "5kW hybrid or on-grid", "Lithium-ready wiring", "Protection DB included"],
    savings: "Est. Rs. 12K-22K monthly saving",
  },
  {
    name: "8kW AC + Meter",
    price: "Rs. 800K-1.55M",
    subtitle: "For larger homes and shops",
    details: ["13-16 panels", "8kW hybrid inverter", "Earthing and SPD", "Green meter ready"],
    savings: "Est. Rs. 22K-40K monthly saving",
  },
  {
    name: "10kW+ Commercial",
    price: "Site quote",
    subtitle: "For offices, farms, plazas, and factories",
    details: ["Custom panel count", "Three-phase options", "Monitoring dashboard", "Maintenance plan"],
    savings: "ROI designed from load sheet",
  },
]

export const installationSteps = [
  {
    title: "Load Survey",
    text: "Bills, appliances, AC tonnage, pump load, and load-shedding hours are checked before any package is quoted.",
  },
  {
    title: "System Design",
    text: "Panel capacity, inverter size, battery bank, structure type, cable route, and protections are mapped.",
  },
  {
    title: "Rooftop Installation",
    text: "Galvanized or aluminum structure, safe panel tilt, cable dressing, DC protection, and earthing are installed.",
  },
  {
    title: "Inverter and Battery Room",
    text: "Hybrid/on-grid inverter, battery rack, breakers, SPDs, and monitoring are commissioned with clean labeling.",
  },
  {
    title: "Net Metering Support",
    text: "Documentation, testing, export setup, and green meter coordination are handled where the client chooses it.",
  },
  {
    title: "After Sales",
    text: "Seasonal washing, performance check, battery water guidance, and warranty paperwork stay visible to the client.",
  },
]

export const brandGroups = [
  {
    title: "Solar Plates",
    brands: ["Longi", "Jinko", "Trina", "Canadian Solar", "JA Solar", "Risen", "Astronergy"],
  },
  {
    title: "Inverters",
    brands: ["Knox", "Inverex", "CoreTech", "Huawei", "Sungrow", "GoodWe", "Solis"],
  },
  {
    title: "Batteries",
    brands: ["AGS", "Phoenix", "Osaka", "Exide", "Daewoo", "Lithium LFP"],
  },
]

export const faqs = [
  {
    question: "Should a Pakistani home choose on-grid or hybrid solar?",
    answer:
      "On-grid is usually cheaper and best for bill reduction. Hybrid costs more but keeps important loads running during loadshedding, so it fits homes and shops that cannot tolerate outages.",
  },
  {
    question: "Are solar panel prices final?",
    answer:
      "No. Panel prices move with daily stock, dollar rate, warranty status, grade, city, and pallet or loose quantity. The site shows indicative rates so clients can compare before quote.",
  },
  {
    question: "Do tubular batteries need acid water every month?",
    answer:
      "Flooded and tubular batteries need periodic distilled water checks. The exact interval depends on charging voltage, temperature, usage, and battery type. Never top up with tap water.",
  },
  {
    question: "Can the system be upgraded later?",
    answer:
      "Yes, if the inverter, cable, structure, and DC protections are planned for expansion. The quote should mention spare capacity before installation starts.",
  },
]

export const sourceLinks = [
  {
    label: "Daily solar panel rates",
    href: "https://solarpanelpriceinpakistan.pk/",
  },
  {
    label: "Inverex inverter ranges",
    href: "https://solar-price.pk/inverex-inverter-price-in-pakistan/",
  },
  {
    label: "Solarz inverter overview",
    href: "https://www.solarz.pk/2026/04/solar-inverter-prices-in-pakistan.html?m=1",
  },
  {
    label: "Knox 8kW product pricing",
    href: "https://solarinverters.pk/product/knox-xenon-11000-8kw-hybrid-solar-inverter-price-in-pakistan/",
  },
  {
    label: "Osaka battery prices",
    href: "https://solarpanelrates.net/osaka-battery-price-in-pakistan/",
  },
  {
    label: "Battery water guidance",
    href: "https://pakbestfinds.com/best-battery-in-pakistan-brands-prices-and-buying/",
  },
  {
    label: "3kW system pricing",
    href: "https://paksolar.org/3kw-solar-system-price-in-pakistan-2026/",
  },
  {
    label: "Home solar package ranges",
    href: "https://paksolar.org/solar-system-for-home-2026/",
  },
]
