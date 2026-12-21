import {
  Building2,
  Hammer,
  Wrench,
  KeyRound,
  ClipboardCheck,
  MapPinned,
  Layers,
  Building,
  UserCheck,
  Compass,
  FileText,
  PhoneCall,
} from 'lucide-react';

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

export const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80';

export const SERVICES = [
  {
    id: 'real-estate',
    title: 'Real Estate Services',
    description:
      'End-to-end assistance for buying, selling, renting, and investing in residential, commercial, and land properties.',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Modern residential real estate property exterior',
    items: [
      'Residential Property Buy & Sell',
      'Commercial Property Buy & Sell',
      'Land & Plot Purchase / Sale',
      'Flat & Apartment Purchase / Sale',
      'Property Rental & Leasing',
      'Property Investment Consultancy',
    ],
    whatsappMessage:
      'Hello Sharma Enterprises, I am interested in Real Estate Services (Residential/Commercial Property, Land & Plot, Flat/Apartment Buy, Sell, or Rental) in Muzaffarpur. Please share details.',
  },
  {
    id: 'construction',
    title: 'Construction Services',
    description:
      'Reliable residential and commercial construction, renovation, interior-exterior finishing, and turnkey project execution.',
    icon: Hammer,
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Architectural building construction and structural planning',
    items: [
      'Residential Building Construction',
      'Commercial Building Construction',
      'House Construction',
      'Building Renovation & Repair',
      'Interior & Exterior Work',
      'Boundary Wall Construction',
      'Turnkey Construction Projects',
    ],
    whatsappMessage:
      'Hello Sharma Enterprises, I am looking for Construction Services (House/Building Construction, Renovation, Interior & Exterior Work, or Turnkey Project) in Muzaffarpur. Please connect with me.',
  },
  {
    id: 'plumbing-electrical',
    title: 'Plumbing & Electrical Materials',
    description:
      'Quality plumbing and electrical materials supplied for residential, commercial, and renovation construction needs.',
    icon: Wrench,
    image:
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Plumbing and electrical engineering materials for construction',
    items: ['Plumbing Materials Supply', 'Electrical Materials Supply'],
    whatsappMessage:
      'Hello Sharma Enterprises, I want to enquire about Plumbing & Electrical Materials Supply for my construction/renovation project. Please share availability and pricing.',
  },
  {
    id: 'property-management',
    title: 'Property Management',
    description:
      'Dedicated upkeep, regular inspections, rental oversight, and tenant coordination for hassle-free property ownership.',
    icon: KeyRound,
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Well-maintained modern residential apartment interior',
    items: [
      'Property Maintenance',
      'Rental Property Management',
      'Property Inspection',
      'Tenant Coordination',
    ],
    whatsappMessage:
      'Hello Sharma Enterprises, I need assistance with Property Management (Property Maintenance, Rental Management, Inspection, or Tenant Coordination). Please let me know how we can proceed.',
  },
  {
    id: 'consultancy',
    title: 'Consultancy Services',
    description:
      'Practical guidance across site visits, construction cost estimation, project supervision, and property documentation.',
    icon: ClipboardCheck,
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Real estate consultancy and construction cost planning',
    items: [
      'Real Estate Consultancy',
      'Property Site Visit',
      'Construction Cost Estimation',
      'Project Planning & Supervision',
      'Property Documentation Assistance',
    ],
    whatsappMessage:
      'Hello Sharma Enterprises, I would like to book Consultancy Services (Real Estate Consultancy, Site Visit, Construction Cost Estimation, Planning & Supervision, or Documentation Assistance).',
  },
  {
    id: 'additional-services',
    title: 'Additional Services',
    description:
      'Structured land development, plotting and demarcation, and planned residential and commercial project development.',
    icon: MapPinned,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Open land and plot development area',
    items: [
      'Land Development',
      'Plotting & Land Demarcation',
      'Commercial Project Development',
      'Residential Project Development',
    ],
    whatsappMessage:
      'Hello Sharma Enterprises, I am enquiring about Land Development, Plotting & Demarcation, or Commercial/Residential Project Development in Muzaffarpur. Please share more information.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'All-in-One Property & Construction',
    description: 'Buy, sell, build, and manage your property—all in one place.',
    icon: Layers,
  },
  {
    title: 'Home & Commercial Work',
    description: 'Support for houses, flats, shops, offices, and land plots.',
    icon: Building,
  },
  {
    title: 'Personal Property Help',
    description: 'Friendly guidance and site visits in Muzaffarpur to help you choose right.',
    icon: UserCheck,
  },
  {
    title: 'Easy Construction Planning',
    description: 'Clear cost estimates, planning, and regular work supervision.',
    icon: Compass,
  },
  {
    title: 'Simple Paperwork & Advice',
    description: 'Honest advice on property deals, pricing, and documents.',
    icon: FileText,
  },
  {
    title: 'Quick & Easy Contact',
    description: 'Call, WhatsApp, or visit our Repura, New Bypass office anytime.',
    icon: PhoneCall,
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'residential-buildings',
    category: 'Residential Buildings',
    subtitle: 'Architectural & Residential Showcase',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern residential building exterior architectural showcase',
  },
  {
    id: 'commercial-buildings',
    category: 'Commercial Buildings',
    subtitle: 'Architectural & Commercial Showcase',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    alt: 'Contemporary commercial building facade architectural showcase',
  },
  {
    id: 'house-construction',
    category: 'House Construction',
    subtitle: 'Construction & Structural Showcase',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern custom house construction architectural showcase',
  },
  {
    id: 'interior-work',
    category: 'Interior Work',
    subtitle: 'Interior & Finishing Showcase',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
    alt: 'Clean modern residential interior design showcase',
  },
  {
    id: 'land-plot-development',
    category: 'Land and Plot Development',
    subtitle: 'Plotting & Development Showcase',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    alt: 'Land and plot development site showcase',
  },
  {
    id: 'architectural-projects',
    category: 'Architectural Projects',
    subtitle: 'Design & Planning Showcase',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    alt: 'Contemporary architectural villa project showcase',
  },
];
