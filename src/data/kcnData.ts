export interface ServiceItem {
  name: string;
  scope: string;
}

export interface ServiceCategory {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  items: ServiceItem[];
}

export interface ProjectReference {
  number: string;
  title: string;
  location: string;
  category: string;
  image: string;
  imageAlt: string;
  isIllustrativeNote: string;
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}

export interface ServiceLocation {
  name: string;
  region: string;
  coordinates: { x: number; y: number };
  featured?: boolean;
}

export const COMPANY = {
  legalName: 'KCN Concrete Group Pty Ltd',
  shortName: 'KCN Concrete Group',
  location: 'Melbourne, Victoria',
  country: 'Australia',
  instagramHandle: '@kcnconcretegroup',
  instagramUrl: 'https://www.instagram.com/kcnconcretegroup/',
  primaryContact: {
    name: 'Jake',
    phoneDisplay: '0403 691 811',
    phoneHref: 'tel:+61403691811',
    email: 'jake@kcnconcretegroup.com.au',
    emailHref: 'mailto:jake@kcnconcretegroup.com.au',
  },
  additionalContact: {
    name: 'Mef',
    phoneDisplay: '0405 603 218',
    phoneHref: 'tel:+61405603218',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    number: '01',
    id: 'structural-civil',
    title: 'STRUCTURAL & CIVIL',
    subtitle: 'Foundations, heavy-duty slabs, and civil concrete infrastructure engineered for commercial and domestic builds.',
    image: '/images/hero-warehouse.jpg',
    imageAlt: 'Large-scale commercial warehouse concrete slab with finished industrial surface',
    secondaryImage: '/images/rebar-foundation.jpg',
    secondaryImageAlt: 'Reinforced concrete footing trench with steel reinforcement grid',
    items: [
      { name: 'Concrete Slabs', scope: 'Commercial, industrial & residential slabs' },
      { name: 'Waffle Pod Slabs', scope: 'Engineered residential & light commercial pods' },
      { name: 'Footings', scope: 'Strip, pad & bored pier structural footings' },
      { name: 'Basements', scope: 'Retaining walls, slabs & below-ground works' },
      { name: 'Car Parks', scope: 'Multi-bay commercial & retail parking decks' },
      { name: 'Industrial Hardstands', scope: 'Heavy-load logistics & yard pavements' },
      { name: 'Decks', scope: 'Suspended & elevated concrete deck pours' },
      { name: 'Stairs & Ramps', scope: 'Architectural & civil access structures' },
      { name: 'Kerb & Channel', scope: 'Civil roadside & perimeter drainage profiles' },
      { name: 'Crossovers', scope: 'Commercial & domestic vehicle crossovers' },
    ],
  },
  {
    number: '02',
    id: 'preparation-finishing',
    title: 'PREPARATION & FINISHING',
    subtitle: 'Complete site preparation, steel fixing, formwork, and architectural surface finishes executed with discipline.',
    image: '/images/rebar-structure.jpg',
    imageAlt: 'Architectural cast concrete structural detail and edge formwork',
    secondaryImage: '/images/residential-concrete.jpg',
    secondaryImageAlt: 'Exposed aggregate residential concrete driveway and architectural steps',
    items: [
      { name: 'Formwork', scope: 'Precision edge boards, walls & structural boxing' },
      { name: 'Steel Fixing', scope: 'Reinforcing mesh, bar & cage installation' },
      { name: 'Screeding', scope: 'Laser-guided & manual level slab screeding' },
      { name: 'Paving', scope: 'External concrete paving & pathways' },
      { name: 'Exposed Aggregate', scope: 'Washed stone architectural driveways & paths' },
      { name: 'Machine Finish', scope: 'Power-trowelled smooth commercial & warehouse slabs' },
      { name: 'Burnt Finish', scope: 'Dense, burnished steel-trowelled concrete' },
      { name: 'Stipple Finish', scope: 'Textured non-slip external concrete surface' },
    ],
  },
];

export const PROJECT_REFERENCES: ProjectReference[] = [
  {
    number: '01',
    title: 'Warehouse Concrete Pour',
    location: 'Dandenong, VIC',
    category: 'Commercial & Industrial',
    image: '/images/warehouse-floor.jpg',
    imageAlt: 'Illustrative commercial warehouse concrete slab finishing',
    isIllustrativeNote: 'Illustrative industry photography — commercial warehouse slab scope',
  },
  {
    number: '02',
    title: 'Industrial Hardstand',
    location: 'Hampton Park, VIC',
    category: 'Civil & Hardstand',
    image: '/images/concrete-hall.jpg',
    imageAlt: 'Illustrative heavy-duty industrial concrete hardstand',
    isIllustrativeNote: 'Illustrative industry photography — industrial hardstand scope',
  },
  {
    number: '03',
    title: 'Residential & Concrete Works',
    location: 'Melbourne, Victoria',
    category: 'Domestic & Architectural',
    image: '/images/residential-concrete.jpg',
    imageAlt: 'Illustrative residential exposed aggregate driveway and concrete steps',
    isIllustrativeNote: 'Illustrative industry photography — domestic & architectural scope',
  },
];

export const ADDITIONAL_PROJECT_SUBURBS = [
  'Sorrento',
  'Bayswater',
  'Cheltenham',
  'Toorak',
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    number: '01',
    title: 'Precision in Preparation',
    description:
      'Every slab and structure starts below the surface. Careful excavation set-out, formwork alignment, and steel fixing establish the accuracy required before concrete arrives on site.',
  },
  {
    number: '02',
    title: 'Structural Expertise',
    description:
      'From waffle pod slabs, footings, and basements to commercial car parks, industrial hardstands, kerb and channel, and crossovers, our scope covers structural and civil concrete works.',
  },
  {
    number: '03',
    title: 'Attention to Finishing',
    description:
      'Surface execution defines how a project performs and presents. We deliver exposed aggregate, machine finish, burnt finish, stipple finish, and screeding tailored to the specification.',
  },
  {
    number: '04',
    title: 'Commercial & Domestic Capability',
    description:
      'Operating across metropolitan Melbourne and the Mornington Peninsula, KCN Concrete Group supports large-scale commercial builds alongside bespoke residential concrete works.',
  },
];

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  { name: 'Melbourne', region: 'Metropolitan Core', coordinates: { x: 40, y: 36 }, featured: true },
  { name: 'Toorak', region: 'Inner South-East', coordinates: { x: 46, y: 41 } },
  { name: 'Bayswater', region: 'Outer East', coordinates: { x: 64, y: 38 } },
  { name: 'Cheltenham', region: 'Bayside South-East', coordinates: { x: 48, y: 55 } },
  { name: 'Dandenong', region: 'South-East Industrial', coordinates: { x: 61, y: 54 }, featured: true },
  { name: 'Hampton Park', region: 'South-East Growth Corridor', coordinates: { x: 68, y: 63 }, featured: true },
  { name: 'Sorrento', region: 'Mornington Peninsula', coordinates: { x: 35, y: 84 } },
];
