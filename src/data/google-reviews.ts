// Recent Google reviews, copied word for word from The Steam Pros' Google
// Business listing on 2026-12-04 (all 5 stars). Google shows relative dates
// ("a month ago"), so the months below are approximate.
// To update: add new reviews at the top. If the site later pulls reviews
// automatically from Google, this file is what that feed replaces.

export const GOOGLE_RATING = '4.9';
export const GOOGLE_REVIEW_COUNT = 100;
export const GOOGLE_REVIEWS_URL = 'https://maps.google.com/?cid=12627919917606103335';

export interface GoogleReview {
  name: string; // first name and last initial
  date: string; // approximate month posted
  service?: string; // the service the reviewer tagged, if any
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: 'Amanda B.',
    date: 'November 2026',
    service: 'Carpet cleaning',
    text: 'Katrina did a fantastic job! My carpets were atrocious. Thank you! Recommend 10/10.',
  },
  {
    name: 'Andrea I.',
    date: 'October 2026',
    service: 'Upholstery cleaning',
    text: 'Katrina did an awesome job bringing my nursery chair back to life! Highly recommend!',
  },
  {
    name: 'Michael R.',
    date: 'September 2026',
    service: 'Upholstery cleaning',
    text: 'Katrina with Steam Pros was excellent. She cleaned all of our outdoor furniture so it looks brand new for a very reasonable price. Katrina was on time, very efficient and professional.',
  },
  {
    name: 'Elizabeth B.',
    date: 'March 2026',
    service: 'Carpet cleaning',
    text: 'Katrina is the master of carpet cleaning! She is extremely knowledgeable and prompt, came right away after I called. She is the only one I will ever trust with Oriental rugs!!',
  },
  {
    name: 'Danielle B.',
    date: 'December 2025',
    service: 'Carpet cleaning',
    text: 'Katrina is amazing! I have 4 dogs so the carpets have been through a lot! She is very detailed and thorough. My carpet looks and smells amazing! I am so blessed I found her. Will be using her services again!',
  },
];
