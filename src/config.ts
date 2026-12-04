import type { ImageMetadata } from 'astro';
import armchairImg from './assets/images/before-after/striped-armchair-after.jpg';
import carpetImg from './assets/images/carpet-cleaning.jpg';
import tileImg from './assets/images/before-after/tile-porch-1-after.jpg';
import rugImg from './assets/images/before-after/area-rug-after.jpg';
import sectionalImg from './assets/images/before-after/sectional-after.jpg';
import vanImg from './assets/images/van-rear.jpg';
import dockImg from './assets/images/van-at-dock.jpg';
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
  // Street address: only in the hidden business data for Google (data/seo.ts),
  // never shown on the page. Customers don't visit.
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
  meta: string; // meta description, under 160 characters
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
    meta: 'Upholstery cleaning in Fernandina Beach and Amelia Island by an IICRC certified owner. Sofas, chairs and sectionals cleaned in your home. Free ottoman.',
    name: 'Upholstery Cleaning',
    card: 'Sofas, chairs and sectionals, cleaned right in your living room.',
    offer: 'Book a couch or loveseat cleaning and I’ll clean your ottoman free.',
    intro:
      'I clean upholstery in Fernandina Beach, Amelia Island, Yulee and nearby. Sofas, loveseats, chairs and sectionals get cleaned right in your home, by me. I’m IICRC certified, and when you book a couch or loveseat, I clean the ottoman free.',
    body: [
      'Furniture on the island works hard. Sand comes in on everything, sunscreen and salt air settle into the fabric, and the humidity never takes a day off.',
      'Before I clean anything, I check the fabric and test a hidden spot. Then I clean each piece to what the material can take, from everyday microfiber to the chair you would only hand to someone careful.',
      'Pet spots and odor are part of the job. I won’t surprise you with an add-on at the door.',
      'The price I quote is the price you pay when I arrive. No bait and switch, ever, and you’re 100% satisfied before I leave.',
    ],
    faqs: [
      {
        q: 'How much does upholstery cleaning cost in Fernandina Beach?',
        a: 'It depends on the piece. Book a couch or loveseat cleaning and I’ll clean the ottoman free, and every service is 10% off right now. Call me at 904-763-9993 for an exact quote. The price I quote is the price you pay.',
      },
      {
        q: 'Who does the cleaning?',
        a: 'I do. I’m Katrina Bowser, I own The Steam Pros, I answer the phone, and I do every job myself. The business is local, woman owned and IICRC certified.',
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
    meta: 'Carpet cleaning in Fernandina Beach: 3 rooms for $195 with free spot treatment and deodorizer. Truck mount hot water extraction, no soapy residue.',
    name: 'Carpet Cleaning',
    card: 'Deep hot water extraction that rinses out what your vacuum leaves behind.',
    offer: '3 rooms of carpet cleaning for $195, with spot treatment and deodorizer free.',
    intro:
      'I clean carpet in Fernandina Beach, Amelia Island, Yulee and North Jacksonville. Three rooms cost $195, and spot treatment and deodorizer come free with it. I use hot water extraction, the method Shaw recommends for its carpet, and I’m IICRC certified.',
    body: [
      'Traffic lanes, beach sand ground into the pile, whatever the dog dragged in. Your vacuum picks up the loose dirt. Hot water extraction rinses out the grime stuck to the fibers, and the truck mount on my van pulls it all back out with strong suction. No soapy residue is left behind to grab new dirt.',
      'Homes on Heckscher and in Oceanway live with river and marsh humidity, and carpet holds onto it along with everything tracked across it. A deep extraction and a proper dry leave the house smelling like a house again.',
      'The Carpet and Rug Institute recommends a professional deep clean every 12 to 18 months, and Shaw says its carpet needs one at least every 18 months. If it has been longer than that, your carpet is due.',
      'The price I quote is the price you pay when I arrive. No bait and switch, ever.',
    ],
    faqs: [
      {
        q: 'How much does carpet cleaning cost?',
        a: 'Three rooms cost $195, with spot treatment and deodorizer free. Book online and the deodorizer is free on any carpet job. Call me at 904-763-9993 for an exact quote for your home.',
      },
      {
        q: 'How long does carpet take to dry?',
        a: 'Most rooms are dry in 4 to 6 hours. Fans and air conditioning help.',
      },
      {
        q: 'Do you move furniture?',
        a: 'I’ll move light pieces. Tell me about anything large or fragile when you book, and we’ll work it out.',
      },
    ],
    image: carpetImg,
    imageAlt: 'Carpet being steam cleaned by The Steam Pros',
  },
  {
    slug: 'tile-and-grout-cleaning',
    meta: 'Tile and grout cleaning in Fernandina Beach and Amelia Island. Rotary scrub and extraction, sealing on request, and a free bathroom with your tile job.',
    name: 'Tile & Grout Cleaning',
    card: 'Grout lines back to their real color, sealed if you want.',
    offer: 'Book a tile cleaning and I’ll clean a bathroom free. That’s a $50 value.',
    intro:
      'I clean tile and grout in Fernandina Beach, Amelia Island, Yulee and nearby. Book a tile cleaning and I’ll clean one bathroom free, a $50 value. Hot water and a rotary tool reach down into the grout lines a mop can’t.',
    body: [
      'Grout is porous. Mop water, humidity and beach sand work down into it, and the lines go dark a shade at a time until the whole floor looks tired.',
      'My rotary tool scrubs the grout with hot water and extracts it in the same pass, so the dirt comes out instead of getting spread around. It’s the most satisfying clean in the house to watch.',
      'Afterward I can seal the grout so it stays clean longer. Kitchens, bathrooms, showers, entries and whole tile floors, across the island and into North Jacksonville.',
      'The price I quote is the price you pay when I arrive. No bait and switch, ever.',
    ],
    faqs: [
      {
        q: 'How much does tile and grout cleaning cost?',
        a: 'I price it by the area I’m cleaning. Book a tile cleaning and I’ll clean one bathroom free, a $50 value. Call me at 904-763-9993 for an exact quote.',
      },
      {
        q: 'Can you seal the grout afterward?',
        a: 'Yes. Sealed grout stays cleaner longer. Ask me about it when you book.',
      },
      {
        q: 'Will it work on my shower?',
        a: 'Yes. Tile showers and bathroom floors are part of the service, and the free bathroom is usually where I start.',
      },
    ],
    image: tileImg,
    imageAlt: 'Porch tile and grout after cleaning by The Steam Pros, bright with clean grout lines',
  },
  {
    slug: 'rug-cleaning',
    meta: 'Area rug cleaning in Fernandina Beach and Amelia Island. Hot water extraction for sand, traffic lanes and pet spots, by an IICRC certified owner.',
    name: 'Area Rug Cleaning',
    card: 'Area rugs cleaned and extracted, traffic lanes and pet spots included.',
    intro:
      'I clean area rugs in Fernandina Beach, Amelia Island and nearby, with the same hot water extraction I use on carpet, plus spot and pet treatment where the rug needs it.',
    body: [
      'Area rugs take the worst of a beach house. Sand at the door, wet feet, dog traffic. Sand is gritty, and it works down toward the backing where a vacuum can’t reach it. Extraction pulls it out before it wears the fibers down.',
      'I check what the rug is made of first, wool and blends included, and clean it to what it can take. For heirloom and imported rugs, the Carpet and Rug Institute recommends a professional, and I’m glad to take a look at yours.',
    ],
    faqs: [
      {
        q: 'Can you clean a wool rug?',
        a: 'Yes. I check the rug first and clean it to what the material can take.',
      },
      {
        q: 'Do pet stains come out of rugs?',
        a: 'Most do, and odor treatment is part of the job when the rug needs it. If a spot has set for good, I’ll tell you straight.',
      },
    ],
    image: rugImg,
    imageAlt: 'A large light area rug after cleaning by The Steam Pros',
  },
  {
    slug: 'pet-odor-removal',
    meta: 'Pet urine and odor removal from carpet and upholstery in Fernandina Beach. Treatment for the fibers and pad, from an owner with six dogs and six cats.',
    name: 'Pet Odor Removal',
    card: 'Odor treated where it lives, down in the fibers and the pad.',
    intro:
      'I remove pet spots and odor from carpet and upholstery in Fernandina Beach, Amelia Island, Yulee and North Jacksonville. My van says Pet Odor Removal Specialists, and I live with six dogs and six cats, so I take this one personally.',
    body: [
      'Urine soaks through carpet into the pad. Cleaning the surface leaves the source behind, and the smell comes back. My treatment goes after the odor in the fibers and the pad, and then extraction rinses it out.',
      'When a pad is heavily soiled, some of what’s down there can wick back up into the carpet as it dries. I’ll tell you if I think your spot is one of those.',
      'Before I get there, please skip the steam cleaner and the vinegar. Heat can set a urine stain and its smell for good, and vinegar can invite your pet back to the same spot. Blot up what you can, rinse with cool water, and call me.',
      'Beach dogs are a fact of life here. Sand, salt water and a wet dog on the sofa are all in a day’s work.',
    ],
    faqs: [
      {
        q: 'Can you get pet odor out of carpet for good?',
        a: 'In most cases, yes. My treatment works on the fibers and the pad where the odor lives. A heavily soiled pad can wick some of it back up as the carpet dries, and if a spot has gone too deep to save, I’ll tell you before you spend anything.',
      },
      {
        q: 'Is the treatment safe around pets and kids?',
        a: 'Yes, once the carpet is dry. I’ll tell you how long to keep paws off a treated room.',
      },
    ],
    image: dogsImg,
    imageAlt: 'Katrina Bowser of The Steam Pros on a couch with her four dogs',
    imagePosition: 'center 15%',
  },
  {
    slug: 'leather-mattress-and-headboard-cleaning',
    meta: 'Leather sofa and sectional, mattress, headboard and ottoman cleaning in Fernandina Beach. If it is upholstered, I can clean it. IICRC certified owner.',
    name: 'Leather, Mattresses & Headboards',
    card: 'Leather furniture, mattresses, headboards and anything else upholstered.',
    intro:
      'I clean leather furniture, mattresses, headboards and anything else upholstered in Fernandina Beach, Amelia Island and nearby.',
    body: [
      'Leather needs a lighter touch than fabric. I clean it and condition it so it doesn’t dry out and crack in the Florida heat.',
      'Mattresses get a full extraction to pull out what builds up over years of sleeping on them.',
      'Headboards, ottomans, dining chairs, benches. If it’s upholstered, call me and ask. I check the material first and clean it to what it can take.',
      'The price I quote is the price you pay when I arrive. No bait and switch, ever.',
    ],
    faqs: [
      {
        q: 'Can you clean a leather sectional?',
        a: 'Yes. I clean the leather and then condition it so it doesn’t dry out and crack in the heat.',
      },
      {
        q: 'Do you clean mattresses?',
        a: 'Yes. Mattresses get a full extraction to pull out what builds up over years of use.',
      },
      {
        q: 'What else can you clean?',
        a: 'Headboards, ottomans, dining chairs and most anything upholstered. Call me at 904-763-9993 and tell me what you have.',
      },
    ],
    image: sectionalImg,
    imageAlt: 'A grey leather sectional after cleaning by The Steam Pros, recliner open',
  },
  {
    slug: 'commercial-cleaning',
    meta: 'Commercial carpet, tile and upholstery cleaning in Fernandina Beach for offices, storefronts, schools, urgent cares and churches. Off-hours available.',
    name: 'Commercial Cleaning',
    card: 'Offices, storefronts, schools, urgent cares and churches, with off-hours available.',
    intro:
      'I clean offices, storefronts, schools, urgent cares and churches in Fernandina Beach, Amelia Island, Yulee and North Jacksonville. Carpet, tile and grout, and upholstery, done by me, and I can work off hours.',
    body: [
      'A business can’t close for a day while the carpet dries. My process gets carpet clean and back in use in several hours.',
      'I can come before you open or after you close, so the cleaning stays out of the way of your customers, patients and students.',
      'Vacation rentals and listings run on a short clock. Realtors and property managers have counted on me for years to get turnovers and listings ready on short notice.',
      'Same promise as every home I clean. I do the work myself, and the price I quote is the price you pay.',
    ],
    faqs: [
      {
        q: 'Can you clean after hours?',
        a: 'Yes. I can work off hours, before you open or after you close. Call 904-763-9993 and we’ll find a time.',
      },
      {
        q: 'How soon can we use the carpet again?',
        a: 'In several hours. My process gets the carpet clean and back in use the same day.',
      },
      {
        q: 'Do you clean rental properties and listings?',
        a: 'Yes. Turnovers and listings are regular work for me. Call 904-763-9993 and I’ll fit the job to your closing or check-in.',
      },
    ],
    image: vanImg,
    imageAlt: 'The Steam Pros van, wrapped with the company logo and phone number',
  },
  {
    slug: 'rv-and-boat-cleaning',
    meta: 'RV and boat upholstery cleaning in Fernandina Beach and Amelia Island, plus RV carpet. RV upholstery from $300, RV carpet from $200. IICRC certified.',
    name: 'RV & Boat Cleaning',
    card: 'Upholstery and cushions in RVs and boats, plus RV carpet.',
    intro:
      'I clean the upholstery inside RVs and boats in Fernandina Beach, Amelia Island and nearby, and the carpet in RVs. RV upholstery starts at $300 and RV carpet at $200, depending on how much there is.',
    body: [
      'Salt air, sunscreen, wet swimsuits and sand get into boat seats and RV couches the same way they get into the furniture at home.',
      'I check the material first and clean it to what it can take, the same way I treat a sofa in your living room.',
      'Cars and trucks too. Carpet is $150 and upholstery for up to four seats is $200.',
      'The price I quote is the price you pay when I arrive. No bait and switch, ever.',
    ],
    faqs: [
      {
        q: 'How much does RV cleaning cost?',
        a: 'RV upholstery starts at $300 and RV carpet at $200. The price depends on how much there is, and I’ll quote it before I start.',
      },
      {
        q: 'Do you clean boat upholstery?',
        a: 'Yes. Call me at 904-763-9993, tell me about the boat, and I’ll give you a price.',
      },
    ],
    image: dockImg,
    imageAlt: 'The Steam Pros van parked at a dock beside the research ship Odyssey',
  },
];

export interface LocationPage {
  slug: string;
  seoTitle: string; // <title>, before " | The Steam Pros"
  meta: string; // meta description, under 160 characters
  name: string;
  headline: string;
  intro: string;
  body: string[];
}

export const LOCATIONS: LocationPage[] = [
  {
    slug: 'fernandina-beach',
    seoTitle: 'Fernandina Beach Carpet & Upholstery Cleaning',
    meta: 'Carpet, upholstery, tile and pet odor cleaning in Fernandina Beach by owner Katrina Bowser. IICRC certified, 20+ years, 4.9 stars on Google.',
    name: 'Fernandina Beach',
    headline: 'Carpet, upholstery, and tile cleaning in Fernandina Beach',
    intro:
      'Fernandina Beach is home base, and I do every job myself: upholstery, carpet, tile and grout, rugs and pet odor. I’m IICRC certified, I’ve been in business more than 20 years, and I have 4.9 stars from 100 Google reviews.',
    body: [
      'I work all over town, from the historic district to the south end. Year-round homes, condos, and the rentals that turn over every Saturday in season. Sand in the carpet, sunscreen on the sofa, grout going dark in the humidity. I’ve cleaned all of it.',
      'Call me at 904-763-9993. The price I quote is the price you pay when I arrive.',
    ],
  },
  {
    slug: 'amelia-island',
    seoTitle: 'Amelia Island Carpet & Upholstery Cleaning',
    meta: 'Carpet, upholstery and tile cleaning for Amelia Island homes, second homes and vacation rental turnovers. Owner operated and IICRC certified.',
    name: 'Amelia Island',
    headline: 'Cleaning for Amelia Island homes, second homes, and rentals',
    intro:
      'I clean homes all over Amelia Island: full-time homes, second homes and vacation rentals. Upholstery, carpet, tile and grout, and pet odor, and I do the work myself.',
    body: [
      'Island houses sit empty part of the year and fill up fast the rest. A second home needs someone you can trust from a phone call away. A rental needs a turnover done right on a short clock. I handle both, and property managers and realtors on the island have counted on me for years.',
      'Salt air and humidity work on fabric and grout whether anyone is home or not. A deep clean before the season and after the last guests keeps the place ahead of it.',
    ],
  },
  {
    slug: 'yulee',
    seoTitle: 'Yulee & Wildlight Carpet and Upholstery Cleaning',
    meta: 'Carpet, upholstery, tile and pet odor cleaning in Yulee and Wildlight, about 20 minutes from the island. New builds and lived-in homes.',
    name: 'Yulee',
    headline: 'Carpet, upholstery, and tile cleaning in Yulee and Wildlight',
    intro:
      'I serve Yulee and Wildlight, about 20 minutes from the island. Upholstery, carpet, tile and grout, rugs and pet odor, cleaned by me. I’m IICRC certified.',
    body: [
      'Yulee is growing fast. New houses fill up with construction dust, and then real life moves in: kids, dogs and red Nassau County dirt at the door. I clean new builds after move-in and lived-in houses after that.',
      'Same promise as everywhere I work. The price I quote is the price you pay, and you’re 100% satisfied before I leave.',
    ],
  },
  {
    slug: 'north-jacksonville',
    seoTitle: 'Oceanway & North Jacksonville Carpet Cleaning',
    meta: 'Carpet, upholstery, tile and pet odor cleaning in Oceanway, Heckscher Drive, Black Hammock Island and the Northside of Jacksonville.',
    name: 'North Jacksonville & Oceanway',
    headline: 'Cleaning in Oceanway, Heckscher Drive, and the Northside',
    intro:
      'I serve North Jacksonville from the Heckscher Drive corridor: Oceanway, Black Hammock Island, Cedar Point, San Mateo, Highlands, Garden City and Dinsmore. Upholstery, carpet, tile and grout, and pet odor.',
    body: [
      'My family lives on Heckscher, so the Northside is home turf too. River and marsh humidity, big lots, and dogs that spend half the day outside and the other half on the carpet. I know what these houses deal with because mine deals with it too.',
      'Downtown and the River City Marketplace area are on the same run, about 20 minutes from the house.',
    ],
  },
  {
    slug: 'jacksonville-beach',
    seoTitle: 'Jacksonville Beach Carpet & Upholstery Cleaning',
    meta: 'Carpet, upholstery, tile and rug cleaning in Jacksonville Beach, Neptune Beach, Atlantic Beach and Mayport. The owner does the work herself.',
    name: 'Jacksonville Beach',
    headline: 'Carpet, upholstery, and tile cleaning in Jacksonville Beach',
    intro:
      'I serve Jacksonville Beach, Neptune Beach, Atlantic Beach and Mayport, down the coast from Fernandina Beach. Upholstery, carpet, tile and grout, rugs and pet odor, and I do the work myself.',
    body: [
      'Beach houses down the coast fight the same things the island does. Sand, salt air, sunscreen and renters. I work the Beaches on the same promise as home. The price I quote is the price you pay, and you’re 100% satisfied before I leave.',
      'Mayport and Atlantic Beach are on the way, about 20 to 30 minutes from the house on Heckscher.',
    ],
  },
  {
    slug: 'ponte-vedra-beach',
    seoTitle: 'Ponte Vedra Beach Carpet & Upholstery Cleaning',
    meta: 'Careful upholstery, wool rug, carpet and tile cleaning for Ponte Vedra Beach homes and second homes. IICRC certified owner, 20+ years.',
    name: 'Ponte Vedra Beach',
    headline: 'Cleaning for Ponte Vedra Beach homes and second homes',
    intro:
      'Ponte Vedra Beach is the south edge of my service area. Larger homes, second homes and rentals get upholstery, carpet, tile and grout, and rug cleaning from an IICRC certified owner with more than 20 years in the business.',
    body: [
      'Ponte Vedra homes have good furniture and good rugs, the kind you only hand to someone careful. I check every fabric and fiber first and clean to what the material can take. Fine upholstery and wool rugs are regular work for me.',
      'Second homes get a clean I can arrange with you by phone, with the same guarantee. You’re 100% satisfied, and the price I quote is the price you pay.',
    ],
  },
];
