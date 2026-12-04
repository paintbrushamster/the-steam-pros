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
