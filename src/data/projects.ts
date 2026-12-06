import { MEDIA } from './media';

export type ProjectCategory =
  | 'Construction Material Lifting'
  | 'Industrial Machinery Movement'
  | 'Equipment Loading and Unloading'
  | 'Structural Component Installation'
  | 'Factory and Warehouse Operations'
  | 'Infrastructure Project Support';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Construction Material Lifting',
  'Industrial Machinery Movement',
  'Equipment Loading and Unloading',
  'Structural Component Installation',
  'Factory and Warehouse Operations',
  'Infrastructure Project Support',
];

export interface ProjectEntry {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  statusNotice: string;
  shortDescription: string;
  operationalScope: string[];
  planningHighlights: string[];
  primaryImage: string;
  primaryAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  relatedServiceSlug: string;
  layoutRole: 'landscape-large' | 'vertical-narrow' | 'full-width' | 'detail-compact';
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'proj-01',
    number: '01',
    slug: 'industrial-machinery-bay-positioning',
    title: 'Heavy Production Machinery Lift & Bay Positioning',
    category: 'Industrial Machinery Movement',
    location: '[Location — Published Upon Client Approval]',
    statusNotice: 'Verified Case Study Placeholder — Final Client Details Pending Release',
    shortDescription:
      'Representative operational scope illustrating balanced spreader-bar lifting and controlled indoor positioning of heavy industrial manufacturing machinery.',
    operationalScope: [
      'Pre-lift review of overhead bay clearance, floor loading, and rigging attachment geometry.',
      'Balanced multi-point suspension utilising spreader beam configuration to protect equipment casing.',
      'Coordinated movement and controlled descent onto designated factory mounting zone.',
    ],
    planningHighlights: [
      'Internal plant access and doorway envelope verification',
      'Centre-of-gravity alignment with OEM machinery handling guidance',
      'Direct coordination with facility maintenance and installation crews',
    ],
    primaryImage: MEDIA.machineryLift,
    primaryAlt:
      'Monochrome photograph of heavy industrial machinery suspended from a spreader beam inside a factory bay.',
    galleryImages: [
      {
        src: MEDIA.machineryLift,
        alt: 'Overhead crane bay rigging setup in monochrome.',
        caption: 'Suspended machinery alignment within industrial manufacturing bay',
      },
      {
        src: MEDIA.warehouseHandling,
        alt: 'Exterior yard staging and offloading crane setup.',
        caption: 'Exterior staging and transport reception prior to bay transfer',
      },
    ],
    relatedServiceSlug: 'moving-industrial-machinery',
    layoutRole: 'landscape-large',
  },
  {
    id: 'proj-02',
    number: '02',
    slug: 'structural-steel-girder-hoisting',
    title: 'Structural Steel Girder Hoisting & Frame Erection',
    category: 'Structural Component Installation',
    location: '[Location — Published Upon Client Approval]',
    statusNotice: 'Verified Case Study Placeholder — Final Client Details Pending Release',
    shortDescription:
      'Representative structural lifting sequence showing precision elevated hoisting and steady holding of primary steel I-beams during commercial frame assembly.',
    operationalScope: [
      'Vertical lifting of heavy structural steel girders through an active steel building grid.',
      'Steady hook elevation control supporting ironworker alignment and bolting at height.',
      'Sequenced lift order matched to structural bay closure and site crane positioning.',
    ],
    planningHighlights: [
      'Clearance assessment across surrounding steel column grids',
      'Selection of verified rigging slings suited to steel flange edges',
      'Synchronised lifting sequence with structural erection supervisors',
    ],
    primaryImage: MEDIA.structuralSteel,
    primaryAlt:
      'Vertical monochrome photograph looking upward at a crane hook block lifting a structural steel I-beam.',
    galleryImages: [
      {
        src: MEDIA.structuralSteel,
        alt: 'Heavy crane pulley hook block and structural steel girder.',
        caption: 'Vertical hoist vector through structural steel framework',
      },
      {
        src: MEDIA.infrastructureCrane,
        alt: 'Elevated heavy lifting across major structural spans.',
        caption: 'Large-scale structural component handling perspective',
      },
    ],
    relatedServiceSlug: 'installing-structural-components',
    layoutRole: 'vertical-narrow',
  },
  {
    id: 'proj-03',
    number: '03',
    slug: 'viaduct-precast-girder-infrastructure-lift',
    title: 'Precast Bridge Girder Placement — Civil Infrastructure',
    category: 'Infrastructure Project Support',
    location: '[Location — Published Upon Client Approval]',
    statusNotice: 'Verified Case Study Placeholder — Final Client Details Pending Release',
    shortDescription:
      'Representative civil infrastructure lifting layout demonstrating coordinated heavy crane placement of precast concrete viaduct girders across elevated concrete piers.',
    operationalScope: [
      'Site review of civil crane pads, approach grades, and pier clearance envelopes.',
      'Coordinated hoisting of monumental precast bridge deck segments into bearing seatings.',
      'Scheduled execution aligned with civil corridor access windows and engineering oversight.',
    ],
    planningHighlights: [
      'Engineered ground bearing preparation along viaduct piers',
      'Synchronised boom radius and hook elevation management',
      'Formal pre-lift review with civil and EPC site engineers',
    ],
    primaryImage: MEDIA.infrastructureCrane,
    primaryAlt:
      'Full-width black and white photograph of two heavy lattice cranes lifting a precast concrete viaduct bridge girder.',
    galleryImages: [
      {
        src: MEDIA.infrastructureCrane,
        alt: 'Dual heavy crane infrastructure lift over bridge piers.',
        caption: 'Full-span precast girder positioning over civil piers',
      },
      {
        src: MEDIA.structuralSteel,
        alt: 'Heavy lifting hook assembly detail.',
        caption: 'Heavy pulley block and vertical wire-rope rigging detail',
      },
    ],
    relatedServiceSlug: 'supporting-infrastructure-projects',
    layoutRole: 'full-width',
  },
  {
    id: 'proj-04',
    number: '04',
    slug: 'industrial-generator-offloading-warehouse-yard',
    title: 'Industrial Generator Offloading & Facility Yard Staging',
    category: 'Equipment Loading and Unloading',
    location: '[Location — Published Upon Client Approval]',
    statusNotice: 'Verified Case Study Placeholder — Final Client Details Pending Release',
    shortDescription:
      'Representative transport offloading and factory yard operation transferring a heavy enclosed generator unit from low-loader haulage at a precast industrial facility.',
    operationalScope: [
      'Mobile hydraulic crane mobilisation with full outrigger deployment on concrete yard apron.',
      'Balanced four-point spreader rigging transferring generator assembly from flatbed trailer.',
      'Coordinated traffic exclusion around active warehouse loading doors.',
    ],
    planningHighlights: [
      'Trailer approach alignment beside crane outrigger footprint',
      'Spreader bar spacing matched to generator enclosure lift points',
      'Efficient turnaround minimising transport vehicle standing time',
    ],
    primaryImage: MEDIA.warehouseHandling,
    primaryAlt:
      'Monochrome photograph of a mobile hydraulic crane lifting an industrial generator onto a flatbed truck outside a warehouse.',
    galleryImages: [
      {
        src: MEDIA.warehouseHandling,
        alt: 'Mobile crane loading generator at concrete warehouse facility.',
        caption: 'Outrigger deployment and spreader-rigged transfer beside loading bay',
      },
      {
        src: MEDIA.machineryLift,
        alt: 'Indoor industrial plant lifting follow-on stage.',
        caption: 'Subsequent indoor facility positioning stage',
      },
    ],
    relatedServiceSlug: 'loading-and-unloading-equipment',
    layoutRole: 'detail-compact',
  },
  {
    id: 'proj-05',
    number: '05',
    slug: 'commercial-construction-material-hoisting',
    title: 'Commercial Development Material & Plant Hoisting',
    category: 'Construction Material Lifting',
    location: '[Location — Published Upon Client Approval]',
    statusNotice: 'Verified Case Study Placeholder — Final Client Details Pending Release',
    shortDescription:
      'Representative construction site crane support for hoisting heavy structural bundles, precast elements, and rooftop mechanical plant.',
    operationalScope: [
      'Assessment of site gate access, laydown yard layout, and elevation reach.',
      'Scheduled hoisting windows coordinated with subcontractor delivery slots.',
      'Controlled lifting and placement across active construction deck zones.',
    ],
    planningHighlights: [
      'Urban jobsite perimeter and overhead clearance mapping',
      'Multi-trade delivery sequencing to reduce double handling',
      'Clear signalling and communication protocols on site',
    ],
    primaryImage: MEDIA.structuralSteel,
    primaryAlt:
      'High-contrast black and white photograph of construction structural materials hoisted inside a building frame.',
    galleryImages: [
      {
        src: MEDIA.structuralSteel,
        alt: 'Construction frame lifting operation.',
        caption: 'Elevated structural material transfer on active site',
      },
    ],
    relatedServiceSlug: 'lifting-heavy-construction-materials',
    layoutRole: 'landscape-large',
  },
  {
    id: 'proj-06',
    number: '06',
    slug: 'factory-warehouse-heavy-material-handling',
    title: 'Factory & Warehouse Heavy Material Transfer',
    category: 'Factory and Warehouse Operations',
    location: '[Location — Published Upon Client Approval]',
    statusNotice: 'Verified Case Study Placeholder — Final Client Details Pending Release',
    shortDescription:
      'Representative industrial facility handling operation moving oversized raw stock and packaged equipment across warehouse staging zones.',
    operationalScope: [
      'Evaluating yard slab capacity, doorway clearances, and active forklift routes.',
      'Dedicated crane support for loads exceeding standard warehouse forklift capacity.',
      'Structured staging of heavy incoming industrial components.',
    ],
    planningHighlights: [
      'Live warehouse traffic separation and pedestrian exclusion planning',
      'Protective rigging selection for crated industrial assemblies',
      'Coordinated bay scheduling to protect daily dispatch flows',
    ],
    primaryImage: MEDIA.warehouseHandling,
    primaryAlt:
      'Black and white industrial photo of crane material handling outside a modern warehouse facility.',
    galleryImages: [
      {
        src: MEDIA.warehouseHandling,
        alt: 'Warehouse apron crane setup.',
        caption: 'Precision yard handling outside precast industrial facility',
      },
    ],
    relatedServiceSlug: 'handling-materials-at-factories-and-warehouses',
    layoutRole: 'detail-compact',
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
