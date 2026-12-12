import {TradesSiteConfig} from '../shared/trades/types';

export const landscapingConfig: TradesSiteConfig = {
  templateId: '001-landscaping',
  industry: 'landscaping',
  schemaType: 'HomeAndConstructionBusiness',
  industryLabel: 'Landscaping & Outdoor Construction',
  brandName: 'Ironbark Landscapes',
  tagline: 'Architectural outdoor spaces built to last in Australian conditions.',
  seo: {
    siteTitle: 'Ironbark Landscapes — Structural Landscaping & Retaining Walls | Hills District NSW',
    metaDescription:
      'Licensed structural landscapers in Castle Hill & Sydney’s Hills District. Retaining walls, sandstone paving, instant turf & complete backyard makeovers with a lifetime structural warranty.',
    keywords: [
      'landscaping Hills District',
      'retaining walls Castle Hill',
      'sandstone paving Sydney',
      'backyard makeovers Baulkham Hills',
      'Sir Walter turf installation',
    ],
  },
  images: {
    hero: {
      src: '/src/assets/images/templates/landscaping_hero.jpg',
      alt: 'Sunlit modern Sydney backyard with tiered natural sandstone retaining walls, lush Sir Walter buffalo lawn, and spotted gum timber steps',
    },
  },
  heroHeadline: 'Structural Landscaping & Backyard Makeovers Across the Hills District.',
  heroSubheadline:
    'Licensed structural landscapers specialising in retaining walls, sandstone paving, turf, and drainage—delivered on fixed timelines with a lifetime structural warranty.',
  heroPrimaryCta: 'Request a Site Visit & Quote',
  heroSecondaryCta: 'View Recent Projects',
  contact: {
    phoneDisplay: '0412 345 678',
    phoneHref: 'tel:0412345678',
    email: 'quotes@ironbarklandscapes.com.au',
    abn: 'ABN 48 612 904 311',
    licenceLabel: 'NSW Structural Landscaping Lic.',
    licenceNumber: '384920C',
    insuranceCoverage: '$20M Public Liability Insured',
    businessHours: 'Mon–Sat, 7:00 am – 5:00 pm AEST',
    responseSla: 'On-site measure & quote booked within 24 hours',
    headquartersSuburb: 'Castle Hill',
    cityRegion: 'Hills District & North Shore, NSW',
  },
  trustMetrics: {
    googleRating: '4.9',
    reviewCount: '142',
    yearsOperating: '14+ Years',
    guaranteeTitle: 'Lifetime Structural Warranty',
    guaranteeSummary:
      'Every retaining wall and structural footing is engineered to Australian Standards and backed in writing.',
  },
  pricingTransparency: {
    callOutFeeLabel: 'Free On-Site Measure & Quote',
    quoteTypeLabel: 'Itemised Fixed-Price Proposals',
    availabilityLabel: 'Site Visits Booked Within 24 Hours',
  },
  mapCoverage: {
    regionTitle: 'Hills District, Upper North Shore & Parramatta',
    coverageRadiusLabel: '25km Radius from Castle Hill',
    center: [-33.73, 151.03],
    zoom: 11,
    boundaryPolygon: [
      [-33.64, 150.95],
      [-33.64, 151.08],
      [-33.70, 151.16],
      [-33.79, 151.13],
      [-33.81, 151.01],
      [-33.77, 150.93],
      [-33.70, 150.91],
    ],
    pins: [
      {
        slug: 'castle-hill',
        suburb: 'Castle Hill',
        postcode: '2154',
        lat: -33.731,
        lng: 151.004,
        dispatchTime: 'Local Yard · Same-Day Site Visits',
        localNote: 'Based right in Castle Hill—handling sloping-block retaining walls, sandstone paving, and complete family backyard makeovers.',
        isHeadquarters: true,
      },
      {
        slug: 'kellyville',
        suburb: 'Kellyville',
        postcode: '2155',
        lat: -33.701,
        lng: 150.951,
        dispatchTime: '10 mins from Yard',
        localNote: 'Popular for new-build turf, drainage, and alfresco paving across Kellyville and North Kellyville.',
      },
      {
        slug: 'dural',
        suburb: 'Dural',
        postcode: '2158',
        lat: -33.681,
        lng: 151.028,
        dispatchTime: '15 mins from Yard',
        localNote: 'Acreage retaining walls, sandstone entryways, and native screening across Dural and Glenhaven.',
      },
      {
        slug: 'baulkham-hills',
        suburb: 'Baulkham Hills',
        postcode: '2153',
        lat: -33.758,
        lng: 150.992,
        dispatchTime: '10 mins from Yard',
        localNote: 'Pool surrounds, travertine coping, and stormwater drainage upgrades in Baulkham Hills.',
      },
      {
        slug: 'wahroonga',
        suburb: 'Wahroonga',
        postcode: '2076',
        lat: -33.719,
        lng: 151.116,
        dispatchTime: '20 mins from Yard',
        localNote: 'Architectural sandstone walls and shade-tolerant Sir Walter turf for Upper North Shore homes.',
      },
      {
        slug: 'epping',
        suburb: 'Epping',
        postcode: '2121',
        lat: -33.772,
        lng: 151.082,
        dispatchTime: '18 mins from Yard',
        localNote: 'Front courtyard makeovers, concreting, and low-maintenance native gardens.',
      },
    ],
  },
  theme: {
    primary: '#182923',
    primaryHover: '#233B32',
    accent: '#B77955',
    accentHover: '#9E6544',
    accentText: '#FFFFFF',
    pastelHero: '#E8EFE4',
    pastelBand: '#F2EFE8',
    pastelCard: '#E5EDE0',
    background: '#FAF9F6',
    ink: '#222624',
  },
  services: [
    {
      id: 'turf-irrigation',
      slug: 'turf-irrigation',
      tier: 'core',
      title: 'Instant Turf, Garden Beds & Irrigation',
      shortTitle: 'Turf & Irrigation',
      tagline: 'Sir Walter Buffalo, Kikuyu, and automated Hunter drip systems.',
      description:
        'We strip tired lawns, rotary-hoe organic underlay soil, level laser-flat, and install farm-fresh turf paired with Wi-Fi weather-smart irrigation.',
      inclusions: [
        'Old lawn & weed stripping with 100mm organic turf underlay',
        'Sir Walter DNA Certified Buffalo, TifTuf, or Zoysia',
        'Zoned pop-up sprinklers & sub-surface garden drip lines',
        'Initial fertilising & 4-week establishment guide',
      ],
      typicalTurnaround: '1–3 days',
      warrantyLabel: '100% Turf Establishment Support',
      iconName: 'sprout',
    },
    {
      id: 'paving-concreting',
      slug: 'paving-concreting',
      tier: 'core',
      title: 'Paving, Travertine & Concreting',
      shortTitle: 'Paving & Concreting',
      tagline: 'Pool surrounds, alfresco entertaining areas, and driveways.',
      description:
        'Precision-laid natural stone, porcelain pavers, and exposed aggregate concrete built over compacted road-base foundations so slabs never sink or shift.',
      inclusions: [
        '100mm compacted DGB20 road-base preparation',
        'Natural sandstone, travertine, or architectural porcelain',
        'Salt-resistant sealing for pool & coastal zones',
        'Integrated strip drains & fall-to-drain grading',
      ],
      typicalTurnaround: '4–8 days',
      warrantyLabel: '10-Year Workmanship Guarantee',
      iconName: 'trees',
    },
    {
      id: 'retaining-walls',
      slug: 'retaining-walls',
      tier: 'specialised',
      title: 'Engineered Retaining Walls & Excavation',
      shortTitle: 'Retaining Walls',
      tagline: 'Engineered sleeper, block, and natural stone retaining walls.',
      description:
        'From sloping block terracing to council-approved concrete sleeper and sandstone walls, we handle excavation, ag-line drainage, and structural backfill properly the first time.',
      inclusions: [
        'Tight-access excavation & soil removal',
        'Concrete, hardwood, or sandstone block construction',
        'Geotextile fabric & slotted ag-line stormwater drainage',
        'Council & structural engineer certification where required',
      ],
      typicalTurnaround: '3–7 days depending on wall length',
      warrantyLabel: 'Lifetime Structural Warranty',
      iconName: 'layers',
    },
    {
      id: 'backyard-makeovers',
      slug: 'backyard-makeovers',
      tier: 'specialised',
      title: 'Complete Backyard Makeovers',
      shortTitle: 'Full Makeovers',
      tagline: 'End-to-end design, hardscaping, planting, and outdoor lighting.',
      description:
        'One licensed team managing your entire outdoor transformation—from concept layout and earthworks to decks, pergolas, garden beds, and low-voltage garden lighting.',
      inclusions: [
        '3D concept plan & plant schedule tailored to your aspect',
        'Hardscaping, timber decking, and custom seating',
        'Native & architectural drought-tolerant planting',
        '12V LED path, step, and feature tree lighting',
      ],
      typicalTurnaround: '2–4 weeks',
      warrantyLabel: 'Fixed-Price Contract & Schedule',
      iconName: 'droplets',
    },
  ],
  whyChooseUs: [
    {
      index: '01',
      title: 'Fixed-Price Quotes, Zero Surprises',
      description:
        'We inspect your site in person, check soil and drainage access, and give you a written itemised quote before a shovel hits the ground.',
    },
    {
      index: '02',
      title: 'Drainage Done Right Underneath',
      description:
        'Most landscape failures happen behind the wall. Every build includes proper aggregate backfill, geofabric, and stormwater connection.',
    },
    {
      index: '03',
      title: 'Clean, Respectful Site Crew',
      description:
        'We protect driveways, sweep pathways daily, and remove all green waste and spoil so your home stays liveable throughout the build.',
    },
  ],
  processSteps: [
    {
      step: '01',
      title: 'On-Site Measure & Consultation',
      description:
        'We visit your property, assess levels, sunlight, and access, and talk through how you want to use the space.',
    },
    {
      step: '02',
      title: 'Itemised Fixed Quote & Schedule',
      description:
        'Within 48 hours you receive a clear scope of works, material samples, and locked-in start and finish dates.',
    },
    {
      step: '03',
      title: 'Licensed Build & Handover',
      description:
        'Our in-house crew completes earthworks, hardscaping, and planting, followed by a walkthrough and warranty handover.',
    },
  ],
  projects: [
    {
      id: 'castle-hill-terraced',
      title: 'Two-Tiered Sandstone Retaining Wall & Lawn',
      suburb: 'Castle Hill',
      serviceCategory: 'Retaining Walls',
      duration: '6 Days',
      summary:
        'Transformed an unusable 1.8m sloped backyard into two flat entertaining tiers with A-grade Gosford sandstone blocks and Sir Walter turf.',
      scope: [
        '24m engineered sandstone retaining wall with ag-line drainage',
        'Custom sandstone step treads linking upper alfresco to lower lawn',
        '110m² Sir Walter DNA Certified Buffalo with automated pop-ups',
      ],
      outcome: 'Added 95m² of flat family lawn and resolved chronic stormwater pooling.',
      beforeLabel: 'Steep clay slope with poor drainage',
      afterLabel: 'Dual-level sandstone terrace & lush lawn',
    },
    {
      id: 'baulkham-hills-pool',
      title: 'Travertine Pool Surround & Native Privacy Screen',
      suburb: 'Baulkham Hills',
      serviceCategory: 'Paving & Concreting',
      duration: '8 Days',
      summary:
        'Upgraded cracked concrete around a family pool with cool-underfoot silver travertine coping and a lilly pilly privacy hedge.',
      scope: [
        '65m² silver travertine drop-face pool coping and patio paving',
        'Concealed stainless steel slot drain along boundary',
        '32 mature Resilience Lilly Pilly trees with drip irrigation',
      ],
      outcome: 'Slip-safe, heat-reflective entertaining zone ready before summer.',
      beforeLabel: 'Cracked 1990s pebblecrete surround',
      afterLabel: 'Seamless silver travertine & lush screening',
    },
    {
      id: 'kellyville-makeover',
      title: 'Complete Front & Rear Courtyard Transformation',
      suburb: 'Kellyville',
      serviceCategory: 'Full Makeovers',
      duration: '14 Days',
      summary:
        'Full architectural makeover combining charcoal concrete sleepers, spotted gum bench seating, and low-voltage evening garden lighting.',
      scope: [
        'Charcoal concrete sleeper retaining beds with hardwood capping',
        'Exposed aggregate entertaining pad and fire-pit gravel zone',
        '18 warm-white LED uplights and step lights on dusk timer',
      ],
      outcome: 'Low-maintenance evening entertaining space with zero mowing.',
      beforeLabel: 'Overgrown builder-grade turf & bare fence',
      afterLabel: 'Architectural timber, stone & evening lighting',
    },
  ],
  reviews: [
    {
      id: 'r1',
      author: 'Mark & Sarah Henderson',
      suburb: 'Castle Hill',
      service: 'Retaining Walls & Turf',
      rating: 5,
      quote:
        'Lachlan and his crew turned our steep muddy backyard into two flat levels in six days flat. Fixed price, spotless cleanup every afternoon, and the sandstone work looks incredible.',
      dateLabel: '2 weeks ago',
    },
    {
      id: 'r2',
      author: 'David Chen',
      suburb: 'Baulkham Hills',
      service: 'Travertine Pool Paving',
      rating: 5,
      quote:
        'They noticed our old pool drainage was sloping back towards the house and fixed the fall properly before laying the travertine. Proper tradesmen who actually care about the details.',
      dateLabel: '1 month ago',
    },
    {
      id: 'r3',
      author: 'Claire Beaumont',
      suburb: 'Dural',
      service: 'Complete Backyard Makeover',
      rating: 5,
      quote:
        'Clear quote, showed up at 7 am sharp every morning, and the automated irrigation has kept our new Sir Walter lawn thriving without us lifting a finger.',
      dateLabel: '2 months ago',
    },
  ],
  serviceAreas: [
    {
      regionName: 'The Hills District',
      dispatchNote: 'Based in Castle Hill — daily crews across all Hills suburbs',
      suburbs: [
        'Castle Hill',
        'Baulkham Hills',
        'Kellyville',
        'Bella Vista',
        'Beaumont Hills',
        'Dural',
        'Glenhaven',
        'Cherrybrook',
        'West Pennant Hills',
      ],
    },
    {
      regionName: 'Upper North Shore & Hornsby',
      dispatchNote: 'Within 20 minutes of our Castle Hill yard',
      suburbs: [
        'Beecroft',
        'Pennant Hills',
        'Thornleigh',
        'Wahroonga',
        'Turramurra',
        'Pymble',
        'St Ives',
      ],
    },
    {
      regionName: 'Parramatta & Ryde Corridor',
      dispatchNote: 'Residential & boutique strata landscaping',
      suburbs: [
        'North Rocks',
        'Carlingford',
        'Oatlands',
        'Epping',
        'Eastwood',
        'Northmead',
      ],
    },
  ],
  about: {
    headline: 'Local Hills District landscapers built on structural integrity.',
    story: [
      'Ironbark Landscapes was founded in Castle Hill in 2012 with a simple standard: build outdoor spaces that look sharp on handover day and stay level, dry, and structurally sound ten winters later.',
      'Our in-house team of licensed structural landscapers, machine operators, and horticulturists handles everything from tight-access excavation to fine sandstone masonry—no random sub-contractors.',
    ],
    standards: [
      'NSW Fair Trading Structural Landscaping Licence #384920C',
      '$20,000,000 Public Liability Insurance & Workers Compensation',
      'Before You Dig Australia (BYDA) checks prior to every excavation',
      'Full green-waste & spoil recycling at licensed Sydney facilities',
    ],
    accreditations: [
      {name: 'NSW Fair Trading', detail: 'Licensed Structural Landscaper #384920C'},
      {name: 'The Landscape Association', detail: 'Accredited NSW Member'},
      {name: 'Lawn Solutions Australia', detail: 'Approved Sir Walter Installer'},
      {name: 'Public Liability', detail: '$20M Commercial & Residential Cover'},
    ],
  },
  faqs: [
    {
      question: 'Do you charge for on-site quotes?',
      answer:
        'No. Our on-site measure, level check, and itemised written quote are completely free across the Hills District and Upper North Shore.',
    },
    {
      question: 'When do retaining walls need council or engineer approval in NSW?',
      answer:
        'Generally, retaining walls over 600mm–1,000mm (depending on boundary setbacks and local council LEP) require engineering or DA/CDC approval. We advise you upfront during the site visit and coordinate the structural engineer if needed.',
    },
    {
      question: 'Can you access narrow side passages?',
      answer:
        'Yes. We run compact 1.0m-wide zero-swing excavators and tracked dumpers that fit down standard suburban side paths without damaging your home.',
    },
    {
      question: 'Are your quotes fixed-price?',
      answer:
        'Yes. Once we inspect the site and agree on materials, your written quote is fixed—inclusive of excavation, tipping fees, materials, and GST.',
    },
  ],
};
