import { MEDIA } from './media';

export type ServiceLayoutVariant =
  | 'editorial-monolith'
  | 'blueprint-split'
  | 'technical-dossier'
  | 'wide-horizon';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  enquiryLabel: string;
  shortExplanation: string;
  typicalApplication: string;
  heroTagline: string;
  detailedOverview: string[];
  applicationsList: string[];
  projectConsiderations: {
    title: string;
    detail: string;
  }[];
  equipmentNotes: {
    category: string;
    verificationNote: string;
  }[];
  relatedSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  layoutVariant: ServiceLayoutVariant;
  schematic: {
    boomAngle: number;
    hookDepth: number;
    loadType: 'beam' | 'machinery' | 'crate' | 'steel' | 'generator' | 'bridge' | 'pallet' | 'turbine';
    datumLabel: string;
  };
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'construction-materials',
    number: '01',
    slug: 'lifting-heavy-construction-materials',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Construction Materials',
    enquiryLabel: 'Construction Material Lifting',
    shortExplanation:
      'Crane rental support for lifting and positioning heavy construction materials at building sites and development projects.',
    typicalApplication:
      'Hoisting precast concrete panels, rebar bundles, architectural facade elements, and heavy site assemblies across active multi-storey builds.',
    heroTagline:
      'Controlled vertical and horizontal transfer of structural materials across active building sites.',
    detailedOverview: [
      'Construction timelines depend on moving heavy materials safely from staging yards to exact floor elevations without obstructing parallel trades. Our crane rental service supports contractors with dependable hoisting for bulk and oversized building components.',
      'Each operation starts with reviewing material dimensions, staging access, overhead clearances, and ground bearing conditions so the allocated crane configuration matches the real demands of the jobsite.',
    ],
    applicationsList: [
      'Precast concrete wall panels, staircases, and hollow-core floor slabs',
      'Bundled reinforcing steel, timber trusses, and heavy formwork tables',
      'Rooftop mechanical units, chillers, and building services plant',
      'Curtain-wall glazing assemblies and architectural cladding modules',
    ],
    projectConsiderations: [
      {
        title: 'Site Access & Outrigger Footprint',
        detail:
          'Confirming haul-road width, turning geometry, and level ground support near the primary lifting zone.',
      },
      {
        title: 'Pick-and-Place Reach Geometry',
        detail:
          'Evaluating horizontal distance from crane centreline to the final slab or roof set-down point.',
      },
      {
        title: 'Delivery & Trade Sequencing',
        detail:
          'Coordinating crane arrival with material flatbed deliveries to minimise double-handling on tight urban plots.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Mobile Hydraulic & All-Terrain Cranes',
        verificationNote:
          'Model and rated chart capacity confirmed following review of load weights and working radius.',
      },
      {
        category: 'Certified Rigging & Spreader Assemblies',
        verificationNote:
          'Slings, shackles, and lifting beams allocated based on component attachment points.',
      },
    ],
    relatedSlugs: [
      'installing-structural-components',
      'loading-and-unloading-equipment',
      'supporting-infrastructure-projects',
    ],
    faqs: [
      {
        question: 'What details help prepare a quote for lifting construction materials?',
        answer:
          'Share the type of material, approximate weight and dimensions, pickup and set-down locations, site access photos, and your expected project schedule.',
      },
      {
        question: 'Can crane rental be scheduled around staggered material deliveries?',
        answer:
          'Yes. During operational coordination we align crane booking windows with your delivery trucks and site trade sequence.',
      },
    ],
    image: MEDIA.structuralSteel,
    imageAlt:
      'Black and white architectural view of a heavy crane hook block lifting construction structural materials inside a steel frame.',
    imagePosition: 'object-center',
    layoutVariant: 'editorial-monolith',
    schematic: {
      boomAngle: 64,
      hookDepth: 34,
      loadType: 'beam',
      datumLabel: 'VERTICAL HOIST AXIS · SITE ELEVATION',
    },
    seoTitle: 'Lifting Heavy Construction Materials | Crane Rental Services — Kronvex',
    seoDescription:
      'Dependable construction crane rental for lifting precast elements, steel bundles, and heavy building materials on active commercial and civil sites.',
  },
  {
    id: 'industrial-machinery',
    number: '02',
    slug: 'moving-industrial-machinery',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery',
    enquiryLabel: 'Industrial Machinery Movement',
    shortExplanation:
      'Lifting and movement assistance for industrial machinery within factories, manufacturing facilities, and other project locations.',
    typicalApplication:
      'Transferring CNC machining centres, stamping presses, injection moulding units, and heavy production modules across active industrial floors.',
    heroTagline:
      'Methodical lifting and transfer of high-value production machinery inside working industrial environments.',
    detailedOverview: [
      'Moving industrial machinery requires controlled load balance, respect for sensitive mechanical housings, and careful coordination inside operational facilities where floor loading and overhead clearance govern every movement.',
      'We work alongside plant engineers and maintenance teams to review machinery centre of gravity, rigging pick points, floor paths, and crane positioning before lifting commences.',
    ],
    applicationsList: [
      'CNC lathes, multi-axis milling centres, and fabrication lines',
      'Hydraulic presses, industrial boilers, and heat exchangers',
      'Transformers, compressors, and factory utility skids',
      'Internal bay-to-bay machinery transfers during plant upgrades',
    ],
    projectConsiderations: [
      {
        title: 'Overhead Clearance & Building Envelope',
        detail:
          'Checking roof truss heights, overhead crane rails, door openings, and internal columns along the travel path.',
      },
      {
        title: 'Load Centre of Gravity',
        detail:
          'Reviewing OEM lifting drawings or machinery housings to maintain balanced suspension during lift and travel.',
      },
      {
        title: 'Plant Shutdown Windows',
        detail:
          'Aligning lift execution with scheduled production pauses to limit operational disruption.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Compact Industrial & Hydraulic Cranes',
        verificationNote:
          'Selected for manoeuvrability around factory bays; specific model confirmed after site review.',
      },
      {
        category: 'Spreader Bars & Balance Rigging',
        verificationNote:
          'Used to protect machinery casings and maintain vertical sling angles where required.',
      },
    ],
    relatedSlugs: [
      'relocating-heavy-equipment',
      'machinery-installation-and-positioning',
      'handling-materials-at-factories-and-warehouses',
    ],
    faqs: [
      {
        question: 'Can you assist with moving machinery inside an enclosed factory?',
        answer:
          'Yes. We evaluate indoor access doors, floor loading, and overhead clearance during the site review to determine suitable lifting equipment.',
      },
      {
        question: 'Do we need to supply OEM machinery drawings?',
        answer:
          'Manufacturer weights, dimensions, and designated lifting points are very helpful if available; if not, we review available equipment photographs and details with your team.',
      },
    ],
    image: MEDIA.machineryLift,
    imageAlt:
      'High-contrast black and white photograph of heavy industrial machinery suspended from a spreader bar inside a manufacturing bay.',
    imagePosition: 'object-center',
    layoutVariant: 'blueprint-split',
    schematic: {
      boomAngle: 48,
      hookDepth: 48,
      loadType: 'machinery',
      datumLabel: 'BALANCED RIGGING · FACILITY BAY TRANSFER',
    },
    seoTitle: 'Moving Industrial Machinery | Heavy Machinery Crane Support — Kronvex',
    seoDescription:
      'Precision lifting and crane support for moving heavy industrial machinery within factories, production halls, and industrial facilities.',
  },
  {
    id: 'loading-unloading',
    number: '03',
    slug: 'loading-and-unloading-equipment',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Loading & Unloading',
    enquiryLabel: 'Loading and Unloading Equipment',
    shortExplanation:
      'Support for loading and unloading heavy equipment, industrial components, and construction materials.',
    typicalApplication:
      'Offloading heavy freight, industrial generators, steel fabrications, and oversized machinery from flatbed and low-loader transport.',
    heroTagline:
      'Coordinated crane support for safe transfer between heavy transport trailers and site staging areas.',
    detailedOverview: [
      'When heavy equipment or fabricated components arrive on low-loaders, flatbed trailers, or open-top containers, safe offloading requires the right lifting geometry and clear ground coordination.',
      'Our crane rental service provides dependable loading and unloading support at construction jobsites, industrial yards, ports, and commercial depots—helping keep transport vehicles on schedule.',
    ],
    applicationsList: [
      'Offloading industrial generators, switchgear rooms, and modular skids',
      'Loading heavy fabricated steelwork and plant equipment onto low-loaders',
      'Containerised heavy machinery extraction and staging',
      'Yard-to-trailer transfers for project mobilisations and demobilisations',
    ],
    projectConsiderations: [
      {
        title: 'Transport Vehicle Positioning',
        detail:
          'Ensuring trailers can pull alongside the crane within an efficient working radius.',
      },
      {
        title: 'Crating & Rigging Access',
        detail:
          'Confirming whether equipment arrives crated, skidded, or exposed with integrated lifting lugs.',
      },
      {
        title: 'Arrival Window Coordination',
        detail:
          'Synchronising crane setup prior to haulage arrival to prevent trailer standing delays.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Mobile Hydraulic Cranes',
        verificationNote:
          'Rapid road mobilisation and setup; exact unit confirmed against load weight and reach.',
      },
    ],
    relatedSlugs: [
      'handling-materials-at-factories-and-warehouses',
      'relocating-heavy-equipment',
      'lifting-heavy-construction-materials',
    ],
    faqs: [
      {
        question: 'Can you schedule crane support for a single transport delivery?',
        answer:
          'Yes. We coordinate crane rental for both single-lift offloading windows and multi-truck delivery schedules.',
      },
      {
        question: 'What ground space is required beside the transport truck?',
        answer:
          'Space requirements depend on the crane class and outrigger spread. Share site photographs or a yard sketch and we will assess setup positioning.',
      },
    ],
    image: MEDIA.warehouseHandling,
    imageAlt:
      'Monochrome photograph of a mobile hydraulic crane offloading an industrial generator from a flatbed truck outside a concrete facility.',
    imagePosition: 'object-center',
    layoutVariant: 'technical-dossier',
    schematic: {
      boomAngle: 54,
      hookDepth: 42,
      loadType: 'generator',
      datumLabel: 'TRANSPORT INTERFACE · FLATBED TRANSFER',
    },
    seoTitle: 'Loading and Unloading Heavy Equipment | Mobile Crane Rental — Kronvex',
    seoDescription:
      'Reliable crane rental for loading and unloading heavy equipment, generators, and industrial freight from flatbeds and low-loaders.',
  },
  {
    id: 'structural-components',
    number: '04',
    slug: 'installing-structural-components',
    title: 'Installing Structural Components',
    shortTitle: 'Structural Components',
    enquiryLabel: 'Structural Component Installation',
    shortExplanation:
      'Lifting and positioning assistance for structural steel, large construction elements, and other structural components.',
    typicalApplication:
      'Hoisting and holding structural steel columns, roof trusses, precast beams, and architectural portal frames during bolting and alignment.',
    heroTagline:
      'Steady, controlled crane support for erecting structural steelwork and heavy architectural elements.',
    detailedOverview: [
      'Structural erection demands smooth hoist control, predictable slewing, and clear communication between crane operators and steel erection crews working at elevation.',
      'We support structural contractors with crane rental tailored to the sequence of column placement, girder hoisting, truss assembly, and heavy façade installation.',
    ],
    applicationsList: [
      'Primary structural steel columns, rafters, and long-span roof trusses',
      'Precast concrete beams, tilt-up wall panels, and mezzanine frames',
      'Industrial pipe racks, gantry runway beams, and steel platforms',
      'Architectural canopies, pedestrian link bridges, and façade frames',
    ],
    projectConsiderations: [
      {
        title: 'Erection Sequence & Crane Relocation',
        detail:
          'Mapping crane pad positions so structural bays close cleanly without trapping the crane.',
      },
      {
        title: 'Wind Exposure & Sail Area',
        detail:
          'Accounting for large surface-area panels and long-span trusses during elevated lifting.',
      },
      {
        title: 'Holding & Alignment Precision',
        detail:
          'Maintaining steady hook positioning while erection teams complete bolt-up and bracing.',
      },
    ],
    equipmentNotes: [
      {
        category: 'All-Terrain & Crawler Lattice Cranes',
        verificationNote:
          'Configured for height and radius demands; verified fleet details issued per lift brief.',
      },
    ],
    relatedSlugs: [
      'lifting-heavy-construction-materials',
      'supporting-infrastructure-projects',
      'machinery-installation-and-positioning',
    ],
    faqs: [
      {
        question: 'Can your team review our steel erection drawings before quoting?',
        answer:
          'Yes. You can upload structural drawings or piece-weight schedules directly through our Project Enquiry Terminal for review.',
      },
    ],
    image: MEDIA.structuralSteel,
    imageAlt:
      'Architectural black and white photograph looking up at a crane hook block lifting a structural steel I-beam inside a building framework.',
    imagePosition: 'object-top',
    layoutVariant: 'wide-horizon',
    schematic: {
      boomAngle: 70,
      hookDepth: 28,
      loadType: 'steel',
      datumLabel: 'STRUCTURAL ERECTION · ELEVATION HOLD',
    },
    seoTitle: 'Installing Structural Components | Structural Steel Crane Rental — Kronvex',
    seoDescription:
      'Crane rental and precision hoisting support for installing structural steel, precast concrete beams, and large construction components.',
  },
  {
    id: 'relocating-equipment',
    number: '05',
    slug: 'relocating-heavy-equipment',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Equipment Relocation',
    enquiryLabel: 'Heavy Equipment Relocation',
    shortExplanation:
      'Crane rental support for relocating heavy equipment and machinery that requires specialised lifting and positioning.',
    typicalApplication:
      'Decommissioning, lifting out, loading for transport, and resetting heavy industrial assets between plant locations or facility expansions.',
    heroTagline:
      'End-to-end lifting support when heavy assets must move between bays, buildings, or project sites.',
    detailedOverview: [
      'Relocating heavy industrial equipment involves multiple coordinated lifting stages—lifting free of anchor mounts, loading onto specialised haulage, and hoisting into its new operating position.',
      'We coordinate crane availability and lifting requirements across both origin and destination sites so equipment transfers proceed with clear accountability and minimal downtime.',
    ],
    applicationsList: [
      'Factory line relocations and multi-machine plant consolidations',
      'Transferring standby power generators, silos, and process vessels',
      'Repositioning heavy quarry, earthmoving, or workshop equipment',
      'Removing legacy plant machinery during facility refurbishment',
    ],
    projectConsiderations: [
      {
        title: 'Dual-Site Access Assessment',
        detail:
          'Inspecting access clearances and ground conditions at both the removal site and receiving location.',
      },
      {
        title: 'Equipment Readiness & Isolation',
        detail:
          'Confirming mechanical, electrical, and anchor-bolt disconnection prior to crane rigging.',
      },
      {
        title: 'Staging & Transport Alignment',
        detail:
          'Timing lifting slots with specialised transport carriers to eliminate intermediate storage.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Mobile Hydraulic Cranes & Heavy Rigging',
        verificationNote:
          'Matched to equipment weight and dual-site access; exact specifications confirmed upon review.',
      },
    ],
    relatedSlugs: [
      'moving-industrial-machinery',
      'loading-and-unloading-equipment',
      'machinery-installation-and-positioning',
    ],
    faqs: [
      {
        question: 'Can you provide crane support at both the pickup and destination facilities?',
        answer:
          'Yes. Share both addresses and site conditions in your project enquiry so we can coordinate equipment across both stages.',
      },
    ],
    image: MEDIA.warehouseHandling,
    imageAlt:
      'Black and white industrial photograph of a hydraulic crane lifting a heavy industrial unit onto a transport trailer for relocation.',
    imagePosition: 'object-left',
    layoutVariant: 'blueprint-split',
    schematic: {
      boomAngle: 44,
      hookDepth: 52,
      loadType: 'crate',
      datumLabel: 'ASSET TRANSFER · DUAL-SITE RELOCATION',
    },
    seoTitle: 'Relocating Heavy Equipment | Industrial Machinery Relocation — Kronvex',
    seoDescription:
      'Specialised crane rental and lifting support for relocating heavy industrial machinery and oversized equipment between facilities.',
  },
  {
    id: 'infrastructure-projects',
    number: '06',
    slug: 'supporting-infrastructure-projects',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Projects',
    enquiryLabel: 'Infrastructure Project Support',
    shortExplanation:
      'Heavy lifting and crane rental assistance for infrastructure development and engineering projects.',
    typicalApplication:
      'Hoisting precast bridge girders, culvert segments, utility plant modules, and heavy civil engineering structures on public and private infrastructure builds.',
    heroTagline:
      'Dependable heavy lifting support engineered for civil works, transport corridors, and public utilities.',
    detailedOverview: [
      'Civil and infrastructure projects present demanding site realities: restricted highway or rail possession windows, uneven ground conditions, wide spans, and heavy precast or steel assemblies.',
      'We support civil engineering contractors and EPC teams with structured pre-lift coordination and crane rental aligned to site engineering requirements and project schedules.',
    ],
    applicationsList: [
      'Bridge deck girders, abutment panels, and precast box culverts',
      'Water treatment tanks, pumping station assemblies, and valve chambers',
      'Energy, substation, and utility infrastructure installations',
      'Transit station concourse steelwork and heavy civil formwork',
    ],
    projectConsiderations: [
      {
        title: 'Ground Bearing & Crane Matting',
        detail:
          'Assessing civil sub-grade strength and load distribution requirements around excavations or piers.',
      },
      {
        title: 'Traffic & Possession Windows',
        detail:
          'Planning mobilisation and lift execution within permitted road, rail, or utility access windows.',
      },
      {
        title: 'Multi-Crane Coordination',
        detail:
          'Reviewing scope where long-span infrastructure elements require coordinated lifting arrangements.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Heavy All-Terrain & Crawler Lattice Cranes',
        verificationNote:
          'Fleet models and boom configurations confirmed against project lift drawings and ground plans.',
      },
    ],
    relatedSlugs: [
      'installing-structural-components',
      'lifting-heavy-construction-materials',
      'loading-and-unloading-equipment',
    ],
    faqs: [
      {
        question: 'Do you support night or weekend infrastructure possession windows?',
        answer:
          'Scheduling is discussed during operational coordination based on confirmed project timelines and site access windows.',
      },
    ],
    image: MEDIA.infrastructureCrane,
    imageAlt:
      'Wide architectural monochrome photograph of dual heavy lattice cranes lifting a precast concrete viaduct bridge girder between towering piers.',
    imagePosition: 'object-center',
    layoutVariant: 'wide-horizon',
    schematic: {
      boomAngle: 60,
      hookDepth: 32,
      loadType: 'bridge',
      datumLabel: 'CIVIL INFRASTRUCTURE · LONG-SPAN LIFT',
    },
    seoTitle: 'Crane Rental for Infrastructure Projects | Heavy Civil Lifting — Kronvex',
    seoDescription:
      'Heavy lifting and crane rental assistance for bridge works, civil engineering, utility installations, and EPC infrastructure projects.',
  },
  {
    id: 'factory-warehouse',
    number: '07',
    slug: 'handling-materials-at-factories-and-warehouses',
    title: 'Handling Materials at Factories and Warehouses',
    shortTitle: 'Factories & Warehouses',
    enquiryLabel: 'Factory and Warehouse Material Handling',
    shortExplanation:
      'Material handling support for industrial facilities, factories, warehouses, and storage environments.',
    typicalApplication:
      'Handling heavy steel coils, raw fabrication stock, oversized racking components, and bulky industrial cargo across yards and warehouse bays.',
    heroTagline:
      'Structured crane support when industrial materials exceed standard forklift or indoor gantry reach.',
    detailedOverview: [
      'Factories, distribution hubs, and fabrication yards regularly receive or dispatch materials that exceed standard warehouse handling equipment in weight, length, or geometry.',
      'We provide responsive crane rental support for yard reorganisations, bulk material transfers, loading dock operations, and warehouse fit-outs with strict respect for active facility traffic.',
    ],
    applicationsList: [
      'Unloading and stacking heavy raw steel plates, beams, and pipework',
      'Handling oversized industrial crates and export-packed machinery',
      'Supporting warehouse racking, mezzanine, and dock-leveller installs',
      'Reorganising heavy yard inventory and outdoor staging areas',
    ],
    projectConsiderations: [
      {
        title: 'Active Facility Traffic Management',
        detail:
          'Establishing clear exclusion zones around forklift lanes, loading docks, and pedestrian walkways.',
      },
      {
        title: 'Surface Protection & Slab Loading',
        detail:
          'Evaluating concrete yard slabs, drainage grates, and underground services beneath outrigger pads.',
      },
      {
        title: 'Turnaround Efficiency',
        detail:
          'Organising lift order so multiple yard or bay movements complete smoothly within the booked window.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Mobile Hydraulic & Compact Industrial Cranes',
        verificationNote:
          'Assigned according to aisle clearances and load geometry; specs verified prior to booking.',
      },
    ],
    relatedSlugs: [
      'loading-and-unloading-equipment',
      'moving-industrial-machinery',
      'machinery-installation-and-positioning',
    ],
    faqs: [
      {
        question: 'Can you assist with recurring material handling at our warehouse?',
        answer:
          'Yes. Contact our team to discuss scheduled crane rental arrangements aligned to your facility delivery cadence.',
      },
    ],
    image: MEDIA.warehouseHandling,
    imageAlt:
      'High-contrast black and white photograph of crane material handling outside a minimalist precast industrial warehouse bay.',
    imagePosition: 'object-right',
    layoutVariant: 'editorial-monolith',
    schematic: {
      boomAngle: 42,
      hookDepth: 56,
      loadType: 'pallet',
      datumLabel: 'FACILITY LOGISTICS · YARD & BAY HANDLING',
    },
    seoTitle: 'Factory and Warehouse Material Handling | Industrial Crane Rental — Kronvex',
    seoDescription:
      'Professional crane support for factory and warehouse material handling, heavy cargo transfers, and industrial storage environments.',
  },
  {
    id: 'machinery-installation',
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Installation',
    enquiryLabel: 'Machinery Installation and Positioning',
    shortExplanation:
      'Lifting and positioning support for machinery installation, equipment placement, and industrial facility setup.',
    typicalApplication:
      'Final lifting, orientation, and millimetre-aware placement of heavy industrial equipment onto foundation plinths, anchor bolts, and factory assembly lines.',
    heroTagline:
      'Controlled lifting and final placement for new industrial plant commissioning and facility setup.',
    detailedOverview: [
      'Installing new industrial machinery or setting up a production facility demands exact orientation over anchor bolts, plinths, and service connections. Rushed or imprecise lifting risks damaging expensive equipment before commissioning.',
      'We collaborate closely with equipment suppliers, millwrights, and project engineers to ensure lifting geometry, rigging configuration, and fine hook control support clean final positioning.',
    ],
    applicationsList: [
      'Setting industrial turbines, presses, and rotary equipment onto plinths',
      'Positioning rooftop HVAC plant, chillers, and backup power assemblies',
      'Placing modular process skids and clean-utility packages in new plants',
      'Rotating and orienting heavy steel fabrications during assembly',
    ],
    projectConsiderations: [
      {
        title: 'Plinth & Anchor Bolt Clearances',
        detail:
          'Planning vertical descent angles so machinery settles cleanly over foundation fixings.',
      },
      {
        title: 'Rigging Height Constraints',
        detail:
          'Selecting low-headroom rigging or spreader configurations when installing beneath roof structures.',
      },
      {
        title: 'Commissioning Team Coordination',
        detail:
          'Working directly with OEM technicians and installation engineers on site signals and placement sequence.',
      },
    ],
    equipmentNotes: [
      {
        category: 'Precision-Controlled Hydraulic Cranes & Rigging',
        verificationNote:
          'Allocated according to installation envelope and exact load specifications confirmed before dispatch.',
      },
    ],
    relatedSlugs: [
      'moving-industrial-machinery',
      'relocating-heavy-equipment',
      'installing-structural-components',
    ],
    faqs: [
      {
        question: 'Can you work directly alongside our OEM installation engineers?',
        answer:
          'Yes. Clear coordination with your site engineers, riggers, and OEM technicians is central to how we manage machinery placement.',
      },
    ],
    image: MEDIA.machineryLift,
    imageAlt:
      'Black and white documentary photo of a heavy industrial turbine assembly being lowered and positioned inside a manufacturing hall.',
    imagePosition: 'object-bottom',
    layoutVariant: 'technical-dossier',
    schematic: {
      boomAngle: 52,
      hookDepth: 58,
      loadType: 'turbine',
      datumLabel: 'FINAL ALIGNMENT · PLINTH POSITIONING',
    },
    seoTitle: 'Machinery Installation and Positioning | Crane Rental Support — Kronvex',
    seoDescription:
      'Precision crane lifting and positioning support for industrial machinery installation, equipment placement, and manufacturing facility setup.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
