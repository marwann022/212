const legacy = (filename: string) => `/images/legacy/${filename}.webp`;

export const originalSite = "https://212franchise.com";

export const services = [
  {
    title: "Build markets",
    intro: "We secure franchises from manufacturers, then build and manage an authorized partner network across Saudi Arabia, the UAE, Egypt, and North Africa.",
    points: [
      "Negotiate and establish the franchise territory",
      "Qualify and appoint authorized franchise partners",
      "Provide technical training and product certification support",
      "Manage KPIs and distributor performance",
      "Support marketing, exhibitions, and technical seminars",
      "Grow the network as sales develop",
    ],
    image: legacy("Gemini_Generated_Image_p8o8e9p8o8e9p8o8"),
  },
  {
    title: "Build brands",
    intro: "We take a product from unknown to recognized through positioning, distribution, bilingual communication, and a working sales pipeline.",
    points: [
      "Define market positioning and a clear point of difference",
      "Identify and qualify distributors",
      "Create Arabic and English brand materials, catalogues, and digital presence",
      "Structure pricing, payment terms, and margins",
      "Develop sales with developers, contractors, and end clients",
      "Track performance and growth until the brand is established",
    ],
    image: legacy("Gemini_Generated_Image_57n8gu57n8gu57n8"),
  },
  {
    title: "Make ideas real",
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
    image: legacy("Gemini_Generated_Image_6ru9uz6ru9uz6ru9"),
  },
];

export const values = [
  { title: "Bold", description: "We challenge convention and take on what others say cannot be done." },
  { title: "Passionate", description: "We take pride in the quality of each market, brand, and idea we help build." },
  { title: "Together", description: "We grow with manufacturers, product owners, and entrepreneurs as long-term partners." },
];

export const reasons = [
  { title: "25+ years of market experience", description: "Our founder brings more than 25 years in building materials, construction products, and business development across Egypt, Saudi Arabia, and the UAE." },
  { title: "A six-phase method", description: "Discover, Evaluate, Position, Connect, Launch, Grow: a plan, a timeline, and measurable deliverables for each engagement." },
  { title: "International standards", description: "Experience with European manufacturers informs our approach to certification, quality, LC payment structures, and after-sales obligations." },
  { title: "An active project pipeline", description: "Business development creates project enquiries, distributor meetings, and commercial opportunities for partners." },
];

export const testimonials = [
  {
    title: "A Game-Changer for Aspiring Entrepreneurs",
    quote: "212franchise made my journey into entrepreneurship seamless! The website is packed with detailed information about countless franchise opportunities across industries. I loved how easy it was to compare options, read success stories, and even get advice from experts. Thanks to them, I’m now the proud owner of a thriving franchise. Highly recommend this platform to anyone looking to start their own business!",
  },
  {
    title: "Excellent Resource for Franchising Opportunities",
    quote: "I came across 212franchise while researching franchise opportunities, and it’s been a fantastic resource. The platform is user-friendly, with well-categorized listings and in-depth details about each brand. The team’s support is incredible—they even guided me through the initial discussions with the franchisor. If you’re serious about franchising, this is the website you need!",
  },
  {
    title: "Comprehensive and Informative Platform",
    quote: "212Franchise is a one-stop solution for anyone exploring the franchise world. From helping me understand the franchise model to connecting me with the right opportunities, the platform has been invaluable. I only wish some listings included more transparent investment details upfront. Other than that, it’s an excellent tool for budding entrepreneurs.",
  },
];

export type Sector = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  detail: string;
  model: string;
  markets: string;
  trends: { title: string; description: string }[];
  brief: string;
  images: { src: string; alt: string }[];
};

export const sectors: Sector[] = [
  {
    slug: "automation-robotics",
    title: "Automation & Robotics",
    eyebrow: "Engineering to order",
    summary: "Custom production-line automation, warehouse robotics, and construction delivery systems.",
    detail: "Project-based authorization for custom automation and robotics: production-line automation, warehouse robotics, and construction delivery systems. Each engineering-to-order project is evaluated and authorized individually with full technical support.",
    model: "Project-based authorization with technical support",
    markets: "Industrial and construction projects across the Gulf Region and North Africa",
    trends: [
      { title: "AI integration", description: "Robots that learn, adapt, and support decisions." },
      { title: "Collaborative robots", description: "Cobots working alongside people in shared spaces." },
      { title: "Autonomous vehicles", description: "Applications across logistics, vehicles, and drones." },
      { title: "Sustainability", description: "Automation that improves resource use and reduces waste." },
      { title: "Personalized robotics", description: "Solutions engineered around specific industries and needs." },
    ],
    brief: "Share your production-line requirements or the robot application you have in mind. Our engineers can shape a solution and move it toward an intelligent production line.",
    images: [
      { src: legacy("pexels-photo-19233057-scaled"), alt: "Robotic arms operating on a production line" },
      { src: legacy("Robo.7"), alt: "Industrial robotic equipment" },
      { src: legacy("pexels-photo-26804169-scaled"), alt: "Four-legged robot in a public setting" },
      { src: legacy("pexels-photo-27915621-scaled"), alt: "Service robot interacting with a person" },
      { src: legacy("pexels-photo-8294565-scaled"), alt: "Humanoid robot on display" },
      { src: legacy("8Picture8"), alt: "Original 212°F automation and robotics sector artwork" },
    ],
  },
  {
    slug: "solar-energy",
    title: "Solar Energy, Smart Grid & Power Distribution",
    eyebrow: "Energy infrastructure",
    summary: "Solar products, off-grid systems, power distribution equipment, and EV charging for a changing energy market.",
    detail: "Exclusive country-level franchise distribution for solar trackers, smart solar benches, solar bins, floor tiles, power-generating glass, BIPV, and 8–50kW off-grid systems, alongside authorized project representation for MV switchgear, outdoor substations, LV distribution cabinets, solar trees, and EV charging stations. The original offer describes State Grid-certified solutions and a first-mover opportunity in applications not yet established at scale in our markets.",
    model: "Country-level franchise distribution and authorized project representation",
    markets: "Solar farms, industrial zones, and smart-city projects across the region",
    trends: [
      { title: "Building-integrated photovoltaics", description: "Solar generation within roofs and façades." },
      { title: "Floating solar farms", description: "Large-scale panels installed on water." },
      { title: "Advanced storage", description: "Long-life, high-capacity batteries." },
      { title: "Smart solar systems", description: "Connected monitoring and optimization of energy use." },
    ],
    brief: "Share your site plan, energy needs, and operating conditions. Our engineers can help specify a clean-energy solution for the space.",
    images: [
      { src: legacy("pexels-photo-4254172-scaled"), alt: "Solar panels at a utility installation" },
      { src: legacy("istockphoto-2212331081-612x612-1"), alt: "Workers installing solar panels" },
      { src: legacy("istockphoto-2254411341-612x612-1"), alt: "Residential roof with solar panels" },
      { src: legacy("9Picture9"), alt: "Original 212°F solar and smart-grid artwork" },
      { src: legacy("10Picture10"), alt: "Smart city and energy infrastructure artwork" },
      { src: legacy("11Picture11"), alt: "Original 212°F solar energy sector artwork" },
      { src: legacy("Gemini_Generated_Image_5c3h485c3h485c3h-rr66a62dxxlun8igndg0f385c19p0cr8dj5918qas0"), alt: "Solar-energy concept artwork" },
    ],
  },
  {
    slug: "prefabricated-steel-structure-units",
    title: "Prefabricated Steel Structure Units",
    eyebrow: "Rapid construction",
    summary: "Worker camps, modular housing, site offices, and industrial facilities for large projects.",
    detail: "Our exclusive franchise for prefabricated steel units covers worker camps, modular housing, site offices, and industrial facilities. Demand is growing across major projects in Saudi Arabia, the UAE, and Egypt, supported by international manufacturers with proven large-scale delivery capability.",
    model: "Exclusive franchise backed by international manufacturing",
    markets: "Major projects in Saudi Arabia, the UAE, and Egypt",
    trends: [
      { title: "Modular construction", description: "Factory-made components shorten the build process." },
      { title: "Sustainable structures", description: "Recyclable steel and energy-efficient designs." },
      { title: "Rapid project delivery", description: "Less time on site and lower labor demand." },
      { title: "Smart industrial buildings", description: "Automation and IoT built into facilities." },
    ],
    brief: "Send your floor plan, dimensions, style, room count, and project requirements. We can work with designers and manufacturers to develop a prefabricated solution.",
    images: [
      { src: legacy("pexels-photo-29224552-scaled"), alt: "Steel structure construction inside a large facility" },
      { src: legacy("pexels-photo-36003971-scaled"), alt: "Steel fabrication detail" },
      { src: legacy("Gemini_Generated_Image_21dvc421dvc421dv"), alt: "Modular residential unit" },
      { src: legacy("Gemini_Generated_Image_3vbqkw3vbqkw3vbq-1"), alt: "Modern prefabricated home" },
      { src: legacy("Gemini_Generated_Image_rcpbqprcpbqprcpb"), alt: "Modular construction project" },
      { src: legacy("12Picture12"), alt: "Original 212°F prefabricated steel sector artwork" },
      { src: legacy("Gemini_Generated_Image_v20tzdv20tzdv20t"), alt: "Prefabricated steel applications infographic" },
    ],
  },
  {
    slug: "smart-home-device",
    title: "Smart Home Devices",
    eyebrow: "Connected living",
    summary: "Home and building automation for energy management, security, and everyday convenience.",
    detail: "Our exclusive franchise is for advanced smart-home and building-automation systems. 212°F is currently finalizing franchise agreements with leading international manufacturers. Register your interest to hear when the opportunity opens.",
    model: "Franchise agreements in progress",
    markets: "Residential and commercial buildings across regional markets",
    trends: [
      { title: "AI-powered automation", description: "Systems that learn and automate daily routines." },
      { title: "Matter integration", description: "Connected devices working across multiple brands." },
      { title: "Energy management", description: "Monitoring and optimizing power use." },
      { title: "Advanced security", description: "Smart locks, cameras, and remote access." },
    ],
    brief: "Share a floor plan and your requirements for rooms, security, lighting, and energy use. We can help design the system around your space.",
    images: [
      { src: legacy("pexels-photo-16423104-scaled"), alt: "Person using a smart home control panel" },
      { src: legacy("istockphoto-2229982720-612x612-1"), alt: "Resident controlling a connected home" },
      { src: legacy("istockphoto-1310118255-612x612-1"), alt: "Smart home kitchen interface" },
      { src: legacy("istockphoto-1312912134-612x612-1"), alt: "Connected smart house visualization" },
      { src: legacy("istockphoto-2224116080-612x612-1"), alt: "Wall mounted home control device" },
      { src: legacy("14Picture14"), alt: "Original 212°F smart home sector artwork" },
      { src: legacy("Gemini_Generated_Image_2nxvdo2nxvdo2nxv"), alt: "Smart home applications infographic" },
    ],
  },
  {
    slug: "floating-houses-and-marine-architecture",
    title: "Floating Houses & Marine Architecture",
    eyebrow: "Waterfront hospitality",
    summary: "Floating villas, autonomous eco-lodges, houseboats, and marine hospitality structures.",
    detail: "Our exclusive franchise covers floating villas, autonomous eco-lodges, houseboats, and marine hospitality structures. The original opportunity targets the Red Sea Project, NEOM Sindalah, UAE waterfront destinations, and Egypt’s North Coast, with a first-mover opportunity in these markets.",
    model: "Exclusive franchise for marine and waterfront structures",
    markets: "Red Sea, UAE waterfront, and Egypt’s North Coast",
    trends: [
      { title: "Floating communities", description: "Sustainable homes built on water." },
      { title: "Eco-friendly design", description: "Lower-impact construction and greener materials." },
      { title: "Smart marine living", description: "Connected automation and energy management." },
      { title: "Waterfront tourism", description: "Premium floating stays and resort experiences." },
    ],
    brief: "Send the drawings, dimensions, intended use, and requirements for the vessel or floating structure. Specialist engineers can assess a design and fabrication route.",
    images: [
      { src: legacy("pexels-photo-27951598-scaled"), alt: "Marine vessel moored at a waterfront" },
      { src: legacy("Yacht.5"), alt: "Yacht interior" },
      { src: legacy("Gemini_Generated_Image_1ce8bh1ce8bh1ce8"), alt: "Yacht on the water" },
      { src: legacy("Gemini_Generated_Image_cyk33pcyk33pcyk3"), alt: "Marine structure fabrication workshop" },
      { src: legacy("15Picture15"), alt: "Original 212°F floating houses sector artwork" },
      { src: legacy("Gemini_Generated_Image_xcazrmxcazrmxcaz"), alt: "Floating communities concept infographic" },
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

export const homeGallery = [
  { src: legacy("Franchise-Business-men"), alt: "Business leader image from the original 212°F site" },
  { src: legacy("Franchise-Business-people"), alt: "Business team image from the original 212°F site" },
  { src: legacy("1Picture1"), alt: "212°F regional market overview" },
  { src: legacy("2Picture2"), alt: "212°F regional partnership visual" },
  { src: legacy("11.hv-1"), alt: "212°F market sectors overview" },
  { src: legacy("image-from-rawpixel-id-12181112-png"), alt: "Service robot from the original contact page" },
];
