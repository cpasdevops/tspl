import type {
  AwardItem,
  ClientItem,
  CmsPage,
  DownloadItem,
  Enquiry,
  HeroSlide,
  JobOpening,
  Milestone,
  NetworkLocation,
  NewsArticle,
  Product,
  ProductCategory,
  SiteSettings,
  TeamMember,
} from '../types/cms';

export const MEDIA = {
  heroCnc: '/src/assets/images/hero_cnc_fabrication_1796129761501.jpg',
  heroCleanroom: '/src/assets/images/hero_cleanroom_facility_1796129759415.jpg',
  heroDoors: '/src/assets/images/hero_industrial_doors_1796129760333.jpg',
  prodCleanroomDoor: '/src/assets/images/product_cleanroom_doors_1796129762293.jpg',
  prodEnclosure: '/src/assets/images/product_sheet_metal_enclosure_1796129762081.jpg',
  qualityLab: '/src/assets/images/facility_quality_lab_1796129775044.jpg',
};

export const DEFAULT_LOGO_URL = '/assets/aistudio/logo_9f1c3791.png';

export const SEED_SITE_SETTINGS: SiteSettings = {
  companyName: 'TSPL',
  legalName: 'TechnoSteel Precision Ltd.',
  tagline: 'Shaping Materials for Tomorrow — Precision Sheet Metal Fabrication, Fire-Rated Doors & ISO Modular Clean Rooms',
  logoUrl: DEFAULT_LOGO_URL,
  phone: '+91 20 6742 8800',
  salesEmail: 'sales@tspl-manufacturing.com',
  supportEmail: 'engineering@tspl-manufacturing.com',
  hqAddress: 'Plot E-42, Chakan MIDC Phase II, Pune, Maharashtra 410501, India',
  plantAddress: 'Unit 1 & 2, Sector 4, Chakan Industrial Corridor, Pune 410501, India',
  mapLat: 18.7606,
  mapLng: 73.8636,
  workingHours: 'Mon – Sat, 08:30 AM – 06:30 PM IST',
  linkedinUrl: 'https://linkedin.com',
  youtubeUrl: 'https://youtube.com',
  xUrl: 'https://x.com',
  stats: [
    { label: 'Years of Precision Engineering', value: 28, suffix: '+', context: 'Continuous industrial operations since 1998' },
    { label: 'Production Floor Area', value: 240000, suffix: ' sq.ft', context: 'Automated CNC & powder-coating facilities' },
    { label: 'Cleanroom & Industrial Projects', value: 1450, suffix: '+', context: 'Commissioned across pharma, EV & energy' },
    { label: 'Global Export Markets', value: 32, suffix: '', context: 'CE, UL & EN-compliant deliveries worldwide' },
  ],
  updatedAt: '2026-11-15T10:00:00.000Z',
};

export const SEED_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-cnc-fabrication',
    eyebrow: 'ISO 9001:2015 Certified Manufacturing',
    title: 'Precision Sheet Metal Engineering at Industrial Scale',
    subtitle:
      'Automated 12kW fiber laser cutting, 7-axis CNC bending, and robotic welding delivering ±0.1 mm tolerance enclosures and structural assemblies.',
    ctaLabel: 'Explore Products',
    ctaLink: '/products',
    imageUrl: MEDIA.heroCnc,
    order: 1,
    published: true,
    updatedAt: '2026-11-10T08:00:00.000Z',
  },
  {
    id: 'slide-modular-cleanrooms',
    eyebrow: 'ISO Class 5 to Class 8 Turnkey Systems',
    title: 'Modular Clean Room Envelopes Built for Zero Contamination',
    subtitle:
      'Flush GI/SS304 modular wall partitions, walkable ceiling grids, pass boxes, and interlocking doors engineered for cGMP pharmaceutical facilities.',
    ctaLabel: 'View Cleanroom Systems',
    ctaLink: '/products/category/cleanroom-systems',
    imageUrl: MEDIA.heroCleanroom,
    order: 2,
    published: true,
    updatedAt: '2026-11-10T08:00:00.000Z',
  },
  {
    id: 'slide-fire-doors',
    eyebrow: 'UL 10C & BS 476 Part 22 Tested',
    title: 'Certified Fire-Rated & Heavy-Duty Industrial Steel Doors',
    subtitle:
      'Up to 180-minute fire resistance ratings with acoustic insulation, panic exit hardware, and custom architectural powder-coated finishes.',
    ctaLabel: 'Request Technical Quote',
    ctaLink: '/contact',
    imageUrl: MEDIA.heroDoors,
    order: 3,
    published: true,
    updatedAt: '2026-11-10T08:00:00.000Z',
  },
];

export const SEED_PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'cat-cleanroom',
    name: 'Cleanroom Systems',
    slug: 'cleanroom-systems',
    parentId: '',
    description: 'cGMP-compliant modular cleanroom wall panels, walkable ceilings, doors, and material transfer equipment.',
    imageUrl: MEDIA.heroCleanroom,
    order: 1,
    published: true,
  },
  {
    id: 'cat-cleanroom-doors',
    name: 'Cleanroom Doors',
    slug: 'cleanroom-doors',
    parentId: 'cat-cleanroom',
    description: 'Flush double-glazed stainless and GPSP doors with automatic drop seals and interlocking systems.',
    imageUrl: MEDIA.prodCleanroomDoor,
    order: 2,
    published: true,
  },
  {
    id: 'cat-cleanroom-panels',
    name: 'Modular Wall & Ceiling Panels',
    slug: 'modular-wall-panels',
    parentId: 'cat-cleanroom',
    description: 'PUF, PIR, and Rockwool insulated modular partition panels with progressive cam-lock joinery.',
    imageUrl: MEDIA.heroCleanroom,
    order: 3,
    published: true,
  },
  {
    id: 'cat-industrial-doors',
    name: 'Industrial & Fire Doors',
    slug: 'industrial-doors',
    parentId: '',
    description: 'Certified fire-rated hollow metal doors, acoustic studio/plant doors, and blast-resistant access doors.',
    imageUrl: MEDIA.heroDoors,
    order: 4,
    published: true,
  },
  {
    id: 'cat-fire-doors',
    name: 'Fire-Rated Steel Doors',
    slug: 'fire-rated-steel-doors',
    parentId: 'cat-industrial-doors',
    description: '60, 120, and 180-minute fire-rated doors tested to BS 476 Part 22 and UL 10C.',
    imageUrl: MEDIA.heroDoors,
    order: 5,
    published: true,
  },
  {
    id: 'cat-sheet-metal',
    name: 'Sheet Metal Fabrication',
    slug: 'sheet-metal-fabrication',
    parentId: '',
    description: 'Contract CNC fabrication, IP65 industrial enclosures, battery housings, and precision OEM assemblies.',
    imageUrl: MEDIA.prodEnclosure,
    order: 6,
    published: true,
  },
  {
    id: 'cat-enclosures',
    name: 'Electrical & Control Enclosures',
    slug: 'electrical-enclosures',
    parentId: 'cat-sheet-metal',
    description: 'IP55 / IP66 floor-standing and wall-mounted panels for switchgear, PLC automation, and data centers.',
    imageUrl: MEDIA.prodEnclosure,
    order: 7,
    published: true,
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-cr-flush-door',
    title: 'TS-CR45 Flush Cleanroom Door',
    slug: 'ts-cr45-flush-cleanroom-door',
    categoryId: 'cat-cleanroom-doors',
    sku: 'TSPL-CRD-045',
    summary: 'Airtight 45mm thick flush cleanroom door with double-glazed desiccant-filled vision glass and concealed automatic drop seal.',
    description:
      'Engineered specifically for ISO Class 5 through Class 8 pharmaceutical, biotechnology, and semiconductor zones. The TS-CR45 eliminates horizontal dust ledges through seamless flush glazing and micro-beveled frame profiles. Available in SS304 brushed finish or antimicrobial epoxy powder-coated GPSP steel with integrated electromagnetic interlocking.',
    gallery: [MEDIA.prodCleanroomDoor, MEDIA.heroCleanroom],
    specs: [
      { parameter: 'Leaf Thickness', value: '45 mm / 50 mm flush', standard: 'ISO 14644-4' },
      { parameter: 'Skin Material', value: '0.8 mm GPSP / SS304 / SS316L', standard: 'ASTM A240' },
      { parameter: 'Core Infill', value: 'High-density Honeycomb / PUF (40 kg/m³)', standard: 'cGMP Compliant' },
      { parameter: 'Vision Panel', value: 'Double-glazed 5 mm toughened flush glass', standard: 'EN 12150' },
      { parameter: 'Hardware Package', value: 'SS304 ball-bearing hinges, D-handle, concealed closer', standard: 'EN 1154' },
      { parameter: 'Air Leakage Rate', value: '< 0.8 m³/h·m² at 50 Pa', standard: 'EN 1026' },
    ],
    applications: [
      'Sterile Injectable Suites',
      'Microelectronics Fabrication',
      'Hospital Modular OT Complexes',
      'API & Formulation Corridors',
    ],
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    featured: true,
    published: true,
    seoTitle: 'TS-CR45 Flush Cleanroom Door | TSPL Cleanroom Systems',
    seoDescription: 'cGMP flush cleanroom door with airtight drop seals, SS304 hardware, and double-glazed vision glass.',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'prod-fire-door-120',
    title: 'TS-FD120 Heavy-Duty Fire-Rated Steel Door',
    slug: 'ts-fd120-fire-rated-steel-door',
    categoryId: 'cat-fire-doors',
    sku: 'TSPL-FRD-120',
    summary: '120-minute certified hollow metal double/single fire exit door equipped with UL-listed panic hardware and intumescent smoke seals.',
    description:
      'Constructed from precision-folded galvanized steel sheets with lock-seam edges and high-density mineral wool core, the TS-FD120 protects critical escape stairwells, transformer rooms, and industrial logistics corridors. Factory-prepared for panic exit devices, electromagnetic hold-open magnets, and fire-rated wired vision lites.',
    gallery: [MEDIA.heroDoors, MEDIA.prodCleanroomDoor],
    specs: [
      { parameter: 'Fire Rating', value: '120 Minutes Integrity & Insulation', standard: 'UL 10C / BS 476 Pt 22' },
      { parameter: 'Frame Profile', value: '1.6 mm GI Double Rebated Frame', standard: 'IS 3614 / EN 1634-1' },
      { parameter: 'Shutter Sheet', value: '1.2 mm GI Lock-Seam Construction', standard: 'ASTM A653' },
      { parameter: 'Core Insulation', value: '120 kg/m³ Ceramic / Rockwool Core', standard: 'Non-combustible A1' },
      { parameter: 'Acoustic Rating', value: 'Up to 38 dB STC', standard: 'ISO 10140' },
      { parameter: 'Surface Coating', value: '80-micron Pure Polyester Powder Coat', standard: 'RAL Custom Shades' },
    ],
    applications: [
      'Industrial Plant Fire Exits',
      'High-Voltage Switchgear Rooms',
      'Logistics Warehouses & Cold Stores',
      'Commercial High-Rise Stairwells',
    ],
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    featured: true,
    published: true,
    seoTitle: 'TS-FD120 Fire-Rated Steel Door | TSPL Industrial Doors',
    seoDescription: '120-minute UL 10C and BS 476 tested hollow metal fire doors with stainless panic exit hardware.',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'prod-ip66-enclosure',
    title: 'TS-ENC66 CNC Industrial Control Enclosure',
    slug: 'ts-enc66-cnc-control-enclosure',
    categoryId: 'cat-enclosures',
    sku: 'TSPL-ENC-066',
    summary: 'IP66-rated laser-cut and robotically welded sheet metal enclosure with continuous polyurethane gasket and thermal louver management.',
    description:
      'Designed for harsh factory floors, outdoor substations, and automated process lines. The TS-ENC66 features seamless robotically welded corners, 3-point stainless compression latching, removable galvanized mounting plates, and precision CNC louver arrays with optional NEMA 4X / IP66 environmental sealing.',
    gallery: [MEDIA.prodEnclosure, MEDIA.heroCnc],
    specs: [
      { parameter: 'Ingress Protection', value: 'IP66 / NEMA 4X', standard: 'IEC 60529' },
      { parameter: 'Impact Resistance', value: 'IK10 Mechanical Impact', standard: 'IEC 62262' },
      { parameter: 'Body Material', value: '1.5 mm – 2.0 mm CRCA / SS304 / SS316', standard: 'EN 10130' },
      { parameter: 'Sealing Gasket', value: 'Automated FIPFG Polyurethane Foam', standard: 'Continuous Seal' },
      { parameter: 'Finish', value: '7-Tank Pretreatment + Epoxy Polyester RAL 5003', standard: 'ASTM B117 1000h Salt Spray' },
      { parameter: 'Dimensional Tolerance', value: '±0.15 mm Laser & CNC Bend', standard: 'ISO 2768-mK' },
    ],
    applications: [
      'PLC & SCADA Control Systems',
      'EV Fast-Charging Cabinets',
      'Renewable Solar Inverter Housings',
      'Food & Chemical Washdown Zones',
    ],
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    featured: true,
    published: true,
    seoTitle: 'TS-ENC66 IP66 CNC Electrical Enclosure | TSPL Sheet Metal',
    seoDescription: 'Precision CNC fabricated IP66/IK10 electrical control cabinet with robotic seam welds and 1000-hour corrosion protection.',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'prod-modular-panel',
    title: 'TS-MP80 Progressive Cleanroom Partition Panel',
    slug: 'ts-mp80-cleanroom-partition-panel',
    categoryId: 'cat-cleanroom-panels',
    sku: 'TSPL-CRP-080',
    summary: '50mm to 100mm modular cleanroom wall panel with Rockwool/PIR core, concealed electrical conduits, and zero-silicone flush joints.',
    description:
      'Engineered for rapid onsite erection and future room reconfiguration without generating construction dust. Each panel integrates internal extruded aluminum framing, factory-installed return air riser cutouts, and chemically resistant PVDF or antimicrobial powder coatings.',
    gallery: [MEDIA.heroCleanroom, MEDIA.prodCleanroomDoor],
    specs: [
      { parameter: 'Panel Thickness', value: '50 mm / 80 mm / 100 mm', standard: 'Modular Grid 1200 mm' },
      { parameter: 'Core Options', value: 'Rockwool (144 kg/m³), PIR, Aluminum Honeycomb', standard: 'FM Approved Class 1' },
      { parameter: 'Thermal Conductivity', value: '0.022 W/m·K (PIR)', standard: 'EN 13165' },
      { parameter: 'Joint Width', value: '3 mm Silicone-Free EPDM Gasket', standard: 'cGMP Grade' },
      { parameter: 'Walkable Ceiling Load', value: '150 kg/m² Point & Uniform Load', standard: 'EN 1991' },
    ],
    applications: [
      'Biologics & Vaccine Suites',
      'Lithium-Ion Dry Rooms',
      'Optics & Precision Metrology Labs',
    ],
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    featured: true,
    published: true,
    seoTitle: 'TS-MP80 Modular Cleanroom Wall Panel | TSPL',
    seoDescription: 'FM-approved modular cleanroom wall and walkable ceiling panels with concealed utility routing.',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'prod-cnc-oem-chassis',
    title: 'TS-OEM Precision Laser-Cut Machine Chassis',
    slug: 'ts-oem-precision-machine-chassis',
    categoryId: 'cat-sheet-metal',
    sku: 'TSPL-OEM-210',
    summary: 'Heavy-gauge multi-axis CNC fabricated machine frames, acoustic canopies, and CMM-verified OEM sheet metal weldments.',
    description:
      'Partnering with global capital equipment, medical imaging, and industrial automation OEMs, TSPL delivers end-to-end DFM engineering, fiber-laser blanking up to 25mm mild steel, TIG/MIG robotic welding, hardware insertion, and full PPAP dimensional reporting.',
    gallery: [MEDIA.heroCnc, MEDIA.qualityLab],
    specs: [
      { parameter: 'Max Laser Capacity', value: '25 mm MS / 16 mm SS / 12 mm Al', standard: '12 kW Fiber Laser' },
      { parameter: 'Bending Capacity', value: '400 Ton × 4200 mm 7-Axis Press Brake', standard: '±0.2° Angular Repeatability' },
      { parameter: 'Inspection Verification', value: '3D CMM & Faro Arm PPAP Level 3', standard: 'ISO 9001:2015' },
      { parameter: 'Welding Certification', value: 'Robotic MIG / TIG & Spot Welding', standard: 'ISO 3834-2 / AWS D1.1' },
    ],
    applications: [
      'Medical Diagnostic Equipment Frames',
      'Semiconductor Tooling Cabinets',
      'Industrial Automation & Robotics Bases',
    ],
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    featured: false,
    published: true,
    seoTitle: 'TS-OEM Precision CNC Sheet Metal Chassis | TSPL',
    seoDescription: 'Contract CNC sheet metal fabrication with 12kW fiber lasers, robotic welding, and CMM inspection.',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
  {
    id: 'prod-acoustic-door',
    title: 'TS-AD52 Industrial Acoustic Attenuation Door',
    slug: 'ts-ad52-industrial-acoustic-door',
    categoryId: 'cat-industrial-doors',
    sku: 'TSPL-ACD-052',
    summary: '52 dB STC rated heavy steel acoustic door engineered for turbine halls, generator rooms, and automotive NVH test chambers.',
    description:
      'Multi-layered composite acoustic core paired with dual-perimeter magnetic compression seals and heavy-duty cam-lift hinges delivers laboratory-verified sound transmission loss up to 52 dB across low-frequency industrial noise spectra.',
    gallery: [MEDIA.heroDoors, MEDIA.qualityLab],
    specs: [
      { parameter: 'Acoustic Rating', value: 'STC 52 dB / Rw 50 dB', standard: 'ASTM E90 / ISO 10140' },
      { parameter: 'Leaf Thickness', value: '68 mm Multi-Layer Damped Core', standard: 'Heavy Duty Grade 4' },
      { parameter: 'Perimeter Seals', value: 'Triple EPDM Acoustic Compression Gaskets', standard: 'Zero-Threshold Option' },
      { parameter: 'Max Clear Opening', value: '3000 mm × 3200 mm Double Leaf', standard: 'Custom Engineered' },
    ],
    applications: [
      'Automotive NVH & Dynamometer Cells',
      'DG Set & Compressor Enclosures',
      'Power Plant Control Rooms',
    ],
    brochureUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    featured: false,
    published: true,
    seoTitle: 'TS-AD52 52dB Industrial Acoustic Door | TSPL',
    seoDescription: 'Heavy-duty STC 52 dB industrial acoustic steel doors for test chambers and generator halls.',
    updatedAt: '2026-11-12T09:00:00.000Z',
  },
];

export const SEED_PAGES: CmsPage[] = [
  {
    id: 'about',
    slug: 'about',
    section: 'Corporate',
    title: 'About TSPL',
    subtitle: 'Nearly three decades of precision sheet metal fabrication, certified door engineering, and turnkey cleanroom manufacturing.',
    heroImageUrl: MEDIA.heroCnc,
    bodyHtml: `<h2>Engineering Precision Since 1998</h2>
<p>TechnoSteel Precision Ltd. (TSPL) operates 240,000 sq. ft. of vertically integrated manufacturing across two automated plants in Pune's Chakan Industrial Corridor. From a boutique CNC fabrication workshop founded in 1998, we have grown into a trusted Tier-1 engineering partner for pharmaceutical leaders, power infrastructure OEMs, data center operators, and automotive manufacturers across 32 countries.</p>
<h3>Three Specialized Business Divisions</h3>
<ul>
  <li><strong>Cleanroom Architectural Systems:</strong> ISO Class 5–8 modular partition panels, walkable ceilings, flush doors, pass boxes, and cleanroom furniture built to cGMP and USFDA audit standards.</li>
  <li><strong>Industrial &amp; Fire-Rated Doors:</strong> UL 10C and BS 476 certified hollow metal fire doors (60–180 min), acoustic doors (up to 52 dB), and heavy-duty blast/radiation shielded doors.</li>
  <li><strong>Contract Sheet Metal Fabrication:</strong> High-mix, tight-tolerance CNC laser cutting, robotic welding, 7-tank automated powder coating, and electromechanical enclosure integration.</li>
</ul>
<h3>Integrated Design-to-Dispatch Control</h3>
<p>Every order flows through our 3D CAD/CAM engineering desk directly to networked Trumpf and Amada CNC machines, minimizing setup lead times and guaranteeing batch-to-batch repeatability verified by our in-house CMM metrology laboratory.</p>`,
    highlights: [
      { label: 'Established', value: '1998', detail: '28+ years of continuous operation' },
      { label: 'Workforce', value: '420+', detail: 'Engineers, certified welders & QA specialists' },
      { label: 'Annual Steel Capacity', value: '14,500 MT', detail: 'CRCA, GI, SS304, SS316L & Aluminum' },
    ],
    seoTitle: 'About TSPL | Precision Sheet Metal & Cleanroom Manufacturer',
    seoDescription: 'Learn about TSPL — 28+ years of ISO-certified sheet metal fabrication, fire doors, and modular cleanroom manufacturing.',
    published: true,
    updatedAt: '2026-11-10T08:00:00.000Z',
  },
  {
    id: 'vision',
    slug: 'vision',
    section: 'Corporate',
    title: 'Our Vision',
    subtitle: 'Setting the global benchmark for zero-defect architectural steel and precision industrial fabrication.',
    heroImageUrl: MEDIA.heroCleanroom,
    bodyHtml: `<h2>Global Leadership Through Manufacturing Excellence</h2>
<p>Our vision is to be the preferred engineering partner globally for controlled-environment envelopes, certified safety doors, and complex sheet metal assemblies—recognized equally for dimensional precision, transparent delivery schedules, and sustainable factory operations.</p>
<h3>Strategic Pillars for 2030</h3>
<ul>
  <li><strong>Autonomous Smart Manufacturing:</strong> Expanding lights-out CNC cell automation and real-time MES traceability from raw coil lot number to finished dispatch crate.</li>
  <li><strong>Carbon-Neutral Fabrication:</strong> Transitioning 85% of plant energy demand to captive rooftop solar and closed-loop zero-liquid-discharge pretreatment lines.</li>
  <li><strong>Global Compliance Readiness:</strong> Maintaining active third-party certifications across UL, CE, FM Approvals, and EN standards for seamless export execution.</li>
</ul>`,
    highlights: [
      { label: 'Quality Target', value: '< 150 PPM', detail: 'Zero-defect customer delivery benchmark' },
      { label: 'Renewable Energy', value: '68%', detail: 'Current rooftop solar share of plant load' },
      { label: 'Export Footprint', value: '32 Nations', detail: 'Expanding across Europe, MENA & ASEAN' },
    ],
    seoTitle: 'Corporate Vision | TSPL Manufacturing',
    seoDescription: 'TSPL vision for zero-defect sheet metal manufacturing, smart automation, and carbon-neutral operations.',
    published: true,
  },
  {
    id: 'mission',
    slug: 'mission',
    section: 'Corporate',
    title: 'Our Mission',
    subtitle: 'Delivering engineered reliability, rapid lead times, and measurable lifecycle value to every industrial customer.',
    heroImageUrl: MEDIA.qualityLab,
    bodyHtml: `<h2>Engineering Every Millimeter with Accountability</h2>
<p>We exist to solve demanding structural, safety, and contamination-control challenges through disciplined engineering, continuous investment in CNC technology, and responsive after-sales support.</p>
<h3>How We Deliver on Our Mission</h3>
<ul>
  <li><strong>Design for Manufacturability (DFM):</strong> Collaborating early with client architects and OEM engineers to optimize material utilization, structural rigidity, and assembly speed.</li>
  <li><strong>Uncompromising Material Traceability:</strong> Sourcing prime-grade steel and stainless coils exclusively from audited Tier-1 mills with full MTC (Mill Test Certificate) documentation.</li>
  <li><strong>On-Time, Every Time:</strong> Maintaining a 98.4% on-time dispatch rate across complex multi-phase turnkey cleanroom and export enclosure schedules.</li>
</ul>`,
    highlights: [
      { label: 'On-Time Dispatch', value: '98.4%', detail: 'Verified across last 12 quarters' },
      { label: 'Traceability', value: '100%', detail: 'Mill Test Certificates per production batch' },
      { label: 'Response SLA', value: '< 24 hrs', detail: 'Engineering DFM & quotation turnaround' },
    ],
    seoTitle: 'Corporate Mission | TSPL Manufacturing',
    seoDescription: 'Discover how TSPL delivers DFM engineering, full material traceability, and 98.4% on-time dispatch.',
    published: true,
  },
  {
    id: 'csr',
    slug: 'csr',
    section: 'Corporate',
    title: 'Corporate Social Responsibility',
    subtitle: 'Investing in vocational manufacturing skills, closed-loop environmental stewardship, and safe industrial communities.',
    heroImageUrl: MEDIA.heroDoors,
    bodyHtml: `<h2>Responsible Industrial Growth</h2>
<p>As a core industrial employer in Maharashtra, TSPL aligns its CSR initiatives with technical skill development, zero-waste manufacturing, and community health around our factory corridors.</p>
<h3>Key CSR Programs</h3>
<ul>
  <li><strong>TSPL CNC &amp; Welding Skill Academy:</strong> Annual stipend-backed training for 120+ local youth from rural ITIs in CNC programming, TIG welding, and metrology—with 82% direct placement across our supply chain.</li>
  <li><strong>Zero Liquid Discharge (ZLD) Pretreatment:</strong> 100% of water used in our 7-tank chemical pretreatment line is treated through multi-effect evaporation and recycled back into process baths.</li>
  <li><strong>Rooftop Solar &amp; Green Belt:</strong> Our 1.8 MWp captive solar array offsets over 2,100 tonnes of CO₂ annually while native afforestation covers 30% of our plant campus.</li>
</ul>`,
    highlights: [
      { label: 'Youth Trained', value: '640+', detail: 'Certified CNC & welding technicians since 2019' },
      { label: 'Water Recycled', value: '100%', detail: 'Zero Liquid Discharge pretreatment plant' },
      { label: 'CO₂ Offset', value: '2,100 T/yr', detail: 'From 1.8 MWp rooftop solar generation' },
    ],
    seoTitle: 'CSR & Sustainability | TSPL Manufacturing',
    seoDescription: 'TSPL initiatives in vocational CNC training, Zero Liquid Discharge water recycling, and solar manufacturing.',
    published: true,
  },
  {
    id: 'why-us',
    slug: 'why-us',
    section: 'Capabilities',
    title: 'Why Choose TSPL',
    subtitle: 'Single-source accountability from CAD engineering and CNC fabrication through surface finishing and site commissioning.',
    heroImageUrl: MEDIA.heroCnc,
    bodyHtml: `<h2>Built for Buyers Who Cannot Afford Rework</h2>
<p>Industrial delays cost far more than component price differences. Global EPC contractors, pharmaceutical facility heads, and capital-equipment OEMs select TSPL because every process—laser cutting, turret punching, bending, robotic welding, powder coating, and testing—happens under one roof.</p>
<h3>The TSPL Advantage</h3>
<ul>
  <li><strong>Vertical Integration:</strong> Zero outsourcing bottlenecks across sheet cutting, surface finishing, glazing, and hardware assembly.</li>
  <li><strong>Global Testing Pedigree:</strong> Independently fire-tested at UL, Exova Warringtonfire, and CBRI alongside IEC IP66/IK10 enclosure certifications.</li>
  <li><strong>Dedicated Project Engineering:</strong> Every turnkey cleanroom or OEM enclosure program is assigned a single project engineer providing weekly visual progress reports and CMM inspection dossiers.</li>
  <li><strong>Export-Grade Packaging:</strong> Fumigated ISPM-15 seaworthy crating with VCI corrosion inhibitors for damage-free global transit.</li>
</ul>`,
    highlights: [
      { label: 'In-House Processes', value: '100%', detail: 'Cutting, welding, coating & QC under one roof' },
      { label: 'Client Retention', value: '94%', detail: 'Repeat orders from enterprise OEMs & pharma' },
      { label: 'Audit Compliance', value: 'USFDA / EU', detail: 'Cleanroom documentation ready for regulatory audits' },
    ],
    seoTitle: 'Why Choose TSPL | Manufacturing Advantages',
    seoDescription: 'Discover why global pharma, power, and industrial OEMs choose TSPL for vertically integrated precision manufacturing.',
    published: true,
  },
  {
    id: 'infrastructure',
    slug: 'infrastructure',
    section: 'Operations',
    title: 'Manufacturing Infrastructure',
    subtitle: '240,000 sq. ft. of automated CNC machinery, automated sheet storage towers, and robotic fabrication cells.',
    heroImageUrl: MEDIA.heroCnc,
    bodyHtml: `<h2>Automated CNC Machinery Park</h2>
<p>Our two Chakan manufacturing plants are engineered for continuous multi-shift throughput with automated material flow, climate-controlled metrology rooms, and dedicated stainless-steel-only fabrication bays to prevent carbon steel cross-contamination.</p>
<h3>Core Production Equipment</h3>
<ul>
  <li><strong>Laser Cutting:</strong> 3 × 12 kW &amp; 6 kW CNC Fiber Laser systems with automated 24-pallet loading towers (max sheet 4000 × 2000 mm).</li>
  <li><strong>CNC Turret Punching:</strong> High-speed servo-electric turret punch presses with auto-index louvers and forming stations.</li>
  <li><strong>CNC Press Brakes:</strong> 8 × Synchronized 7-axis hydraulic and electric press brakes ranging from 80T to 400T with laser angle verification.</li>
  <li><strong>Automated Panel Line:</strong> Continuous roll-forming and high-pressure pentane-blown PUF/PIR injection presses for cleanroom partitions and doors.</li>
</ul>`,
    highlights: [
      { label: 'Fiber Laser Power', value: '12 kW', detail: 'Automated 24-pallet tower loading' },
      { label: 'Press Brake Fleet', value: '8 Units', detail: 'Up to 400 Ton × 4200 mm bed length' },
      { label: 'Dedicated SS Bay', value: '45,000 sq.ft', detail: 'Contamination-free SS304/SS316L fabrication' },
    ],
    seoTitle: 'Manufacturing Infrastructure | TSPL CNC Plants',
    seoDescription: 'Explore TSPL 240,000 sq. ft. manufacturing infrastructure featuring 12kW fiber lasers, CNC press brakes, and automated panel lines.',
    published: true,
  },
  {
    id: 'facilities',
    slug: 'facilities',
    section: 'Operations',
    title: 'Surface Finishing & Testing Facilities',
    subtitle: 'Automated 7-tank pretreatment, robotic powder coating, polyurethane FIPFG gasketing, and environmental testing.',
    heroImageUrl: MEDIA.prodEnclosure,
    bodyHtml: `<h2>End-to-End Finishing &amp; Assembly</h2>
<p>Superior corrosion resistance and cleanroom hygiene depend on flawless surface preparation and coating chemistry. TSPL operates fully conveyorized surface-treatment and assembly lines calibrated to international automotive and pharmaceutical standards.</p>
<h3>Specialized Plant Facilities</h3>
<ul>
  <li><strong>7-Tank Automated Pretreatment:</strong> Zirconium nano-conversion coating delivering 1,000+ hours ASTM B117 neutral salt-spray resistance.</li>
  <li><strong>Conveyorized Powder Coating:</strong> Twin quick-color-change Wagner electrostatic booths with 220°C infrared-assisted curing ovens capable of 4.5-meter components.</li>
  <li><strong>Robotic FIPFG Gasket Dispensing:</strong> CNC 3-axis Form-In-Place Foam Gasket cells ensuring seamless IP66/NEMA 4X enclosure sealing.</li>
  <li><strong>Cleanroom Mock-Up &amp; FAT Bay:</strong> Full-scale Factory Acceptance Test zone allowing clients to inspect door interlocks, flush glazing, and panel joints prior to shipment.</li>
</ul>`,
    highlights: [
      { label: 'Salt Spray Rating', value: '1,000+ hrs', detail: 'ASTM B117 verified coating durability' },
      { label: 'Max Coating Length', value: '4,500 mm', detail: 'Quick-change RAL architectural colors' },
      { label: 'Gasket Sealing', value: 'IP66 / 4X', detail: 'Robotic continuous polyurethane foam' },
    ],
    seoTitle: 'Finishing & Testing Facilities | TSPL',
    seoDescription: '7-tank zirconium pretreatment, automated powder coating, robotic FIPFG gasketing, and FAT bays at TSPL.',
    published: true,
  },
  {
    id: 'quality',
    slug: 'quality',
    section: 'Operations',
    title: 'Quality Assurance & Metrology',
    subtitle: 'ISO 9001:2015, ISO 14001, and ISO 45001 certified quality systems backed by CMM dimensional verification.',
    heroImageUrl: MEDIA.qualityLab,
    bodyHtml: `<h2>Zero-Compromise Quality Governance</h2>
<p>Quality at TSPL is engineered into the process rather than inspected at the dock. Every production traveler carries barcode-linked first-article inspection (FAI) clearances, weld parameter logs, and dry film thickness records.</p>
<h3>Metrology &amp; Laboratory Capabilities</h3>
<ul>
  <li><strong>3D Coordinate Measuring Machine (CMM):</strong> Mitutoyo bridge CMM (2000 × 1200 × 800 mm) plus portable Faro Laser Arm for large enclosure weldments.</li>
  <li><strong>Coating &amp; Corrosion Lab:</strong> Elcometer DFT gauges, cross-hatch adhesion testers, Mandrel bend testers, gloss meters, and in-house salt-spray fog chamber.</li>
  <li><strong>Cleanroom Air-Tightness Rig:</strong> Differential pressure decay test rig validating cleanroom door leakage rates below EN 1026 thresholds.</li>
  <li><strong>Traceable Documentation:</strong> Full IQ/OQ/PQ documentation packages for pharmaceutical clients and PPAP Level 3 dossiers for automotive/industrial OEMs.</li>
</ul>`,
    highlights: [
      { label: 'CMM Accuracy', value: '±2.5 µm', detail: 'Climate-controlled 20°C metrology lab' },
      { label: 'Certifications', value: 'ISO Trio', detail: 'ISO 9001, ISO 14001 & ISO 45001' },
      { label: 'Weld Qualification', value: 'ISO 3834-2', detail: 'Certified robotic & manual TIG/MIG welders' },
    ],
    seoTitle: 'Quality Assurance & Metrology | TSPL',
    seoDescription: 'ISO 9001:2015 quality assurance, CMM metrology lab, salt-spray testing, and IQ/OQ cleanroom validation at TSPL.',
    published: true,
  },
  {
    id: 'exports',
    slug: 'exports',
    section: 'Operations',
    title: 'Global Exports & Compliance',
    subtitle: 'Supplying CE, UL, and EN-certified cleanroom systems, fire doors, and OEM sheet metal to 32 countries.',
    heroImageUrl: MEDIA.heroDoors,
    bodyHtml: `<h2>Engineered for International Logistics &amp; Codes</h2>
<p>Exports account for over 42% of TSPL's annual revenue. Our export engineering desk aligns every specification with regional building codes, electrical standards, and customs documentation across Europe, the Middle East, North America, Africa, and Southeast Asia.</p>
<h3>Key Export Regions &amp; Standards</h3>
<ul>
  <li><strong>Middle East &amp; GCC:</strong> Civil Defence approved 120/180-minute fire-rated doors and district-cooling/oil &amp; gas IP66 enclosures.</li>
  <li><strong>Europe &amp; UK:</strong> EN 1634-1 fire doors, CE-marked machinery enclosures, and EU-GMP cleanroom turnkey exports.</li>
  <li><strong>North America:</strong> UL 10C door assemblies and NEMA 4X stainless steel control cabinets fabricated to imperial/metric CAD specifications.</li>
  <li><strong>Seaworthy Packaging:</strong> Moisture-barrier vacuum foil wraps, desiccant packs, and shock-monitored ISPM-15 export crates loaded at our dedicated container stuffing bay.</li>
</ul>`,
    highlights: [
      { label: 'Export Share', value: '42%', detail: 'Direct shipments to 32 global markets' },
      { label: 'Port Proximity', value: '115 km', detail: 'Direct expressway link to JNPT Nhava Sheva' },
      { label: 'Transit Damage', value: '< 0.08%', detail: 'ISPM-15 engineered seaworthy crating' },
    ],
    seoTitle: 'Global Exports | TSPL Industrial Manufacturing',
    seoDescription: 'TSPL exports UL, CE, and EN compliant cleanrooms, fire doors, and precision sheet metal assemblies to 32 countries.',
    published: true,
  },
];

export const SEED_MILESTONES: Milestone[] = [
  {
    id: 'ms-1998',
    year: '1998',
    title: 'Foundation of TSPL Precision Workshop',
    description: 'Established in Pune as a specialized sheet metal fabrication unit serving regional switchgear and industrial machinery builders.',
    metric: '12,000 sq.ft initial facility',
    order: 1,
    published: true,
  },
  {
    id: 'ms-2004',
    year: '2004',
    title: 'First CNC Turret Punch & ISO 9001 Certification',
    description: 'Commissioned our first automated CNC turret punching and bending line and achieved ISO 9001 quality management certification.',
    metric: 'ISO 9001 Certified',
    order: 2,
    published: true,
  },
  {
    id: 'ms-2010',
    year: '2010',
    title: 'Launch of Industrial & Fire-Rated Door Division',
    description: 'Expanded into engineered hollow metal fire doors and secured BS 476 Part 22 certification for 120-minute fire resistance.',
    metric: '120-min Fire Rating',
    order: 3,
    published: true,
  },
  {
    id: 'ms-2015',
    year: '2015',
    title: 'Modular Cleanroom Division & First European Export',
    description: 'Opened dedicated cGMP cleanroom panel and flush door manufacturing line, completing our first EU-GMP pharmaceutical export to Germany.',
    metric: '15+ Export Countries',
    order: 4,
    published: true,
  },
  {
    id: 'ms-2021',
    year: '2021',
    title: 'Chakan Unit 2 & Automated 12kW Fiber Laser Park',
    description: 'Inaugurated our 140,000 sq.ft Unit 2 facility with 24-pallet automated laser towers, robotic MIG/TIG cells, and ZLD powder coating.',
    metric: '240,000 sq.ft total footprint',
    order: 5,
    published: true,
  },
  {
    id: 'ms-2025',
    year: '2025',
    title: '1.8 MWp Solar Integration & 1,450+ Projects Milestone',
    description: 'Achieved 68% captive solar power utilization and crossed 1,450 commissioned cleanroom and industrial OEM programs across 32 countries.',
    metric: '32 Global Export Markets',
    order: 6,
    published: true,
  },
];

export const SEED_TEAM: TeamMember[] = [
  {
    id: 'team-rajesh',
    name: 'Rajeshwar Kulkarni',
    role: 'Managing Director & Founder',
    department: 'Executive Leadership',
    bio: 'Mechanical engineer with 32 years in precision sheet metal and turnkey industrial plant manufacturing. Leads strategic expansion and global OEM partnerships.',
    experience: '32 Years',
    order: 1,
    published: true,
  },
  {
    id: 'team-ananya',
    name: 'Ananya Deshmukh',
    role: 'Director — Cleanroom & Architectural Systems',
    department: 'Cleanroom Division',
    bio: 'Specializes in USFDA and EU-GMP sterile facility envelopes. Has overseen 400+ pharmaceutical and semiconductor cleanroom installations across Asia and Europe.',
    experience: '19 Years',
    order: 2,
    published: true,
  },
  {
    id: 'team-vikram',
    name: 'Vikramjit Singh Gill',
    role: 'VP — Manufacturing Operations & Automation',
    department: 'Operations',
    bio: 'Lean Six Sigma Black Belt overseeing CNC production scheduling, robotic welding automation, and 240,000 sq.ft plant efficiency across Unit 1 & Unit 2.',
    experience: '22 Years',
    order: 3,
    published: true,
  },
  {
    id: 'team-meera',
    name: 'Meera Nair',
    role: 'Head of Quality Assurance & Regulatory Compliance',
    department: 'Quality & Metrology',
    bio: 'Leads ISO 9001/14001/45001 systems, UL/BS fire-door test renewals, and CMM metrology verification across all export shipments.',
    experience: '17 Years',
    order: 4,
    published: true,
  },
  {
    id: 'team-siddharth',
    name: 'Siddharth Rao',
    role: 'General Manager — International Exports',
    department: 'Global Sales',
    bio: 'Manages channel partners, EPC bidding, and export compliance across GCC, Europe, ASEAN, and North America.',
    experience: '15 Years',
    order: 5,
    published: true,
  },
  {
    id: 'team-pradeep',
    name: 'Pradeep Joshi',
    role: 'Chief Design & DFM Engineer',
    department: 'Engineering',
    bio: 'Heads our 28-engineer SolidWorks & CAD/CAM team delivering custom enclosure thermal modeling, structural FEA, and rapid prototyping.',
    experience: '16 Years',
    order: 6,
    published: true,
  },
];

export const SEED_CLIENTS: ClientItem[] = [
  { id: 'cli-1', name: 'Cipla BioTech', sector: 'Pharmaceuticals', order: 1, published: true },
  { id: 'cli-2', name: 'Siemens Energy India', sector: 'Power & Switchgear', order: 2, published: true },
  { id: 'cli-3', name: 'Dr. Reddy’s Formulations', sector: 'Life Sciences', order: 3, published: true },
  { id: 'cli-4', name: 'ABB Electrification', sector: 'Industrial Automation', order: 4, published: true },
  { id: 'cli-5', name: 'Tata Autocomp EV', sector: 'Automotive & EV', order: 5, published: true },
  { id: 'cli-6', name: 'Serum Biologics', sector: 'Cleanroom Suites', order: 6, published: true },
  { id: 'cli-7', name: 'Schneider Grid Systems', sector: 'Data Centers', order: 7, published: true },
  { id: 'cli-8', name: 'Bharat Forge Industrial', sector: 'Heavy Engineering', order: 8, published: true },
];

export const SEED_NETWORK: NetworkLocation[] = [
  {
    id: 'net-pune-hq',
    name: 'TSPL Headquarters & Manufacturing Units 1 & 2',
    type: 'Manufacturing Plant',
    region: 'West India',
    city: 'Pune',
    country: 'India',
    address: 'Plot E-42, Chakan MIDC Phase II, Pune, Maharashtra 410501',
    phone: '+91 20 6742 8800',
    email: 'sales@tspl-manufacturing.com',
    published: true,
  },
  {
    id: 'net-hyderabad',
    name: 'Pharma Cleanroom Regional Office — Hyderabad',
    type: 'Regional Office',
    region: 'South India',
    city: 'Hyderabad',
    country: 'India',
    address: 'Suite 604, Genome Valley Business Park, Shameerpet, Hyderabad 500078',
    phone: '+91 40 2980 4410',
    email: 'south@tspl-manufacturing.com',
    published: true,
  },
  {
    id: 'net-ahmedabad',
    name: 'Gujarat Industrial Sales & Service Hub',
    type: 'Service Center',
    region: 'West India',
    city: 'Ahmedabad',
    country: 'India',
    address: '402 Titanium Corporate Tower, SG Highway, Ahmedabad 380054',
    phone: '+91 79 4012 3390',
    email: 'west@tspl-manufacturing.com',
    published: true,
  },
  {
    id: 'net-ncr',
    name: 'North India Engineering & OEM Office',
    type: 'Regional Office',
    region: 'North India',
    city: 'Gurugram',
    country: 'India',
    address: 'Tower B, 9th Floor, Udyog Vihar Phase IV, Gurugram 122015',
    phone: '+91 124 452 7700',
    email: 'north@tspl-manufacturing.com',
    published: true,
  },
  {
    id: 'net-dubai',
    name: 'TSPL MENA Export & Distribution Desk',
    type: 'Export Hub',
    region: 'Middle East',
    city: 'Dubai',
    country: 'United Arab Emirates',
    address: 'Jebel Ali Free Zone (JAFZA), South Zone 4, Warehouse S4-18, Dubai',
    phone: '+971 4 881 9240',
    email: 'mena@tspl-manufacturing.com',
    published: true,
  },
  {
    id: 'net-frankfurt',
    name: 'European Technical Liaison Office',
    type: 'Export Hub',
    region: 'Europe',
    city: 'Frankfurt',
    country: 'Germany',
    address: 'Hanauer Landstraße 291, 60314 Frankfurt am Main',
    phone: '+49 69 9001 4820',
    email: 'europe@tspl-manufacturing.com',
    published: true,
  },
];

export const SEED_NEWS: NewsArticle[] = [
  {
    id: 'news-laser-expansion',
    title: 'TSPL Commissions 12kW Automated Fiber Laser Cell at Chakan Plant 2',
    slug: 'tspl-commissions-12kw-fiber-laser-cell',
    category: 'Infrastructure',
    summary: 'New 24-pallet automated laser cutting tower increases heavy stainless steel blanking throughput by 45% for export OEM enclosures.',
    content:
      'TechnoSteel Precision Ltd. has commissioned a next-generation 12kW fiber laser cutting system integrated with a 24-pallet automated material storage tower at its Chakan Unit 2 plant. The investment cuts average setup times by 60% and enables lights-out overnight cutting of up to 16mm SS304 and 25mm mild steel sheets, shortening delivery cycles for European electrical OEMs and domestic EV charger manufacturers.',
    imageUrl: MEDIA.heroCnc,
    publishedDate: '2026-10-18',
    published: true,
  },
  {
    id: 'news-ul-renewal',
    title: 'TS-FD180 Fire Door Series Achieves 180-Minute UL 10C Positive Pressure Certification',
    slug: 'ts-fd180-achieves-ul-10c-certification',
    category: 'Certifications',
    summary: 'Independent positive-pressure furnace testing validates three-hour fire integrity for TSPL heavy-duty double leaf steel doors.',
    content:
      'Following rigorous full-scale furnace and hose-stream evaluation, TSPL’s TS-FD180 hollow metal fire-rated door assembly has secured UL 10C certification for up to 180 minutes of positive-pressure fire resistance. The certification expands our eligibility for hyperscale data center, metro rail, and GCC petrochemical fire-safety tenders.',
    imageUrl: MEDIA.heroDoors,
    publishedDate: '2026-09-04',
    published: true,
  },
  {
    id: 'news-pharma-turnkey',
    title: 'Completion of 65,000 sq.ft ISO Class 6 Sterile Cleanroom Envelope in Genome Valley',
    slug: 'completion-iso-class-6-cleanroom-genome-valley',
    category: 'Project Milestone',
    summary: 'Zero-punchlist handover of modular PIR panels, 140 flush SS304 cleanroom doors, and dynamic pass boxes completed 3 weeks ahead of schedule.',
    content:
      'TSPL’s Cleanroom Systems Division completed the full architectural envelope for a flagship biologics injectable facility in Hyderabad’s Genome Valley. Utilizing factory-prefabricated progressive panels and airtight flush doors pre-tested at our FAT bay, our installation team achieved USFDA-ready pressure cascade validation three weeks ahead of the client’s baseline schedule.',
    imageUrl: MEDIA.heroCleanroom,
    publishedDate: '2026-07-22',
    published: true,
  },
  {
    id: 'news-zld-award',
    title: 'TSPL Recognized for Sustainable Water Recycling in Surface Finishing Operations',
    slug: 'tspl-sustainable-water-recycling-award',
    category: 'Sustainability',
    summary: 'Closed-loop Zero Liquid Discharge pretreatment facility saves 4.2 million liters of freshwater annually across powder coating lines.',
    content:
      'The Maharashtra Industrial Environment Forum has awarded TSPL its Green Manufacturing Excellence honor for our closed-loop Zero Liquid Discharge (ZLD) 7-tank pretreatment system. Combined with our 1.8 MWp rooftop solar installation, the plant has reduced freshwater withdrawal in finishing operations to near zero.',
    imageUrl: MEDIA.qualityLab,
    publishedDate: '2026-05-14',
    published: true,
  },
];

export const SEED_AWARDS: AwardItem[] = [
  {
    id: 'awd-iso-9001',
    title: 'ISO 9001:2015 Quality Management System',
    issuer: 'TÜV SÜD South Asia',
    year: '2025',
    category: 'Quality Certification',
    description: 'Certified for design, manufacture, and supply of precision sheet metal enclosures, industrial doors, and modular cleanroom systems.',
    imageUrl: MEDIA.qualityLab,
    published: true,
  },
  {
    id: 'awd-ul-10c',
    title: 'UL 10C & BS 476 Part 22 Fire Resistance Listing',
    issuer: 'Underwriters Laboratories / Warringtonfire',
    year: '2026',
    category: 'Product Safety',
    description: 'Full positive-pressure fire test certification for 60, 120, and 180-minute single and double-leaf hollow metal door assemblies.',
    imageUrl: MEDIA.heroDoors,
    published: true,
  },
  {
    id: 'awd-eePC',
    title: 'Star Performer — Engineering Goods Export Excellence',
    issuer: 'EEPC India (Western Region)',
    year: '2025',
    category: 'Export Recognition',
    description: 'Awarded for sustained double-digit export growth of fabricated industrial enclosures and cleanroom systems to Europe and GCC.',
    imageUrl: MEDIA.heroCnc,
    published: true,
  },
  {
    id: 'awd-iso-14001',
    title: 'ISO 14001:2015 & ISO 45001:2018 Integrated EHS',
    issuer: 'BSI Group',
    year: '2024',
    category: 'Environment & Safety',
    description: 'Recognizes our Zero Liquid Discharge surface finishing lines, captive solar power plant, and zero-LTI shopfloor safety record.',
    imageUrl: MEDIA.heroCleanroom,
    published: true,
  },
  {
    id: 'awd-pharma-partner',
    title: 'Preferred Cleanroom Infrastructure Partner Award',
    issuer: 'Indian Pharmaceutical Alliance Summit',
    year: '2024',
    category: 'Industry Excellence',
    description: 'Honored for rapid-deployment modular cleanroom panels and airtight doors passing consecutive USFDA and MHRA inspections.',
    imageUrl: MEDIA.prodCleanroomDoor,
    published: true,
  },
];

export const SEED_DOWNLOADS: DownloadItem[] = [
  {
    id: 'dl-corp-brochure',
    title: 'TSPL Corporate Profile & Manufacturing Capabilities (2026)',
    category: 'Corporate Brochures',
    description: 'Complete overview of our Pune plants, CNC machinery list, certifications, and global project track record.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: '4.8 MB',
    fileType: 'PDF',
    requiresAuth: false,
    published: true,
  },
  {
    id: 'dl-cleanroom-catalog',
    title: 'Modular Cleanroom Wall Panels & Doors Technical Catalog',
    category: 'Product Catalogs',
    description: 'Detailed cross-sections, core material properties, hardware options, and cGMP finish charts.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: '6.2 MB',
    fileType: 'PDF',
    requiresAuth: false,
    published: true,
  },
  {
    id: 'dl-fire-door-manual',
    title: 'Fire-Rated & Acoustic Steel Doors Specification Guide',
    category: 'Product Catalogs',
    description: 'UL 10C & BS 476 fire ratings, frame profiles, wall-fixing details, and panic hardware compatibility.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: '3.9 MB',
    fileType: 'PDF',
    requiresAuth: false,
    published: true,
  },
  {
    id: 'dl-cad-cleanroom-dwg',
    title: 'BIM / AutoCAD Detail Pack — Flush Cleanroom Doors & Panels',
    category: 'CAD & Engineering Drawings',
    description: 'Architect-ready 2D DWG cross-sections, wall cutout dimensions, and interlocking conduit layouts.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: '8.4 MB',
    fileType: 'PDF / CAD',
    requiresAuth: true,
    published: true,
  },
  {
    id: 'dl-iso-ul-dossier',
    title: 'ISO 9001, ISO 14001 & UL 10C Compliance Certificate Dossier',
    category: 'Compliance & Quality',
    description: 'Verified audit copies of TSPL management system certificates and accredited fire test summaries for vendor registration.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: '5.1 MB',
    fileType: 'PDF',
    requiresAuth: true,
    published: true,
  },
  {
    id: 'dl-ip66-test-report',
    title: 'IEC 60529 IP66 & IK10 Enclosure Type Test Report Summary',
    category: 'Compliance & Quality',
    description: 'Third-party ingress protection, salt spray (1000 hrs), and impact test documentation for TS-ENC66 enclosures.',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSize: '2.7 MB',
    fileType: 'PDF',
    requiresAuth: true,
    published: true,
  },
];

export const SEED_JOBS: JobOpening[] = [
  {
    id: 'job-cnc-prog',
    title: 'Senior CNC Sheet Metal Programmer (CAD/CAM)',
    department: 'Production Engineering',
    location: 'Chakan Plant 2, Pune',
    employmentType: 'Full-time',
    experience: '4 – 8 Years',
    summary: 'Create optimized laser nesting and 7-axis press brake bending programs in SolidWorks, TruTops, and Radan for complex OEM enclosures.',
    requirements: [
      'B.E. / Diploma in Mechanical or Production Engineering',
      'Proficiency in SolidWorks Sheet Metal and Trumpf TruTops / Amada AP100',
      'Strong understanding of bend deductions, K-factors, and GD&T tolerances',
    ],
    published: true,
    postedDate: '2026-11-08',
  },
  {
    id: 'job-cleanroom-pm',
    title: 'Project Manager — Turnkey Cleanroom Installations',
    department: 'Cleanroom Division',
    location: 'Hyderabad / Pune (Travel 40%)',
    employmentType: 'Full-time',
    experience: '6 – 10 Years',
    summary: 'Lead onsite installation teams, cGMP documentation (IQ/OQ), and client coordination for pharmaceutical cleanroom envelope projects.',
    requirements: [
      'Proven track record delivering ISO Class 5–8 pharmaceutical cleanrooms',
      'Familiarity with USFDA / EU-GMP audit protocols and HVAC interface coordination',
      'Strong AutoCAD reading, scheduling, and subcontractor management skills',
    ],
    published: true,
    postedDate: '2026-11-02',
  },
  {
    id: 'job-qa-cmm',
    title: 'Quality Assurance Engineer — CMM & Vendor Audits',
    department: 'Quality & Metrology',
    location: 'Chakan Plant 1, Pune',
    employmentType: 'Full-time',
    experience: '3 – 6 Years',
    summary: 'Operate Mitutoyo CMM for First Article Inspection (FAI), compile PPAP Level 3 dossiers, and oversee powder coating DFT/salt-spray lab testing.',
    requirements: [
      'Hands-on experience with bridge CMM programming (MCOSMOS / PC-DMIS)',
      'Working knowledge of ISO 9001:2015, 7 QC tools, and root-cause CAPA',
      'Experience inspecting sheet metal weldments and painted enclosures',
    ],
    published: true,
    postedDate: '2026-10-25',
  },
  {
    id: 'job-export-sales',
    title: 'International Business Development Manager (MENA & Europe)',
    department: 'Global Exports',
    location: 'Pune HQ / Hybrid',
    employmentType: 'Full-time',
    experience: '5 – 9 Years',
    summary: 'Grow OEM sheet metal and certified fire-door accounts across Europe and GCC through technical tendering and EPC relationship management.',
    requirements: [
      'B2B technical sales experience in industrial fabrication, doors, or building materials',
      'Understanding of Incoterms, UL/CE compliance standards, and export costing',
      'Strong commercial negotiation and technical presentation skills',
    ],
    published: true,
    postedDate: '2026-10-19',
  },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  {
    id: 'enq-seed-01',
    userId: '',
    fullName: 'Arvind Subramanian',
    company: 'Biovance Pharma Pvt. Ltd.',
    email: 'arvind.s@biovancepharma.example',
    phone: '+91 98201 44512',
    subject: 'RFQ: 65 Flush Cleanroom Doors & 1,800 sq.m PIR Panels',
    productId: 'prod-cr-flush-door',
    productTitle: 'TS-CR45 Flush Cleanroom Door',
    message: 'Requesting budgetary quote and delivery lead time for our new sterile vial filling suite in Vizag. All doors require SS304 frame with magnetic interlocks.',
    status: 'quoted',
    notes: 'Sent technical compliance sheet and commercial quote #TS-26-412.',
    createdAt: '2026-11-24T11:20:00.000Z',
    monthKey: '2026-11',
  },
  {
    id: 'enq-seed-02',
    userId: '',
    fullName: 'Marcus Weber',
    company: 'NordGrid Switchgear GmbH',
    email: 'm.weber@nordgrid.example',
    phone: '+49 171 552 8901',
    subject: 'Annual Rate Contract — IP66 Control Cabinets (400 units/yr)',
    productId: 'prod-ip66-enclosure',
    productTitle: 'TS-ENC66 CNC Industrial Control Enclosure',
    message: 'Looking for an ISO 9001 sheet metal partner for 2mm SS304 IP66 cabinets with FIPFG gasket and RAL 7035 coating. STEP files ready upon NDA.',
    status: 'in_review',
    notes: 'DFM engineering desk reviewing STEP drawings.',
    createdAt: '2026-11-28T09:15:00.000Z',
    monthKey: '2026-11',
  },
  {
    id: 'enq-seed-03',
    userId: '',
    fullName: 'Nadia Al-Mansoori',
    company: 'Gulf Logistics Infrastructure LLC',
    email: 'nadia@gulflogistics.example',
    phone: '+971 50 412 7800',
    subject: 'UL 10C 120-Minute Fire Doors for Dubai Cold Storage Hub',
    productId: 'prod-fire-door-120',
    productTitle: 'TS-FD120 Heavy-Duty Fire-Rated Steel Door',
    message: 'Need 42 double-leaf fire exit doors with UL-listed stainless panic bars and 300x600mm vision panels for Q1 2027 delivery to Jebel Ali.',
    status: 'new',
    notes: '',
    createdAt: '2026-12-01T06:40:00.000Z',
    monthKey: '2026-12',
  },
  {
    id: 'enq-seed-04',
    userId: '',
    fullName: 'Rohan Deshpande',
    company: 'Apex EV Mobility Systems',
    email: 'rohan.d@apexev.example',
    phone: '+91 98230 77814',
    subject: 'Prototype & Batch Fabrication — 120kW DC Charger Enclosures',
    productId: 'prod-cnc-oem-chassis',
    productTitle: 'TS-OEM Precision Laser-Cut Machine Chassis',
    message: 'Seeking 5 prototype units in 3 weeks followed by 50 units/month production run with 1000h salt spray powder coat.',
    status: 'quoted',
    notes: 'Prototypes approved; negotiating Q1 schedule.',
    createdAt: '2026-10-14T14:05:00.000Z',
    monthKey: '2026-10',
  },
  {
    id: 'enq-seed-05',
    userId: '',
    fullName: 'Deepika Menon',
    company: 'Helios Acoustics & Testing',
    email: 'deepika@heliostesting.example',
    phone: '+91 99401 33219',
    subject: 'STC 52 dB Acoustic Doors for NVH Chamber',
    productId: 'prod-acoustic-door',
    productTitle: 'TS-AD52 Industrial Acoustic Attenuation Door',
    message: 'Require 4 double-leaf acoustic doors (2400x2600mm clear opening) for our new powertrain dynamometer facility in Chennai.',
    status: 'closed',
    notes: 'PO received — Work Order #WO-9084.',
    createdAt: '2026-09-20T08:30:00.000Z',
    monthKey: '2026-09',
  },
];

export const INDUSTRIES_SERVED = [
  {
    name: 'Pharmaceuticals & Biologics',
    summary: 'cGMP ISO Class 5–8 modular cleanroom walls, walkable ceilings, pass boxes, and flush SS304 doors.',
    metric: '420+ sterile suites',
  },
  {
    name: 'Power, Switchgear & Energy',
    summary: 'IP66/IK10 CNC control cabinets, substation panels, and UL-certified fire doors for utility corridors.',
    metric: '1,000h salt-spray finish',
  },
  {
    name: 'Automotive & EV Infrastructure',
    summary: 'Fast-charger outdoor enclosures, battery test enclosures, and 52 dB acoustic NVH chamber doors.',
    metric: '±0.15 mm CNC tolerance',
  },
  {
    name: 'Data Centers & Telecom',
    summary: 'High-security server aisle containment, heavy-duty fire exit doors, and precision rack sheet metal.',
    metric: '180-min fire integrity',
  },
  {
    name: 'Healthcare & Modular OTs',
    summary: 'Hygienic antimicrobial powder-coated steel wall systems and hermetically sealed operating theater doors.',
    metric: 'Zero-ledge flush joinery',
  },
  {
    name: 'Food, Beverage & Cold Chain',
    summary: 'SS316L washdown-grade equipment housings, insulated partition systems, and high-traffic hygienic doors.',
    metric: 'FDA-grade SS316L',
  },
];
