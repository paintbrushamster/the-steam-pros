// Blog posts, written in Katrina's voice. Each guide starts from a problem a
// customer has, corrects the advice that makes it worse, and says what a
// professional cleaning adds. Facts are checked against the sources listed
// with each post. Split across posts-a.ts and posts-b.ts to keep files small.
//
// Body format, one string per block:
//   '## Heading'      a subhead
//   '- item'          a bullet (consecutive bullets form one list)
//   '1. item'         a numbered step (consecutive steps form one list)
//   anything else     a paragraph
import { POSTS_A } from './posts-a';
import { POSTS_B } from './posts-b';

export interface Source { title: string; url: string }

export interface Post {
  slug: string;
  title: string;
  summary: string; // one line for the blog list and search results
  date: string;
  iso: string;
  blocks: string[];
  sources?: Source[];
}

export const POSTS: Post[] = [...POSTS_A, ...POSTS_B].sort((a, b) => b.iso.localeCompare(a.iso));

// Which service page each guide belongs with. The guide links to the service,
// and the service page lists its guides, so search engines and readers can
// move between the two.
export const POST_SERVICE: Record<string, string> = {
  'pet-urine-smell-in-carpet': 'pet-odor-removal',
  'carpet-care-with-pets': 'pet-odor-removal',
  'red-juice-and-food-stains-on-carpet': 'carpet-cleaning',
  'nail-polish-oil-and-hair-gel-on-carpet': 'carpet-cleaning',
  'carpet-cleaning-hacks-that-backfire': 'carpet-cleaning',
  'vacuuming-carpet-the-right-way': 'carpet-cleaning',
  'diy-carpet-cleaning-vs-professional': 'carpet-cleaning',
  'tile-and-grout-cleaning': 'tile-and-grout-cleaning',
  'upholstery-cleaning-codes': 'upholstery-cleaning',
};

export const guidesFor = (serviceSlug: string) =>
  POSTS.filter((p) => POST_SERVICE[p.slug] === serviceSlug);
