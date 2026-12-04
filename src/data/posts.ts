// Blog posts carried from the old WordPress site, text as published.
// Split across posts-a.ts and posts-b.ts to keep each file small.
import { POSTS_A } from './posts-a';
import { POSTS_B } from './posts-b';

export interface Post { slug: string; title: string; date: string; iso: string; paras: string[] }

export const POSTS: Post[] = [...POSTS_A, ...POSTS_B].sort((a, b) => b.iso.localeCompare(a.iso));
