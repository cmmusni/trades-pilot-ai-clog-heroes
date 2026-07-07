/**
 * Centralized business data - Single source of truth for NAP, hours, and contact info
 * Used across schema generation, components, and page content
 */

export const business = {
  name: 'Clog Heroes',
  legalName: 'Clog Heroes Plumbing, Sewer and Drain',
  tagline: 'When Your Drain Flow is Zero, You Need a Hero!',
  description:
    'Professional plumbing, sewer, and drain services in Fredericksburg, VA. Licensed plumbers offering 24/7 emergency service, drain cleaning, hydro jetting, and more.',

  // NAP (Name, Address, Phone) - Critical for local SEO
  address: {
    street: '2706 Lafayette Boulevard',
    city: 'Fredericksburg',
    state: 'VA',
    stateFullName: 'Virginia',
    postalCode: '22408',
    country: 'US',
    countryFullName: 'United States',
  },

  phone: {
    display: '(540) 518-2564',
    raw: '+15405182564',
    vanity: '540-518-CLOG',
  },

  email: 'service@ClogHeroes.com',

  website: 'https://clogheroes.com',

  // Business hours
  hours: {
    regular: {
      days: 'Monday - Friday',
      open: '07:00',
      close: '19:00',
      displayOpen: '7:00 AM',
      displayClose: '7:00 PM',
    },
    emergency: '24/7 Answering Service',
    // Schema.org format
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '19:00',
      },
    ],
  },

  // Service areas for local SEO
  serviceAreas: [
    { name: 'Fredericksburg', state: 'VA', slug: 'fredericksburg-va', primary: true },
    { name: 'Spotsylvania', state: 'VA', slug: 'spotsylvania-va', primary: false },
    { name: 'Stafford', state: 'VA', slug: 'stafford-va', primary: false },
    { name: 'Prince William County', state: 'VA', slug: 'prince-william-county-va', primary: false },
    { name: 'Louisa County', state: 'VA', slug: 'louisa-va', primary: false },
    { name: 'King George', state: 'VA', slug: 'king-george-va', primary: false },
    { name: 'Caroline County', state: 'VA', slug: 'caroline-county', primary: false },
    { name: 'Southern Fauquier', state: 'VA', slug: 'southern-fauquier', primary: false },
    { name: 'Culpeper County', state: 'VA', slug: 'culpeper-county-va', primary: false },
    { name: 'Orange County', state: 'VA', slug: 'orange-county-va', primary: false },
  ],

  // Trust signals (DEMO: using placeholders per honesty rule)
  credentials: {
    bbbRating: '[A+ — pending]', // placeholder
    bbbAccredited: false, // not verified
    licensed: true, // claim - license # pending
  },

  // Social profiles
  social: {
    facebook: 'https://www.facebook.com/clogheroes',
    instagram: 'https://www.instagram.com/clogheroes',
    tiktok: 'https://www.tiktok.com/@clogheroes',
    youtube: 'https://www.youtube.com/@ClogHeroesSewerDrain',
  },

  // Geographic coordinates for schema
  geo: {
    latitude: 38.2856,
    longitude: -77.4605,
  },
} as const;

// Services offered - used for schema and navigation
// Using consequence-based copy (Vanguard pattern): focus on what happens if you don't act
export const services = [
  {
    name: 'Drain Cleaning',
    slug: 'drain-cleaning',
    shortDescription: 'That slow drain is warning you. Ignore it long enough and you\'re dealing with a full backup.',
    icon: 'drain',
    image: '/src/assets/drain-cleaning.webp',
  },
  {
    name: 'Hydro Jetting',
    slug: 'hydro-jetting',
    shortDescription: 'When snaking doesn\'t cut it, high-pressure water clears grease, roots, and years of buildup.',
    icon: 'water',
    image: '/src/assets/hydro-jetting-services.webp',
  },
  {
    name: 'Sewer Camera Inspection',
    slug: 'sewer-camera-inspection',
    shortDescription: 'Stop guessing where the problem is. We\'ll show you exactly what\'s happening in your pipes.',
    icon: 'camera',
    image: '/src/assets/sewer-camera-inspection.webp',
  },
  {
    name: 'Sewer Line Maintenance',
    slug: 'sewer-line-maintenance',
    shortDescription: 'A sewer line problem ignored today becomes a $10K excavation tomorrow.',
    icon: 'wrench',
    image: '/src/assets/sewer-line-maintenance.webp',
  },
  {
    name: 'Water Heater Service',
    slug: 'water-heater-service',
    shortDescription: 'Cold showers aren\'t the problem. A failing water heater is. We diagnose or replace same day.',
    icon: 'fire',
    image: '/src/assets/water-heater-repair.webp',
  },
  {
    name: 'Sump Pump Repair',
    slug: 'sump-pump-repair',
    shortDescription: 'Your sump pump fails when you need it most. Make sure it works before the next storm.',
    icon: 'lightning',
    image: '/src/assets/sump-pump-repair.webp',
  },
  {
    name: 'Garbage Disposal Installation',
    slug: 'garbage-disposal-installation',
    shortDescription: 'A jammed disposal means a sink you can\'t use. We\'ll have it grinding again in an hour.',
    icon: 'recycle',
    image: '/src/assets/garbage-disposal-installation.webp',
  },
] as const;

export type Service = (typeof services)[number];
export type ServiceArea = (typeof business.serviceAreas)[number];
