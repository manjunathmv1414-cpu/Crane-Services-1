import { MEDIA } from './media';

export interface EquipmentCategory {
  id: string;
  number: string;
  slug: string;
  category: string;
  model: string;
  liftingCapacity: string;
  technicalSpecifications: string;
  applications: string;
  availability: string;
  summary: string;
  operationalRole: string[];
  planningFactors: string[];
  recommendedServices: string[];
  image: string;
  imageAlt: string;
  datumCode: string;
}

export const EQUIPMENT_CATALOGUE: EquipmentCategory[] = [
  {
    id: 'mobile-hydraulic',
    number: '01',
    slug: 'mobile-hydraulic-cranes',
    category: 'Mobile Hydraulic Cranes',
    model: '[Company Fleet Model — Confirmed Upon Verified Fleet Schedule]',
    liftingCapacity: '[Rated Capacity — Verified Against Load Chart & Radius]',
    technicalSpecifications:
      '[Boom Length, Counterweight & Outrigger Footprint — Provided Upon Technical Review]',
    applications:
      'Commercial construction material lifting, transport loading/unloading, rooftop plant placement, and general industrial hoisting.',
    availability: '[Schedule & Dispatch Availability — Confirmed Upon Project Enquiry]',
    summary:
      'Road-mobile telescopic boom cranes suited to rapid site mobilisation, urban access plots, and versatile day-to-day lifting tasks.',
    operationalRole: [
      'Direct highway travel to construction sites, industrial yards, and warehouse facilities without secondary haulage.',
      'Hydraulic telescoping boom allows adaptable reach across varied elevation and radius envelopes.',
      'Outrigger stabilization configured to suit available paved or prepared site ground.',
    ],
    planningFactors: [
      'Site entrance width, overhead cable clearance, and turning circle for carrier access.',
      'Ground bearing capacity beneath each outrigger pad.',
      'Maximum load weight combined with horizontal distance from crane centreline.',
    ],
    recommendedServices: [
      'lifting-heavy-construction-materials',
      'loading-and-unloading-equipment',
      'handling-materials-at-factories-and-warehouses',
    ],
    image: MEDIA.warehouseHandling,
    imageAlt:
      'Monochrome photograph of a mobile hydraulic crane with deployed outriggers lifting an industrial generator housing.',
    datumCode: 'CAT-01 · TELESCOPIC MOBILE',
  },
  {
    id: 'all-terrain',
    number: '02',
    slug: 'all-terrain-cranes',
    category: 'All-Terrain Cranes',
    model: '[Company Fleet Model — Confirmed Upon Verified Fleet Schedule]',
    liftingCapacity: '[Rated Capacity — Verified Against Load Chart & Radius]',
    technicalSpecifications:
      '[Multi-Axle Steering, Boom Extensions & Jib Options — Issued Per Project Brief]',
    applications:
      'Heavy structural steel erection, infrastructure bridge components, high-elevation hoisting, and major industrial machinery installations.',
    availability: '[Schedule & Dispatch Availability — Confirmed Upon Project Enquiry]',
    summary:
      'Multi-axle all-terrain cranes combining highway transit capability with high reach and heavy lifting geometry across complex civil and commercial jobsites.',
    operationalRole: [
      'Engineered to operate across both paved commercial developments and prepared unsealed civil infrastructure terrain.',
      'Supports extended boom and fly-jib configurations for deep building reach and multi-storey installations.',
      'Well suited for major structural erections and heavy plant placements.',
    ],
    planningFactors: [
      'Counterweight transport access if auxiliary ballast trailers are required.',
      'Clear crane pad dimensions and soil stability across the full slewing arc.',
      'Coordination with site lifting engineers for complex or heavy structural lifts.',
    ],
    recommendedServices: [
      'installing-structural-components',
      'supporting-infrastructure-projects',
      'lifting-heavy-construction-materials',
    ],
    image: MEDIA.structuralSteel,
    imageAlt:
      'Black and white vertical photograph of a heavy crane hook block hoisting a structural steel girder inside a steel frame.',
    datumCode: 'CAT-02 · ALL-TERRAIN MULTI-AXLE',
  },
  {
    id: 'crawler-lattice',
    number: '03',
    slug: 'crawler-lattice-boom-cranes',
    category: 'Crawler & Lattice Boom Cranes',
    model: '[Company Fleet Model — Confirmed Upon Verified Fleet Schedule]',
    liftingCapacity: '[Rated Capacity — Verified Against Load Chart & Radius]',
    technicalSpecifications:
      '[Lattice Boom Assembly, Track Bearing & Mobilisation Spec — Confirmed Per Project]',
    applications:
      'Major infrastructure works, viaduct and bridge girder placement, sustained heavy civil construction, and long-duration industrial projects.',
    availability: '[Schedule & Dispatch Availability — Confirmed Upon Project Enquiry]',
    summary:
      'Tracked lattice-boom cranes built for sustained heavy lifting envelopes, wide working radii, and demanding civil infrastructure sites.',
    operationalRole: [
      'Crawler tracks distribute machine and load weight broadly across prepared civil working platforms.',
      'Lattice boom architecture supports heavy lifting at substantial heights and extended horizontal reach.',
      'Ideal for multi-week infrastructure builds, bridge deck installations, and EPC industrial sites.',
    ],
    planningFactors: [
      'Dedicated assembly zone on site for boom rigging and counterweight installation.',
      'Engineered ground preparation along planned track operating corridors.',
      'Lead-time scheduling for heavy transport mobilisation and site rigging.',
    ],
    recommendedServices: [
      'supporting-infrastructure-projects',
      'installing-structural-components',
    ],
    image: MEDIA.infrastructureCrane,
    imageAlt:
      'Wide monochrome architectural photograph of dual lattice boom cranes hoisting a precast concrete viaduct girder.',
    datumCode: 'CAT-03 · LATTICE INFRASTRUCTURE',
  },
  {
    id: 'compact-industrial',
    number: '04',
    slug: 'compact-industrial-cranes',
    category: 'Compact & Industrial Facility Cranes',
    model: '[Company Fleet Model — Confirmed Upon Verified Fleet Schedule]',
    liftingCapacity: '[Rated Capacity — Verified Against Load Chart & Radius]',
    technicalSpecifications:
      '[Compact Chassis Dimensions, Low-Headroom Geometry — Issued Upon Site Review]',
    applications:
      'Indoor factory machinery movement, restricted-headroom installations, warehouse material handling, and tight industrial bay positioning.',
    availability: '[Schedule & Dispatch Availability — Confirmed Upon Project Enquiry]',
    summary:
      'Compact-footprint lifting units tailored for enclosed manufacturing plants, warehouse bays, and congested industrial environments.',
    operationalRole: [
      'Designed to navigate narrow plant access doors, internal columns, and active factory aisles.',
      'Provides controlled precision lifting where standard road cranes cannot enter or deploy full outriggers.',
      'Supports machinery installation, maintenance swaps, and heavy internal material handling.',
    ],
    planningFactors: [
      'Doorway width and height clearances along the internal access route.',
      'Internal concrete floor slab load limits and underground trench locations.',
      'Overhead roof truss, pipework, and lighting clearances in the lift bay.',
    ],
    recommendedServices: [
      'moving-industrial-machinery',
      'machinery-installation-and-positioning',
      'handling-materials-at-factories-and-warehouses',
    ],
    image: MEDIA.machineryLift,
    imageAlt:
      'Black and white industrial photograph of precision heavy machinery lifting inside a manufacturing facility bay.',
    datumCode: 'CAT-04 · COMPACT FACILITY',
  },
  {
    id: 'rigging-spreader',
    number: '05',
    slug: 'heavy-rigging-and-spreader-systems',
    category: 'Rigging, Spreader Beams & Lifting Gear',
    model: '[Certified Rigging Configuration — Allocated Per Lift Requirement]',
    liftingCapacity: '[Working Load Limit — Matched to Verified Load Weight & Sling Angle]',
    technicalSpecifications:
      '[Spreader Span, Sling Type & Shackle Configuration — Confirmed During Lift Review]',
    applications:
      'Balanced lifting of delicate industrial machinery, wide precast concrete panels, structural girders, and irregular heavy equipment.',
    availability: '[Supplied Alongside Confirmed Crane Rental Arrangement]',
    summary:
      'Purpose-matched rigging hardware, spreader bars, and lifting beams that protect load geometry and maintain stable vertical sling angles.',
    operationalRole: [
      'Prevents compressive crushing forces on machinery housings, panels, and modular skids.',
      'Distributes multi-point lifting loads evenly when centre of gravity is offset.',
      'Adapts hook interface to specialised OEM lifting lugs, trunnions, or under-slung frames.',
    ],
    planningFactors: [
      'Available overhead headroom between crane hook and top of load.',
      'Number, spacing, and orientation of certified lifting points on the load.',
      'Surface protection needs for painted, machined, or architectural finishes.',
    ],
    recommendedServices: [
      'machinery-installation-and-positioning',
      'relocating-heavy-equipment',
      'moving-industrial-machinery',
    ],
    image: MEDIA.machineryLift,
    imageAlt:
      'Monochrome documentary view of a steel spreader beam and heavy rigging chains supporting an industrial turbine.',
    datumCode: 'CAT-05 · RIGGING & SPREADERS',
  },
];

export function getEquipmentBySlug(slug: string): EquipmentCategory | undefined {
  return EQUIPMENT_CATALOGUE.find((e) => e.slug === slug);
}
