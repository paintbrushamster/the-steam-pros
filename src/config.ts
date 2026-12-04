import type { ImageMetadata } from 'astro';
import armchairImg from './assets/images/before-after/striped-armchair-after.jpg';
import carpetImg from './assets/images/carpet-cleaning.jpg';
import tileImg from './assets/images/before-after/tile-porch-1-after.jpg';
import rugImg from './assets/images/before-after/area-rug-after.jpg';
import headboardImg from './assets/images/before-after/headboard-after.jpg';
import dogsImg from './assets/images/owner-with-dogs.jpg';

// The Steam Pros - single source of truth for business facts.
// Every page, the schema markup, and the footer read from here.
// Change a fact once, here, and it changes everywhere.

export const BUSINESS = {
  name: 'The Steam Pros',
  legalNote: 'Also booked as Jax Clean & Dry on Housecall Pro.',
  phoneDisplay: '904-763-9993',
  phoneTel: '+19047639993',
  email: 'TheSteamCleanPros@gmail.com',
  street: '95224 Tanglewood Dr',
  city: 'Fernandina Beach',
  state: 'FL',
  zip: '32034',
  // Matches the Google Business listing (checked 2026-12-04).
  hours: [
    { days: 'Monday to Wednesday', time: '9:00 AM to 6:00 PM' },
    { days: 'Thursday', time: '9:30 AM to 6:00 PM' },
    { days: 'Friday', time: '9:00 AM to 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM to 1:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  // Booking lives on Housecall Pro. The site only links out to it.
  bookingUrl:
    'https://book.housecallpro.com/book/Jax-Clean--Dry/2be224d76d88446f8564f2a6ad9cb706',
  facebookUrl: 'https://www.facebook.com/thesteampros',
  yelpUrl: 'https://www.yelp.com/biz/jax-clean-and-dry-fernandina-beach',
  googleRating: '4.9',
  googleReviewCount: 100,
  // Web3Forms access key for the contact form. Get it free at web3forms.com
  // for TheSteamCleanPros@gmail.com and paste it here. Until then the form
  // shows the phone number as the way to reach Katrina.
  web3formsKey: 'REPLACE_WITH_WEB3FORMS_ACCESS_KEY',
} as const;

// The service ring: about 40 minutes from the house on Heckscher Drive,
// named the way locals name the areas. Source: seo-service-area-research.
export const AREAS = {
  island: ['Fernandina Beach', 'Amelia Island'],
  nassau: ['Yulee', 'Wildlight', 'Nassauville', 'Callahan'],
  northJacksonville: [
    'Oceanway',
    'Heckscher Drive',
    'Black Hammock Island',
    'Cedar Point',
    'New Berlin',
    'San Mateo',
    'Highlands',
    'Garden City',
    'Dinsmore',
    'River City Marketplace area',
    'Downtown Jacksonville',
  ],
  beaches: [
    'Mayport',
    'Atlantic Beach',
    'Neptune Beach',
    'Jacksonville Beach',
    'Ponte Vedra Beach',
  ],
  georgia: ['St. Marys', 'Kingsland'],
} as const;

export const ALL_AREAS: string[] = [
  ...AREAS.island,
  ...AREAS.nassau,
  ...AREAS.northJacksonville,
  ...AREAS.beaches,
  ...AREAS.georgia,
];

export interface Service {
  slug: string;
  name: string;
  card: string; // one line for cards and menus
  offer?: string; // the real special tied to this service, if any
  intro: string; // first paragraph, plain facts an AI can quote
  body: string[]; // supporting paragraphs
  faqs: { q: string; a: string }[];
  image: ImageMetadata; // photo in src/assets/images
  imageAlt: string;
  imagePosition?: string; // CSS object-position for the page photo crop
}


export const SERVICES: Service[] = [
  {
    slug: 'upholstery-cleaning',
    name: 'Upholstery Cleaning',
    card: 'Sofas, chairs, and sectionals, cleaned in your home.',
    offer: 'Book a couch or loveseat cleaning and your ottoman is cleaned free.',
    intro:
      'The Steam Pros cleans upholstery in Fernandina Beach, Amelia Island, Yulee, and the surrounding areas. Sofas, loveseats, chairs, and sectionals are cleaned in your home by the owner, Katrina Bowser, who is IICRC certified. Book a couch or loveseat cleaning and the ottoman is cleaned free.',
    body: [
      'Furniture on the island works hard. Sand comes in on everything, sunscreen and salt air settle into fabric, and humidity keeps it all damp. A professional hot water extraction pulls that out of the fabric instead of pushing it around, and the piece dries clean.',
      'Katrina checks the fabric first and cleans to what the material can take, from everyday microfiber and cotton blends to the pieces you would rather hand to someone careful. Pet spots and odor get treated as part of the job, not sold back to you as a surprise at the door.',
      'The price you are quoted is the price you pay when she arrives. No bait and switch, ever, and you are 100% satisfied before she leaves.',
    ],
    faqs: [
      {
        q: 'How much does upholstery cleaning cost in Fernandina Beach?',
        a: 'It depends on the piece. Book a couch or loveseat cleaning and the ottoman is cleaned free, and every service is 10% off right now. Call 904-763-9993 for an exact quote. The price you are quoted is the price you pay.',
      },
      {
        q: 'Who does the cleaning?',
        a: 'Katrina Bowser, the owner. She answers the phone, shows up at your door, and does the work herself. The Steam Pros is local, woman owned, and IICRC certified.',
      },
      {
        q: 'How long does furniture take to dry?',
        a: 'Most pieces are dry in a few hours. Fans and air conditioning speed it up.',
      },
    ],
    image: armchairImg,
    imageAlt: 'A striped armchair and ottoman after cleaning by The Steam Pros',
  },
  {
    slug: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    card: 'Hot water extraction for homes across the island and North Jacksonville.',
    offer: '3 rooms of carpet cleaning for $195, with spot treatment and deodorizer free.',
    intro:
      'The Steam Pros cleans carpet in Fernandina Beach, Amelia Island, Yulee, and North Jacksonville. Three rooms of carpet cleaning cost $195, and spot treatment and deodorizer are free with it. The cleaning is hot water extraction, done by the owner, who is IICRC certified.',
    body: [
      'Traffic lanes, beach sand ground into the pile, and whatever the dog brought in: hot water extraction lifts it out and the truck mount carries it away. It is the method carpet makers recommend, and it leaves no soapy residue behind to pull dirt back in.',
      'Homes on Heckscher and in Oceanway deal with river and marsh humidity. Carpet holds that moisture and everything tracked through it. A deep extraction and a proper dry leave the house smelling like a house again.',
      'The price you are quoted is the price you pay when she arrives. No bait and switch, ever.',
    ],
    faqs: [
      {
        q: 'How much does carpet cleaning cost?',
        a: 'Three rooms cost $195, with spot treatment and deodorizer free. Book online and the deodorizer is free on any carpet job. Call 904-763-9993 for an exact quote for your home.',
      },
      {
        q: 'How long does carpet take to dry?',
        a: 'Most rooms are dry in 4 to 6 hours. Air movement helps.',
      },
      {
        q: 'Do you move furniture?',
        a: 'Light pieces, yes. Katrina will talk through anything large or fragile when you book.',
      },
    ],
    image: carpetImg,
    imageAlt: 'Carpet being steam cleaned by The Steam Pros',
  },
  {
    slug: 'tile-and-grout-cleaning',
    name: 'Tile & Grout Cleaning',
    card: 'Grout lines back to their real color, sealed on request.',
    offer: 'Book a tile cleaning and a bathroom is cleaned free. That is a $50 value.',
    intro:
      'The Steam Pros cleans tile and grout in Fernandina Beach, Amelia Island, Yulee, and the surrounding areas. Book a tile cleaning and one bathroom is cleaned free, a $50 value. Hot steam jets clean the grout lines a mop cannot reach.',
    body: [
      'Grout is porous. Years of mop water, humidity, and beach sand work down into it, and the lines go dark a shade at a time until the whole floor looks tired. The spinner tool blasts the grout with hot steam and extracts it in the same pass, and the lines come back to their real color.',
      'It is the most satisfying clean in the house to watch. Kitchens, bathrooms, entries, and whole tile floors across the island and into North Jacksonville.',
      'The price you are quoted is the price you pay when she arrives. No bait and switch, ever.',
    ],
    faqs: [
      {
        q: 'How much does tile and grout cleaning cost?',
        a: 'It is priced by the area cleaned. Book a tile cleaning and one bathroom is free, a $50 value. Call 904-763-9993 for an exact quote.',
      },
      {
        q: 'Can you seal the grout afterward?',
        a: 'Yes. Sealing keeps the grout cleaner for longer. Ask about it when you book.',
      },
      {
        q: 'Will it work on my shower?',
        a: 'Tile showers and bathroom floors are part of the service. The free bathroom offer usually starts there.',
      },
    ],
    image: tileImg,
    imageAlt: 'Porch tile and grout after cleaning by The Steam Pros, bright with clean grout lines',
  },
  {
    slug: 'rug-cleaning',
    name: 'Area Rug Cleaning',
    card: 'Area rugs cleaned and extracted, traffic lanes and pet work included.',
    intro:
      'The Steam Pros cleans area rugs in Fernandina Beach, Amelia Island, and the surrounding areas. Rugs are cleaned with the same hot water extraction used on carpet, with spot and pet treatment where the rug needs it.',
    body: [
      'Area rugs take the worst of a beach house: sand at the door, wet feet, dog traffic. Sand is abrasive and works down to the backing, where a vacuum cannot reach it. Extraction pulls it out before it wears the fibers down.',
      'Katrina checks the rug material first, wool and blends included, and cleans to what the rug can take.',
    ],
    faqs: [
      {
        q: 'Can you clean a wool rug?',
        a: 'Yes. The rug is checked first and cleaned to what the material can take.',
      },
      {
        q: 'Do pet stains come out of rugs?',
        a: 'Most do, and odor treatment is part of the job where the rug needs it. Katrina will tell you straight if a spot has set for good.',
      },
    ],
    image: rugImg,
    imageAlt: 'A large light area rug after cleaning by The Steam Pros',
  },
  {
    slug: 'pet-odor-removal',
    name: 'Pet Odor Removal',
    card: 'Spots and odor removed at the source, not covered up.',
    intro:
      'The Steam Pros removes pet spots and odor from carpet and upholstery in Fernandina Beach, Amelia Island, Yulee, and North Jacksonville. The van carries a Pet Odor Removal Specialists badge for a reason: the treatment goes after the source of the odor, in the pad and the fibers, not a scent sprayed over it.',
    body: [
      'Pet odor lives below the surface. Urine soaks through carpet into the pad, and surface cleaning alone leaves it there to come back on the next humid day, which on the island is most days. The treatment breaks it down where it sits, then extraction removes it.',
      'Beach dogs are a fact of life here. Sand, salt water, and a wet dog on the sofa are all part of the same job, and Katrina has cleaned up after all of it.',
    ],
    faqs: [
      {
        q: 'Can you get pet odor out of carpet for good?',
        a: 'In most cases, yes. The treatment works on the pad and fibers where the odor lives. If a spot is beyond saving, Katrina will tell you before you spend anything.',
      },
      {
        q: 'Is the treatment safe around pets and kids?',
        a: 'Yes, once the carpet is dry. Katrina will tell you how long to keep paws off a treated room.',
      },
    ],
    image: dogsImg,
    imageAlt: 'Katrina Bowser of The Steam Pros on a couch with her four dogs',
    imagePosition: 'center 15%',
  },
  {
    slug: 'leather-and-more',
    name: 'Leather, Mattresses & Commercial',
    card: 'Leather cleaning, mattress cleaning, and commercial floors.',
    intro:
      'Alongside upholstery, carpet, and tile, The Steam Pros cleans leather furniture, mattresses, and commercial floors in Fernandina Beach and the surrounding areas. One call covers most of the soft surfaces in a home or a small business.',
    body: [
      'Leather needs a gentler hand than fabric: cleaned and conditioned so it does not dry or crack in the Florida heat. Mattresses get a full extraction, which matters in a humid climate where dust mites thrive. Commercial work covers offices, churches, and rental turnovers, including low moisture cleaning for carpet that needs to be back in service fast.',
      'Rental turnovers on the island are a specialty of the schedule. Listings cleaned on short notice, priced fairly, done right. Realtors have counted on Katrina for over 25 years.',
    ],
    faqs: [
      {
        q: 'Do you clean rental properties and listings?',
        a: 'Yes. Turnovers and listings are regular work. Call 904-763-9993 and Katrina will fit the schedule to your closing or check-in.',
      },
      {
        q: 'Do you do commercial floors?',
        a: 'Yes: offices, churches, and small businesses across the area, including low moisture carpet cleaning.',
      },
    ],
    image: headboardImg,
    imageAlt: 'A tufted upholstered headboard after cleaning by The Steam Pros',
  },
];

export interface LocationPage {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  body: string[];
}

export const LOCATIONS: LocationPage[] = [
  {
    slug: 'fernandina-beach',
    name: 'Fernandina Beach',
    headline: 'Carpet, upholstery, and tile cleaning in Fernandina Beach',
    intro:
      'The Steam Pros is based in Fernandina Beach, at 95224 Tanglewood Dr. Katrina Bowser, the owner, does the cleaning herself: upholstery, carpet, tile and grout, rugs, and pet odor. IICRC certified, 4.9 stars from 100 Google reviews, and in business over 20 years.',
    body: [
      'This is home ground. Beach houses and year-round homes from the historic district to the south end, condos, and the rentals that turn over every Saturday in season. Sand in the carpet, sunscreen on the sofa, grout going dark in the humidity: it is the same set of problems all over town, and she has cleaned all of them.',
      'Call 904-763-9993. The price you are quoted is the price you pay when she arrives.',
    ],
  },
  {
    slug: 'amelia-island',
    name: 'Amelia Island',
    headline: 'Cleaning for Amelia Island homes, second homes, and rentals',
    intro:
      'The Steam Pros cleans homes across Amelia Island: full-time homes, second homes, and vacation rentals. Upholstery, carpet, tile and grout, and pet odor, done by the owner herself.',
    body: [
      'Island houses sit empty part of the year and fill up fast the rest. A second home needs a clean it can trust from a phone call away, and a rental needs a turnover that is done right on a short clock. Katrina handles both, and property managers and realtors on the island have counted on her for years.',
      'Salt air and humidity work on fabric and grout whether anyone is home or not. A deep clean before the season and after the last guests keeps the place ahead of it.',
    ],
  },
  {
    slug: 'yulee',
    name: 'Yulee',
    headline: 'Carpet, upholstery, and tile cleaning in Yulee and Wildlight',
    intro:
      'The Steam Pros serves Yulee and Wildlight, about 20 minutes from the island. Upholstery, carpet, tile and grout, rugs, and pet odor, cleaned by the owner, who is IICRC certified.',
    body: [
      'Yulee is growing fast, and new houses fill up with construction dust, new carpet, and then real life: kids, dogs, and red Nassau County dirt at the door. Katrina cleans the new builds after move-in and the lived-in houses after that.',
      'Same promise as everywhere she works. The price quoted is the price paid, and you are 100% satisfied before she leaves.',
    ],
  },
  {
    slug: 'north-jacksonville',
    name: 'North Jacksonville & Oceanway',
    headline: 'Cleaning in Oceanway, Heckscher Drive, and the Northside',
    intro:
      'The Steam Pros serves North Jacksonville from the Heckscher Drive corridor: Oceanway, Black Hammock Island, Cedar Point, San Mateo, Highlands, Garden City, and Dinsmore. Upholstery, carpet, tile and grout, and pet odor.',
    body: [
      'The family lives on Heckscher. The Northside is home turf in the other direction: river and marsh humidity, big lots, dogs that live outside half the day and on the carpet the other half. Katrina knows what Northside houses deal with because hers deals with it too.',
      'Downtown and the River City Marketplace area are inside the same run, about 20 minutes from the house.',
    ],
  },
  {
    slug: 'jacksonville-beach',
    name: 'Jacksonville Beach',
    headline: 'Carpet, upholstery, and tile cleaning in Jacksonville Beach',
    intro:
      'The Steam Pros serves Jacksonville Beach, Neptune Beach, Atlantic Beach, and Mayport, down the coast from Fernandina Beach. Upholstery, carpet, tile and grout, rugs, and pet odor, done by the owner herself.',
    body: [
      'Beach houses down the coast have the same enemies as the island: sand, salt air, sunscreen, and renters. Katrina runs the Beaches on the same promise as home: quoted price is the price paid, satisfaction guaranteed before she leaves.',
      'Mayport and Atlantic Beach are on the way, about 20 to 30 minutes from the house on Heckscher.',
    ],
  },
  {
    slug: 'ponte-vedra-beach',
    name: 'Ponte Vedra Beach',
    headline: 'Cleaning for Ponte Vedra Beach homes and second homes',
    intro:
      'The Steam Pros serves Ponte Vedra Beach, at the south edge of its service ring. Larger homes, second homes, and rentals get upholstery, carpet, tile and grout, and rug cleaning from an IICRC certified owner-operator with over 20 years in business.',
    body: [
      'Ponte Vedra houses carry good furniture and good rugs, the kind you hand to someone careful. Katrina checks every fabric and fiber first and cleans to what the material can take. Fine upholstery and wool rugs are regular work, not a risk.',
      'Second homes get a clean that is handled from a phone call, with the same guarantee: you are 100% satisfied, and the price quoted is the price paid.',
    ],
  },
];
