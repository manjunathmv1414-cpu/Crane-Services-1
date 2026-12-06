export interface FaqItem {
  number: string;
  question: string;
  answer: string;
  category: 'Services' | 'Planning' | 'Operations';
}

export const FAQS: FaqItem[] = [
  {
    number: '01',
    category: 'Services',
    question: 'What crane rental services do you provide?',
    answer:
      'We provide crane rental and heavy lifting support across eight core applications: lifting heavy construction materials, moving industrial machinery, loading and unloading equipment, installing structural components, relocating heavy equipment, supporting infrastructure projects, handling materials at factories and warehouses, and machinery installation and positioning.',
  },
  {
    number: '02',
    category: 'Services',
    question: 'Can I hire a crane to move industrial machinery?',
    answer:
      'Yes. We support industrial machinery lifting, internal bay transfers, and multi-site equipment relocations. Before confirming the lifting arrangement, we review machinery weight and dimensions, available lifting points, doorway and overhead clearances, and site floor conditions.',
  },
  {
    number: '03',
    category: 'Services',
    question: 'Do you provide support for lifting heavy construction materials?',
    answer:
      'Yes. We assist construction contractors with lifting precast concrete panels, structural steel bundles, formwork assemblies, façade elements, and rooftop plant equipment across active commercial, residential, and civil building sites.',
  },
  {
    number: '04',
    category: 'Operations',
    question: 'Can you assist with loading and unloading equipment?',
    answer:
      'Yes. We provide coordinated mobile crane support for loading and unloading heavy machinery, generators, fabricated steelwork, and construction materials to and from flatbed trucks, low-loaders, and staging yards.',
  },
  {
    number: '05',
    category: 'Services',
    question: 'Do you support structural component installation?',
    answer:
      'Yes. Our crane rental services support structural steel erection, roof truss placement, precast beam lifting, and large architectural component installation in close coordination with your site erection crew.',
  },
  {
    number: '06',
    category: 'Planning',
    question: 'What information is required to request a crane rental quote?',
    answer:
      'To review your lifting requirement accurately, share a description of the material or machinery, approximate load weight and dimensions, project location, site access and ground details, expected project date, and any site photographs or drawings you have available.',
  },
  {
    number: '07',
    category: 'Operations',
    question: 'Can I arrange crane support for factory and warehouse operations?',
    answer:
      'Yes. We work with factories, manufacturing plants, and warehouse operators to handle heavy incoming cargo, oversized storage materials, yard reorganisations, and internal equipment placements.',
  },
  {
    number: '08',
    category: 'Planning',
    question: 'How can I discuss my project’s lifting requirements?',
    answer:
      'You can submit your project details through our interactive Project Enquiry Terminal, visit our Request a Quote page, or contact our coordination team directly by phone or email to review your lift brief and schedule.',
  },
];
