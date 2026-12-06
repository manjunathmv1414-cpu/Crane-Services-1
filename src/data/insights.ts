import { MEDIA } from './media';

export interface InsightArticle {
  slug: string;
  number: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedServiceSlug: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'preparing-a-site-for-mobile-crane-rental',
    number: '01',
    category: 'Lift Planning',
    title: 'What Information Helps Ensure an Accurate Crane Rental Assessment',
    excerpt:
      'Why sharing load dimensions, reach distance, ground access photos, and overhead clearances early prevents delays on lift day.',
    readTime: '5 min read',
    publishedLabel: 'Technical Guide',
    image: MEDIA.warehouseHandling,
    imageAlt:
      'Monochrome photograph of a mobile hydraulic crane with outriggers deployed on a concrete apron.',
    sections: [
      {
        heading: 'Load Weight Is Only Half the Equation',
        paragraphs: [
          'When requesting crane rental support, approximate load weight is the natural starting point—but horizontal working radius and vertical lift height influence crane selection just as strongly. A moderate load lifted over a building roof or deep into a construction plot requires a very different boom configuration than the same weight lifted directly beside the crane.',
          'Gathering manufacturer spec sheets, shipping manifests, or structural piece-weight schedules early gives lifting coordinators clear inputs before selecting equipment.',
        ],
      },
      {
        heading: 'Site Access, Ground Conditions, and Overhead Obstructions',
        paragraphs: [
          'Before a crane reaches its lifting pad, it must navigate entrance gates, access roads, turning corners, and overhead lines. Underground vaults, drainage channels, soft soil, or recently poured slabs can also restrict where outriggers may be positioned.',
          'Capturing clear site photographs from the gate through to the lifting zone—and noting any overhead power lines, trees, or adjacent structures—helps verify equipment suitability before dispatch.',
        ],
      },
      {
        heading: 'Aligning Crane Windows With Transport & Site Trades',
        paragraphs: [
          'Clear scheduling prevents unnecessary standby time. Confirming transport arrival windows, anchor-bolt readiness, and exclusion zones with your site supervisor ensures the operation moves smoothly from setup through final placement.',
        ],
      },
    ],
    relatedServiceSlug: 'lifting-heavy-construction-materials',
  },
  {
    slug: 'planning-industrial-machinery-movement-in-factories',
    number: '02',
    category: 'Industrial Operations',
    title: 'Key Considerations When Moving Heavy Machinery Inside Operating Factories',
    excerpt:
      'Practical engineering checks for overhead clearances, centre of gravity, spreader rigging, and shutdown coordination in industrial bays.',
    readTime: '6 min read',
    publishedLabel: 'Engineering Brief',
    image: MEDIA.machineryLift,
    imageAlt:
      'Black and white photograph of an industrial machine suspended via spreader bar inside a manufacturing plant.',
    sections: [
      {
        heading: 'Mapping the Building Envelope First',
        paragraphs: [
          'Indoor machinery movement operates inside fixed architectural boundaries. Doorway heights, overhead gantry beams, pipework, lighting fixtures, and structural columns all govern how high a load can be raised and how a crane can approach.',
          'Walking the complete travel path from the receiving dock to the final plinth reveals pinch points early, allowing teams to specify low-headroom rigging or compact lifting equipment where needed.',
        ],
      },
      {
        heading: 'Protecting Sensitive Machinery Housings With Spreader Rigging',
        paragraphs: [
          'Many industrial machines carry asymmetric internal mass and fragile external sheet metal, conduits, or control cabinets. Direct angled slings can exert inward crushing pressure on casings unless properly offset.',
          'Using matched spreader beams or lifting frames keeps sling legs vertical, respects OEM attachment points, and stabilises the machine during controlled travel and placement.',
        ],
      },
    ],
    relatedServiceSlug: 'moving-industrial-machinery',
  },
  {
    slug: 'coordinating-structural-steel-and-infrastructure-lifts',
    number: '03',
    category: 'Structural & Civil',
    title: 'Coordinating Structural Component Erection & Infrastructure Lifting Windows',
    excerpt:
      'How structured pre-lift reviews and sequencing keep multi-element structural steel and civil girder installations predictable.',
    readTime: '5 min read',
    publishedLabel: 'Operations Note',
    image: MEDIA.infrastructureCrane,
    imageAlt:
      'Wide monochrome photograph of heavy lattice cranes hoisting a precast concrete bridge girder.',
    sections: [
      {
        heading: 'Sequencing Crane Pads Around Erection Order',
        paragraphs: [
          'On structural steel and precast concrete builds, the order in which columns, beams, and panels are erected directly determines where the crane must stand—and how it exits once bays close in.',
          'Reviewing the erection sequence alongside site layout drawings helps contractors avoid unnecessary crane repositions and maintain smooth progress across structural grids.',
        ],
      },
      {
        heading: 'Preparing for Wind, Surface Area, and Possession Windows',
        paragraphs: [
          'Large precast elements and long-span trusses act as wind sails once elevated. Infrastructure lifts often also operate inside strict road or rail possession schedules, making thorough pre-lift staging, verified ground matting, and unambiguous team communication essential before the first pick.',
        ],
      },
    ],
    relatedServiceSlug: 'supporting-infrastructure-projects',
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
