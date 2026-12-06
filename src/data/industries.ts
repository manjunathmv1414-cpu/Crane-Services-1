import { MEDIA } from './media';

export interface IndustryItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  caption: string;
  summary: string;
  overview: string[];
  typicalOperations: string[];
  planningFocus: string[];
  relatedServiceSlugs: string[];
  image: string;
  imageAlt: string;
  datumTag: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-building',
    number: '01',
    slug: 'construction-and-building-projects',
    title: 'Construction and Building Projects',
    caption: 'Structural frameworks, precast assemblies, and commercial site hoisting',
    summary:
      'Dependable crane rental supporting commercial developments, residential towers, institutional buildings, and industrial site builds.',
    overview: [
      'Active construction sites demand reliable lifting coordination across tight urban footprints and compressed build programmes. From foundational formwork transfers to rooftop plant installations, every lift must integrate smoothly with ongoing trades.',
      'We support main contractors, structural subcontractors, and project managers with practical requirement reviews and coordinated crane mobilisation.',
    ],
    typicalOperations: [
      'Hoisting precast concrete panels, floor slabs, and staircase flights',
      'Erecting structural steel columns, roof trusses, and façade frameworks',
      'Lifting rooftop HVAC chillers, generators, and building services plant',
      'Unloading and staging heavy construction materials directly to working floors',
    ],
    planningFocus: [
      'Site boundary constraints, street occupancy, and outrigger pad positioning',
      'Delivery scheduling to avoid congestion across shared site access gates',
      'Clear reach and height planning across multi-storey elevations',
    ],
    relatedServiceSlugs: [
      'lifting-heavy-construction-materials',
      'installing-structural-components',
      'loading-and-unloading-equipment',
    ],
    image: MEDIA.structuralSteel,
    imageAlt:
      'Black and white photograph of a heavy crane hook block positioning structural steel at a building construction site.',
    datumTag: 'SECTOR 01 · COMMERCIAL & CIVIL BUILD',
  },
  {
    id: 'infrastructure-development',
    number: '02',
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    caption: 'Bridges, transport corridors, utility installations, and civil works',
    summary:
      'Heavy lifting and crane rental support tailored to civil engineering schedules, transport infrastructure, and utility developments.',
    overview: [
      'Infrastructure projects operate at demanding physical scale—lifting precast bridge girders, culvert structures, and heavy utility equipment within strict possession windows and complex civil terrain.',
      'Our team works directly with civil project engineers to review site access, ground conditions, and equipment requirements well ahead of scheduled execution.',
    ],
    typicalOperations: [
      'Bridge girder, pier cap, and precast viaduct segment hoisting',
      'Installing precast culverts, drainage chambers, and retaining elements',
      'Supporting water, power, and substation equipment placement',
      'Mobilising heavy civil plant and structural formwork assemblies',
    ],
    planningFocus: [
      'Ground bearing review across civil earthworks and bridge approaches',
      'Alignment with road closures, night windows, or corridor possession timings',
      'Coordinated lifting envelopes around elevated structures and live utilities',
    ],
    relatedServiceSlugs: [
      'supporting-infrastructure-projects',
      'installing-structural-components',
      'loading-and-unloading-equipment',
    ],
    image: MEDIA.infrastructureCrane,
    imageAlt:
      'Wide monochrome architectural photo of heavy lattice cranes installing a precast concrete bridge girder.',
    datumTag: 'SECTOR 02 · CIVIL & TRANSPORT',
  },
  {
    id: 'manufacturing-industrial',
    number: '03',
    slug: 'manufacturing-and-industrial-facilities',
    title: 'Manufacturing and Industrial Facilities',
    caption: 'Production line installations, plant machinery lifts, and shutdown support',
    summary:
      'Controlled crane support for moving, installing, and replacing heavy machinery inside operational manufacturing environments.',
    overview: [
      'Industrial facilities balance high-value mechanical assets with tight maintenance and expansion windows. Whether installing a new production line or relocating a heavy press, lifting operations must protect both the machinery and surrounding plant infrastructure.',
      'We coordinate with plant engineers and facility managers to assess building clearances, floor routes, and balanced rigging arrangements.',
    ],
    typicalOperations: [
      'Lifting CNC machinery, hydraulic presses, and stamping equipment',
      'Positioning heavy industrial turbines, compressors, and process vessels',
      'Supporting plant maintenance turnarounds and component replacements',
      'Internal machinery moves during factory layout reconfigurations',
    ],
    planningFocus: [
      'Overhead crane rails, roof trusses, and doorway height restrictions',
      'Factory floor slab ratings and internal vehicle turning corridors',
      'Scheduling lift windows around planned production downtime',
    ],
    relatedServiceSlugs: [
      'moving-industrial-machinery',
      'machinery-installation-and-positioning',
      'relocating-heavy-equipment',
    ],
    image: MEDIA.machineryLift,
    imageAlt:
      'High-contrast black and white photograph of heavy turbine machinery suspended by crane rigging inside a factory hall.',
    datumTag: 'SECTOR 03 · INDUSTRIAL PLANTS',
  },
  {
    id: 'warehousing-logistics',
    number: '04',
    slug: 'warehousing-and-logistics',
    title: 'Warehousing and Logistics',
    caption: 'Heavy cargo transfers, loading bay lifts, and storage yard support',
    summary:
      'Responsive crane rental for loading, unloading, and handling oversized freight and heavy materials at warehouses and distribution hubs.',
    overview: [
      'Modern logistics hubs and industrial warehouses frequently manage project cargo, heavy machinery crates, and structural steel stock that surpass standard forklift limits.',
      'Our crane support assists facility operators with safe flatbed offloading, yard staging, and warehouse infrastructure installations while maintaining orderly site traffic.',
    ],
    typicalOperations: [
      'Offloading heavy machinery crates and industrial generators from low-loaders',
      'Handling bulk structural steel, timber packs, and heavy raw inventory',
      'Supporting warehouse fit-outs, mezzanine frames, and heavy dock equipment',
      'Reorganising heavy outdoor storage yards and container staging zones',
    ],
    planningFocus: [
      'Maintaining safe exclusion zones alongside live warehouse traffic lanes',
      'Coordinating crane arrival with scheduled haulage delivery slots',
      'Verifying yard surface stability and clear working radius beside loading bays',
    ],
    relatedServiceSlugs: [
      'handling-materials-at-factories-and-warehouses',
      'loading-and-unloading-equipment',
      'relocating-heavy-equipment',
    ],
    image: MEDIA.warehouseHandling,
    imageAlt:
      'Monochrome photograph of a mobile crane loading a heavy steel generator housing outside a concrete warehouse facility.',
    datumTag: 'SECTOR 04 · LOGISTICS & STORAGE',
  },
  {
    id: 'heavy-machinery-operations',
    number: '05',
    slug: 'heavy-machinery-operations',
    title: 'Heavy Machinery Operations',
    caption: 'Equipment relocation, assembly lifting, and heavy mechanical transfers',
    summary:
      'Dedicated crane rental assistance for machinery dealers, plant operators, and industrial contractors handling oversized mechanical assets.',
    overview: [
      'Heavy machinery operators and equipment suppliers regularly require dependable hoisting to assemble, relocate, load, or commission large industrial machines across yards and project sites.',
      'We focus on practical load review, appropriate rigging interfaces, and clear communication from initial enquiry through lift completion.',
    ],
    typicalOperations: [
      'Loading and unloading heavy industrial machinery for regional transit',
      'Assembling large modular equipment components in staging yards',
      'Relocating stationary plant machinery between industrial properties',
      'Precise placement of heavy units onto steel skids or concrete pads',
    ],
    planningFocus: [
      'Confirming true equipment weights, centre of gravity, and certified lift points',
      'Selecting spreader bars or balance gear to prevent housing contact',
      'Aligning lifting schedules with transport carriers and installation teams',
    ],
    relatedServiceSlugs: [
      'relocating-heavy-equipment',
      'moving-industrial-machinery',
      'loading-and-unloading-equipment',
    ],
    image: MEDIA.machineryLift,
    imageAlt:
      'Monochrome editorial view of heavy mechanical equipment suspended during controlled crane handling.',
    datumTag: 'SECTOR 05 · HEAVY EQUIPMENT',
  },
  {
    id: 'engineering-epc',
    number: '06',
    slug: 'engineering-and-epc-projects',
    title: 'Engineering and EPC Projects',
    caption: 'Process plants, modular assemblies, and technical lift coordination',
    summary:
      'Structured crane rental support for engineering, procurement, and construction teams executing complex industrial builds.',
    overview: [
      'EPC contractors operate under rigorous project controls, technical lift reviews, and interdependent construction milestones. Crane rental partners must communicate accurately and integrate seamlessly into formal site workflows.',
      'We support EPC project teams with transparent equipment scoping, pre-lift site assessments, and disciplined operational coordination.',
    ],
    typicalOperations: [
      'Installing modular process skids, vessels, and structural pipe racks',
      'Hoisting heavy mechanical packages into industrial and energy facilities',
      'Coordinating multi-stage lifting programmes across large project footprints',
      'Supporting fabrication yard load-outs and site reception offloading',
    ],
    planningFocus: [
      'Early technical review of component drawings, weights, and site layouts',
      'Clear documentation exchange with EPC lift planners and site supervisors',
      'Reliable scheduling aligned with critical-path installation milestones',
    ],
    relatedServiceSlugs: [
      'supporting-infrastructure-projects',
      'machinery-installation-and-positioning',
      'installing-structural-components',
    ],
    image: MEDIA.infrastructureCrane,
    imageAlt:
      'Black and white architectural photograph of heavy cranes positioned on a large civil engineering project.',
    datumTag: 'SECTOR 06 · EPC & PROCESS',
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
