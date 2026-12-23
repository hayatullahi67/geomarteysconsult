import type {
  FaqItem,
  GalleryItem,
  ProcessStep,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  ValueItem,
} from '../types';

export const SITE = {
  brandName: "Geomatey's",
  brandSub: 'CONSULTS LTD.',
  fullName: "Geomatey's Consults Ltd.",
  email: 'geomarteysconsult@gmail.com',
  phone: '+234 803 595 5245',
  phoneHref: 'tel:+2348035955245',
  address: '2, Blackie Street, Ebrumede, Effurun, Delta State, Nigeria',
  founder: 'Dr. O. E. Izeze',
  founderInitials: 'OI',
  founderRole: 'Founder & Principal Consultant',
  credentials: ['NMGS', 'NAEGE', 'IAEGE', 'NAH', 'IAH', 'NAPE'],
  registration: 'COMEG Reg.',
  credentialLine: 'NMGS · NAEGE · IAEGE · NAH · IAH · NAPE · COMEG Reg.',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Leadership', href: '#leadership', id: 'leadership' },
  { label: 'Fieldwork', href: '#fieldwork', id: 'fieldwork' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
] as const;

export const HERO_STATS = [
  { value: '06', label: 'Integrated Core Disciplines' },
  { value: 'COMEG', label: 'Registered Geoscience Practice' },
  { value: '07', label: 'National & Global Affiliations' },
  { value: '04', label: 'Featured EIA Case Studies' },
] as const;

export const MARQUEE_ITEMS = [
  'Environmental Impact Assessment',
  'Environmental & Social Impact Assessment',
  'Geotechnical Survey',
  'Borehole Drilling',
  'Geophysical Survey',
  'Environmental Consultancy',
  'COMEG Registered',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'eia',
    number: '01',
    badge: '01 / EIA',
    title: 'Environmental Impact Assessment (EIA)',
    formValue: 'Environmental Impact Assessment (EIA)',
    description:
      'We evaluate how proposed developments affect air, water, soil, ecology and surrounding communities, and prepare the complete technical documentation required for regulatory approval.',
    tags: ['Baseline Studies', 'Impact Prediction', 'Mitigation & EMP', 'Regulatory Submissions'],
    ctaLabel: 'Discuss an EIA project',
    icon: 'droplets',
    theme: 'blue',
    layout: 'wide-7',
  },
  {
    id: 'esia',
    number: '02',
    badge: '02 / ESIA',
    title: 'Environmental & Social Impact Assessment (ESIA)',
    formValue: 'Environmental & Social Impact Assessment (ESIA)',
    description:
      'Integrated assessment that pairs environmental science with social due diligence — understanding livelihoods, stakeholders and community dynamics alongside physical impacts.',
    tags: ['Social Baselines', 'Stakeholder Engagement', 'ESMP Frameworks'],
    ctaLabel: 'Discuss an ESIA project',
    icon: 'users',
    theme: 'green',
    layout: 'wide-5',
  },
  {
    id: 'geotechnical',
    number: '03',
    badge: '03',
    title: 'Geotechnical Survey',
    formValue: 'Geotechnical Survey',
    description:
      'Soil and rock investigation to establish strength, bearing capacity and settlement behaviour for safe, economical foundation design.',
    tags: ['Soil Boring', 'SPT / Lab Tests', 'Bearing Capacity'],
    ctaLabel: 'Request a geotechnical survey',
    icon: 'layers',
    theme: 'blue',
    layout: 'third',
  },
  {
    id: 'borehole',
    number: '04',
    badge: '04',
    title: 'Borehole Drilling',
    formValue: 'Borehole Drilling',
    description:
      'Water boreholes sited, drilled, cased and tested for homes, estates, institutions and industry — from hydrogeological siting to yield testing.',
    tags: ['Drilling & Casing', 'Gravel Packing', 'Pumping Tests'],
    ctaLabel: 'Plan a borehole project',
    icon: 'waves',
    theme: 'green',
    layout: 'third',
  },
  {
    id: 'geophysical',
    number: '05',
    badge: '05',
    title: 'Geophysical Survey',
    formValue: 'Geophysical Survey',
    description:
      'Non-invasive subsurface mapping that reduces uncertainty, drilling risk and cost before ground investigation or construction begins.',
    tags: ['VES', '2D Resistivity', 'Groundwater Mapping'],
    ctaLabel: 'Book a geophysical survey',
    icon: 'activity',
    theme: 'blue',
    layout: 'third',
  },
  {
    id: 'consultancy',
    number: '06',
    badge: '06',
    title: 'Environmental Consultancy',
    formValue: 'Environmental Consultancy',
    description:
      'Ongoing environmental performance, monitoring and compliance support that helps organisations operate responsibly and meet regulatory standards.',
    tags: ['Environmental Audits', 'Air, Water & Soil Monitoring', 'Waste Advisory'],
    ctaLabel: 'Speak to an environmental consultant',
    icon: 'building',
    theme: 'green',
    layout: 'featured-7',
    image: {
      src: '/img/well-sampling.jpg',
      alt: 'Field scientist collecting a groundwater sample from a concrete well ring',
    },
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.formValue),
  'Multiple / Not sure yet',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scoping & Site Reconnaissance',
    description:
      'We review your project brief, visit the site, examine existing data and agree a precise scope, methodology, timeline and cost.',
  },
  {
    number: '02',
    title: 'Fieldwork & Sampling',
    description:
      'Our crew executes drilling, augering, geophysical soundings and environmental sampling to recognised technical and HSE standards.',
  },
  {
    number: '03',
    title: 'Laboratory & Data Interpretation',
    description:
      'Samples undergo laboratory testing while our specialists process geophysical, geotechnical and baseline environmental datasets.',
  },
  {
    number: '04',
    title: 'Defensible Reporting',
    description:
      'You receive clear, well-structured reports with findings, impact mitigation, engineering recommendations and supporting data.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'orere-okpe-eku',
    title: 'Reconstruction of Orere Okpe-Eku Road (Section II)',
    detail: 'From KM 13+000 to Eku at CH 25+530.',
    location: 'Okpe & Ethiope East LGAs',
    clientLabel: 'Client',
    client: 'Delta State Ministry of Works',
    category: 'road',
    categoryLabel: 'Road Infrastructure',
  },
  {
    id: 'otu-jeremi',
    title: 'Rehabilitation & Reconstruction of Otu-Jeremi Road',
    detail:
      'Warri–Port Harcourt Expressway by ECN Junction to DSC Expressway by Udu Road Junction, with spur to Otor-Udu.',
    location: 'Ughelli South & Udu LGAs',
    clientLabel: 'Client',
    client: 'Delta State Ministry of Works',
    category: 'road',
    categoryLabel: 'Road Infrastructure',
  },
  {
    id: 'okwagbe-internal-roads',
    title: 'Construction of Internal Roads in Okwagbe, Imode & Eyara',
    detail: 'Environmental impact assessment for internal community road network construction.',
    location: 'Ughelli South LGA',
    clientLabel: 'Client',
    client: 'Delta State Ministry of Works',
    category: 'road',
    categoryLabel: 'Road Infrastructure',
  },
  {
    id: 'tantita-rice-farm',
    title: 'Tantita Rice Farm Project',
    detail: 'Environmental impact assessment for large-scale agricultural development in Torugbene.',
    location: 'Torugbene, Burutu LGA',
    clientLabel: 'Sector',
    client: 'Agricultural Infrastructure',
    category: 'agriculture',
    categoryLabel: 'Agriculture',
  },
];

export const PROJECT_FILTERS: { key: 'all' | ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'road', label: 'Road Infrastructure' },
  { key: 'agriculture', label: 'Agriculture' },
];

export const VALUES: ValueItem[] = [
  {
    icon: 'shield',
    title: 'Evidence First',
    description: 'Recommendations are built on field measurements and laboratory results — never assumptions.',
  },
  {
    icon: 'file',
    title: 'Clear, Defensible Reporting',
    description:
      'Complex technical findings explained plainly so decision-makers and regulators can act on them.',
  },
  {
    icon: 'badge',
    title: 'Safety & Compliance',
    description:
      'Health, safety and environmental discipline on every site, aligned with regulatory expectations.',
  },
  {
    icon: 'globe',
    title: 'Respect for Communities',
    description:
      'Meaningful host-community engagement and care for the land and water people depend on.',
  },
];

export const SECTORS = [
  'Construction & Civil Works',
  'Oil & Gas',
  'Water Supply',
  'Agriculture',
  'Public Infrastructure',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/img/rig-crew-2.jpg',
    alt: 'Drilling crew in hard hats working a winch at the base of a tripod rig',
    tag: 'Drilling Operations',
    title: 'Geotechnical Borehole Investigation',
    caption: 'Geotechnical drilling operations — tripod rig and crew on site',
    position: '50% 50%',
  },
  {
    src: '/img/community-consultation.jpg',
    alt: 'Project team seated with community members during a stakeholder consultation meeting',
    tag: 'Stakeholder Engagement',
    title: 'Host-Community Consultation',
    caption: 'Stakeholder and host-community consultation on site',
    position: '50% 24%',
  },
  {
    src: '/img/soil-sampling.jpg',
    alt: 'Field officer driving a hand auger into the ground on a cleared plot',
    tag: 'Geotechnical',
    title: 'Soil Sampling',
    caption: 'Hand-auger soil sampling for geotechnical and baseline studies',
    position: '50% 32%',
  },
  {
    src: '/img/air-monitoring.jpg',
    alt: 'Technician holding an air quality meter beside a roadway',
    tag: 'Monitoring',
    title: 'Air Quality',
    caption: 'Ambient roadside air-quality monitoring and field readings',
    position: '50% 26%',
  },
  {
    src: '/img/well-sampling.jpg',
    alt: 'Field officer collecting a groundwater sample from a concrete well ring',
    tag: 'Hydrogeology',
    title: 'Groundwater Quality Sampling',
    caption: 'Groundwater sampling from an existing well for hydrochemical analysis',
    position: '50% 24%',
  },
  {
    src: '/img/rig-crew.jpg',
    alt: 'Three crew members in hard hats and coveralls operating a tripod drilling rig on wet ground',
    tag: 'Field Operations',
    title: 'Challenging Terrain Delivery',
    caption: 'Drilling crew operating equipment on a waterlogged, swamp-margin terrain',
    position: '50% 64%',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is the difference between an EIA and an ESIA?',
    answer:
      'An Environmental Impact Assessment (EIA) focuses on how a project affects physical and biological components such as air, water, soil and ecology. An Environmental & Social Impact Assessment (ESIA) integrates those findings with social impacts — livelihoods, resettlement considerations, stakeholder concerns and community wellbeing — under one management framework.',
  },
  {
    question: 'Can geophysical, geotechnical and borehole work be combined in one contract?',
    answer:
      'Yes. Combining geophysical mapping, borehole siting, drilling and geotechnical sampling under one coordinated scope often reduces mobilisation costs and avoids conflicting findings, because the same team interprets the surface geology and subsurface data together.',
  },
  {
    question: 'What details help you prepare an accurate quote?',
    answer:
      'Please share the project location (town/LGA or site coordinates), the nature and scale of the proposed development or investigation, the specific services you need (EIA, ESIA, geotechnical, borehole, geophysical or consultancy), and any regulatory or project deadlines. Use the form below to structure your request.',
  },
  {
    question: "Where is Geomatey's Consults Ltd. based and where do you work?",
    answer:
      'We are based at 2, Blackie Street, Ebrumede, Effurun, Delta State, Nigeria. Our completed project experience spans multiple LGAs across Delta State — including Burutu, Okpe, Ethiope East, Ughelli South and Udu — and we discuss site assignments with clients based on scope and location.',
  },
];
