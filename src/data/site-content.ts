import type { ProductImage } from "./media-kind";

const legacy = (filename: string) => `/images/legacy/${filename}.webp`;
const series = (prefix: string, descriptions: string[]) => descriptions.map((alt, index) => ({ src: legacy(`${prefix}.${index + 1}`), alt }));

export const originalSite = "https://212franchise.com";

export const services = [
  {
    id: "build-markets",
    title: "Build markets",
    shortResult: "We define your territory, find local distributors and train them to sell and support your product.",
    intro: "We secure franchises from manufacturers, then build and manage an authorized partner network across Saudi Arabia, the UAE, Egypt, and North Africa.",
    points: [
      "Negotiate and establish the franchise territory",
      "Qualify and appoint authorized franchise partners",
      "Provide technical training and product certification support",
      "Manage KPIs and distributor performance",
      "Support marketing, exhibitions, and technical seminars",
      "Grow the network as sales develop",
    ],
    image: "/images/contact/market-expansion.png",
    imageAlt: "Aerial view illustrating regional territory planning across Egypt, the Gulf, and North Africa",
  },
  {
    id: "build-brands",
    title: "Build brands",
    shortResult: "We help distributors explain your product in Arabic and English, with pricing and sales materials for their market.",
    intro: "We take a product from unknown to recognized through positioning, distribution, bilingual communication, and a working sales pipeline.",
    points: [
      "Define market positioning and a clear point of difference",
      "Identify and qualify distributors",
      "Create Arabic and English brand materials, catalogues, and digital presence",
      "Structure pricing, payment terms, and margins",
      "Develop sales with developers, contractors, and end clients",
      "Track performance and growth until the brand is established",
    ],
    image: "/images/hero/brand-workshop.jpg",
    imageAlt: "Two specialists reviewing product positioning and bilingual brand materials at a table",
  },
  {
    id: "make-ideas-real",
    title: "Make ideas real",
    shortResult: "We check demand and costs, refine the design with a manufacturer and plan the launch.",
    intro: "We work with entrepreneurs and innovators from concept through feasibility, production partnerships, launch, and brand building.",
    points: [
      "Refine the concept into a viable product",
      "Study market size, competition, cost, and commercial viability",
      "Design and specify the product with our manufacturer network",
      "Build a commercial plan for launch and growth",
      "Match the concept with a production partner",
      "Introduce the product to buyers in the right markets",
      "Build the brand after launch",
    ],
    image: legacy("Robo.4"),
    imageAlt: "Engineer reviewing technical specifications alongside an industrial robotic unit",
  },
];

export const sixPhases = ["Discover", "Evaluate", "Position", "Connect", "Launch", "Grow"] as const;

export const workingCommitments = [
  {
    title: "Partner selection",
    description: "Distributors are vetted for local reach, technical support readiness, and clear commercial KPIs before appointment.",
  },
  {
    title: "Arabic and English sales materials",
    description: "Bilingual catalogues, localized pricing structures, and buyer-ready specifications prepared for Gulf and North African markets.",
  },
  {
    title: "Launch support",
    description: "Structured certification guidance, LC payment terms, and ongoing after-sales coordination from initial brief to active sales.",
  },
];

export const values = [
  { title: "Bold", description: "We challenge convention and take on what others say cannot be done." },
  { title: "Passionate", description: "We take pride in the quality of each market, brand, and idea we help build." },
  { title: "Together", description: "We grow with manufacturers, product owners, and entrepreneurs as long-term partners." },
];

export const reasons = [
  { title: "Regional market insight", description: "Hands-on commercial familiarity across Egypt, Saudi Arabia, and the UAE guides realistic territory planning and pricing." },
  { title: "International standards", description: "Experience with European manufacturers informs our approach to certification, quality, LC payment structures, and after-sales obligations." },
  { title: "An active project pipeline", description: "Ongoing business development connects partners with qualified project enquiries and distributor meetings." },
];

export type ProductSpecGroup = {
  label: string;
  summary?: string;
  items: string[];
};

export type Sector = {
  slug: string;
  title: string;
  shortTitle: string;
  tabLabel: string;
  eyebrow: string;
  summary: string;
  cardSummary: string;
  earlyUseCase: string;
  earlyActionLabel: string;
  overview: string;
  detail: string;
  model: string;
  decisiveFactLabel: string;
  decisiveFact: string;
  markets: string;
  marketsNote: string;
  specGroups: ProductSpecGroup[];
  trends: { title: string; description: string }[];
  brief: string;
  briefPlaceholder: string;
  images: ProductImage[];
};

export const sectors: Sector[] = [
  {
    slug: "automation-robotics",
    title: "Automation & Robotics",
    shortTitle: "Automation & Robotics",
    tabLabel: "Automation",
    eyebrow: "Engineering to order",
    summary: "Custom production-line automation, warehouse robotics, and construction delivery systems.",
    cardSummary: "Custom robotics for factories and warehouses.",
    earlyUseCase: "Production lines, warehouses and construction delivery. Each project is assessed individually.",
    earlyActionLabel: "Discuss automation",
    overview: "Custom automation and robotics engineered around site throughput, layout constraints, and operating requirements.",
    detail: "Project-based authorization for custom automation and robotics: production-line automation, warehouse robotics, and construction delivery systems. Each engineering-to-order project is evaluated and authorized individually with full technical support.",
    model: "Project-based authorization with technical support",
    decisiveFactLabel: "Assessment",
    decisiveFact: "Every engineering-to-order system is scoped and authorized individually around your facility.",
    markets: "Industrial and construction projects across the Gulf Region and North Africa",
    marketsNote: "Target markets — applications are scoped per project enquiry.",
    specGroups: [
      {
        label: "Core applications",
        items: [
          "Production-line automation and robotic assembly cells",
          "Warehouse material handling and autonomous transport",
          "Construction delivery and specialized site robotics",
          "Collaborative robots (cobots) engineered for shared workspaces",
        ],
      },
      {
        label: "Commercial & technical workflow",
        items: [
          "Individual feasibility and technical specification review",
          "Direct coordination with international robotics manufacturers",
          "Commissioning guidance and ongoing technical support",
        ],
      },
    ],
    trends: [
      { title: "AI integration", description: "Robots that learn, adapt, and support decisions." },
      { title: "Collaborative robots", description: "Cobots working alongside people in shared spaces." },
      { title: "Autonomous vehicles", description: "Applications across logistics, vehicles, and drones." },
      { title: "Sustainability", description: "Automation that improves resource use and reduces waste." },
      { title: "Personalized robotics", description: "Solutions engineered around specific industries and needs." },
    ],
    brief: "Share your production-line requirements or the robot application you have in mind. Our engineers can shape a solution and move it toward an intelligent production line.",
    briefPlaceholder: "Share your production line, warehouse layout, throughput goals, or target robotics application…",
    images: [
      { src: legacy("pexels-photo-19233057-scaled"), alt: "Robotic arms operating on a production line" },
      { src: legacy("Robo.7"), alt: "Industrial robotic equipment" },
      { src: legacy("pexels-photo-26804169-scaled"), alt: "Four-legged robot in a public setting" },
      { src: legacy("pexels-photo-27915621-scaled"), alt: "Service robot interacting with a person" },
      { src: legacy("pexels-photo-8294565-scaled"), alt: "Humanoid robot on display" },
      { src: legacy("pexels-photo-36522032-scaled"), alt: "Robotic arm at a technology exhibition" },
      { src: legacy("8Picture8"), alt: "Original 212°F automation and robotics sector artwork" },
      { src: legacy("Robotics"), alt: "Autonomous delivery robots outside a building" },
      ...series("Robo", [
        "Autonomous service robots in an exhibition hall",
        "Robot with a connected industrial interface",
        "Technician operating an industrial robot",
        "Engineer working with a robotic production system",
        "Diagram of a robotic production line",
        "Robotic process automation diagram",
      ]),
    ],
  },
  {
    slug: "solar-energy",
    title: "Solar Energy, Smart Grid & Power Distribution",
    shortTitle: "Solar & Power",
    tabLabel: "Energy",
    eyebrow: "Energy infrastructure",
    summary: "Solar products, off-grid systems, power distribution equipment, and EV charging for a changing energy market.",
    cardSummary: "Off-grid solar systems from 8 to 50 kW.",
    earlyUseCase: "Solar generation, grid equipment and EV charging. Off-grid systems range from 8 to 50 kW.",
    earlyActionLabel: "Discuss a solar project",
    overview: "Solar generation, grid distribution equipment, and EV charging for commercial sites, industrial zones, and developments across the Gulf and North Africa.",
    detail: "Country-level franchise distribution for solar trackers, smart solar benches, solar bins, floor tiles, power-generating glass, BIPV, and 8–50 kW off-grid systems, alongside authorized project representation for MV switchgear, outdoor substations, LV distribution cabinets, solar trees, and EV charging stations.",
    model: "Country-level franchise distribution for solar products; authorized project representation for grid distribution and EV charging.",
    decisiveFactLabel: "Off-grid capacity",
    decisiveFact: "Off-grid solar systems range from 8 to 50 kW; grid switchgear and EV charging are scoped per project.",
    markets: "Target markets: solar farms, industrial zones, and smart-city developments across the region (prospective opportunities, not completed installations).",
    marketsNote: "",
    specGroups: [
      {
        label: "Generation",
        summary: "Off-grid solar systems (8–50 kW), trackers, BIPV, and architectural solar products.",
        items: [
          "Off-grid solar systems (8–50 kW)",
          "Solar trackers and building-integrated photovoltaics (BIPV)",
          "Power-generating glass, solar floor tiles, smart solar benches, and solar bins",
        ],
      },
      {
        label: "Distribution",
        summary: "MV switchgear, outdoor substations, and LV distribution cabinets for project supply.",
        items: [
          "Medium-voltage (MV) switchgear",
          "Outdoor substations and low-voltage (LV) distribution cabinets",
          "Power distribution equipment for grid and commercial projects",
        ],
      },
      {
        label: "Charging",
        summary: "Commercial EV charging stations and integrated solar charging trees.",
        items: [
          "EV charging stations for commercial and public developments",
          "Solar trees combining clean generation with public charging",
        ],
      },
    ],
    trends: [
      { title: "Building-integrated photovoltaics", description: "Solar generation within roofs and façades." },
      { title: "Floating solar farms", description: "Large-scale panels installed on water." },
      { title: "Advanced storage", description: "Long-life, high-capacity batteries." },
      { title: "Smart solar systems", description: "Connected monitoring and optimization of energy use." },
    ],
    brief: "Share your site plan, energy needs, and operating conditions. Our engineers can help specify a clean-energy solution for the space.",
    briefPlaceholder: "Share your site location, power needs (e.g. 8–50 kW off-grid, distribution, or EV charging), and timeline…",
    images: [
      { src: legacy("pexels-photo-4254172-scaled"), alt: "Solar panels at a utility installation" },
      { src: legacy("istockphoto-2212331081-612x612-1"), alt: "Workers installing solar panels" },
      { src: legacy("istockphoto-2254411341-612x612-1"), alt: "Residential roof with solar panels" },
      { src: legacy("9Picture9"), alt: "Original 212°F solar and smart-grid artwork" },
      { src: legacy("10Picture10"), alt: "Smart city and energy infrastructure artwork" },
      { src: legacy("11Picture11"), alt: "Original 212°F solar energy sector artwork" },
      { src: legacy("Gemini_Generated_Image_5c3h485c3h485c3h-rr66a62dxxlun8igndg0f385c19p0cr8dj5918qas0"), alt: "Solar-energy concept artwork" },
      { src: legacy("Solar"), alt: "Large solar panel installation" },
      { src: legacy("Gemini_Generated_Image_9nvatw9nvatw9nva"), alt: "Solar farm and power distribution concept illustration" },
      ...series("Solar", [
        "Solar power inverter",
        "Diagram showing power from rooftop solar panels",
        "House supplied by rooftop solar panels",
        "Solar cell operating principles diagram",
        "Diagram showing how solar power reaches home devices",
        "Solar cell construction diagram",
      ]),
    ],
  },
  {
    slug: "prefabricated-steel-structure-units",
    title: "Prefabricated Steel Structure Units",
    shortTitle: "Modular Steel Units",
    tabLabel: "Steel",
    eyebrow: "Rapid construction",
    summary: "Worker camps, modular housing, site offices, and industrial facilities for large projects.",
    cardSummary: "Modular housing, site offices and industrial units.",
    earlyUseCase: "Factory-built housing, site offices and industrial units.",
    earlyActionLabel: "Discuss a steel project",
    overview: "Factory-built steel structures engineered for rapid site assembly across housing, site offices, worker camps, and industrial facilities.",
    detail: "Our exclusive franchise for prefabricated steel units covers worker camps, modular housing, site offices, and industrial facilities across major developments in Saudi Arabia, the UAE, and Egypt, supported by international manufacturers with large-scale delivery capability.",
    model: "Exclusive franchise backed by international manufacturing",
    decisiveFactLabel: "Build method",
    decisiveFact: "Factory-fabricated steel modules shorten on-site construction time and reduce site labor demand.",
    markets: "Major projects in Saudi Arabia, the UAE, and Egypt",
    marketsNote: "Target markets — regional demand areas for franchise distribution and project supply.",
    specGroups: [
      {
        label: "Unit types",
        items: [
          "Modular residential housing and prefabricated villas",
          "Workforce accommodation camps and site offices",
          "Industrial halls and commercial steel facilities",
        ],
      },
      {
        label: "Engineering advantages",
        items: [
          "Controlled factory fabrication for consistent structural quality",
          "Recyclable steel frames and energy-efficient envelope options",
          "Faster on-site assembly compared with conventional builds",
        ],
      },
    ],
    trends: [
      { title: "Modular construction", description: "Factory-made components shorten the build process." },
      { title: "Sustainable structures", description: "Recyclable steel and energy-efficient designs." },
      { title: "Rapid project delivery", description: "Less time on site and lower labor demand." },
      { title: "Smart industrial buildings", description: "Automation and IoT built into facilities." },
    ],
    brief: "Send your floor plan, dimensions, style, room count, and project requirements. We can work with designers and manufacturers to develop a prefabricated solution.",
    briefPlaceholder: "Share unit type (housing, site offices, camps, or industrial), approximate dimensions, and target country…",
    images: [
      { src: legacy("pexels-photo-29224552-scaled"), alt: "Steel structure construction inside a large facility" },
      { src: legacy("pexels-photo-36003971-scaled"), alt: "Steel fabrication detail" },
      { src: legacy("Gemini_Generated_Image_21dvc421dvc421dv"), alt: "Modular residential unit" },
      { src: legacy("Gemini_Generated_Image_3vbqkw3vbqkw3vbq-1"), alt: "Modern prefabricated home" },
      { src: legacy("Gemini_Generated_Image_rcpbqprcpbqprcpb"), alt: "Modular construction project" },
      { src: legacy("12Picture12"), alt: "Original 212°F prefabricated steel sector artwork" },
      { src: legacy("13Picture13"), alt: "Modular cabin surrounded by trees" },
      { src: legacy("Gemini_Generated_Image_v20tzdv20tzdv20t"), alt: "Prefabricated steel applications infographic" },
      { src: legacy("Pre-fabricated-villa"), alt: "Prefabricated villa beside a waterfront" },
      ...series("Villa", [
        "Finished modular villa",
        "Layered construction of a prefabricated villa",
        "Modern prefabricated house at dusk",
        "Diagram of steel material advantages",
        "Steel frame model for a prefabricated building",
        "Prefabricated material selection illustration",
        "Steel structure layout for a large building",
      ]),
    ],
  },
  {
    slug: "smart-home-device",
    title: "Smart Home Devices",
    shortTitle: "Smart Home Devices",
    tabLabel: "Smart Home",
    eyebrow: "Connected living",
    summary: "Home and building automation for energy management, security, and everyday convenience.",
    cardSummary: "Franchise agreements are in progress.",
    earlyUseCase: "Lighting, energy and security controls. Franchise agreements are in progress.",
    earlyActionLabel: "Register interest",
    overview: "Smart-home and building-automation systems covering lighting, energy management, and security.",
    detail: "Our upcoming franchise covers advanced smart-home and building-automation systems. Franchise agreements are in progress. Tell us where you’d like to offer smart home systems.",
    model: "Franchise agreements are in progress",
    decisiveFactLabel: "Commercial status",
    decisiveFact: "Franchise agreements are in progress. Tell us where you’d like to offer smart home systems.",
    markets: "Target markets: residential and commercial buildings across regional markets (pending completion of franchise agreements).",
    marketsNote: "",
    specGroups: [
      {
        label: "Planned control domains",
        items: [
          "Connected lighting scenes and automated schedules",
          "Home and building energy monitoring and optimization",
          "Smart locks, cameras, and remote security access",
          "Cross-brand Matter-compatible device ecosystems",
        ],
      },
    ],
    trends: [
      { title: "AI-powered automation", description: "Systems that learn and automate daily routines." },
      { title: "Matter integration", description: "Connected devices working across multiple brands." },
      { title: "Energy management", description: "Monitoring and optimizing power use." },
      { title: "Advanced security", description: "Smart locks, cameras, and remote access." },
    ],
    brief: "Franchise agreements are in progress. Tell us where you’d like to offer smart home systems.",
    briefPlaceholder: "Tell us your country, distribution or project interest, and whether you are looking for residential or commercial systems…",
    images: [
      { src: legacy("pexels-photo-16423104-scaled"), alt: "Person using a smart home control panel" },
      { src: legacy("istockphoto-2229982720-612x612-1"), alt: "Resident controlling a connected home" },
      { src: legacy("istockphoto-1310118255-612x612-1"), alt: "Smart home kitchen interface" },
      { src: legacy("istockphoto-1312912134-612x612-1"), alt: "Connected smart house visualization" },
      { src: legacy("istockphoto-2224116080-612x612-1"), alt: "Wall mounted home control device" },
      { src: legacy("istockphoto-2233360710-612x612-1"), alt: "Smart home control on a mobile device" },
      { src: legacy("14Picture14"), alt: "Original 212°F smart home sector artwork" },
      { src: legacy("Gemini_Generated_Image_2nxvdo2nxvdo2nxv"), alt: "Smart home applications infographic" },
      { src: legacy("Gemini_Generated_Image_42vr0i42vr0i42vr"), alt: "Connected home control wall concept" },
      { src: legacy("Gemini_Generated_Image_7394al7394al7394"), alt: "Smart home and building automation concept" },
      { src: legacy("Gemini_Generated_Image_fipp7kfipp7kfipp"), alt: "Connected living room concept" },
      { src: legacy("Gemini_Generated_Image_h0wdgdh0wdgdh0wd"), alt: "Connected villa concept" },
      { src: legacy("Gemini_Generated_Image_muk9ntmuk9ntmuk9"), alt: "Smart home interior concept" },
    ],
  },
  {
    slug: "floating-houses-and-marine-architecture",
    title: "Floating Houses & Marine Architecture",
    shortTitle: "Floating Homes",
    tabLabel: "Marine",
    eyebrow: "Waterfront hospitality",
    summary: "Floating villas, autonomous eco-lodges, houseboats, and marine hospitality structures.",
    cardSummary: "Floating villas, lodges and houseboats.",
    earlyUseCase: "Floating villas, eco-lodges and houseboats for waterfront hospitality.",
    earlyActionLabel: "Discuss a marine project",
    overview: "Exclusive franchise for floating villas, autonomous eco-lodges, houseboats, and waterfront hospitality structures.",
    detail: "Our exclusive franchise covers floating villas, autonomous eco-lodges, houseboats, and marine hospitality structures for waterfront destinations across the Red Sea, the UAE, and Egypt’s North Coast.",
    model: "Exclusive franchise for marine and waterfront structures",
    decisiveFactLabel: "Target focus",
    decisiveFact: "Designed for hospitality operators and waterfront developers seeking low-impact floating stays.",
    markets: "Red Sea, UAE waterfront destinations, and Egypt’s North Coast",
    marketsNote: "Target markets — prospective regional destinations, not completed installations.",
    specGroups: [
      {
        label: "Structure categories",
        items: [
          "Floating villas and waterfront resort suites",
          "Autonomous eco-lodges with integrated utilities",
          "Houseboats and custom marine hospitality structures",
        ],
      },
      {
        label: "Project evaluation inputs",
        items: [
          "Site mooring conditions, dimensions, and intended guest capacity",
          "Design drawings and specialist marine fabrication assessment",
        ],
      },
    ],
    trends: [
      { title: "Floating communities", description: "Sustainable homes built on water." },
      { title: "Eco-friendly design", description: "Lower-impact construction and greener materials." },
      { title: "Smart marine living", description: "Connected automation and energy management." },
      { title: "Waterfront tourism", description: "Premium floating stays and resort experiences." },
    ],
    brief: "Send the drawings, dimensions, intended use, and requirements for the vessel or floating structure. Specialist engineers can assess a design and fabrication route.",
    briefPlaceholder: "Share the waterfront location, structure type (floating villa, eco-lodge, or houseboat), dimensions, and intended use…",
    images: [
      { src: "/images/sectors/floating-houses.jpg", alt: "Concept visualization of floating waterfront homes", kind: "Concept" },
      { src: legacy("pexels-photo-27951598-scaled"), alt: "Marine vessel moored at a waterfront" },
      { src: legacy("Yacht.5"), alt: "Yacht interior" },
      { src: legacy("istockphoto-184981615-612x612-1"), alt: "Marine vessels being built in a workshop" },
      { src: legacy("Gemini_Generated_Image_1ce8bh1ce8bh1ce8"), alt: "Yacht on the water" },
      { src: legacy("Gemini_Generated_Image_cyk33pcyk33pcyk3"), alt: "Marine structure fabrication workshop" },
      { src: legacy("15Picture15"), alt: "Original 212°F floating houses sector artwork" },
      { src: legacy("Gemini_Generated_Image_xcazrmxcazrmxcaz"), alt: "Floating communities concept infographic" },
      { src: legacy("Yacht"), alt: "Yachts moored beside a waterfront" },
      { src: legacy("Gemini_Generated_Image_bwit2sbwit2sbwit"), alt: "Floating waterfront home concept" },
      ...series("Yacht", [
        "Marine vessel viewed from above",
        "Yacht layout and deck plans",
        "Marine vessel technical drawings",
        "Yacht technical specifications and layout",
        "Yacht deck and waterfront interior",
        "Interior of a modern yacht cabin",
        "Marine hospitality space with waterfront views",
      ]).filter((image) => !image.src.endsWith("Yacht.5.webp")),
    ],
  },
];

export const aboutGallery = [
  { src: legacy("6Picture6"), alt: "Regional partnership visual from the original site" },
  { src: legacy("Gemini_Generated_Image_516ycu516ycu516y"), alt: "International manufacturer and market concept" },
  { src: legacy("Gemini_Generated_Image_57n8gu57n8gu57n8"), alt: "212°F partnerships concept" },
  { src: legacy("Gemini_Generated_Image_6ru9uz6ru9uz6ru9"), alt: "212°F business network concept" },
  { src: legacy("Gemini_Generated_Image_6gqa2z6gqa2z6gqa"), alt: "Business team planning around a table" },
  { src: legacy("eadce47b-eb6b-4f90-8a22-956f73053a7e"), alt: "Business team reviewing a strategy" },
  { src: legacy("Gemini_Generated_Image_322f83322f83322f-rr5ztrgzhu4aiaxijytbry5goqhfha9w2rjjps9zxc"), alt: "Partners signing an agreement" },
  { src: legacy("Gemini_Generated_Image_ahc69iahc69iahc6"), alt: "212°F mission and vision artwork" },
];
