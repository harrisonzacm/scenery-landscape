import {landscapingConfig} from '../../templates/template-001-landscaping/config';
import {TradesSiteConfig} from '../../templates/shared/trades/types';

export const sceneryLandscapeConfig: TradesSiteConfig = {
  ...landscapingConfig,
  templateId: '001-landscaping',
  industry: 'landscaping',
  schemaType: 'HomeAndConstructionBusiness',
  industryLabel: 'Commercial & Residential Landscaping',
  brandName: 'Scenery Landscape Maintenance',
  brandLogo: {
    src: '/clients/scenery/logo.png',
    alt: 'Scenery Landscape Maintenance Pty Ltd logo',
  },
  topLicenceBadge: {
    label: 'QBCC & ACDC Licensed',
    imageSrc: '/clients/scenery/qbcc.png',
    imageAlt: 'QBCC Licensed Contractor',
  },
  tagline:
    'Commercial grounds upkeep, residential garden makeovers, and reliable landscape maintenance across South East Queensland.',
  seo: {
    siteTitle:
      'Scenery Landscape Maintenance — Commercial & Residential Landscaping | Brisbane, Gold Coast, Logan & Scenic Rim',
    metaDescription:
      'Commercial and residential landscape maintenance, lawn care, ACDC weed spraying, irrigation, pond construction, and garden makeovers across Brisbane, Gold Coast, Logan, and the Scenic Rim. Call 0490 347 644.',
    keywords: [
      'landscape maintenance Brisbane',
      'commercial grounds maintenance Gold Coast',
      'garden makeovers Logan',
      'Scenic Rim landscaping',
      'ACDC weed spraying Queensland',
      'pond design and irrigation SEQ',
    ],
  },
  images: {
    hero: {
      src: '/clients/scenery/hero-work.jpg',
      alt: 'Scenery Landscape Maintenance commercial and residential landscaping project in South East Queensland',
    },
  },
  heroHeadline:
    'Commercial & Residential Landscape Maintenance Across South East Queensland.',
  heroSubheadline:
    'From ongoing commercial grounds upkeep, childcare centres, pubs, and corporate sites to residential garden makeovers, irrigation, and pond construction—7 days a week across Brisbane, Gold Coast, Logan, and the Scenic Rim.',
  heroPrimaryCta: 'Request a Free Quote',
  heroSecondaryCta: 'Explore Our Services',
  contact: {
    phoneDisplay: '0490 347 644',
    phoneHref: 'tel:0490347644',
    email: 'scenery@outlook.com.au',
    abn: 'ABN 80 683 827 705 · ACN 683 827 705',
    licenceLabel: 'QBCC & ACDC Licensed',
    licenceNumber: 'QLD',
    insuranceCoverage: 'Fully Insured Commercial & Residential',
    businessHours: 'Mon–Sun, 6:00 am – 6:30 pm AEST',
    responseSla: '7-day availability · Fast on-site quotes across SEQ',
    headquartersSuburb: 'Yatala',
    cityRegion: 'Brisbane, Gold Coast, Logan & Scenic Rim, QLD',
    socials: {
      facebookUrl: 'https://facebook.com/profile.php?id=61555463049012',
      instagramUrl: 'https://instagram.com/scenerylandscapemaintenance',
    },
  },
  trustMetrics: {
    googleRating: '5.0',
    reviewCount: '71',
    yearsOperating: '75+ Yrs Combined',
    guaranteeTitle: 'Commercial & Residential Standards',
    guaranteeSummary:
      'ACDC-licensed weed control, clean site handovers, and reliable scheduled maintenance for commercial properties and family homes.',
  },
  pricingTransparency: {
    callOutFeeLabel: 'Free On-Site Quotes',
    quoteTypeLabel: 'Scheduled Contracts & One-Off Jobs',
    availabilityLabel: 'Open 7 Days · 6:00 am – 6:30 pm',
  },
  mapCoverage: {
    regionTitle: 'South East Queensland — Brisbane, Logan, Gold Coast & Scenic Rim',
    coverageRadiusLabel: 'SEQ Commercial & Residential Corridor',
    center: [-27.76, 153.15],
    zoom: 9,
    boundaryPolygon: [
      [-27.40, 152.95], // Brisbane North / Inner
      [-27.43, 153.16], // Brisbane Bayside
      [-27.64, 153.28], // Redland / Logan East
      [-27.99, 153.44], // Gold Coast Coastal
      [-28.14, 153.36], // Southern Gold Coast
      [-28.05, 152.96], // Scenic Rim / Tamborine / Beaudesert
      [-27.85, 152.82], // Jimboomba / Scenic Rim West
      [-27.62, 152.88], // Logan West / Springfield edge
    ],
    pins: [
      {
        slug: 'yatala',
        suburb: 'Yatala',
        postcode: '4207',
        lat: -27.742,
        lng: 153.219,
        dispatchTime: 'Central SEQ Base · Fast M1 Dispatch',
        localNote:
          'Centrally positioned along the M1 corridor between Brisbane, Logan, and the Gold Coast for rapid commercial and residential crew dispatch.',
        isHeadquarters: true,
      },
      {
        slug: 'brisbane',
        suburb: 'Brisbane',
        postcode: '4000',
        lat: -27.4705,
        lng: 153.026,
        dispatchTime: 'Daily Brisbane Crew',
        localNote:
          'Commercial grounds maintenance, corporate sites, new home landscaping, garden makeovers, and irrigation across Greater Brisbane.',
      },
      {
        slug: 'logan',
        suburb: 'Logan',
        postcode: '4114',
        lat: -27.639,
        lng: 153.109,
        dispatchTime: '20 mins from Base',
        localNote:
          'Scheduled lawn mowing, hedging, tree pruning, weed spraying, green waste removal, and residential clean-ups across Logan.',
      },
      {
        slug: 'gold-coast',
        suburb: 'Gold Coast',
        postcode: '4217',
        lat: -28.002,
        lng: 153.414,
        dispatchTime: '25 mins South via M1',
        localNote:
          'High-end commercial landscaping, pubs, clubs, childcare centres, pressure washing, concreting, and coastal garden upkeep.',
      },
      {
        slug: 'scenic-rim',
        suburb: 'Scenic Rim',
        postcode: '4285',
        lat: -27.988,
        lng: 152.996,
        dispatchTime: 'Daily Scenic Rim Run',
        localNote:
          'Acreage clean-ups, chainsaw work, pond design and construction, weed control, mulching, and rural property maintenance.',
      },
    ],
  },
  theme: {
    primary: '#1B2419',
    primaryHover: '#273524',
    accent: '#4E9A2E',
    accentHover: '#3E7D23',
    accentText: '#FFFFFF',
    pastelHero: '#EFF7EC',
    pastelBand: '#F4F9F2',
    pastelCard: '#E4F1DF',
    background: '#FAFDF9',
    ink: '#1E261C',
  },
  services: [
    {
      id: 'commercial-grounds',
      slug: 'commercial-grounds',
      tier: 'core',
      title: 'Commercial Landscape & Grounds Maintenance',
      shortTitle: 'Commercial Maintenance',
      tagline:
        'Tailored upkeep for commercial sites, childcare centres, pubs, clubs, and corporate locations.',
      description:
        'Consistent, presentation-grade grounds maintenance scheduled around your trading hours so your property stays safe, tidy, and welcoming year-round.',
      inclusions: [
        'Scheduled mowing, edging, blowing, and litter/green waste removal',
        'Carpark, entry, and outdoor dining pressure washing',
        'ACDC-licensed weed control and turf fertilising programmes',
        'Dedicated service for childcare centres, pubs, clubs & corporate sites',
      ],
      typicalTurnaround: 'Ongoing contracts or one-off',
      warrantyLabel: '7-Day Crew Availability',
      iconName: 'trees',
    },
    {
      id: 'garden-lawn-maintenance',
      slug: 'garden-lawn-maintenance',
      tier: 'core',
      title: 'Lawn Care, Hedging, Pruning & Clean-Ups',
      shortTitle: 'Lawn & Garden Care',
      tagline:
        'Complete residential and acreage garden maintenance, chainsaw work, and green waste removal.',
      description:
        'From regular lawn mowing and crisp hedge shaping to full overgrown property clean-ups, tree pruning, mulching, and fertilising.',
      inclusions: [
        'Precision lawn mowing, whipper-snipping, and turf weed control',
        'Hedging, selective tree pruning, and safe chainsaw work',
        'Planting, organic mulching, and seasonal fertilising',
        'Full green waste removal leaving every path swept clean',
      ],
      typicalTurnaround: 'Same-week bookings',
      warrantyLabel: 'Tidy Site Handover',
      iconName: 'sprout',
    },
    {
      id: 'makeovers-new-homes',
      slug: 'makeovers-new-homes',
      tier: 'specialised',
      title: 'New Home Landscaping, Garden Makeovers & Ponds',
      shortTitle: 'Makeovers & Ponds',
      tagline:
        'High-end garden makeovers, new home designs, custom pond construction, and concreting.',
      description:
        'Transform bare new-build blocks or tired outdoor areas with cohesive planting design, custom pond design and construction, and durable concreting.',
      inclusions: [
        'New home landscape design and full yard installation',
        'Custom pond design, water features, and filtration setup',
        'Concreting for paths, pads, and outdoor entertaining areas',
        'Soil conditioning, planting schemes, and finishing mulch',
      ],
      typicalTurnaround: '3–10 days depending on scope',
      warrantyLabel: 'Built for QLD Climate',
      iconName: 'layers',
    },
    {
      id: 'irrigation-spraying',
      slug: 'irrigation-spraying',
      tier: 'specialised',
      title: 'Irrigation Systems, Weed Control & Pressure Washing',
      shortTitle: 'Irrigation & Spraying',
      tagline:
        'ACDC-licensed chemical spraying, automated irrigation, and exterior pressure cleaning.',
      description:
        'Protect lawns and commercial grounds with targeted weed control, reliable irrigation installation and repairs, and high-pressure hardscape cleaning.',
      inclusions: [
        'Irrigation system design, installation, and fault repairs',
        'ACDC-licensed selective & non-selective chemical spraying',
        'Driveway, pathway, and courtyard pressure washing',
        'Water-efficient zoning suited to Queensland conditions',
      ],
      typicalTurnaround: '1–3 days',
      warrantyLabel: 'ACDC Licensed & Compliant',
      iconName: 'droplets',
    },
  ],
  whyChooseUs: [
    {
      index: '01',
      title: 'Commercial & Residential Versatility',
      description:
        'Equipped for everything from childcare centres, pubs, clubs, and corporate grounds to family backyards and Scenic Rim acreages.',
    },
    {
      index: '02',
      title: 'Open 7 Days · 6:00 am – 6:30 pm',
      description:
        'Early starts and weekend availability mean minimal disruption to commercial venues, tenants, and busy households.',
    },
    {
      index: '03',
      title: 'End-to-End Outdoor Capability',
      description:
        'One reliable team for mowing, ACDC weed spraying, hedging, chainsaw work, irrigation, concreting, pond construction, and pressure washing.',
    },
    {
      index: '04',
      title: 'Full SEQ Regional Coverage',
      description:
        'Crews operating daily across Brisbane, Logan, the Gold Coast, and the Scenic Rim.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Call or Request a Quote',
      description:
        'Call 0490 347 644 or send your job details online—whether it is a commercial site contract or a residential garden clean-up.',
    },
    {
      step: '02',
      title: 'On-Site Assessment & Clear Scope',
      description:
        'We inspect your property, discuss frequency or design goals, and provide a straightforward quote.',
    },
    {
      step: '03',
      title: 'Scheduled Delivery & Clean Handover',
      description:
        'Our crew arrives on time, completes the work safely, removes green waste, and leaves your grounds spotless.',
    },
  ],
  projects: [
    {
      id: 'commercial-grounds-seq',
      title: 'Commercial Grounds & Hospitality Maintenance',
      suburb: 'Brisbane & Gold Coast',
      serviceCategory: 'Commercial Maintenance',
      duration: 'Ongoing Schedule',
      summary:
        'Regular lawn care, hedging, pressure washing, and ACDC-licensed weed control for high-traffic commercial, pub, and corporate sites.',
      scope: [
        'Fortnightly turf mowing & crisp edge detailing',
        'Outdoor courtyard pressure washing',
        'Targeted garden bed mulching & weed control',
      ],
      outcome: 'Clean, compliant presentation ahead of weekend trade.',
      beforeLabel: 'Overgrown edges, weeds in paving & weathered entryways',
      afterLabel: 'Manicured lawns, spotless concrete & healthy planted beds',
    },
    {
      id: 'new-home-makeover',
      title: 'New Home Garden Makeover & Irrigation',
      suburb: 'Logan',
      serviceCategory: 'Makeovers & Irrigation',
      duration: '5 Days',
      summary:
        'Complete front and rear landscaping for a new build including soil prep, planting, mulching, concreting, and zoned irrigation.',
      scope: [
        'Automated garden & lawn irrigation installation',
        'Concreted side path & alfresco pad',
        'Drought-hardy native planting & cypress mulching',
      ],
      outcome: 'Low-maintenance family yard ready from day one.',
      beforeLabel: 'Bare compacted builder’s clay block',
      afterLabel: 'Irrigated greenery, crisp paths & clean mulch finish',
    },
    {
      id: 'scenic-rim-pond-cleanup',
      title: 'Acreage Clean-Up & Custom Pond Construction',
      suburb: 'Scenic Rim',
      serviceCategory: 'Ponds & Acreage Care',
      duration: '4 Days',
      summary:
        'Property clean-up, selective tree pruning, chainsaw work, and custom ornamental pond design and construction.',
      scope: [
        'Custom pond excavation, liner & rockery construction',
        'Tree pruning, hedging & green waste removal',
        'Fertilising & weed management across lawn areas',
      ],
      outcome: 'Restored acreage outlook with a focal water feature.',
      beforeLabel: 'Overgrown trees, deadfall & unused lawn corner',
      afterLabel: 'Cleared grounds with a natural-look landscaped pond',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Commercial Grounds & Turf Presentation',
      category: 'Commercial Maintenance',
      suburb: 'Brisbane & Gold Coast',
      imageSrc: '/clients/scenery/hero-work.jpg',
      caption: 'Scheduled commercial mowing, edging, hedging, and tidy site handover.',
    },
    {
      id: 'gal-2',
      title: 'Garden Makeover & Structured Planting',
      category: 'Makeovers & Irrigation',
      suburb: 'Logan & Yatala',
      imageSrc: '/clients/scenery/gallery-1.jpg',
      caption: 'Freshly planted garden beds, mulching, and clean border detailing.',
    },
    {
      id: 'gal-3',
      title: 'Commercial Site Upkeep & Edging',
      category: 'Commercial Maintenance',
      suburb: 'Brisbane',
      imageSrc: '/clients/scenery/gallery/work-01.jpg',
      caption: 'Crisp lawn lines, mulched borders, and weed-free commercial entries.',
    },
    {
      id: 'gal-4',
      title: 'New Build Landscaping & Turf',
      category: 'Makeovers & Irrigation',
      suburb: 'Gold Coast',
      imageSrc: '/clients/scenery/gallery/work-02.jpg',
      caption: 'Complete yard preparation, planting, and irrigation setup.',
    },
    {
      id: 'gal-5',
      title: 'Hedging, Pruning & Garden Care',
      category: 'Commercial Maintenance',
      suburb: 'Logan',
      imageSrc: '/clients/scenery/gallery/work-03.jpg',
      caption: 'Precision hedge shaping and ongoing seasonal garden maintenance.',
    },
    {
      id: 'gal-6',
      title: 'Outdoor Grounds & Hardscape Clean',
      category: 'Commercial Maintenance',
      suburb: 'Yatala Corridor',
      imageSrc: '/clients/scenery/gallery/work-04.jpg',
      caption: 'Pressure washing, green waste removal, and immaculate presentation.',
    },
    {
      id: 'gal-7',
      title: 'Acreage & Pond Landscaping',
      category: 'Ponds & Acreage Care',
      suburb: 'Scenic Rim',
      imageSrc: '/clients/scenery/gallery/work-05.jpg',
      caption: 'Custom outdoor water features, rockery, and acreage garden care.',
    },
    {
      id: 'gal-8',
      title: 'Hospitality & Childcare Grounds',
      category: 'Commercial Maintenance',
      suburb: 'Brisbane Southside',
      imageSrc: '/clients/scenery/gallery/work-06.jpg',
      caption: 'Safe, reliable 7-day grounds maintenance for high-traffic venues.',
    },
    {
      id: 'gal-9',
      title: 'Mulching, Fertilising & Turf Health',
      category: 'Makeovers & Irrigation',
      suburb: 'Gold Coast',
      imageSrc: '/clients/scenery/gallery/work-07.jpg',
      caption: 'Nutrient-rich mulching and ACDC-licensed turf weed control.',
    },
    {
      id: 'gal-10',
      title: 'Residential Clean-Up & Makeover',
      category: 'Ponds & Acreage Care',
      suburb: 'Scenic Rim',
      imageSrc: '/clients/scenery/gallery/work-08.jpg',
      caption: 'Full garden restoration, pruning, and green waste clearance.',
    },
  ],
  clientLogos: {
    heading: 'Proudly Serving Local Legends',
    subheading:
      'Trusted by Queensland government departments, national builders, hospitality venues, and early learning centres.',
    clients: [
      {name: 'Queensland Government', sector: 'Government', logoSrc: '/clients/scenery/legends/qld-gov.png'},
      {name: 'Australian Gov. Dept. of Veterans’ Affairs', sector: 'Government', logoSrc: '/clients/scenery/legends/dva.png'},
      {name: 'Homecorp', sector: 'Residential', logoSrc: '/clients/scenery/legends/homecorp.png'},
      {name: 'McPhee Freight', sector: 'Logistics', logoSrc: '/clients/scenery/legends/mcphee.png'},
      {name: 'Gleneagle Early Learning', sector: 'Childcare', logoSrc: '/clients/scenery/legends/gleneagle.png'},
      {name: 'Bahrs Scrub Early Learning', sector: 'Childcare', logoSrc: '/clients/scenery/legends/bahrs-scrub.jpg'},
      {name: 'Beenleigh Early Learning', sector: 'Childcare', logoSrc: '/clients/scenery/legends/beenleigh-el.jpg'},
      {name: 'Qld Childcare Services', sector: 'Childcare', logoSrc: '/clients/scenery/legends/qld-childcare.png'},
      {name: 'Hotel Richlands', sector: 'Hospitality', logoSrc: '/clients/scenery/legends/hotel-richlands.png'},
      {name: 'Star Liquor Warehouse', sector: 'Retail', logoSrc: '/clients/scenery/legends/star-liquor.png'},
      {name: 'Liquor Legends', sector: 'Retail', logoSrc: '/clients/scenery/legends/liquor-legends.png'},
      {name: 'AQUIS', sector: 'Corporate', logoSrc: '/clients/scenery/legends/aquis.png'},
      {name: 'HTA', sector: 'Commercial', logoSrc: '/clients/scenery/legends/hta.png'},
      {name: 'Ray White', sector: 'Real Estate', logoSrc: '/clients/scenery/legends/ray-white.png'},
      {name: 'Metricon', sector: 'New Builds', logoSrc: '/clients/scenery/legends/sparrow.png'},
      {name: 'Dial Before You Dig', sector: 'Safety', logoSrc: '/clients/scenery/legends/dbyd.webp'},
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      author: 'Commercial Venue Manager',
      suburb: 'Gold Coast',
      service: 'Commercial Grounds Maintenance',
      rating: 5,
      quote:
        'Reliable early-morning crew who keep our outdoor areas, hedges, and carparks spotless before customers arrive.',
      dateLabel: 'SEQ Client',
    },
    {
      id: 'rev-2',
      author: 'Residential Homeowner',
      suburb: 'Logan',
      service: 'Garden Makeover & Clean-Up',
      rating: 5,
      quote:
        'Cleared years of overgrowth, shaped the hedges, mulched all beds, and took every bit of green waste away.',
      dateLabel: 'SEQ Client',
    },
    {
      id: 'rev-3',
      author: 'Childcare Centre Coordinator',
      suburb: 'Brisbane',
      service: 'Lawn Care & Irrigation',
      rating: 5,
      quote:
        'Prompt communication on 0490 347 644, safe around our grounds, and consistent results every visit.',
      dateLabel: 'SEQ Client',
    },
  ],
  serviceAreas: [
    {
      regionName: 'Brisbane & Logan',
      dispatchNote: 'Daily commercial & residential crews',
      suburbs: ['Brisbane CBD', 'Logan', 'Beenleigh', 'Springwood', 'Underwood', 'Browns Plains'],
    },
    {
      regionName: 'Gold Coast & Northern Corridor',
      dispatchNote: 'Fast M1 access from Yatala',
      suburbs: ['Yatala', 'Ormeau', 'Coomera', 'Helensvale', 'Southport', 'Gold Coast'],
    },
    {
      regionName: 'Scenic Rim & Hinterland',
      dispatchNote: 'Acreage & rural residential runs',
      suburbs: ['Beaudesert', 'Tamborine', 'Jimboomba', 'Canungra', 'Boonah', 'Scenic Rim'],
    },
  ],
  about: {
    headline:
      'Dependable Commercial & Residential Landscape Maintenance Across South East Queensland.',
    story: [
      'Scenery Landscape Maintenance Pty Ltd delivers practical, high-standard landscaping and grounds upkeep across Brisbane, the Gold Coast, Logan, and the Scenic Rim.',
      'Whether maintaining commercial sites, childcare centres, pubs, clubs, and corporate properties or transforming residential gardens and acreages, our crew works 7 days a week from 6:00 am to 6:30 pm.',
      'With ACDC-licensed chemical spraying, irrigation expertise, chainsaw and pruning capability, concreting, pressure washing, and custom pond construction, you get one team for the entire property.',
    ],
    standards: [
      'ACDC-licensed weed control and safe chemical application',
      'Commercial-grade equipment for both small courtyards and large sites',
      '7-day scheduling (6:00 am – 6:30 pm) to suit commercial trading hours',
      'Full green waste removal and clean hardscape blow-down on every visit',
    ],
    accreditations: [
      {
        name: 'ACDC Chemical Spraying Licence',
        detail: 'Licensed agricultural chemical distribution and weed control.',
      },
      {
        name: 'Commercial & Residential Insured',
        detail: 'Compliant for childcare centres, pubs, clubs, and corporate sites.',
      },
      {
        name: '7-Day SEQ Operations',
        detail: 'Servicing Brisbane, Gold Coast, Logan & Scenic Rim daily.',
      },
    ],
  },
  faqs: [
    {
      question: 'Do you handle both commercial contracts and residential gardens?',
      answer:
        'Yes. We maintain commercial sites, childcare centres, pubs, clubs, and corporate locations as well as residential homes, new builds, and Scenic Rim acreages.',
    },
    {
      question: 'Which areas of South East Queensland do you service?',
      answer:
        'Our crews operate across Brisbane, the Gold Coast, Logan, and the Scenic Rim.',
    },
    {
      question: 'Are you licensed for weed control and chemical spraying?',
      answer:
        'Yes—we hold ACDC licensing for safe, compliant weed control and turf spraying across residential and commercial properties.',
    },
    {
      question: 'What hours can your team attend commercial sites?',
      answer:
        'We operate 7 days a week from 6:00 am to 6:30 pm AEST, allowing early-morning or off-peak maintenance with minimal disruption to staff and patrons.',
    },
  ],
};
