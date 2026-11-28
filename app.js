const SERVICES = [
  {
    id: "tractor-rental",
    name: "Tractor Rental",
    category: "farming",
    categoryLabel: "Farm & Machinery",
    rate: "From ₹600 / hour",
    badge: "Available Today",
    urgent: false,
    description:
      "Experienced operators with 35–55 HP tractors for plowing, rotavator tillage, leveling, and trolley haulage.",
    tags: ["Plowing", "Rotavator", "Trolley Transport"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="7" cy="17" r="3.5" />
      <circle cx="18" cy="18" r="2.2" />
      <path d="M10.5 17H15.8M5 13.5V8.5C5 7.7 5.7 7 6.5 7H11L13.5 11H18.5C19.3 11 20 11.7 20 12.5V16" />
      <path d="M15 7V11" />
    </svg>`
  },
  {
    id: "electrician",
    name: "Electrician",
    category: "home",
    categoryLabel: "Home & Repairs",
    rate: "From ₹250 / visit",
    badge: "24/7 Urgent",
    urgent: true,
    description:
      "Certified rural electricians for submersible pump starters, house wiring, MCB panels, inverter & solar setup.",
    tags: ["Pump Starter", "House Wiring", "Inverter & Solar"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
    </svg>`
  },
  {
    id: "plumber",
    name: "Plumber",
    category: "home",
    categoryLabel: "Home & Repairs",
    rate: "From ₹250 / visit",
    badge: "Same-Day Visit",
    urgent: false,
    description:
      "Reliable plumbing for borewell pipe fitting, overhead tank installation, tap replacement, and leak repairs.",
    tags: ["Borewell Pipes", "Water Tank", "Leak Repair"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>`
  },
  {
    id: "mechanic",
    name: "Mechanic",
    category: "home",
    categoryLabel: "Home & Repairs",
    rate: "From ₹300 / visit",
    badge: "On-Site Repair",
    urgent: true,
    description:
      "Mobile mechanics for tractors, diesel water pumps, two-wheelers, and field breakdown assistance.",
    tags: ["Tractor Engine", "Two-Wheeler", "Diesel Pump"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>`
  },
  {
    id: "water-tanker",
    name: "Water Tanker",
    category: "utilities",
    categoryLabel: "Water & Supply",
    rate: "From ₹800 / trip",
    badge: "Fast Delivery",
    urgent: false,
    description:
      "Clean 3,000L to 10,000L water tankers for drinking water, weddings, construction, and farm irrigation.",
    tags: ["Drinking Water", "5,000L & 10,000L", "Irrigation"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>`
  },
  {
    id: "agricultural-equipment",
    name: "Agricultural Equipment",
    category: "farming",
    categoryLabel: "Farm & Machinery",
    rate: "From ₹450 / hour",
    badge: "Seasonal Ready",
    urgent: false,
    description:
      "Rent modern seed drills, power sprayers, threshers, chaff cutters, and harvesters on hourly or per-acre basis.",
    tags: ["Seed Drill", "Power Sprayer", "Thresher"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22V12" />
      <path d="M12 12C12 7 7 4 3 4c0 5 3 8 9 8z" />
      <path d="M12 14c0-4 5-7 9-7 0 5-3 7-9 7z" />
    </svg>`
  },
  {
    id: "carpenter",
    name: "Carpenter",
    category: "home",
    categoryLabel: "Home & Repairs",
    rate: "From ₹400 / visit",
    badge: "Available Today",
    urgent: false,
    description:
      "Skilled rural carpenters for wooden doors, windows, roof beams, farm cart repairs, and custom furniture.",
    tags: ["Doors & Windows", "Furniture", "Cart Repair"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      <path d="M4 20h16" />
    </svg>`
  },
  {
    id: "mason",
    name: "Mason",
    category: "home",
    categoryLabel: "Home & Repairs",
    rate: "From ₹600 / day",
    badge: "Experienced Crew",
    urgent: false,
    description:
      "Trusted masons (Rajmistri) for house construction, plastering, brick walls, cattle sheds, and boundary walls.",
    tags: ["Brickwork", "Plastering", "Cattle Shed"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="8" height="5" rx="1" />
      <rect x="13" y="4" width="8" height="5" rx="1" />
      <rect x="3" y="11" width="12" height="5" rx="1" />
      <rect x="17" y="11" width="4" height="5" rx="1" />
      <rect x="3" y="18" width="18" height="3" rx="1" />
    </svg>`
  },
  {
    id: "borewell",
    name: "Borewell",
    category: "utilities",
    categoryLabel: "Water & Supply",
    rate: "From ₹120 / ft",
    badge: "Rig Available",
    urgent: false,
    description:
      "Deep borewell drilling rigs, casing pipe installation, flushing, and groundwater point survey for farms & homes.",
    tags: ["Drilling Rig", "Casing Pipe", "Bore Flushing"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 2v14" />
      <path d="M8 12l4 4 4-4" />
      <path d="M4 20h16" />
      <path d="M7 20v-3M17 20v-3" />
    </svg>`
  },
  {
    id: "painter",
    name: "Painter",
    category: "home",
    categoryLabel: "Home & Repairs",
    rate: "From ₹500 / day",
    badge: "Same-Week Slot",
    urgent: false,
    description:
      "Interior & exterior house painting, weather-proof distemper, limewash, and metal gate/grill painting.",
    tags: ["Wall Painting", "Waterproofing", "Gate Polish"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="14" height="6" rx="2" />
      <path d="M17 6h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-7v4" />
      <rect x="10" y="16" width="4" height="6" rx="1" />
    </svg>`
  },
  {
    id: "goods-transport",
    name: "Goods Transport",
    category: "utilities",
    categoryLabel: "Water & Supply",
    rate: "From ₹500 / trip",
    badge: "Fast Pickup",
    urgent: false,
    description:
      "Mini trucks, pickup vans, and tempo loaders for mandi crop delivery, fertilizer bags, and building materials.",
    tags: ["Mandi Delivery", "Pickup Van", "Material Shift"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="1" y="6" width="13" height="10" rx="1" />
      <path d="M14 9h4l3 3v4h-7V9z" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </svg>`
  },
  {
    id: "drone-spray",
    name: "Drone Spray",
    category: "farming",
    categoryLabel: "Farm & Machinery",
    rate: "From ₹450 / acre",
    badge: "Precision Agri",
    urgent: false,
    description:
      "DGCA-trained agri drone operators for fast, uniform pesticide and liquid nano-urea spraying across crops.",
    tags: ["Nano Urea", "Pesticide Spray", "10 min/Acre"],
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="5" cy="6" r="2.5" />
      <circle cx="19" cy="6" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
      <path d="M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    </svg>`
  }
];

const STORAGE_KEYS = {
  users: "villbridge_users",
  currentUser: "villbridge_current_user",
  bookings: "villbridge_bookings",
  providers: "villbridge_providers",
  lang: "villbridge_lang"
};

const DEFAULT_PROVIDERS = [
  { providerId: "GSP-1012", name: "Rambabu Patel", phone: "9826011223", email: "rambabu.patel@villbridge.in", service: "Tractor Rental", experience: "8", area: "Ramgarh & 15 km radius", rate: "₹600/hr", availability: "Full Day (6 AM – 8 PM)", equipment: "45 HP Mahindra Tractor + Rotavator" },
  { providerId: "GSP-1045", name: "Mahendra Singh", phone: "9755123409", email: "mahendra.singh@villbridge.in", service: "Tractor Rental", experience: "5", area: "Sitapur Block", rate: "₹550/hr", availability: "Morning & Afternoon", equipment: "50 HP Swaraj Tractor + Trolley" },
  { providerId: "GSP-1104", name: "Vikram Verma", phone: "9893044556", email: "vikram.verma@villbridge.in", service: "Electrician", experience: "7", area: "Ramgarh & nearby 10 km", rate: "₹250/visit", availability: "24/7 Urgent Calls", equipment: "Submersible Pump Starter & House Wiring" },
  { providerId: "GSP-1128", name: "Anil Kumar", phone: "9617822334", email: "anil.kumar@villbridge.in", service: "Electrician", experience: "4", area: "Kishanpur Panchayat", rate: "₹250/visit", availability: "Full Day (6 AM – 8 PM)", equipment: "Inverter, Solar & MCB Panel Specialist" },
  { providerId: "GSP-1209", name: "Dinesh Sahu", phone: "9425166778", email: "dinesh.sahu@villbridge.in", service: "Plumber", experience: "6", area: "Ramgarh & 12 km radius", rate: "₹250/visit", availability: "Full Day (6 AM – 8 PM)", equipment: "Borewell Pipe Fitting & Overhead Tanks" },
  { providerId: "GSP-1315", name: "Rajesh Mistri", phone: "9827099881", email: "rajesh.mistri@villbridge.in", service: "Mechanic", experience: "10", area: "All Villages in Block", rate: "₹300/visit", availability: "24/7 Urgent Calls", equipment: "Tractor Engine, Diesel Pump & Bike Repair" },
  { providerId: "GSP-1402", name: "Harish Tanker Service", phone: "9752033445", email: "harish.tanker@villbridge.in", service: "Water Tanker", experience: "6", area: "Ramgarh & 20 km radius", rate: "₹800/trip", availability: "Full Day (6 AM – 8 PM)", equipment: "5,000L & 10,000L Clean Water Tankers" },
  { providerId: "GSP-1508", name: "Kisan Agro Rentals", phone: "9893455667", email: "kisan.agro@villbridge.in", service: "Agricultural Equipment", experience: "9", area: "Sitapur & Ramgarh", rate: "₹450/hr", availability: "Full Day (6 AM – 8 PM)", equipment: "Seed Drill, Power Sprayer & Thresher" },
  { providerId: "GSP-1601", name: "Mohan Vishwakarma", phone: "9826177889", email: "mohan.carpenter@villbridge.in", service: "Carpenter", experience: "11", area: "Ramgarh & 15 km radius", rate: "₹400/visit", availability: "Full Day (6 AM – 8 PM)", equipment: "Wooden Doors, Windows & Farm Cart Repair" },
  { providerId: "GSP-1704", name: "Balram Rajmistri", phone: "9755488990", email: "balram.mason@villbridge.in", service: "Mason", experience: "12", area: "Sitapur & Ramgarh", rate: "₹600/day", availability: "Full Day (6 AM – 8 PM)", equipment: "House Construction, Plaster & Shed Work" },
  { providerId: "GSP-1803", name: "Ganga Borewells", phone: "9893711220", email: "ganga.borewells@villbridge.in", service: "Borewell", experience: "10", area: "All Blocks (35 km radius)", rate: "₹120/ft", availability: "Full Day (6 AM – 8 PM)", equipment: "Hydraulic Borewell Rig & Flushing Unit" },
  { providerId: "GSP-1906", name: "Sandeep Painters", phone: "9617244551", email: "sandeep.painters@villbridge.in", service: "Painter", experience: "6", area: "Ramgarh & nearby villages", rate: "₹500/day", availability: "Full Day (6 AM – 8 PM)", equipment: "Interior, Exterior & Waterproof Coating" },
  { providerId: "GSP-2011", name: "Raju Pickup Transport", phone: "9425899001", email: "raju.transport@villbridge.in", service: "Goods Transport", experience: "7", area: "Mandi & Block Routes", rate: "₹500/trip", availability: "24/7 Urgent Calls", equipment: "Bolero Pickup & Mini Loader (1.5 Ton)" },
  { providerId: "GSP-2105", name: "SkyKisan Drone Services", phone: "9827566770", email: "skykisan.drone@villbridge.in", service: "Drone Spray", experience: "3", area: "Ramgarh & Sitapur Farms", rate: "₹450/acre", availability: "Morning & Afternoon", equipment: "10L Agri Spray Drone + DGCA Pilot" }
];

const TRANSLATIONS = {
  en: {
    navServices: "Services",
    navHow: "How It Works",
    navWhy: "Why Us",
    heroBadge: "Serving 120+ Villages & Gram Panchayats",
    heroTitle: "Trusted Rural Services, Right at Your Doorstep",
    heroSubtitle: "Book verified tractor rentals, farm equipment, electricians, plumbers, mechanics, and water tankers with transparent local rates and fast dispatch.",
    searchPlaceholder: "Search tractor, electrician, water tanker...",
    findServiceBtn: "Find Service",
    servicesEyebrow: "Our Services",
    servicesTitle: "Everything Your Farm & Home Needs",
    filterAll: "All Services",
    filterFarming: "Farm & Machinery",
    filterHome: "Home & Repairs",
    filterUtilities: "Water & Supply",
    howEyebrow: "Simple Process",
    howTitle: "Book in 3 Easy Steps",
    howSub: "No complicated apps. Request online in 30 seconds or call our toll-free village helpline.",
    whyEyebrow: "Why VillBridge",
    whyTitle: "Built for Rural Reliability",
    bookNow: "Book Now",
    startingRate: "Starting Rate",
    services: {
      "tractor-rental": { name: "Tractor Rental", badge: "Available Today", desc: "Experienced operators with 35–55 HP tractors for plowing, rotavator tillage, leveling, and trolley haulage." },
      "electrician": { name: "Electrician", badge: "24/7 Urgent", desc: "Certified rural electricians for submersible pump starters, house wiring, MCB panels, inverter & solar setup." },
      "plumber": { name: "Plumber", badge: "Same-Day Visit", desc: "Reliable plumbing for borewell pipe fitting, overhead tank installation, tap replacement, and leak repairs." },
      "mechanic": { name: "Mechanic", badge: "On-Site Repair", desc: "Mobile mechanics for tractors, diesel water pumps, two-wheelers, and field breakdown assistance." },
      "water-tanker": { name: "Water Tanker", badge: "Fast Delivery", desc: "Clean 3,000L to 10,000L water tankers for drinking water, weddings, construction, and farm irrigation." },
      "agricultural-equipment": { name: "Agricultural Equipment", badge: "Seasonal Ready", desc: "Rent modern seed drills, power sprayers, threshers, chaff cutters, and harvesters on hourly or per-acre basis." },
      "carpenter": { name: "Carpenter", badge: "Available Today", desc: "Skilled rural carpenters for wooden doors, windows, roof beams, farm cart repairs, and custom furniture." },
      "mason": { name: "Mason", badge: "Experienced Crew", desc: "Trusted masons (Rajmistri) for house construction, plastering, brick walls, cattle sheds, and boundary walls." },
      "borewell": { name: "Borewell", badge: "Rig Available", desc: "Deep borewell drilling rigs, casing pipe installation, flushing, and groundwater point survey for farms & homes." },
      "painter": { name: "Painter", badge: "Same-Week Slot", desc: "Interior & exterior house painting, weather-proof distemper, limewash, and metal gate/grill painting." },
      "goods-transport": { name: "Goods Transport", badge: "Fast Pickup", desc: "Mini trucks, pickup vans, and tempo loaders for mandi crop delivery, fertilizer bags, and building materials." },
      "drone-spray": { name: "Drone Spray", badge: "Precision Agri", desc: "DGCA-trained agri drone operators for fast, uniform pesticide and liquid nano-urea spraying across crops." }
    }
  },
  hi: {
    navServices: "सेवाएं",
    navHow: "कैसे काम करता है",
    navWhy: "हमें क्यों चुनें",
    heroBadge: "120+ गांवों और ग्राम पंचायतों में सेवा",
    heroTitle: "विश्वसनीय ग्रामीण सेवाएं, सीधे आपके द्वार पर",
    heroSubtitle: "पारदर्शी स्थानीय दरों और तेज़ सेवा के साथ ट्रैक्टर, कृषि उपकरण, इलेक्ट्रीशियन, प्लंबर, मैकेनिक और पानी का टैंकर बुक करें।",
    searchPlaceholder: "ट्रैक्टर, इलेक्ट्रीशियन, पानी टैंकर खोजें...",
    findServiceBtn: "सेवा खोजें",
    servicesEyebrow: "हमारी सेवाएं",
    servicesTitle: "आपके खेत और घर की हर ज़रूरत",
    filterAll: "सभी सेवाएं",
    filterFarming: "खेती और मशीनरी",
    filterHome: "घर और मरम्मत",
    filterUtilities: "पानी और आपूर्ति",
    howEyebrow: "आसान प्रक्रिया",
    howTitle: "3 आसान चरणों में बुक करें",
    howSub: "कोई जटिल ऐप नहीं। 30 सेकंड में ऑनलाइन अनुरोध करें या हमारी टोल-फ्री हेल्पलाइन पर कॉल करें।",
    whyEyebrow: "विलब्रिज क्यों",
    whyTitle: "ग्रामीण भरोसे के लिए निर्मित",
    bookNow: "अभी बुक करें",
    startingRate: "शुरुआती दर",
    services: {
      "tractor-rental": { name: "ट्रैक्टर किराया", badge: "आज उपलब्ध", desc: "जुताई, रोटावेटर, समतलीकरण और ट्रॉली ढुलाई के लिए अनुभवी चालकों के साथ 35–55 HP ट्रैक्टर।" },
      "electrician": { name: "इलेक्ट्रीशियन", badge: "24/7 आपातकालीन", desc: "सबमर्सिबल पंप स्टार्टर, घर की वायरिंग, एमसीबी और सोलर सेटअप के लिए प्रमाणित इलेक्ट्रीशियन।" },
      "plumber": { name: "प्लंबर", badge: "उसी दिन सेवा", desc: "बोरवेल पाइप फिटिंग, पानी की टंकी, नल बदलने और लीकेज मरम्मत के लिए विश्वसनीय प्लंबर।" },
      "mechanic": { name: "मैकेनिक", badge: "खेत पर मरम्मत", desc: "ट्रैक्टर, डीजल पंप, दोपहिया वाहन और खेत में खराबी के लिए मोबाइल मैकेनिक।" },
      "water-tanker": { name: "पानी का टैंकर", badge: "तेज़ डिलीवरी", desc: "पीने के पानी, शादी, निर्माण और सिंचाई के लिए 3,000L से 10,000L साफ पानी के टैंकर।" },
      "agricultural-equipment": { name: "कृषि उपकरण", badge: "सीज़न के लिए तैयार", desc: "सीड ड्रिल, पावर स्प्रेयर, थ्रेशर और हार्वेस्टर घंटे या एकड़ के हिसाब से किराए पर लें।" },
      "carpenter": { name: "बढ़ई (कारपेंटर)", badge: "आज उपलब्ध", desc: "लकड़ी के दरवाजे, खिड़कियां, छत की बल्ली, बैलगाड़ी और फर्नीचर मरम्मत के लिए कुशल बढ़ई।" },
      "mason": { name: "राजमिस्त्री", badge: "अनुभवी टीम", desc: "घर निर्माण, प्लास्टर, ईंट की दीवार और पशु शेड के लिए भरोसेमंद राजमिस्त्री।" },
      "borewell": { name: "बोरवेल", badge: "रिग उपलब्ध", desc: "खेत और घर के लिए गहरी बोरवेल ड्रिलिंग, केसिंग पाइप और बोर फ्लशिंग सेवा।" },
      "painter": { name: "पेंटर", badge: "इस सप्ताह उपलब्ध", desc: "घर के अंदर-बाहर की रंगाई, वॉटरप्रूफ पेंट, पुट्टी और लोहे के गेट की पेंटिंग।" },
      "goods-transport": { name: "माल परिवहन", badge: "तेज़ पिकअप", desc: "मंडी फसल पहुंचाने, खाद और निर्माण सामग्री के लिए पिकअप वैन और मिनी ट्रक।" },
      "drone-spray": { name: "ड्रोन स्प्रे", badge: "सटीक खेती", desc: "फसलों पर तेज़ और एकसमान कीटनाशक व नैनो-यूरिया छिड़काव के लिए कृषि ड्रोन सेवा।" }
    }
  },
  te: {
    navServices: "సేవలు",
    navHow: "ఎలా పనిచేస్తుంది",
    navWhy: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి",
    heroBadge: "120+ గ్రామాలు & గ్రామ పంచాయతీలలో సేవ",
    heroTitle: "నమ్మకమైన గ్రామీణ సేవలు, మీ ఇంటి వద్దకే",
    heroSubtitle: "ట్రాక్టర్ అద్దె, వ్యవసాయ పరికరాలు, ఎలక్ట్రీషియన్, ప్లంబర్, మెకానిక్ మరియు వాటర్ ట్యాంకర్లను సులభంగా బుక్ చేసుకోండి.",
    searchPlaceholder: "ట్రాక్టర్, ఎలక్ట్రీషియన్, వాటర్ ట్యాంకర్ వెతకండి...",
    findServiceBtn: "సేవను వెతకండి",
    servicesEyebrow: "మా సేవలు",
    servicesTitle: "మీ పొలం & ఇంటికి కావలసినవన్నీ",
    filterAll: "అన్ని సేవలు",
    filterFarming: "వ్యవసాయం & యంత్రాలు",
    filterHome: "ఇల్లు & మరమ్మతులు",
    filterUtilities: "నీరు & సరఫరా",
    howEyebrow: "సులభమైన ప్రక్రియ",
    howTitle: "3 సులభ దశల్లో బుక్ చేయండి",
    howSub: "క్లిష్టమైన యాప్‌లు లేవు. 30 సెకన్లలో ఆన్‌లైన్‌లో బుక్ చేయండి లేదా హెల్ప్‌లైన్‌కు కాల్ చేయండి.",
    whyEyebrow: "విల్‌బ్రిడ్జ్ ఎందుకు",
    whyTitle: "గ్రామీణ నమ్మకం కోసం నిర్మించబడింది",
    bookNow: "బుక్ చేయండి",
    startingRate: "ప్రారంభ ధర",
    services: {
      "tractor-rental": { name: "ట్రాక్టర్ అద్దె", badge: "ఈరోజు అందుబాటులో", desc: "దుక్కి, రోటవేటర్ మరియు ట్రాలీ రవాణా కోసం అనుభవజ్ఞులైన డ్రైవర్లతో 35–55 HP ట్రాక్టర్లు." },
      "electrician": { name: "ఎలక్ట్రీషియన్", badge: "24/7 అత్యవసరం", desc: "బోర్ మోటార్ స్టార్టర్లు, ఇంటి వైరింగ్ మరియు సోలార్ పనులకు నిపుణులైన ఎలక్ట్రీషియన్లు." },
      "plumber": { name: "ప్లంబర్", badge: "అదే రోజు సేవ", desc: "బోర్‌వెల్ పైప్ ఫిట్టింగ్, వాటర్ ట్యాంక్ మరియు లీకేజీ మరమ్మతులకు నమ్మకమైన ప్లంబర్లు." },
      "mechanic": { name: "మెకానిక్", badge: "ఆన్-సైట్ రిపేర్", desc: "ట్రాక్టర్లు, డీజిల్ పంపులు మరియు టూ-వీలర్ల మరమ్మతు కోసం మొబైల్ మెకానిక్లు." },
      "water-tanker": { name: "వాటర్ ట్యాంకర్", badge: "వేగవంతమైన డెలివరీ", desc: "తాగునీరు, వేడుకలు మరియు సాగునీటి కోసం 3,000L నుండి 10,000L శుభ్రమైన వాటర్ ట్యాంకర్లు." },
      "agricultural-equipment": { name: "వ్యవసాయ పరికరాలు", badge: "సీజన్‌కు సిద్ధం", desc: "సీడ్ డ్రిల్, పవర్ స్ప్రేయర్, థ్రెషర్ మరియు హార్వెస్టర్లను గంట లేదా ఎకరాకు అద్దెకు తీసుకోండి." },
      "carpenter": { name: "వడ్రంగి (కార్పెంటర్)", badge: "ఈరోజు అందుబాటులో", desc: "చెక్క తలుపులు, కిటికీలు, ఫర్నిచర్ మరియు వ్యవసాయ బండ్ల మరమ్మతులకు నిపుణులైన వడ్రంగులు." },
      "mason": { name: "మేస్త్రి (తాపీ మేస్త్రీ)", badge: "అనుభవజ్ఞుల బృందం", desc: "ఇంటి నిర్మాణం, ప్లాస్టరింగ్, ఇటుక గోడలు మరియు పశువుల షెడ్ల నిర్మాణం." },
      "borewell": { name: "బోర్‌వెల్", badge: "రిగ్ అందుబాటులో", desc: "పొలాలు మరియు ఇళ్ల కోసం లోతైన బోర్‌వెల్ డ్రిల్లింగ్, కేసింగ్ పైప్ మరియు ఫ్లషింగ్ సేవ." },
      "painter": { name: "పెయింటర్", badge: "ఈ వారం స్లాట్", desc: "ఇంటి లోపల మరియు బయట పెయింటింగ్, వాటర్‌ప్రూఫ్ కోటింగ్ మరియు గేట్ పెయింటింగ్." },
      "goods-transport": { name: "సరుకు రవాణా", badge: "వేగవంతమైన పికప్", desc: "మార్కెట్ పంట రవాణా, ఎరువులు మరియు నిర్మాణ సామగ్రి కోసం మినీ ట్రక్కులు & పికప్ వ్యాన్లు." },
      "drone-spray": { name: "డ్రోన్ స్ప్రే", badge: "ఆధునిక వ్యవసాయం", desc: "పంటలపై వేగంగా మరియు సమానంగా పురుగుమందులు, నానో యూరియా పిచికారీ చేసే డ్రోన్ సేవ." }
    }
  },
  or: {
    navServices: "ସେବାଗୁଡ଼ିକ",
    navHow: "କିପରି କାମ କରେ",
    navWhy: "ଆମକୁ କାହିଁକି ବାଛିବେ",
    heroBadge: "୧୨୦+ ଗ୍ରାମ ଏବଂ ଗ୍ରାମ ପଞ୍ଚାୟତରେ ସେବା",
    heroTitle: "ବିଶ୍ୱସ୍ତ ଗ୍ରାମୀଣ ସେବା, ସିଧା ଆପଣଙ୍କ ଦୁଆରେ",
    heroSubtitle: "ଟ୍ରାକ୍ଟର ଭଡ଼ା, କୃଷି ଯନ୍ତ୍ରପାତି, ଇଲେକ୍ଟ୍ରିସିଆନ୍, ପ୍ଲମ୍ବର, ମେକାନିକ୍ ଏବଂ ପାଣି ଟ୍ୟାଙ୍କର ସହଜରେ ବୁକ୍ କରନ୍ତୁ।",
    searchPlaceholder: "ଟ୍ରାକ୍ଟର, ଇଲେକ୍ଟ୍ରିସିଆନ୍, ପାଣି ଟ୍ୟାଙ୍କର ଖୋଜନ୍ତୁ...",
    findServiceBtn: "ସେବା ଖୋଜନ୍ତୁ",
    servicesEyebrow: "ଆମର ସେବା",
    servicesTitle: "ଆପଣଙ୍କ ଚାଷ ଓ ଘରର ସମସ୍ତ ଆବଶ୍ୟକତା",
    filterAll: "ସମସ୍ତ ସେବା",
    filterFarming: "ଚାଷ ଓ ଯନ୍ତ୍ରପାତି",
    filterHome: "ଘର ଓ ମରାମତି",
    filterUtilities: "ଜଳ ଓ ଯୋଗାଣ",
    howEyebrow: "ସହଜ ପ୍ରକ୍ରିୟା",
    howTitle: "୩ଟି ସହଜ ସୋପାନରେ ବୁକ୍ କରନ୍ତୁ",
    howSub: "କୌଣସି ଜଟିଳ ଆପ୍ ନାହିଁ। ୩୦ ସେକେଣ୍ଡରେ ଅନଲାଇନ୍ ବୁକ୍ କରନ୍ତୁ କିମ୍ବା ହେଲ୍ପଲାଇନରେ କଲ୍ କରନ୍ତୁ।",
    whyEyebrow: "କାହିଁକି ଭିଲ୍‌ବ୍ରିଜ୍",
    whyTitle: "ଗ୍ରାମୀଣ ବିଶ୍ୱାସ ପାଇଁ ନିର୍ମିତ",
    bookNow: "ବୁକ୍ କରନ୍ତୁ",
    startingRate: "ଆରମ୍ଭ ମୂଲ୍ୟ",
    services: {
      "tractor-rental": { name: "ଟ୍ରାକ୍ଟର ଭଡ଼ା", badge: "ଆଜି ଉପଲବ୍ଧ", desc: "ହଳ, ରୋଟାଭେଟର ଏବଂ ଟ୍ରଲି ପରିବହନ ପାଇଁ ଅଭିଜ୍ଞ ଚାଳକଙ୍କ ସହ ୩୫–୫୫ HP ଟ୍ରାକ୍ଟର।" },
      "electrician": { name: "ଇଲେକ୍ଟ୍ରିସିଆନ୍", badge: "୨୪/୭ ଜରୁରୀ", desc: "ବୋରୱେଲ୍ ମୋଟର ଷ୍ଟାର୍ଟର, ଘର ୱାୟାରିଂ ଏବଂ ସୋଲାର ସେଟଅପ୍ ପାଇଁ ଦକ୍ଷ ଇଲେକ୍ଟ୍ରିସିଆନ୍।" },
      "plumber": { name: "ପ୍ଲମ୍ବର", badge: "ସେହିଦିନ ସେବା", desc: "ବୋରୱେଲ୍ ପାଇପ୍ ଫିଟିଂ, ପାଣି ଟାଙ୍କି ଏବଂ ଲିକେଜ୍ ମରାମତି ପାଇଁ ବିଶ୍ୱସ୍ତ ପ୍ଲମ୍ବର।" },
      "mechanic": { name: "ମେକାନିକ୍", badge: "ସ୍ଥାନରେ ମରାମତି", desc: "ଟ୍ରାକ୍ଟର, ଡିଜେଲ ପମ୍ପ ଏବଂ ଦୁଇଚକିଆ ଯାନ ମରାମତି ପାଇଁ ମୋବାଇଲ୍ ମେକାନିକ୍।" },
      "water-tanker": { name: "ପାଣି ଟ୍ୟାଙ୍କର", badge: "ଶୀଘ୍ର ଯୋଗାଣ", desc: "ପିଇବା ପାଣି, ଉତ୍ସବ ଏବଂ ଜଳସେଚନ ପାଇଁ ୩,୦୦୦L ରୁ ୧୦,୦୦୦L ସ୍ୱଚ୍ଛ ପାଣି ଟ୍ୟାଙ୍କର।" },
      "agricultural-equipment": { name: "କୃଷି ଯନ୍ତ୍ରପାତି", badge: "ଋତୁ ପାଇଁ ପ୍ରସ୍ତୁତ", desc: "ସିଡ୍ ଡ୍ରିଲ୍, ପାୱାର ସ୍ପ୍ରେୟର, ଥ୍ରେସର ଏବଂ ହାର୍ଭେଷ୍ଟର ଘଣ୍ଟା ବା ଏକର ହିସାବରେ ଭଡ଼ାରେ ନିଅନ୍ତୁ।" },
      "carpenter": { name: "ବଢ଼େଇ (କାର୍ପେଣ୍ଟର)", badge: "ଆଜି ଉପଲବ୍ଧ", desc: "କାଠ କବାଟ, ଝରକା, ଆସବାବପତ୍ର ଏବଂ ଶଗଡ଼ ମରାମତି ପାଇଁ ଦକ୍ଷ ବଢ଼େଇ।" },
      "mason": { name: "ରାଜମିସ୍ତ୍ରୀ", badge: "ଅଭିଜ୍ଞ ଦଳ", desc: "ଘର ତିଆରି, ପ୍ଲାଷ୍ଟର, ଇଟା କାନ୍ଥ ଏବଂ ଗୁହାଳ ନିର୍ମାଣ ପାଇଁ ବିଶ୍ୱସ୍ତ ରାଜମିସ୍ତ୍ରୀ।" },
      "borewell": { name: "ବୋରୱେଲ୍", badge: "ରିଗ୍ ଉପଲବ୍ଧ", desc: "ଚାଷ ଓ ଘର ପାଇଁ ଗଭୀର ବୋରୱେଲ୍ ଖନନ, କେସିଂ ପାଇପ୍ ଏବଂ ଫ୍ଲସିଂ ସେବା।" },
      "painter": { name: "ପେଣ୍ଟର", badge: "ଏହି ସପ୍ତାହରେ", desc: "ଘର ଭିତର ଓ ବାହାର ରଙ୍ଗ, ୱାଟରପ୍ରୁଫ୍ ପେଣ୍ଟ ଏବଂ ଗେଟ୍ ରଙ୍ଗ କାମ।" },
      "goods-transport": { name: "ମାଲ୍ ପରିବହନ", badge: "ଶୀଘ୍ର ପିକଅପ୍", desc: "ମଣ୍ଡି ଫସଲ, ସାର ଏବଂ ନିର୍ମାଣ ସାମଗ୍ରୀ ପରିବହନ ପାଇଁ ମିନି ଟ୍ରକ୍ ଓ ପିକଅପ୍ ଭ୍ୟାନ୍।" },
      "drone-spray": { name: "ଡ୍ରୋନ୍ ସ୍ପ୍ରେ", badge: "ଆଧୁନିକ ଚାଷ", desc: "ଫସଲରେ ଶୀଘ୍ର ଓ ସମାନ ଭାବରେ କୀଟନାଶକ ଏବଂ ନାନୋ-ୟୁରିଆ ସିଞ୍ଚନ ପାଇଁ କୃଷି ଡ୍ରୋନ୍।" }
    }
  },
  bn: {
    navServices: "পরিষেবা",
    navHow: "কিভাবে কাজ করে",
    navWhy: "কেন আমরা",
    heroBadge: "১২০+ গ্রাম ও গ্রাম পঞ্চায়েতে পরিষেবা",
    heroTitle: "বিশ্বস্ত গ্রামীণ পরিষেবা, সরাসরি আপনার দোরগোড়ায়",
    heroSubtitle: "স্বচ্ছ স্থানীয় ভাড়ায় ট্র্যাক্টর, কৃষি যন্ত্রপাতি, ইলেকট্রিশিয়ান, প্লাম্বার, মেকানিক এবং জলের ট্যাঙ্কার বুক করুন।",
    searchPlaceholder: "ট্র্যাক্টর, ইলেকট্রিশিয়ান, জলের ট্যাঙ্কার খুঁজুন...",
    findServiceBtn: "পরিষেবা খুঁজুন",
    servicesEyebrow: "আমাদের পরিষেবা",
    servicesTitle: "আপনার খামার ও বাড়ির সব প্রয়োজন",
    filterAll: "সব পরিষেবা",
    filterFarming: "কৃষি ও যন্ত্রপাতি",
    filterHome: "বাড়ি ও মেরামত",
    filterUtilities: "জল ও সরবরাহ",
    howEyebrow: "সহজ পদ্ধতি",
    howTitle: "৩টি সহজ ধাপে বুক করুন",
    howSub: "কোনো জটিল অ্যাপ নয়। ৩০ সেকেন্ডে অনলাইনে অনুরোধ করুন বা হেল্পলাইনে কল করুন।",
    whyEyebrow: "কেন ভিলব্রিজ",
    whyTitle: "গ্রামীণ নির্ভরতার জন্য নির্মিত",
    bookNow: "বুক করুন",
    startingRate: "শুরুর ভাড়া",
    services: {
      "tractor-rental": { name: "ট্র্যাক্টর ভাড়া", badge: "আজ উপলব্ধ", desc: "চাষ, রোটাভেটর এবং ট্রলি পরিবহনের জন্য দক্ষ চালকসহ ৩৫–৫৫ HP ট্র্যাক্টর।" },
      "electrician": { name: "ইলেকট্রিশিয়ান", badge: "২৪/৭ জরুরি", desc: "সাবমার্সিবল পাম্প স্টার্টার, বাড়ির ওয়্যারিং এবং সোলার সেটআপের জন্য দক্ষ ইলেকট্রিশিয়ান।" },
      "plumber": { name: "প্লাম্বার", badge: "একই দিনে পরিষেবা", desc: "বোরওয়েল পাইপ ফিটিং, জলের ট্যাঙ্ক এবং লিক মেরামতের জন্য বিশ্বস্ত প্লাম্বার।" },
      "mechanic": { name: "মেকানিক", badge: "সাইটে মেরামত", desc: "ট্র্যাক্টর, ডিজেল পাম্প এবং দুই চাকার যান মেরামতের জন্য মোবাইল মেকানিক।" },
      "water-tanker": { name: "জলের ট্যাঙ্কার", badge: "দ্রুত ডেলিভারি", desc: "পানীয় জল, অনুষ্ঠান এবং সেচের জন্য ৩,০০০L থেকে ১০,০০০L পরিষ্কার জলের ট্যাঙ্কার।" },
      "agricultural-equipment": { name: "কৃষি যন্ত্রপাতি", badge: "মরসুমের জন্য প্রস্তুত", desc: "সিড ড্রিল, পাওয়ার স্প্রেয়ার, থ্রেশার ও হারভেস্টার ঘণ্টা বা একর হিসেবে ভাড়া নিন।" },
      "carpenter": { name: "ছুতোর মিস্ত্রি", badge: "আজ উপলব্ধ", desc: "কাঠের দরজা, জানালা, আসবাবপত্র এবং গরুর গাড়ি মেরামতের জন্য দক্ষ ছুতোর মিস্ত্রি।" },
      "mason": { name: "রাজমিস্ত্রি", badge: "অভিজ্ঞ দল", desc: "বাড়ি তৈরি, প্লাস্টার, ইটের দেওয়াল এবং গোয়ালঘর নির্মাণের জন্য বিশ্বস্ত রাজমিস্ত্রি।" },
      "borewell": { name: "বোরওয়েল", badge: "রিগ উপলব্ধ", desc: "খামার ও বাড়ির জন্য গভীর বোরওয়েল খনন, কেসিং পাইপ ও ফ্লাশিং পরিষেবা।" },
      "painter": { name: "পেইন্টার", badge: "এই সপ্তাহে", desc: "বাড়ির ভেতর ও বাইরের রঙ, ওয়াটারপ্রুফ কোটিং এবং গেট রঙ করার কাজ।" },
      "goods-transport": { name: "পণ্য পরিবহন", badge: "দ্রুত পিকআপ", desc: "মান্ডিতে ফসল, সার এবং নির্মাণ সামগ্রী পরিবহনের জন্য মিনি ট্রাক ও পিকআপ ভ্যান।" },
      "drone-spray": { name: "ড্রোন স্প্রে", badge: "আধুনিক কৃষি", desc: "ফসলে দ্রুত ও সমানভাবে কীটনাশক এবং ন্যানো-ইউরিয়া স্প্রে করার কৃষি ড্রোন।" }
    }
  },
  mr: {
    navServices: "सेवा",
    navHow: "कसे कार्य करते",
    navWhy: "आम्हाला का निवडावे",
    heroBadge: "१२०+ गावे आणि ग्रामपंचायतींमध्ये सेवा",
    heroTitle: "विश्वासार्ह ग्रामीण सेवा, थेट तुमच्या दारात",
    heroSubtitle: "ट्रॅक्टर भाडे, शेती अवजारे, इलेक्ट्रिशियन, प्लंबर, मेकॅनिक आणि पाण्याचे टँकर पारदर्शक दरात बुक करा.",
    searchPlaceholder: "ट्रॅक्टर, इलेक्ट्रिशियन, पाण्याचा टँकर शोधा...",
    findServiceBtn: "सेवा शोधा",
    servicesEyebrow: "आमच्या सेवा",
    servicesTitle: "तुमच्या शेतासाठी आणि घरासाठी सर्व काही",
    filterAll: "सर्व सेवा",
    filterFarming: "शेती व यंत्रसामग्री",
    filterHome: "घर व दुरुस्ती",
    filterUtilities: "पाणी व पुरवठा",
    howEyebrow: "सोपी प्रक्रिया",
    howTitle: "३ सोप्या टप्प्यांत बुक करा",
    howSub: "कोणतेही कठीण अ‍ॅप नाही. ३० सेकंदांत ऑनलाइन विनंती करा किंवा हेल्पलाइनवर कॉल करा.",
    whyEyebrow: "विलब्रिज का",
    whyTitle: "ग्रामीण विश्वासासाठी बनवलेले",
    bookNow: "आता बुक करा",
    startingRate: "सुरुवातीचा दर",
    services: {
      "tractor-rental": { name: "ट्रॅक्टर भाडे", badge: "आज उपलब्ध", desc: "नांगरणी, रोटाव्हेटर आणि ट्रॉली वाहतुकीसाठी अनुभवी चालकांसह ३५–५५ HP ट्रॅक्टर." },
      "electrician": { name: "इलेक्ट्रिशियन", badge: "२४/७ तातडीची सेवा", desc: "सबमर्सिबल पंप स्टार्टर, घर वायरिंग आणि सोलर सेटअपसाठी कुशल इलेक्ट्रिशियन." },
      "plumber": { name: "प्लंबर", badge: "त्याच दिवशी सेवा", desc: "बोअरवेल पाईप फिटिंग, पाण्याची टाकी आणि गळती दुरुस्तीसाठी विश्वसनीय प्लंबर." },
      "mechanic": { name: "मेकॅनिक", badge: "जागेवर दुरुस्ती", desc: "ट्रॅक्टर, डिझेल पंप आणि दुचाकी दुरुस्तीसाठी मोबाईल मेकॅनिक." },
      "water-tanker": { name: "पाण्याचा टँकर", badge: "जलद वितरण", desc: "पिण्याचे पाणी, समारंभ आणि सिंचनासाठी ३,०००L ते १०,०००L स्वच्छ पाण्याचे टँकर." },
      "agricultural-equipment": { name: "शेती अवजारे", badge: "हंगामासाठी तयार", desc: "पेरणी यंत्र, पॉवर स्प्रेअर, थ्रेशर आणि हार्वेस्टर तासावर किंवा एकरावर भाड्याने घ्या." },
      "carpenter": { name: "सुतार (कारपेंटर)", badge: "आज उपलब्ध", desc: "लाकडी दरवाजे, खिडक्या, फर्निचर आणि बैलगाडी दुरुस्तीसाठी कुशल सुतार." },
      "mason": { name: "गवंडी (राजमिस्त्री)", badge: "अनुभवी टीम", desc: "घर बांधकाम, प्लास्टर, वीट बांधकाम आणि गोठा बांधणीसाठी विश्वसनीय गवंडी." },
      "borewell": { name: "बोअरवेल", badge: "रिग उपलब्ध", desc: "शेत आणि घरासाठी खोल बोअरवेल खोदकाम, केसिंग पाईप आणि फ्लशिंग सेवा." },
      "painter": { name: "पेंटर", badge: "या आठवड्यात", desc: "घराच्या आतील व बाहेरील रंगकाम, वॉटरप्रूफ कोटिंग आणि गेट पेंटिंग." },
      "goods-transport": { name: "माल वाहतूक", badge: "जलद पिकअप", desc: "बाजार समिती माल वाहतूक, खते आणि बांधकाम साहित्यासाठी पिकअप व्हॅन व मिनी ट्रक." },
      "drone-spray": { name: "ड्रोन फवारणी", badge: "अचूक शेती", desc: "पिकांवर जलद आणि एकसमान कीटकनाशक व नॅनो-युरिया फवारणीसाठी कृषी ड्रोन सेवा." }
    }
  },
  ta: {
    navServices: "சேவைகள்",
    navHow: "எப்படி செயல்படுகிறது",
    navWhy: "ஏன் நாங்கள்",
    heroBadge: "120+ கிராமங்கள் & ஊராட்சிகளில் சேவை",
    heroTitle: "நம்பகமான கிராமப்புற சேவைகள், உங்கள் வீட்டு வாசலில்",
    heroSubtitle: "டிராக்டர் வாடகை, விவசாய கருவிகள், எலக்ட்ரீஷியன், பிளம்பர், மெக்கானிக் மற்றும் தண்ணீர் டேங்கர்களை எளிதாக பதிவு செய்யுங்கள்.",
    searchPlaceholder: "டிராக்டர், எலக்ட்ரீஷியன், தண்ணீர் டேங்கர் தேடுங்கள்...",
    findServiceBtn: "சேவை தேடு",
    servicesEyebrow: "எங்கள் சேவைகள்",
    servicesTitle: "உங்கள் பண்ணை & வீட்டிற்கு தேவையான அனைத்தும்",
    filterAll: "அனைத்து சேவைகள்",
    filterFarming: "விவசாயம் & இயந்திரங்கள்",
    filterHome: "வீடு & பழுதுபார்ப்பு",
    filterUtilities: "தண்ணீர் & விநியோகம்",
    howEyebrow: "எளிய முறை",
    howTitle: "3 எளிய படிகளில் பதிவு செய்யுங்கள்",
    howSub: "சிக்கலான செயலிகள் இல்லை. 30 வினாடிகளில் ஆன்லைனில் பதிவு செய்யுங்கள்.",
    whyEyebrow: "ஏன் வில்பிரிட்ஜ்",
    whyTitle: "கிராமப்புற நம்பிக்கைக்காக உருவாக்கப்பட்டது",
    bookNow: "பதிவு செய்",
    startingRate: "தொடக்க கட்டணம்",
    services: {
      "tractor-rental": { name: "டிராக்டர் வாடகை", badge: "இன்று கிடைக்கும்", desc: "உழவு, ரோட்டவேட்டர் மற்றும் டிராலி போக்குவரத்திற்கு அனுபவமிக்க ஓட்டுநர்களுடன் டிராக்டர்கள்." },
      "electrician": { name: "எலக்ட்ரீஷியன்", badge: "24/7 அவசரம்", desc: "போர் மோட்டார் ஸ்டார்ட்டர், வீட்டு வயரிங் மற்றும் சோலார் பணிகளுக்கு திறமையான எலக்ட்ரீஷியன்." },
      "plumber": { name: "பிளம்பர்", badge: "அதே நாள் சேவை", desc: "போர்வெல் பைப் பொருத்துதல், தண்ணீர் தொட்டி மற்றும் கசிவு சரிசெய்தல்." },
      "mechanic": { name: "மெக்கானிக்", badge: "நேரடி பழுது", desc: "டிராக்டர், டீசல் பம்ப் மற்றும் இருசக்கர வாகன பழுதுபார்ப்பு சேவை." },
      "water-tanker": { name: "தண்ணீர் டேங்கர்", badge: "விரைவு விநியோகம்", desc: "குடிநீர் மற்றும் விவசாய பாசனத்திற்கு 3,000L முதல் 10,000L சுத்தமான தண்ணீர் டேங்கர்கள்." },
      "agricultural-equipment": { name: "விவசாய கருவிகள்", badge: "பருவத்திற்கு தயார்", desc: "விதைப்பு கருவி, பவர் ஸ்ப்ரேயர் மற்றும் அறுவடை இயந்திரங்களை வாடகைக்கு எடுங்கள்." },
      "carpenter": { name: "தச்சர் (கார்பென்டர்)", badge: "இன்று கிடைக்கும்", desc: "மரக் கதவுகள், ஜன்னல்கள் மற்றும் தளபாடங்கள் பழுதுபார்க்க திறமையான தச்சர்கள்." },
      "mason": { name: "கொத்தனார் (மேசன்)", badge: "அனுபவ குழு", desc: "வீடு கட்டுமானம், பூச்சு வேலை மற்றும் மாட்டுத் தொழுவம் கட்ட நம்பகமான கொத்தனார்." },
      "borewell": { name: "போர்வெல்", badge: "ரிக் தயார்", desc: "விவசாயம் மற்றும் வீடுகளுக்கு ஆழ்துளை கிணறு தோண்டுதல் மற்றும் பிளஷிங் சேவை." },
      "painter": { name: "பெயிண்டர்", badge: "இந்த வாரம்", desc: "வீட்டின் உள் மற்றும் வெளிப்புற வண்ணம் பூசுதல் மற்றும் கேட் பெயிண்டிங்." },
      "goods-transport": { name: "சரக்கு போக்குவரத்து", badge: "விரைவு பிக்கப்", desc: "விவசாய விளைபொருட்கள் மற்றும் கட்டுமானப் பொருட்கள் எடுத்துச் செல்ல மினி லாரி." },
      "drone-spray": { name: "டிரோன் தெளிப்பு", badge: "நவீன விவசாயம்", desc: "பயிர்களுக்கு விரைவாக பூச்சிக்கொல்லி மற்றும் நானோ யூரியா தெளிக்கும் டிரோன் சேவை." }
    }
  },
  kn: {
    navServices: "ಸೇವೆಗಳು",
    navHow: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    navWhy: "ನಮ್ಮನ್ನು ಏಕೆ ಆರಿಸಬೇಕು",
    heroBadge: "120+ ಗ್ರಾಮಗಳು ಮತ್ತು ಪಂಚಾಯಿತಿಗಳಲ್ಲಿ ಸೇವೆ",
    heroTitle: "ನಂಬಿಕಸ್ಥ ಗ್ರಾಮೀಣ ಸೇವೆಗಳು, ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿಗೆ",
    heroSubtitle: "ಟ್ರ್ಯಾಕ್ಟರ್ ಬಾಡಿಗೆ, ಕೃಷಿ ಉಪಕರಣಗಳು, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ಪ್ಲಂಬರ್, ಮೆಕ್ಯಾನಿಕ್ ಮತ್ತು ನೀರಿನ ಟ್ಯಾಂಕರ್ ಬುಕ್ ಮಾಡಿ.",
    searchPlaceholder: "ಟ್ರ್ಯಾಕ್ಟರ್, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ನೀರಿನ ಟ್ಯಾಂಕರ್ ಹುಡುಕಿ...",
    findServiceBtn: "ಸೇವೆ ಹುಡುಕಿ",
    servicesEyebrow: "ನಮ್ಮ ಸೇವೆಗಳು",
    servicesTitle: "ನಿಮ್ಮ ಜಮೀನು ಮತ್ತು ಮನೆಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ",
    filterAll: "ಎಲ್ಲಾ ಸೇವೆಗಳು",
    filterFarming: "ಕೃಷಿ ಮತ್ತು ಯಂತ್ರಗಳು",
    filterHome: "ಮನೆ ಮತ್ತು ದುರಸ್ತಿ",
    filterUtilities: "ನೀರು ಮತ್ತು ಪೂರೈಕೆ",
    howEyebrow: "ಸರಳ ಪ್ರಕ್ರಿಯೆ",
    howTitle: "3 ಸುಲಭ ಹಂತಗಳಲ್ಲಿ ಬುಕ್ ಮಾಡಿ",
    howSub: "ಸಂಕೀರ್ಣ ಆ್ಯಪ್‌ಗಳಿಲ್ಲ. 30 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಿನಂತಿಸಿ.",
    whyEyebrow: "ವಿಲ್‌ಬ್ರಿಡ್ಜ್ ಏಕೆ",
    whyTitle: "ಗ್ರಾಮೀಣ ವಿಶ್ವಾಸಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ",
    bookNow: "ಬುಕ್ ಮಾಡಿ",
    startingRate: "ಆರಂಭಿಕ ದರ",
    services: {
      "tractor-rental": { name: "ಟ್ರ್ಯಾಕ್ಟರ್ ಬಾಡಿಗೆ", badge: "ಇಂದು ಲಭ್ಯ", desc: "ಉಳುಮೆ, ರೋಟವೇಟರ್ ಮತ್ತು ಟ್ರಾಲಿ ಸಾಗಣೆಗೆ ಅನುಭವಿ ಚಾಲಕರೊಂದಿಗೆ ಟ್ರ್ಯಾಕ್ಟರ್‌ಗಳು." },
      "electrician": { name: "ಎಲೆಕ್ಟ್ರಿಷಿಯನ್", badge: "24/7 ತುರ್ತು", desc: "ಬೋರ್‌ವೆಲ್ ಮೋಟಾರ್ ಸ್ಟಾರ್ಟರ್, ಮನೆ ವೈರಿಂಗ್ ಮತ್ತು ಸೋಲಾರ್ ಕೆಲಸಕ್ಕೆ ತಜ್ಞರು." },
      "plumber": { name: "ಪ್ಲಂಬರ್", badge: "ಅದೇ ದಿನದ ಸೇವೆ", desc: "ಬೋರ್‌ವೆಲ್ ಪೈಪ್ ಫಿಟ್ಟಿಂಗ್, ವಾಟರ್ ಟ್ಯಾಂಕ್ ಮತ್ತು ಸೋರಿಕೆ ದುರಸ್ತಿ." },
      "mechanic": { name: "ಮೆಕ್ಯಾನಿಕ್", badge: "ಸ್ಥಳದಲ್ಲೇ ದುರಸ್ತಿ", desc: "ಟ್ರ್ಯಾಕ್ಟರ್, ಡೀಸೆಲ್ ಪಂಪ್ ಮತ್ತು ದ್ವಿಚಕ್ರ ವಾಹನ ದುರಸ್ತಿ ಸೇವೆ." },
      "water-tanker": { name: "ನೀರಿನ ಟ್ಯಾಂಕರ್", badge: "ತ್ವರಿತ ಪೂರೈಕೆ", desc: "ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಕೃಷಿ ನೀರಾವರಿಗೆ 3,000L ನಿಂದ 10,000L ಸ್ವಚ್ಛ ನೀರಿನ ಟ್ಯಾಂಕರ್." },
      "agricultural-equipment": { name: "ಕೃಷಿ ಉಪಕರಣಗಳು", badge: "ಋತುವಿಗೆ ಸಿದ್ಧ", desc: "ಸೀಡ್ ಡ್ರಿಲ್, ಪವರ್ ಸ್ಪ್ರೇಯರ್ ಮತ್ತು ಥ್ರೆಶರ್‌ಗಳನ್ನು ಬಾಡಿಗೆಗೆ ಪಡೆಯಿರಿ." },
      "carpenter": { name: "ಬಡಗಿ (ಕಾರ್ಪೆಂಟರ್)", badge: "ಇಂದು ಲಭ್ಯ", desc: "ಮರದ ಬಾಗಿಲು, ಕಿಟಕಿ ಮತ್ತು ಪೀಠೋಪಕರಣ ದುರಸ್ತಿಗೆ ನುರಿತ ಬಡಗಿಗಳು." },
      "mason": { name: "ಮೇಸ್ತ್ರಿ (ಗಾರೆ ಕೆಲಸ)", badge: "ಅನುಭವಿ ತಂಡ", desc: "ಮನೆ ನಿರ್ಮಾಣ, ಪ್ಲಾಸ್ಟರಿಂಗ್ ಮತ್ತು ಕೊಟ್ಟಿಗೆ ನಿರ್ಮಾಣಕ್ಕೆ ನಂಬಿಕಸ್ಥ ಮೇಸ್ತ್ರಿ." },
      "borewell": { name: "ಬೋರ್‌ವೆಲ್", badge: "ರಿಗ್ ಲಭ್ಯ", desc: "ಜಮೀನು ಮತ್ತು ಮನೆಗಳಿಗೆ ಆಳವಾದ ಬೋರ್‌ವೆಲ್ ಕೊರೆಯುವಿಕೆ ಮತ್ತು ಫ್ಲಶಿಂಗ್ ಸೇವೆ." },
      "painter": { name: "ಪೇಂಟರ್", badge: "ಈ ವಾರ ಲಭ್ಯ", desc: "ಮನೆಯ ಒಳಾಂಗಣ ಮತ್ತು ಹೊರಾಂಗಣ ಬಣ್ಣ, ವಾಟರ್‌ಪ್ರೂಫ್ ಕೋಟಿಂಗ್ ಕೆಲಸ." },
      "goods-transport": { name: "ಸರಕು ಸಾಗಣೆ", badge: "ತ್ವರಿತ ಪಿಕಪ್", desc: "ಮಂಡಿ ಬೆಳೆ ಸಾಗಣೆ ಮತ್ತು ನಿರ್ಮಾಣ ಸಾಮಗ್ರಿಗಳಿಗೆ ಮಿನಿ ಟ್ರಕ್ ಮತ್ತು ಪಿಕಪ್ ವ್ಯಾನ್." },
      "drone-spray": { name: "ಡ್ರೋನ್ ಸಿಂಪಡಣೆ", badge: "ಆಧುನಿಕ ಕೃಷಿ", desc: "ಬೆಳೆಗಳಿಗೆ ವೇಗವಾಗಿ ಕೀಟನಾಶಕ ಮತ್ತು ನ್ಯಾನೋ ಯೂರಿಯಾ ಸಿಂಪಡಿಸುವ ಕೃಷಿ ಡ್ರೋನ್." }
    }
  },
  gu: {
    navServices: "સેવાઓ",
    navHow: "કેવી રીતે કામ કરે છે",
    navWhy: "અમને કેમ પસંદ કરો",
    heroBadge: "120+ ગામો અને ગ્રામ પંચાયતોમાં સેવા",
    heroTitle: "વિશ્વસનીય ગ્રામીણ સેવાઓ, સીધી તમારા ઘરે",
    heroSubtitle: "ટ્રેક્ટર ભાડે, ખેતીના સાધનો, ઇલેક્ટ્રિશિયન, પ્લમ્બર, મિકેનિક અને પાણીના ટેન્કર સરળતાથી બુક કરો.",
    searchPlaceholder: "ટ્રેક્ટર, ઇલેક્ટ્રિશિયન, પાણીનું ટેન્કર શોધો...",
    findServiceBtn: "સેવા શોધો",
    servicesEyebrow: "અમારી સેવાઓ",
    servicesTitle: "તમારા ખેતર અને ઘરની દરેક જરૂરિયાત",
    filterAll: "બધી સેવાઓ",
    filterFarming: "ખેતી અને મશીનરી",
    filterHome: "ઘર અને સમારકામ",
    filterUtilities: "પાણી અને પુરવઠો",
    howEyebrow: "સરળ પ્રક્રિયા",
    howTitle: "3 સરળ પગલાંમાં બુક કરો",
    howSub: "કોઈ જટિલ એપ નથી. 30 સેકન્ડમાં ઓનલાઈન વિનંતી કરો.",
    whyEyebrow: "વિલબ્રિજ કેમ",
    whyTitle: "ગ્રામીણ વિશ્વાસ માટે બનાવેલ",
    bookNow: "હવે બુક કરો",
    startingRate: "શરૂઆતનો દર",
    services: {
      "tractor-rental": { name: "ટ્રેક્ટર ભાડે", badge: "આજે ઉપલબ્ધ", desc: "ખેડાણ, રોટાવેટર અને ટ્રોલી પરિવહન માટે અનુભવી ડ્રાઈવર સાથે ટ્રેક્ટર." },
      "electrician": { name: "ઇલેક્ટ્રિશિયન", badge: "24/7 તાત્કાલિક", desc: "સબમર્સિબલ પંપ સ્ટાર્ટર, ઘર વાયરિંગ અને સોલાર માટે કુશળ ઇલેક્ટ્રિશિયન." },
      "plumber": { name: "પ્લમ્બર", badge: "તે જ દિવસે", desc: "બોરવેલ પાઇપ ફિટિંગ, પાણીની ટાંકી અને લીકેજ રિપેરિંગ." },
      "mechanic": { name: "મિકેનિક", badge: "સ્થળ પર રિપેર", desc: "ટ્રેક્ટર, ડીઝલ પંપ અને ટુ-વ્હીલર રિપેરિંગ માટે મોબાઇલ મિકેનિક." },
      "water-tanker": { name: "પાણીનું ટેન્કર", badge: "ઝડપી ડિલિવરી", desc: "પીવાના પાણી અને સિંચાઈ માટે 3,000L થી 10,000L સ્વચ્છ પાણીના ટેન્કર." },
      "agricultural-equipment": { name: "ખેતીના સાધનો", badge: "સીઝન માટે તૈયાર", desc: "સીડ ડ્રિલ, પાવર સ્પ્રેયર અને થ્રેશર કલાક કે એકર પ્રમાણે ભાડે લો." },
      "carpenter": { name: "સુથાર (કાર્પેન્ટર)", badge: "આજે ઉપલબ્ધ", desc: "લાકડાના દરવાજા, બારીઓ અને ફર્નિચર રિપેરિંગ માટે કુશળ સુથાર." },
      "mason": { name: "કડિયો (મેસન)", badge: "અનુભવી ટીમ", desc: "ઘર બાંધકામ, પ્લાસ્ટર અને પશુ શેડ બનાવવા માટે વિશ્વસનીય કડિયો." },
      "borewell": { name: "બોરવેલ", badge: "રિગ ઉપલબ્ધ", desc: "ખેતર અને ઘર માટે ઊંડા બોરવેલ ડ્રિલિંગ અને ફ્લશિંગ સેવા." },
      "painter": { name: "પેઇન્ટર", badge: "આ અઠવાડિયે", desc: "ઘરની અંદર-બહાર રંગકામ, વોટરપ્રૂફ કોટિંગ અને ગેટ પેઇન્ટિંગ." },
      "goods-transport": { name: "માલ પરિવહન", badge: "ઝડપી પિકઅપ", desc: "માર્કેટ યાર્ડ પાક અને બાંધકામ સામગ્રી માટે પિકઅપ વાન અને મિની ટ્રક." },
      "drone-spray": { name: "ડ્રોન સ્પ્રે", badge: "આધુનિક ખેતી", desc: "પાક પર ઝડપી જંતુનાશક અને નેનો યુરિયા છંટકાવ માટે કૃષિ ડ્રોન સેવા." }
    }
  },
  pa: {
    navServices: "ਸੇਵਾਵਾਂ",
    navHow: "ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    navWhy: "ਸਾਨੂੰ ਕਿਉਂ ਚੁਣੋ",
    heroBadge: "120+ ਪਿੰਡਾਂ ਅਤੇ ਗ੍ਰਾਮ ਪੰਚਾਇਤਾਂ ਵਿੱਚ ਸੇਵਾ",
    heroTitle: "ਭਰੋਸੇਮੰਦ ਪੇਂਡੂ ਸੇਵਾਵਾਂ, ਸਿੱਧਾ ਤੁਹਾਡੇ ਦਰਵਾਜ਼ੇ 'ਤੇ",
    heroSubtitle: "ਟ੍ਰੈਕਟਰ ਕਿਰਾਏ, ਖੇਤੀ ਸੰਦ, ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਪਲੰਬਰ, ਮਕੈਨਿਕ ਅਤੇ ਪਾਣੀ ਦੇ ਟੈਂਕਰ ਆਸਾਨੀ ਨਾਲ ਬੁੱਕ ਕਰੋ।",
    searchPlaceholder: "ਟ੍ਰੈਕਟਰ, ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਪਾਣੀ ਦਾ ਟੈਂਕਰ ਲੱਭੋ...",
    findServiceBtn: "ਸੇਵਾ ਲੱਭੋ",
    servicesEyebrow: "ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ",
    servicesTitle: "ਤੁਹਾਡੇ ਖੇਤ ਅਤੇ ਘਰ ਦੀ ਹਰ ਲੋੜ",
    filterAll: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ",
    filterFarming: "ਖੇਤੀ ਅਤੇ ਮਸ਼ੀਨਰੀ",
    filterHome: "ਘਰ ਅਤੇ ਮੁਰੰਮਤ",
    filterUtilities: "ਪਾਣੀ ਅਤੇ ਸਪਲਾਈ",
    howEyebrow: "ਆਸਾਨ ਪ੍ਰਕਿਰਿਆ",
    howTitle: "3 ਆਸਾਨ ਕਦਮਾਂ ਵਿੱਚ ਬੁੱਕ ਕਰੋ",
    howSub: "ਕੋਈ ਗੁੰਝਲਦਾਰ ਐਪ ਨਹੀਂ। 30 ਸਕਿੰਟਾਂ ਵਿੱਚ ਆਨਲਾਈਨ ਬੇਨਤੀ ਕਰੋ।",
    whyEyebrow: "ਵਿਲਬ੍ਰਿਜ ਕਿਉਂ",
    whyTitle: "ਪੇਂਡੂ ਭਰੋਸੇ ਲਈ ਬਣਿਆ",
    bookNow: "ਹੁਣੇ ਬੁੱਕ ਕਰੋ",
    startingRate: "ਸ਼ੁਰੂਆਤੀ ਦਰ",
    services: {
      "tractor-rental": { name: "ਟ੍ਰੈਕਟਰ ਕਿਰਾਏ", badge: "ਅੱਜ ਉਪਲਬਧ", desc: "ਵਾਹੀ, ਰੋਟਾਵੇਟਰ ਅਤੇ ਟਰਾਲੀ ਢੁਆਈ ਲਈ ਤਜਰਬੇਕਾਰ ਡਰਾਈਵਰਾਂ ਸਮੇਤ ਟ੍ਰੈਕਟਰ।" },
      "electrician": { name: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ", badge: "24/7 ਐਮਰਜੈਂਸੀ", desc: "ਸਬਮਰਸੀਬਲ ਮੋਟਰ ਸਟਾਰਟਰ, ਘਰ ਦੀ ਵਾਇਰਿੰਗ ਅਤੇ ਸੋਲਰ ਲਈ ਮਾਹਿਰ ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ।" },
      "plumber": { name: "ਪਲੰਬਰ", badge: "ਉਸੇ ਦਿਨ ਸੇਵਾ", desc: "ਬੋਰਵੈੱਲ ਪਾਈਪ ਫਿਟਿੰਗ, ਪਾਣੀ ਦੀ ਟੈਂਕੀ ਅਤੇ ਲੀਕੇਜ ਮੁਰੰਮਤ।" },
      "mechanic": { name: "ਮਕੈਨਿਕ", badge: "ਮੌਕੇ 'ਤੇ ਮੁਰੰਮਤ", desc: "ਟ੍ਰੈਕਟਰ, ਡੀਜ਼ਲ ਪੰਪ ਅਤੇ ਦੋ-ਪਹੀਆ ਵਾਹਨ ਮੁਰੰਮਤ ਲਈ ਮੋਬਾਈਲ ਮਕੈਨਿਕ।" },
      "water-tanker": { name: "ਪਾਣੀ ਦਾ ਟੈਂਕਰ", badge: "ਤੇਜ਼ ਡਿਲੀਵਰੀ", desc: "ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਅਤੇ ਸਿੰਚਾਈ ਲਈ 3,000L ਤੋਂ 10,000L ਸਾਫ਼ ਪਾਣੀ ਦੇ ਟੈਂਕਰ।" },
      "agricultural-equipment": { name: "ਖੇਤੀ ਸੰਦ", badge: "ਸੀਜ਼ਨ ਲਈ ਤਿਆਰ", desc: "ਸੀਡ ਡ੍ਰਿੱਲ, ਪਾਵਰ ਸਪ੍ਰੇਅਰ ਅਤੇ ਥ੍ਰੈਸ਼ਰ ਘੰਟੇ ਜਾਂ ਏਕੜ ਦੇ ਹਿਸਾਬ ਨਾਲ ਕਿਰਾਏ 'ਤੇ ਲਓ।" },
      "carpenter": { name: "ਤਰਖਾਣ (ਕਾਰਪੇਂਟਰ)", badge: "ਅੱਜ ਉਪਲਬਧ", desc: "ਲੱਕੜ ਦੇ ਦਰਵਾਜ਼ੇ, ਖਿੜਕੀਆਂ ਅਤੇ ਫਰਨੀਚਰ ਦੀ ਮੁਰੰਮਤ ਲਈ ਮਾਹਿਰ ਤਰਖਾਣ।" },
      "mason": { name: "ਰਾਜ ਮਿਸਤਰੀ", badge: "ਤਜਰਬੇਕਾਰ ਟੀਮ", desc: "ਘਰ ਦੀ ਉਸਾਰੀ, ਪਲਸਤਰ ਅਤੇ ਪਸ਼ੂ ਸ਼ੈੱਡ ਬਣਾਉਣ ਲਈ ਭਰੋਸੇਮੰਦ ਰਾਜ ਮਿਸਤਰੀ।" },
      "borewell": { name: "ਬੋਰਵੈੱਲ", badge: "ਰਿਗ ਉਪਲਬਧ", desc: "ਖੇਤ ਅਤੇ ਘਰ ਲਈ ਡੂੰਘੇ ਬੋਰਵੈੱਲ ਦੀ ਖੁਦਾਈ ਅਤੇ ਫਲਸ਼ਿੰਗ ਸੇਵਾ।" },
      "painter": { name: "ਪੇਂਟਰ", badge: "ਇਸ ਹਫ਼ਤੇ", desc: "ਘਰ ਦੇ ਅੰਦਰ-ਬਾਹਰ ਰੰਗ, ਵਾਟਰਪ੍ਰੂਫ਼ ਕੋਟਿੰਗ ਅਤੇ ਗੇਟ ਪੇਂਟਿੰਗ।" },
      "goods-transport": { name: "ਮਾਲ ਢੁਆਈ", badge: "ਤੇਜ਼ ਪਿਕਅੱਪ", desc: "ਮੰਡੀ ਫ਼ਸਲ ਅਤੇ ਉਸਾਰੀ ਸਮੱਗਰੀ ਲਈ ਪਿਕਅੱਪ ਵੈਨ ਅਤੇ ਮਿੰਨੀ ਟਰੱਕ।" },
      "drone-spray": { name: "ਡਰੋਨ ਸਪ੍ਰੇ", badge: "ਆਧੁਨਿਕ ਖੇਤੀ", desc: "ਫ਼ਸਲਾਂ 'ਤੇ ਤੇਜ਼ ਕੀਟਨਾਸ਼ਕ ਅਤੇ ਨੈਨੋ-ਯੂਰੀਆ ਛਿੜਕਾਅ ਲਈ ਖੇਤੀ ਡਰੋਨ ਸੇਵਾ।" }
    }
  }
};

const state = {
  filter: "all",
  query: "",
  lang: "en",
  currentUser: null,
  bookings: []
};

// DOM Elements
const servicesGrid = document.getElementById("servicesGrid");
const emptyState = document.getElementById("emptyState");
const emptyQuery = document.getElementById("emptyQuery");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("serviceSearch");
const filterChips = document.querySelectorAll(".chip");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

// Booking Modal Elements
const bookingModal = document.getElementById("bookingModal");
const closeBookingModalBtn = document.getElementById("closeBookingModal");
const bookingFormView = document.getElementById("bookingFormView");
const bookingSuccessView = document.getElementById("bookingSuccessView");
const bookingForm = document.getElementById("bookingForm");
const bookingServiceId = document.getElementById("bookingServiceId");
const modalServiceCategory = document.getElementById("modalServiceCategory");
const bookingModalTitle = document.getElementById("bookingModalTitle");
const modalServiceRate = document.getElementById("modalServiceRate");
const bookingDateInput = document.getElementById("bookingDate");
const bookingEndDateInput = document.getElementById("bookingEndDate");
const bookingError = document.getElementById("bookingError");
const bookingSuccessSummary = document.getElementById("bookingSuccessSummary");
const bookingRefId = document.getElementById("bookingRefId");
const doneBookingBtn = document.getElementById("doneBookingBtn");

// Provider Modal Elements
const providerModal = document.getElementById("providerModal");
const closeProviderModalBtn = document.getElementById("closeProviderModal");
const openProviderBtns = document.querySelectorAll(".open-provider-modal");
const providerFormView = document.getElementById("providerFormView");
const providerSuccessView = document.getElementById("providerSuccessView");
const providerForm = document.getElementById("providerForm");
const providerError = document.getElementById("providerError");
const providerSuccessText = document.getElementById("providerSuccessText");
const doneProviderBtn = document.getElementById("doneProviderBtn");

// Auth & Realtime Dashboard Elements
const profileMenuWrap = document.getElementById("profileMenuWrap");
const profileMenuBtn = document.getElementById("profileMenuBtn");
const profileDropdown = document.getElementById("profileDropdown");
const profileGuestMenu = document.getElementById("profileGuestMenu");
const profileUserMenu = document.getElementById("profileUserMenu");
const profileMenuName = document.getElementById("profileMenuName");
const menuBookingCount = document.getElementById("menuBookingCount");
const mobileGuestActions = document.getElementById("mobileGuestActions");
const mobileUserActions = document.getElementById("mobileUserActions");
const userAvatar = document.getElementById("userAvatar");
const userDisplayName = document.getElementById("userDisplayName");
const userDisplayVillage = document.getElementById("userDisplayVillage");
const bookingCountBadge = document.getElementById("bookingCountBadge");
const mobileBookingCount = document.getElementById("mobileBookingCount");

const authModal = document.getElementById("authModal");
const closeAuthModalBtn = document.getElementById("closeAuthModal");
const loginTabBtn = document.getElementById("loginTabBtn");
const registerTabBtn = document.getElementById("registerTabBtn");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");
const loginPhone = document.getElementById("loginPhone");
const loginPhoneHint = document.getElementById("loginPhoneHint");
const regPhone = document.getElementById("regPhone");
const regPhoneHint = document.getElementById("regPhoneHint");
const regPassword = document.getElementById("regPassword");
const regPasswordHint = document.getElementById("regPasswordHint");
const regConfirmPassword = document.getElementById("regConfirmPassword");
const regConfirmHint = document.getElementById("regConfirmHint");

const dashboardModal = document.getElementById("dashboardModal");
const closeDashboardModalBtn = document.getElementById("closeDashboardModal");
const dashboardUserMeta = document.getElementById("dashboardUserMeta");
const bookingsList = document.getElementById("bookingsList");
const bookingsEmpty = document.getElementById("bookingsEmpty");
const toastContainer = document.getElementById("toastContainer");

const SERVICE_ARTWORKS = {
  "tractor-rental": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gTr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064E3B"/><stop offset="55%" stop-color="#059669"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gTr)"/>
    <circle cx="258" cy="48" r="26" fill="#FDE68A" opacity="0.85">
      <animate attributeName="r" values="24;30;24" dur="3.5s" repeatCount="indefinite"/>
    </circle>
    <path d="M0 148 Q90 122 180 142 T320 136 L320 200 L0 200 Z" fill="#065F46" opacity="0.85"/>
    <path d="M0 164 Q120 148 320 168 L320 200 L0 200 Z" fill="#022C22"/>
    <g>
      <animateTransform attributeName="transform" type="translate" values="-8,0; 10,-1.5; -8,0" dur="2.8s" repeatCount="indefinite"/>
      <rect x="115" y="92" width="76" height="40" rx="8" fill="#DC2626"/>
      <rect x="104" y="68" width="44" height="32" rx="6" fill="#EF4444"/>
      <rect x="112" y="74" width="24" height="16" rx="3" fill="#BAE6FD"/>
      <rect x="176" y="72" width="7" height="22" rx="3" fill="#374151"/>
      <circle cx="179" cy="64" r="5" fill="#E5E7EB" opacity="0.6">
        <animate attributeName="cy" values="66;42" dur="1.4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7;0" dur="1.4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="122" cy="138" r="24" fill="#1F2937" stroke="#E5E7EB" stroke-width="4" stroke-dasharray="10 6">
        <animateTransform attributeName="transform" type="rotate" from="0 122 138" to="360 122 138" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="122" cy="138" r="9" fill="#F59E0B"/>
      <circle cx="192" cy="146" r="15" fill="#1F2937" stroke="#E5E7EB" stroke-width="3" stroke-dasharray="7 5">
        <animateTransform attributeName="transform" type="rotate" from="0 192 146" to="360 192 146" dur="1.3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="192" cy="146" r="6" fill="#F59E0B"/>
    </g>
  </svg>`,
  "electrician": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gEl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0F172A"/><stop offset="60%" stop-color="#14532D"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gEl)"/>
    <circle cx="160" cy="96" r="52" fill="#F59E0B" opacity="0.22">
      <animate attributeName="r" values="46;72;46" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.08;0.3" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="160" cy="96" r="38" fill="#FBBF24" opacity="0.28">
      <animate attributeName="r" values="32;48;32" dur="1.6s" repeatCount="indefinite"/>
    </circle>
    <rect x="92" y="48" width="136" height="106" rx="14" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
    <polygon points="168,58 130,106 158,106 150,144 192,94 162,94" fill="#FBBF24" stroke="#FEF3C7" stroke-width="2">
      <animate attributeName="opacity" values="1;0.45;1" dur="1.2s" repeatCount="indefinite"/>
    </polygon>
  </svg>`,
  "plumber": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gPl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0C4A6E"/><stop offset="60%" stop-color="#0F766E"/><stop offset="100%" stop-color="#38BDF8"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gPl)"/>
    <path d="M24 120 H110 V76 H215 V120 H296" fill="none" stroke="#E0F2FE" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 120 H110 V76 H215 V120 H296" fill="none" stroke="#3B80A1" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="18 10">
      <animate attributeName="stroke-dashoffset" values="56;0" dur="1.8s" repeatCount="indefinite"/>
    </path>
    <rect x="148" y="56" width="28" height="40" rx="6" fill="#F59E0B"/>
    <path d="M162 114 C162 114 176 130 176 140 A14 14 0 1 1 148 140 C148 130 162 114 162 114 Z" fill="#BAE6FD">
      <animateTransform attributeName="transform" type="translate" values="0,0; 0,26" dur="1.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="1;0" dur="1.5s" repeatCount="indefinite"/>
    </path>
  </svg>`,
  "mechanic": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gMe" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E293B"/><stop offset="55%" stop-color="#14532D"/><stop offset="100%" stop-color="#D97706"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gMe)"/>
    <g>
      <animateTransform attributeName="transform" type="rotate" from="0 140 102" to="360 140 102" dur="5s" repeatCount="indefinite"/>
      <circle cx="140" cy="102" r="46" fill="none" stroke="#A7F3D0" stroke-width="14" stroke-dasharray="16 10"/>
      <circle cx="140" cy="102" r="22" fill="#0F172A" stroke="#F59E0B" stroke-width="5"/>
    </g>
    <g>
      <animateTransform attributeName="transform" type="rotate" from="360 212 126" to="0 212 126" dur="3.4s" repeatCount="indefinite"/>
      <circle cx="212" cy="126" r="28" fill="none" stroke="#FDE68A" stroke-width="10" stroke-dasharray="12 8"/>
      <circle cx="212" cy="126" r="12" fill="#0F172A"/>
    </g>
  </svg>`,
  "water-tanker": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gWt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0369A1"/><stop offset="55%" stop-color="#0F766E"/><stop offset="100%" stop-color="#6EE7B7"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gWt)"/>
    <path d="M0 152 Q80 138 160 152 T320 152 L320 200 L0 200 Z" fill="rgba(255,255,255,0.22)">
      <animate attributeName="d" values="M0 152 Q80 138 160 152 T320 152 L320 200 L0 200 Z; M0 152 Q80 164 160 152 T320 152 L320 200 L0 200 Z; M0 152 Q80 138 160 152 T320 152 L320 200 L0 200 Z" dur="3s" repeatCount="indefinite"/>
    </path>
    <g>
      <animateTransform attributeName="transform" type="translate" values="-10,0; 12,0; -10,0" dur="3.2s" repeatCount="indefinite"/>
      <rect x="64" y="74" width="128" height="58" rx="28" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M192 92 H234 L252 112 V132 H192 Z" fill="#F8FAFC"/>
      <rect x="200" y="98" width="28" height="16" rx="3" fill="#38BDF8"/>
      <circle cx="96" cy="142" r="16" fill="#1E293B" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 5">
        <animateTransform attributeName="transform" type="rotate" from="0 96 142" to="360 96 142" dur="1.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="164" cy="142" r="16" fill="#1E293B" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 5">
        <animateTransform attributeName="transform" type="rotate" from="0 164 142" to="360 164 142" dur="1.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="232" cy="142" r="16" fill="#1E293B" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 5">
        <animateTransform attributeName="transform" type="rotate" from="0 232 142" to="360 232 142" dur="1.6s" repeatCount="indefinite"/>
      </circle>
    </g>
  </svg>`,
  "agricultural-equipment": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gAg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#065F46"/><stop offset="60%" stop-color="#16A34A"/><stop offset="100%" stop-color="#FDE047"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gAg)"/>
    <path d="M0 135 Q100 112 200 135 T320 128 L320 200 L0 200 Z" fill="#064E3B"/>
    <g>
      <animateTransform attributeName="transform" type="rotate" values="-5 160 162; 6 160 162; -5 160 162" dur="3.4s" repeatCount="indefinite"/>
      <path d="M160 162 V88" stroke="#D1FAE5" stroke-width="6" stroke-linecap="round"/>
      <path d="M160 108 C160 72 115 54 88 58 C92 92 122 112 160 108 Z" fill="#A7F3D0"/>
      <path d="M160 120 C160 88 206 70 234 74 C228 106 198 124 160 120 Z" fill="#6EE7B7"/>
    </g>
  </svg>`,
  "carpenter": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gCa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#451A03"/><stop offset="55%" stop-color="#92400E"/><stop offset="100%" stop-color="#14532D"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gCa)"/>
    <rect x="64" y="122" width="192" height="24" rx="4" fill="#FDE68A" opacity="0.9"/>
    <g>
      <animateTransform attributeName="transform" type="translate" values="-14,-6; 14,6; -14,-6" dur="1.5s" repeatCount="indefinite"/>
      <path d="M88 64 L214 114 L204 128 L78 78 Z" fill="#E5E7EB"/>
      <rect x="206" y="106" width="38" height="22" rx="5" fill="#F59E0B" transform="rotate(22 206 106)"/>
    </g>
  </svg>`,
  "mason": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gMa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7C2D12"/><stop offset="55%" stop-color="#0F766E"/><stop offset="100%" stop-color="#14532D"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gMa)"/>
    <rect x="52" y="54" width="64" height="26" rx="4" fill="#FDBA74"/>
    <rect x="124" y="54" width="64" height="26" rx="4" fill="#FB923C">
      <animate attributeName="y" values="36;54;54" dur="2.6s" repeatCount="indefinite"/>
    </rect>
    <rect x="196" y="54" width="64" height="26" rx="4" fill="#FDBA74"/>
    <rect x="84" y="88" width="64" height="26" rx="4" fill="#FB923C"/>
    <rect x="156" y="88" width="64" height="26" rx="4" fill="#FDBA74"/>
    <rect x="52" y="122" width="64" height="26" rx="4" fill="#FDBA74"/>
    <rect x="124" y="122" width="64" height="26" rx="4" fill="#FB923C"/>
    <rect x="196" y="122" width="64" height="26" rx="4" fill="#FDBA74"/>
  </svg>`,
  "borewell": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gBo" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0F766E"/><stop offset="55%" stop-color="#064E3B"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gBo)"/>
    <rect x="0" y="142" width="320" height="58" fill="#0369A1" opacity="0.75"/>
    <path d="M132 34 L160 24 L188 34 L176 112 H144 Z" fill="rgba(255,255,255,0.22)" stroke="#E0F2FE" stroke-width="2"/>
    <rect x="154" y="30" width="12" height="142" rx="4" fill="#FDE047">
      <animate attributeName="y" values="26;38;26" dur="1.1s" repeatCount="indefinite"/>
    </rect>
    <circle cx="160" cy="172" r="14" fill="#BAE6FD" opacity="0.85">
      <animate attributeName="r" values="10;22;10" dur="1.6s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;0.25;0.9" dur="1.6s" repeatCount="indefinite"/>
    </circle>
  </svg>`,
  "painter": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gPa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0E7490"/><stop offset="55%" stop-color="#10B981"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gPa)"/>
    <rect x="76" y="42" width="120" height="84" rx="8" fill="rgba(255,255,255,0.18)">
      <animate attributeName="height" values="24;90;24" dur="2.8s" repeatCount="indefinite"/>
    </rect>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0,-10; 0,18; 0,-10" dur="2.8s" repeatCount="indefinite"/>
      <rect x="76" y="54" width="120" height="36" rx="10" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="3"/>
      <path d="M196 72 H222 V106 H160 V132" fill="none" stroke="#F8FAFC" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="148" y="130" width="24" height="44" rx="6" fill="#F59E0B"/>
    </g>
  </svg>`,
  "goods-transport": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gGt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#14532D"/><stop offset="60%" stop-color="#0F766E"/><stop offset="100%" stop-color="#38BDF8"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gGt)"/>
    <rect x="0" y="148" width="320" height="52" fill="#0F172A" opacity="0.65"/>
    <line x1="0" y1="174" x2="320" y2="174" stroke="#FDE68A" stroke-width="4" stroke-dasharray="24 18">
      <animate attributeName="stroke-dashoffset" values="0;42" dur="1s" repeatCount="indefinite"/>
    </line>
    <g>
      <animateTransform attributeName="transform" type="translate" values="-8,0; 10,-1.5; -8,0" dur="2.4s" repeatCount="indefinite"/>
      <rect x="58" y="76" width="124" height="62" rx="6" fill="#FDE68A"/>
      <path d="M182 90 H230 L254 114 V138 H182 Z" fill="#FFFFFF"/>
      <rect x="192" y="98" width="32" height="18" rx="3" fill="#3B80A1"/>
      <circle cx="96" cy="144" r="16" fill="#1E293B" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 5">
        <animateTransform attributeName="transform" type="rotate" from="0 96 144" to="360 96 144" dur="1.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="222" cy="144" r="16" fill="#1E293B" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 5">
        <animateTransform attributeName="transform" type="rotate" from="0 222 144" to="360 222 144" dur="1.2s" repeatCount="indefinite"/>
      </circle>
    </g>
  </svg>`,
  "drone-spray": `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs><linearGradient id="gDr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#064E3B"/><stop offset="55%" stop-color="#0284C7"/><stop offset="100%" stop-color="#34D399"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#gDr)"/>
    <path d="M0 156 Q160 132 320 156 L320 200 L0 200 Z" fill="#065F46"/>
    <g>
      <animateTransform attributeName="transform" type="translate" values="0,-6; 0,6; 0,-6" dur="2.2s" repeatCount="indefinite"/>
      <path d="M98 76 L222 76" stroke="#F8FAFC" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="98" cy="64" rx="28" ry="5" fill="#BAE6FD">
        <animate attributeName="rx" values="28;8;28" dur="0.25s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="222" cy="64" rx="28" ry="5" fill="#BAE6FD">
        <animate attributeName="rx" values="8;28;8" dur="0.25s" repeatCount="indefinite"/>
      </ellipse>
      <rect x="134" y="66" width="52" height="22" rx="8" fill="#F59E0B"/>
      <path d="M138 96 L112 146 M160 96 V148 M182 96 L208 146" stroke="#BAE6FD" stroke-width="3" stroke-dasharray="6 6">
        <animate attributeName="stroke-dashoffset" values="24;0" dur="0.9s" repeatCount="indefinite"/>
      </path>
    </g>
  </svg>`
};

const SERVICE_EQUIP_PARTS = {
  "tractor-rental": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5"/><circle cx="8" cy="8" r="1.8"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12h12M4 12l3-6h4l2 6"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10h8l2 3H3zM9 10V5h3"/></svg>`
  ],
  "electrician": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="9 1 3 9 8 9 7 15 13 7 8 7"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 2v4M11 2v4M4 6h8v3a4 4 0 0 1-8 0V6zM8 13v2"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="6" r="3.5"/><path d="M6.5 11h3M7 13.5h2"/></svg>`
  ],
  "plumber": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3a3 3 0 0 0-3 3l-4 4 2 2 4-4a3 3 0 0 0 3-3l-1.5 1.5-1-1z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8h5V4h4v4h3"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2s4 4.5 4 7.5a4 4 0 1 1-8 0C4 6.5 8 2 8 2z"/></svg>`
  ],
  "mechanic": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="2.5"/><path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.8 3.8l1.4 1.4M10.8 10.8l1.4 1.4"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13l7-7M9 3l4 4-2 2-4-4z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="10" height="7" rx="1.5"/><path d="M6 5V3h4v2"/></svg>`
  ],
  "water-tanker": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2s4 4.5 4 7.5a4 4 0 1 1-8 0C4 6.5 8 2 8 2z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="9" height="6" rx="3"/><circle cx="5" cy="13" r="1.5"/><circle cx="11" cy="13" r="1.5"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 10q3-2 6 0t6 0"/></svg>`
  ],
  "agricultural-equipment": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 14V7M8 8C8 5 5 3 2 3c0 3 2 5 6 5zM8 10c0-3 3-5 6-5 0 3-2 5-6 5z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12L12 3M10 3h3v3"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5"/><path d="M8 3v10M3 8h10"/></svg>`
  ],
  "carpenter": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13L11 5l2 2-8 8zM10 4l2-2 2 2-2 2"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5h12l-2 4H2zM11 9v4"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="10" height="10" rx="1"/><path d="M8 3v10"/></svg>`
  ],
  "mason": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="3" width="5" height="3"/><rect x="9" y="3" width="5" height="3"/><rect x="5" y="8" width="6" height="3"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13l4-4 6-4-4 6-4 2z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v9M5 11h6l-3 3z"/></svg>`
  ],
  "borewell": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v10M5 9l3 3 3-3M3 14h10"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 13L8 3l4 10H4z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3s3 3.5 3 6a3 3 0 1 1-6 0c0-2.5 3-6 3-6z"/></svg>`
  ],
  "painter": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="3" width="10" height="4" rx="1"/><path d="M12 5h2v4H8v4"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12l6-6 2 2-6 6H4z"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="8" height="8" rx="1"/><path d="M5 5a3 3 0 0 1 6 0"/></svg>`
  ],
  "goods-transport": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="1" y="5" width="8" height="6" rx="1"/><path d="M9 7h3l2 2v2H9z"/><circle cx="4" cy="13" r="1.3"/><circle cx="12" cy="13" r="1.3"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="10" height="10" rx="1.5"/><path d="M3 7h10"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8h12M10 5l3 3-3 3"/></svg>`
  ],
  "drone-spray": [
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="4" cy="4" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><path d="M5.5 5.5l5 5M10.5 5.5l-5 5"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3v6M5 11l-1 3M8 11v3M11 11l1 3"/></svg>`,
    `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8h12M6 5v6M10 5v6"/></svg>`
  ]
};

function buildEquipmentMorphTitle(serviceId, serviceName, fallbackIcon) {
  const parts = SERVICE_EQUIP_PARTS[serviceId] || [fallbackIcon];
  return Array.from(serviceName)
    .map((ch, idx) => {
      if (ch === " ") {
        return `<span class="eq-space">&nbsp;</span>`;
      }
      const equipSvg = parts[idx % parts.length];
      return `<span class="eq-char-slot" style="--i:${idx}"><span class="eq-mini-icon" aria-hidden="true">${equipSvg}</span><span class="eq-char">${ch}</span></span>`;
    })
    .join("");
}

function renderServices() {
  const query = state.query.trim().toLowerCase();

  const filtered = SERVICES.filter((service) => {
    const matchesCategory = state.filter === "all" || service.category === state.filter;
    if (!matchesCategory) return false;
    if (!query) return true;

    const haystack = [service.name, service.description, service.categoryLabel, ...service.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  if (filtered.length === 0) {
    servicesGrid.innerHTML = "";
    emptyQuery.textContent = state.query.trim() || "selected filter";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  const serviceDict = dict.services || {};

  servicesGrid.innerHTML = filtered
    .map((service) => {
      const tr = serviceDict[service.id] || {};
      const sName = tr.name || service.name;
      const sBadge = tr.badge || service.badge;
      const sDesc = tr.desc || service.description;
      const bookLabel = dict.bookNow || "Book Now";
      const rateLabel = dict.startingRate || "Starting Rate";

      return `
      <article class="service-card" data-service-id="${service.id}">
        <div class="card-media">
          ${SERVICE_ARTWORKS[service.id] || ""}
          <span class="availability-badge ${service.urgent ? "urgent" : ""}">${sBadge}</span>
          <div class="service-icon anim-${service.id}">${service.icon}</div>
        </div>
        <h3 class="service-title-row eq-morph-title" aria-label="${sName}">
          ${buildEquipmentMorphTitle(service.id, sName, service.icon)}
        </h3>
        <p class="service-desc">${sDesc}</p>
        <ul class="service-tags">
          ${service.tags.map((tag) => `<li>${tag}</li>`).join("")}
        </ul>
        <div class="card-footer">
          <div class="price-block">
            <small>${rateLabel}</small>
            <strong>${service.rate}</strong>
          </div>
          <button type="button" class="btn btn-primary btn-sm book-btn" data-service-id="${service.id}">
            ${bookLabel}
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

function setTodayMinDate() {
  const today = new Date().toISOString().split("T")[0];
  bookingDateInput.min = today;
  if (!bookingDateInput.value) {
    bookingDateInput.value = today;
  }
  const fromVal = bookingDateInput.value || today;
  bookingEndDateInput.min = fromVal;
  if (!bookingEndDateInput.value || bookingEndDateInput.value < fromVal) {
    bookingEndDateInput.value = fromVal;
  }
}

bookingDateInput.addEventListener("change", () => {
  if (!bookingDateInput.value) return;
  bookingEndDateInput.min = bookingDateInput.value;
  if (!bookingEndDateInput.value || bookingEndDateInput.value < bookingDateInput.value) {
    bookingEndDateInput.value = bookingDateInput.value;
  }
});

function getProviders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.providers);
    if (raw === null) {
      const seeded = DEFAULT_PROVIDERS.map((p) => ({ ...p, avatar: p.avatar || "", password: p.password || "1234" }));
      localStorage.setItem(STORAGE_KEYS.providers, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return DEFAULT_PROVIDERS.map((p) => ({ ...p, avatar: p.avatar || "", password: p.password || "1234" }));
  }
}

async function fetchProvidersForService(serviceName) {
  return getProviders().filter((p) => p.service === serviceName);
}

function refreshBookingsFromStorage() {
  loadStorage();
  renderAuthUI();
  if (!dashboardModal.hidden) renderBookingsDashboard();
}

function readAndResizeAvatar(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 180;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getProviderRating(providerId) {
  const reviewed = state.bookings.filter(
    (b) => b.providerId === providerId && b.review && Number(b.review.rating) > 0
  );
  if (reviewed.length === 0) return null;
  const avg = reviewed.reduce((sum, b) => sum + Number(b.review.rating), 0) / reviewed.length;
  return { avg: avg.toFixed(1), count: reviewed.length };
}

const modalProvidersSection = document.getElementById("modalProvidersSection");
const providerDetailView = document.getElementById("providerDetailView");
const providerDetailCard = document.getElementById("providerDetailCard");
const backToProvidersBtn = document.getElementById("backToProvidersBtn");
const proceedToBookBtn = document.getElementById("proceedToBookBtn");
const changeProviderBtn = document.getElementById("changeProviderBtn");
const selectedProviderBannerText = document.getElementById("selectedProviderBannerText");

let currentModalProviders = [];
let selectedProviderObj = null;

function setBookingStep(step) {
  modalProvidersSection.hidden = step !== "providers";
  providerDetailView.hidden = step !== "details";
  bookingForm.hidden = step !== "form";
}

let activeServiceProviders = [];

async function loadAndRenderModalProviders(serviceName, villageQuery = "") {
  activeServiceProviders = await fetchProvidersForService(serviceName);
  renderModalProviders(serviceName, villageQuery);
}

function renderModalProviders(serviceName, villageQuery = "") {
  const listEl = document.getElementById("modalProvidersList");
  const countEl = document.getElementById("modalProvidersCount");
  const allProviders = activeServiceProviders;
  const vq = villageQuery.trim().toLowerCase();

  const providers = vq
    ? allProviders.filter(
        (p) =>
          p.area.toLowerCase().includes(vq) ||
          p.name.toLowerCase().includes(vq)
      )
    : allProviders;

  currentModalProviders = providers;
  countEl.textContent = `${providers.length} Available`;
  if (providers.length === 0) {
    listEl.innerHTML = `<p class="provider-opt-details">No providers matched "${villageQuery.trim()}". Try clearing the village filter.</p>`;
    return;
  }

  listEl.innerHTML = providers
    .map((p) => {
      const rating = getProviderRating(p.providerId);
      const ratingBadge = rating ? ` • ★ ${rating.avg} (${rating.count})` : "";
      return `
      <div class="provider-option-card" data-provider-id="${p.providerId}" role="button" tabindex="0">
        <div class="provider-opt-top">
          <span class="provider-opt-name">${p.name} <small>(${p.providerId})${ratingBadge}</small></span>
          <span class="provider-opt-badge ${p.isNew ? "new" : ""}">${p.isNew ? "Newly Registered" : "Verified"}</span>
        </div>
        <div class="provider-opt-details">
          ${p.equipment} • ${p.experience} yrs exp<br />
          Area: ${p.area}
        </div>
        <div class="provider-opt-foot">
          <span class="provider-opt-rate">${p.rate}</span>
          <span class="provider-opt-call">View Details &rarr;</span>
        </div>
      </div>
    `;
    })
    .join("");
}

function showProviderDetails(provider) {
  selectedProviderObj = provider;
  const selectedInput = document.getElementById("selectedProviderName");
  selectedInput.value = `${provider.name} (${provider.providerId})`;
  selectedInput.dataset.providerId = provider.providerId;
  selectedProviderBannerText.textContent = `Booking with: ${provider.name} (${provider.providerId})`;

  const rating = getProviderRating(provider.providerId);
  const ratingText = rating ? `★ ${rating.avg} (${rating.count} review${rating.count > 1 ? "s" : ""})` : "New / Verified";

  providerDetailCard.innerHTML = `
    <span class="provider-opt-badge ${provider.isNew ? "new" : ""}">${provider.isNew ? "Newly Registered" : "Verified"} • ${provider.providerId}</span>
    <h4>${provider.name}</h4>
    <p class="provider-opt-details">${provider.equipment}</p>
    <div class="provider-detail-grid">
      <div><small>Starting Rate</small><strong>${provider.rate}</strong></div>
      <div><small>Experience</small><strong>${provider.experience} Years</strong></div>
      <div><small>Coverage Area</small><strong>${provider.area}</strong></div>
      <div><small>Availability</small><strong>${provider.availability}</strong></div>
      <div><small>Rating</small><strong>${ratingText}</strong></div>
      <div><small>Phone</small><strong><a href="tel:+91${provider.phone}" class="provider-opt-call">📞 ${provider.phone}</a></strong></div>
    </div>
    ${provider.email ? `<div class="provider-opt-foot"><span>Email:</span><a href="mailto:${provider.email}" class="provider-opt-mail">✉️ ${provider.email}</a></div>` : ""}
  `;

  setBookingStep("details");
}

document.getElementById("modalProvidersList").addEventListener("click", (e) => {
  const card = e.target.closest(".provider-option-card");
  if (!card) return;
  const provider = currentModalProviders.find((p) => p.providerId === card.dataset.providerId);
  if (provider) {
    showProviderDetails(provider);
  }
});

backToProvidersBtn.addEventListener("click", () => setBookingStep("providers"));
proceedToBookBtn.addEventListener("click", () => {
  setBookingStep("form");
  document.getElementById("customerName").focus();
});
changeProviderBtn.addEventListener("click", () => setBookingStep("providers"));

const modalVillageFilter = document.getElementById("modalVillageFilter");
modalVillageFilter.addEventListener("input", (e) => {
  const service = SERVICES.find((s) => s.id === bookingServiceId.value);
  if (service) {
    renderModalProviders(service.name, e.target.value);
  }
});

function openBookingModal(serviceId) {
  const service = SERVICES.find((s) => s.id === serviceId);
  if (!service) return;

  bookingServiceId.value = service.id;
  modalServiceCategory.textContent = service.categoryLabel;
  bookingModalTitle.textContent = `Book ${service.name}`;
  modalServiceRate.textContent = `Standard Rate: ${service.rate}`;

  bookingForm.reset();
  selectedProviderObj = null;
  modalVillageFilter.value = state.currentUser ? state.currentUser.village : "";
  loadAndRenderModalProviders(service.name, modalVillageFilter.value);
  setTodayMinDate();
  if (state.currentUser) {
    document.getElementById("customerName").value = state.currentUser.name;
    document.getElementById("customerPhone").value = state.currentUser.phone;
    document.getElementById("villageName").value = state.currentUser.village;
  }
  bookingError.hidden = true;
  bookingFormView.hidden = false;
  bookingSuccessView.hidden = true;
  setBookingStep("providers");
  bookingModal.hidden = false;
  modalVillageFilter.focus();
}

function closeModal(modalEl) {
  modalEl.hidden = true;
}

// Event: Filter Chips
filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => {
      c.classList.remove("active");
      c.setAttribute("aria-selected", "false");
    });
    chip.classList.add("active");
    chip.setAttribute("aria-selected", "true");
    state.filter = chip.dataset.filter;
    renderServices();
  });
});

// Event: Search Input & Form
searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  renderServices();
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = searchInput.value;
  renderServices();
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

resetFiltersBtn.addEventListener("click", () => {
  state.filter = "all";
  state.query = "";
  searchInput.value = "";
  filterChips.forEach((c) => {
    const isAll = c.dataset.filter === "all";
    c.classList.toggle("active", isAll);
    c.setAttribute("aria-selected", String(isAll));
  });
  renderServices();
});

// Event: Book Now Buttons (delegated)
servicesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".book-btn");
  if (!btn) return;
  openBookingModal(btn.dataset.serviceId);
});

// Event: Mobile Menu Toggle
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
});

mobileMenu.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  });
});

// Event: Booking Form Submit
bookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const village = document.getElementById("villageName").value.trim();
  const fromDate = bookingDateInput.value;
  const endDate = bookingEndDateInput.value;
  const timeSlot = document.getElementById("timeSlot").value;
  const notes = document.getElementById("bookingNotes").value.trim();
  const selectedInput = document.getElementById("selectedProviderName");
  const selectedProvider = selectedInput.value;
  const selectedProviderId = selectedInput.dataset.providerId || "";
  const service = SERVICES.find((s) => s.id === bookingServiceId.value);

  if (!name || !/^\d{10}$/.test(phone) || !village || !fromDate || !endDate) {
    bookingError.textContent = "Please enter your name, a valid 10-digit mobile number, village name, and preferred work dates.";
    bookingError.hidden = false;
    return;
  }

  if (endDate < fromDate) {
    bookingError.textContent = "End date cannot be earlier than from date.";
    bookingError.hidden = false;
    return;
  }

  const dateRange = fromDate === endDate ? fromDate : `${fromDate} to ${endDate}`;

  bookingError.hidden = true;
  loadStorage();
  let ref = "";
  for (let i = 0; i < 10; i++) {
    const candidate = `GS-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!state.bookings.some((b) => b.ref === candidate)) {
      ref = candidate;
      break;
    }
  }
  if (!ref) ref = `GS-${Date.now().toString().slice(-4)}`;

  const created = {
    ref,
    userPhone: state.currentUser ? state.currentUser.phone : phone,
    customerName: name,
    customerPhone: phone,
    notes,
    serviceName: service ? service.name : "Service",
    providerId: selectedProviderId,
    providerName: selectedProvider || "Nearest Available",
    village,
    date: dateRange,
    fromDate,
    endDate,
    timeSlot,
    status: "Pending",
    review: null
  };
  bookingRefId.textContent = created.ref;
  bookingSuccessSummary.textContent = `${created.serviceName}${selectedProvider ? ` with ${selectedProvider}` : ""} requested for ${village} (${dateRange}, ${timeSlot}).`;

  state.bookings.unshift(created);
  saveBookings();
  renderAuthUI();
  if (!dashboardModal.hidden) renderBookingsDashboard();
  showToast(`Booking ${created.ref} confirmed (Pending).`);

  bookingFormView.hidden = true;
  bookingSuccessView.hidden = false;
});

closeBookingModalBtn.addEventListener("click", () => closeModal(bookingModal));
doneBookingBtn.addEventListener("click", () => closeModal(bookingModal));

// Provider Modal Events
openProviderBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    providerForm.reset();
    providerError.hidden = true;
    providerFormView.hidden = false;
    providerSuccessView.hidden = true;
    providerModal.hidden = false;
    document.getElementById("providerName").focus();
  });
});

providerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("providerName").value.trim();
  const phone = document.getElementById("providerPhone").value.trim();
  const service = document.getElementById("providerService").value;
  const area = document.getElementById("providerArea").value.trim();

  if (!name || !/^\d{10}$/.test(phone) || !area) {
    providerError.textContent = "Please enter your name, a valid 10-digit mobile number, and service area.";
    providerError.hidden = false;
    return;
  }

  providerError.hidden = true;
  providerSuccessText.textContent = `Thank you, ${name}. Our block coordinator will call you on ${phone} to verify your ${service} listing for ${area}.`;
  providerFormView.hidden = true;
  providerSuccessView.hidden = false;
});

closeProviderModalBtn.addEventListener("click", () => closeModal(providerModal));
doneProviderBtn.addEventListener("click", () => closeModal(providerModal));

// Close modals on backdrop click or Escape key
[bookingModal, providerModal, authModal, dashboardModal].forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal(bookingModal);
    closeModal(providerModal);
    closeModal(authModal);
    closeModal(dashboardModal);
  }
});

// --- Realtime Auth, Registration & Bookings ---
function loadStorage() {
  try {
    state.currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.currentUser)) || null;
    state.bookings = JSON.parse(localStorage.getItem(STORAGE_KEYS.bookings)) || [];
  } catch {
    state.currentUser = null;
    state.bookings = [];
  }
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.users)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function saveCurrentUser(user) {
  state.currentUser = user;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  }
}

function saveBookings() {
  localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(state.bookings));
}

function playWelcomeChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === notes.length - 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.11);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.11);
      osc.stop(ctx.currentTime + i * 0.11 + 0.45);
    });
  } catch {
    // Ignore if audio is blocked
  }
}

function triggerLoginIntro(userName, subtitle = "Your VillBridge account is ready.") {
  const overlay = document.getElementById("loginIntroOverlay");
  if (!overlay) return;
  const titleEl = document.getElementById("introGreetingTitle");
  const subEl = document.getElementById("introGreetingSub");
  const skipBtn = document.getElementById("skipIntroBtn");

  titleEl.textContent = `Welcome, ${userName}!`;
  subEl.textContent = subtitle;
  overlay.classList.remove("closing");
  overlay.hidden = false;
  playWelcomeChime();

  const closeIntro = () => {
    if (overlay.hidden) return;
    overlay.classList.add("closing");
    setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove("closing");
    }, 420);
  };

  skipBtn.onclick = closeIntro;
  setTimeout(closeIntro, 2400);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

function getUserBookings() {
  if (!state.currentUser) return [];
  return state.bookings.filter((b) => b.userPhone === state.currentUser.phone);
}

const GUEST_AVATAR_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>`;

function closeProfileMenu() {
  profileDropdown.hidden = true;
  profileMenuBtn.setAttribute("aria-expanded", "false");
}

profileMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = !profileDropdown.hidden;
  profileDropdown.hidden = isOpen;
  profileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});

document.addEventListener("click", (e) => {
  if (!profileMenuWrap.contains(e.target)) {
    closeProfileMenu();
  }
});

profileDropdown.addEventListener("click", (e) => {
  if (e.target.closest(".profile-item")) {
    closeProfileMenu();
  }
});

function renderAuthUI() {
  const user = state.currentUser;
  const loggedIn = Boolean(user);

  profileGuestMenu.hidden = loggedIn;
  profileUserMenu.hidden = !loggedIn;
  mobileGuestActions.hidden = loggedIn;
  mobileUserActions.hidden = !loggedIn;

  if (loggedIn) {
    const initials = user.name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const count = getUserBookings().length;

    if (user.avatar) {
      userAvatar.innerHTML = `<img src="${user.avatar}" alt="${user.name}" class="avatar-img" />`;
    } else {
      userAvatar.textContent = initials || "U";
    }
    userDisplayName.textContent = user.name.split(" ")[0];
    profileMenuName.textContent = user.name;
    userDisplayVillage.textContent = user.village;
    bookingCountBadge.textContent = String(count);
    bookingCountBadge.hidden = count === 0;
    menuBookingCount.textContent = String(count);
    mobileBookingCount.textContent = String(count);
  } else {
    userAvatar.innerHTML = GUEST_AVATAR_SVG;
    userDisplayName.textContent = "Profile";
    bookingCountBadge.hidden = true;
  }
}

function switchAuthTab(mode) {
  const isLogin = mode === "login";
  loginTabBtn.classList.toggle("active", isLogin);
  loginTabBtn.setAttribute("aria-selected", String(isLogin));
  registerTabBtn.classList.toggle("active", !isLogin);
  registerTabBtn.setAttribute("aria-selected", String(!isLogin));

  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
  loginError.hidden = true;
  registerError.hidden = true;
}

function openAuthModal(mode = "login") {
  switchAuthTab(mode);
  authModal.hidden = false;
  if (mode === "login") {
    loginPhone.focus();
  } else {
    document.getElementById("regName").focus();
  }
}

function getBookingBadgeClass(status) {
  if (status === "Accepted" || status === "Completed" || status === "Provider Assigned" || status === "Accepted by Provider") {
    return "status-confirmed";
  }
  if (status === "Rejected" || status === "Declined" || status === "Cancelled") {
    return "status-declined";
  }
  return "status-pending";
}

function buildBookingCardMarkup(b) {
  const isRejected = b.status === "Rejected" || b.status === "Declined" || b.status === "Cancelled";
  const isAccepted = b.status === "Accepted" || b.status === "Completed" || b.status === "Accepted by Provider" || b.status === "Provider Assigned";
  const isCompleted = b.status === "Completed";

  const reviewHtml = b.review
    ? `<div class="submitted-review">★ ${b.review.rating}/5 — "${b.review.comment || "Great service!"}"</div>`
    : isCompleted
    ? `<form class="review-box" data-review-ref="${b.ref}">
        <span class="review-box-title">Rate &amp; Review Service</span>
        <div class="review-form-row">
          <select name="rating" aria-label="Rating">
            <option value="5">★★★★★ (5 - Excellent)</option>
            <option value="4">★★★★☆ (4 - Good)</option>
            <option value="3">★★★☆☆ (3 - Average)</option>
            <option value="2">★★☆☆☆ (2 - Fair)</option>
            <option value="1">★☆☆☆☆ (1 - Poor)</option>
          </select>
          <input type="text" name="comment" placeholder="Share your experience..." />
          <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
        </div>
      </form>`
    : "";

  return `
    <div class="booking-item">
      <div class="booking-item-top">
        <strong>${b.serviceName}</strong>
        <span class="status-pill ${getBookingBadgeClass(b.status)}">${b.status}</span>
      </div>
      <div class="booking-meta">
        Provider: ${b.providerName || "Nearest Available"}<br />
        ${b.village} • ${b.date} • ${b.timeSlot}
      </div>
      <div class="status-tracker">
        <span class="track-step ${!isRejected ? "active" : ""}">1. Pending</span>
        <span class="track-step ${isRejected ? "rejected" : isAccepted ? "active" : ""}">${isRejected ? `2. ${b.status}` : "2. Accepted"}</span>
        <span class="track-step ${isCompleted ? "active" : ""}">3. Completed</span>
      </div>
      <div class="booking-item-foot">
        <span class="booking-ref">Ref: ${b.ref}</span>
        ${
          b.status === "Pending" || b.status === "Finding Local Provider"
            ? `<button type="button" class="cancel-booking-btn" data-ref="${b.ref}">Cancel</button>`
            : b.status === "Cancelled"
            ? `<button type="button" class="remove-booking-btn" data-ref="${b.ref}">Remove</button>`
            : ""
        }
      </div>
      ${reviewHtml}
    </div>
  `;
}

function renderBookingsDashboard() {
  if (!state.currentUser) return;
  dashboardUserMeta.textContent = `${state.currentUser.name} (${state.currentUser.userType}) • ${state.currentUser.village}`;

  const userBookings = getUserBookings();
  if (userBookings.length === 0) {
    bookingsList.innerHTML = "";
    bookingsEmpty.hidden = false;
    return;
  }

  bookingsEmpty.hidden = true;
  bookingsList.innerHTML = userBookings.map(buildBookingCardMarkup).join("");
}

// Track Booking Modal Logic
const trackModal = document.getElementById("trackModal");
const closeTrackModalBtn = document.getElementById("closeTrackModal");
const trackSearchForm = document.getElementById("trackSearchForm");
const trackQueryInput = document.getElementById("trackQueryInput");
const trackResultsList = document.getElementById("trackResultsList");
const trackEmpty = document.getElementById("trackEmpty");

function renderTrackResults(queryStr) {
  const clean = queryStr.trim();
  if (!clean) return;
  loadStorage();
  const q = clean.toUpperCase();
  const matches = state.bookings.filter(
    (b) => b.ref.toUpperCase() === q || b.customerPhone === clean || b.userPhone === clean
  );
  if (matches.length === 0) {
    trackResultsList.innerHTML = "";
    trackEmpty.hidden = false;
    return;
  }
  trackEmpty.hidden = true;
  trackResultsList.innerHTML = matches.map(buildBookingCardMarkup).join("");
}

function openTrackModal(prefillQuery = "") {
  trackModal.hidden = false;
  if (prefillQuery) {
    trackQueryInput.value = prefillQuery;
    renderTrackResults(prefillQuery);
  } else if (state.currentUser) {
    trackQueryInput.value = state.currentUser.phone;
    renderTrackResults(state.currentUser.phone);
  } else {
    trackResultsList.innerHTML = "";
    trackEmpty.hidden = true;
  }
  trackQueryInput.focus();
}

document.querySelectorAll(".open-track-modal").forEach((btn) => {
  btn.addEventListener("click", () => openTrackModal());
});

document.getElementById("trackThisBookingBtn").addEventListener("click", () => {
  const ref = bookingRefId.textContent;
  closeModal(bookingModal);
  openTrackModal(ref);
});

closeTrackModalBtn.addEventListener("click", () => closeModal(trackModal));
trackModal.addEventListener("click", (e) => {
  if (e.target === trackModal) closeModal(trackModal);
});

trackSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  renderTrackResults(trackQueryInput.value);
});

function handleReviewSubmit(e) {
  const form = e.target.closest(".review-box");
  if (!form) return;
  e.preventDefault();
  const ref = form.dataset.reviewRef;
  const rating = Number(form.querySelector("select[name='rating']").value);
  const comment = form.querySelector("input[name='comment']").value.trim();

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    showToast("Rating must be between 1 and 5.");
    return;
  }

  loadStorage();
  const idx = state.bookings.findIndex((b) => b.ref === ref);
  if (idx < 0) {
    showToast("Booking not found.");
    return;
  }

  state.bookings[idx].review = {
    rating,
    comment,
    date: new Date().toISOString().split("T")[0]
  };
  saveBookings();
  showToast(`Thank you! Your ${rating}★ review for ${ref} has been saved.`);
  if (!dashboardModal.hidden) renderBookingsDashboard();
  if (!trackModal.hidden) renderTrackResults(trackQueryInput.value);
}

bookingsList.addEventListener("submit", handleReviewSubmit);
trackResultsList.addEventListener("submit", handleReviewSubmit);

function openDashboardModal() {
  renderBookingsDashboard();
  dashboardModal.hidden = false;
}

// Realtime Input Validation Hints
function bindPhoneHint(inputEl, hintEl) {
  inputEl.addEventListener("input", () => {
    const val = inputEl.value.replace(/\D/g, "");
    inputEl.value = val;
    if (!val) {
      hintEl.textContent = "";
      hintEl.className = "field-hint";
    } else if (/^\d{10}$/.test(val)) {
      hintEl.textContent = "✓ Valid 10-digit mobile number";
      hintEl.className = "field-hint valid";
    } else {
      hintEl.textContent = `${10 - val.length} more digit(s) needed`;
      hintEl.className = "field-hint invalid";
    }
  });
}

bindPhoneHint(loginPhone, loginPhoneHint);
bindPhoneHint(regPhone, regPhoneHint);

function updatePasswordHints() {
  const pass = regPassword.value;
  const confirm = regConfirmPassword.value;

  if (!pass) {
    regPasswordHint.textContent = "";
    regPasswordHint.className = "field-hint";
  } else if (pass.length >= 4) {
    regPasswordHint.textContent = "✓ Password length looks good";
    regPasswordHint.className = "field-hint valid";
  } else {
    regPasswordHint.textContent = "Minimum 4 characters required";
    regPasswordHint.className = "field-hint invalid";
  }

  if (!confirm) {
    regConfirmHint.textContent = "";
    regConfirmHint.className = "field-hint";
  } else if (pass === confirm) {
    regConfirmHint.textContent = "✓ Passwords match";
    regConfirmHint.className = "field-hint valid";
  } else {
    regConfirmHint.textContent = "Passwords do not match";
    regConfirmHint.className = "field-hint invalid";
  }
}

regPassword.addEventListener("input", updatePasswordHints);
regConfirmPassword.addEventListener("input", updatePasswordHints);

// Auth Button Events (optional modal triggers if present)
const openLoginBtn = document.getElementById("openLoginBtn");
const openRegisterBtn = document.getElementById("openRegisterBtn");
const mobileLoginBtn = document.getElementById("mobileLoginBtn");
const mobileRegisterBtn = document.getElementById("mobileRegisterBtn");
if (openLoginBtn) openLoginBtn.addEventListener("click", () => openAuthModal("login"));
if (openRegisterBtn) openRegisterBtn.addEventListener("click", () => openAuthModal("register"));
if (mobileLoginBtn) mobileLoginBtn.addEventListener("click", () => openAuthModal("login"));
if (mobileRegisterBtn) mobileRegisterBtn.addEventListener("click", () => openAuthModal("register"));
document.getElementById("switchToRegisterBtn").addEventListener("click", () => switchAuthTab("register"));
document.getElementById("switchToLoginBtn").addEventListener("click", () => switchAuthTab("login"));
loginTabBtn.addEventListener("click", () => switchAuthTab("login"));
registerTabBtn.addEventListener("click", () => switchAuthTab("register"));
closeAuthModalBtn.addEventListener("click", () => closeModal(authModal));

// Login Submit
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = loginPhone.value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!/^\d{10}$/.test(phone) || !password) {
    loginError.textContent = "Please enter your 10-digit mobile number and password.";
    loginError.hidden = false;
    return;
  }

  const user = getUsers().find((u) => u.phone === phone && u.password === password);
  if (!user) {
    loginError.textContent = "Invalid mobile number or password. New users can register in the next tab.";
    loginError.hidden = false;
    return;
  }

  loginError.hidden = true;
  saveCurrentUser(user);
  renderAuthUI();
  closeModal(authModal);
  loginForm.reset();
  loginPhoneHint.textContent = "";
  triggerLoginIntro(user.name, `${user.village} • ${user.userType}`);
  showToast(`Welcome back, ${user.name}!`);
});

// Service User Registration Submit
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = regPhone.value.trim();
  const village = document.getElementById("regVillage").value.trim();
  const userType = document.getElementById("regUserType").value;
  const password = regPassword.value;
  const confirm = regConfirmPassword.value;

  if (!name || !/^\d{10}$/.test(phone) || !village || password.length < 4 || password !== confirm) {
    registerError.textContent = "Please complete all fields with a valid 10-digit mobile number and matching password (min 4 chars).";
    registerError.hidden = false;
    return;
  }

  const users = getUsers();
  if (users.some((u) => u.phone === phone)) {
    registerError.textContent = "An account with this mobile number already exists. Please login instead.";
    registerError.hidden = false;
    return;
  }

  const newUser = { name, phone, village, userType, password };
  users.push(newUser);
  saveUsers(users);
  saveCurrentUser(newUser);

  registerError.hidden = true;
  renderAuthUI();
  closeModal(authModal);
  registerForm.reset();
  regPhoneHint.textContent = "";
  regPasswordHint.textContent = "";
  regConfirmHint.textContent = "";
  triggerLoginIntro(name, `${village} • ${userType}`);
  showToast(`Account created! Welcome to VillBridge, ${name}.`);
});

// Logout & Dashboard Events
function handleLogout() {
  saveCurrentUser(null);
  closeModal(dashboardModal);
  window.location.replace("login.html");
}

document.getElementById("logoutBtn").addEventListener("click", handleLogout);
document.getElementById("mobileLogoutBtn").addEventListener("click", handleLogout);
document.getElementById("openDashboardBtn").addEventListener("click", openDashboardModal);
document.getElementById("mobileDashboardBtn").addEventListener("click", openDashboardModal);
closeDashboardModalBtn.addEventListener("click", () => closeModal(dashboardModal));
document.getElementById("browseServicesFromDash").addEventListener("click", () => closeModal(dashboardModal));

// Edit User Profile Modal Logic
const editUserProfileModal = document.getElementById("editUserProfileModal");
const editUserProfileForm = document.getElementById("editUserProfileForm");
const editUserProfileError = document.getElementById("editUserProfileError");
const editUserAvatarPreview = document.getElementById("editUserAvatarPreview");
const editUserPhotoInput = document.getElementById("editUserPhotoInput");
const removeUserPhotoBtn = document.getElementById("removeUserPhotoBtn");
const toggleUserPasswordBtn = document.getElementById("toggleUserPasswordBtn");
const userPasswordChangeFields = document.getElementById("userPasswordChangeFields");
const editUserCurrentPassword = document.getElementById("editUserCurrentPassword");
const editUserPasswordInput = document.getElementById("editUserPassword");
const editUserConfirmPasswordInput = document.getElementById("editUserConfirmPassword");
const editUserPassHint = document.getElementById("editUserPassHint");
const editUserConfirmHint = document.getElementById("editUserConfirmHint");
let pendingUserAvatar = null;

function updateEditUserPasswordHints() {
  const pass = editUserPasswordInput.value;
  const confirm = editUserConfirmPasswordInput.value;

  if (!pass) {
    editUserPassHint.textContent = "";
    editUserPassHint.className = "field-hint";
  } else if (pass.length >= 4) {
    editUserPassHint.textContent = "✓ Password length looks good";
    editUserPassHint.className = "field-hint valid";
  } else {
    editUserPassHint.textContent = "Minimum 4 characters required";
    editUserPassHint.className = "field-hint invalid";
  }

  if (!confirm) {
    editUserConfirmHint.textContent = "";
    editUserConfirmHint.className = "field-hint";
  } else if (pass === confirm) {
    editUserConfirmHint.textContent = "✓ Passwords match";
    editUserConfirmHint.className = "field-hint valid";
  } else {
    editUserConfirmHint.textContent = "Passwords do not match";
    editUserConfirmHint.className = "field-hint invalid";
  }
}

function resetEditUserPasswordPanel() {
  userPasswordChangeFields.hidden = true;
  toggleUserPasswordBtn.textContent = "Change Password";
  toggleUserPasswordBtn.setAttribute("aria-expanded", "false");
  editUserCurrentPassword.value = "";
  editUserPasswordInput.value = "";
  editUserConfirmPasswordInput.value = "";
  editUserPassHint.textContent = "";
  editUserPassHint.className = "field-hint";
  editUserConfirmHint.textContent = "";
  editUserConfirmHint.className = "field-hint";
}

toggleUserPasswordBtn.addEventListener("click", () => {
  const isOpen = !userPasswordChangeFields.hidden;
  if (isOpen) {
    resetEditUserPasswordPanel();
  } else {
    userPasswordChangeFields.hidden = false;
    toggleUserPasswordBtn.textContent = "Cancel";
    toggleUserPasswordBtn.setAttribute("aria-expanded", "true");
    editUserCurrentPassword.focus();
  }
});

editUserPasswordInput.addEventListener("input", updateEditUserPasswordHints);
editUserConfirmPasswordInput.addEventListener("input", updateEditUserPasswordHints);

function renderEditUserAvatarPreview(name, avatar) {
  if (avatar) {
    editUserAvatarPreview.innerHTML = `<img src="${avatar}" alt="${name}" class="avatar-img" />`;
  } else {
    const initials = (name || "U").split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
    editUserAvatarPreview.textContent = initials || "U";
  }
}

editUserPhotoInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    pendingUserAvatar = await readAndResizeAvatar(file);
    renderEditUserAvatarPreview(document.getElementById("editUserName").value, pendingUserAvatar);
  } catch {
    showToast("Could not load image file.");
  }
});

removeUserPhotoBtn.addEventListener("click", () => {
  pendingUserAvatar = "";
  editUserPhotoInput.value = "";
  renderEditUserAvatarPreview(document.getElementById("editUserName").value, "");
});

function openEditUserProfileModal() {
  if (!state.currentUser) return;
  document.getElementById("editUserName").value = state.currentUser.name || "";
  document.getElementById("editUserPhone").value = state.currentUser.phone || "";
  document.getElementById("editUserVillage").value = state.currentUser.village || "";
  document.getElementById("editUserType").value = state.currentUser.userType || "Farmer";
  resetEditUserPasswordPanel();
  pendingUserAvatar = state.currentUser.avatar || "";
  editUserPhotoInput.value = "";
  renderEditUserAvatarPreview(state.currentUser.name, pendingUserAvatar);
  editUserProfileError.hidden = true;
  editUserProfileModal.hidden = false;
  document.getElementById("editUserName").focus();
}

document.getElementById("openEditUserProfileBtn").addEventListener("click", openEditUserProfileModal);
document.getElementById("mobileEditProfileBtn").addEventListener("click", openEditUserProfileModal);
document.getElementById("closeEditUserProfileModal").addEventListener("click", () => closeModal(editUserProfileModal));
document.getElementById("cancelEditUserProfileBtn").addEventListener("click", () => closeModal(editUserProfileModal));
editUserProfileModal.addEventListener("click", (e) => {
  if (e.target === editUserProfileModal) closeModal(editUserProfileModal);
});

editUserProfileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!state.currentUser) return;

  const name = document.getElementById("editUserName").value.trim();
  const phone = document.getElementById("editUserPhone").value.replace(/\D/g, "");
  const village = document.getElementById("editUserVillage").value.trim();
  const userType = document.getElementById("editUserType").value;
  const currentPassword = editUserCurrentPassword.value;
  const newPassword = editUserPasswordInput.value;
  const confirmPassword = editUserConfirmPasswordInput.value;
  const changingPassword = !userPasswordChangeFields.hidden || Boolean(currentPassword || newPassword || confirmPassword);

  if (!name || !/^\d{10}$/.test(phone) || !village) {
    editUserProfileError.textContent = "Please enter your name, a valid 10-digit mobile number, and village.";
    editUserProfileError.hidden = false;
    return;
  }

  const oldPhone = state.currentUser.phone;
  const users = getUsers();
  if (phone !== oldPhone && users.some((u) => u.phone === phone)) {
    editUserProfileError.textContent = "Another account already uses that mobile number.";
    editUserProfileError.hidden = false;
    return;
  }

  const idx = users.findIndex((u) => u.phone === oldPhone);
  const existingPassword = idx >= 0 ? users[idx].password : "";

  if (changingPassword) {
    if (existingPassword && currentPassword !== existingPassword) {
      editUserProfileError.textContent = "Current password is incorrect.";
      editUserProfileError.hidden = false;
      return;
    }
    if (!newPassword || newPassword.length < 4) {
      editUserProfileError.textContent = "New password must be at least 4 characters.";
      editUserProfileError.hidden = false;
      return;
    }
    if (newPassword !== confirmPassword) {
      editUserProfileError.textContent = "New password and confirm password do not match.";
      editUserProfileError.hidden = false;
      return;
    }
  }

  const updatedRecord = {
    ...(idx >= 0 ? users[idx] : {}),
    id: (idx >= 0 && users[idx].id) || state.currentUser.id || Date.now(),
    name,
    phone,
    village,
    userType,
    avatar: pendingUserAvatar || "",
    password: changingPassword ? newPassword : existingPassword
  };
  if (idx >= 0) {
    users[idx] = updatedRecord;
  } else {
    users.push(updatedRecord);
  }
  saveUsers(users);

  if (phone !== oldPhone) {
    loadStorage();
    state.bookings = state.bookings.map((b) => (b.userPhone === oldPhone ? { ...b, userPhone: phone } : b));
    saveBookings();
  }

  const publicUser = {
    id: updatedRecord.id,
    name: updatedRecord.name,
    phone: updatedRecord.phone,
    village: updatedRecord.village,
    userType: updatedRecord.userType,
    avatar: updatedRecord.avatar
  };
  saveCurrentUser(publicUser);
  refreshBookingsFromStorage();
  renderAuthUI();
  resetEditUserPasswordPanel();
  closeModal(editUserProfileModal);
  showToast(changingPassword ? "Profile and password updated!" : "Your profile has been updated!");
});

function handleBookingCardAction(e) {
  const cancelBtn = e.target.closest(".cancel-booking-btn");
  const removeBtn = e.target.closest(".remove-booking-btn");
  if (!cancelBtn && !removeBtn) return;

  const ref = (cancelBtn || removeBtn).dataset.ref;
  loadStorage();
  const idx = state.bookings.findIndex((b) => b.ref === ref);
  if (idx < 0) {
    showToast("Booking not found.");
    return;
  }

  if (cancelBtn) {
    state.bookings[idx].status = "Cancelled";
    saveBookings();
    refreshBookingsFromStorage();
    if (!trackModal.hidden) renderTrackResults(trackQueryInput.value);
    showToast(`Booking ${ref} cancelled.`);
    return;
  }

  state.bookings.splice(idx, 1);
  saveBookings();
  refreshBookingsFromStorage();
  if (!trackModal.hidden) renderTrackResults(trackQueryInput.value);
  showToast(`Booking ${ref} removed.`);
}

bookingsList.addEventListener("click", handleBookingCardAction);
trackResultsList.addEventListener("click", handleBookingCardAction);

// Cross-tab realtime sync
window.addEventListener("storage", () => {
  loadStorage();
  if (!state.currentUser) {
    window.location.replace("login.html");
    return;
  }
  renderAuthUI();
  if (!dashboardModal.hidden) renderBookingsDashboard();
});

// Language Switching
const languageSelect = document.getElementById("languageSelect");

function renderHeroVfxTitle(text) {
  const heroTitleEl = document.getElementById("heroTitle");
  if (!heroTitleEl) return;
  const words = String(text || "").trim().split(/\s+/);
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  const serviceDict = dict.services || {};

  heroTitleEl.innerHTML = words
    .map((word, idx) => {
      const svc = SERVICES[idx % SERVICES.length];
      const svcName = (serviceDict[svc.id] && serviceDict[svc.id].name) || svc.name;
      return `<span class="hvfx-word" style="--wi:${idx};" data-service="${svcName}" title="${svcName}">
        <span class="hvfx-blueprint" aria-hidden="true"></span>
        <span class="hvfx-ground-crack" aria-hidden="true"></span>
        <span class="hvfx-equip" aria-hidden="true">${svc.icon}</span>
        <span class="hvfx-shockwave" aria-hidden="true"></span>
        <span class="hvfx-service-tag" aria-hidden="true">${svc.icon}<span>${svcName}</span></span>
        <span class="hvfx-text">${word}</span>
      </span>`;
    })
    .join("");
}

function applyLanguage(langCode) {
  state.lang = TRANSLATIONS[langCode] ? langCode : "en";
  localStorage.setItem(STORAGE_KEYS.lang, state.lang);
  languageSelect.value = state.lang;

  const dict = TRANSLATIONS[state.lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      if (key === "heroTitle") {
        renderHeroVfxTitle(dict[key]);
      } else {
        el.textContent = dict[key];
      }
    }
  });

  if (dict.searchPlaceholder) {
    searchInput.placeholder = dict.searchPlaceholder;
  }

  renderServices();
}

languageSelect.addEventListener("change", (e) => {
  applyLanguage(e.target.value);
  const label = e.target.options[e.target.selectedIndex].text;
  showToast(`Language changed to ${label}`);
});

// Initialize
document.getElementById("yearNow").textContent = new Date().getFullYear();
loadStorage();
if (!state.currentUser) {
  window.location.replace("login.html");
}
getProviders();
const savedLang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
applyLanguage(savedLang);
renderAuthUI();
refreshBookingsFromStorage();
setTodayMinDate();

if (new URLSearchParams(window.location.search).get("welcome") === "1" && state.currentUser) {
  triggerLoginIntro(state.currentUser.name, `${state.currentUser.village} • ${state.currentUser.userType}`);
  window.history.replaceState({}, document.title, window.location.pathname);
}
