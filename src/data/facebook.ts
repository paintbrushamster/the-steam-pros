// Latest posts from The Steam Pros Facebook page, fetched once when the site
// builds. A daily scheduled rebuild picks up new posts (see FACEBOOK-SETUP.md).
//
// Needs one build variable, FB_PAGE_TOKEN: a long-lived Page access token
// for The Steam Pros page. Without it, or if Facebook can't be reached, this
// returns no posts and the home page simply leaves the section out. It never
// fails the build.

const GRAPH_VERSION = 'v26.0';
// FB_GRAPH_BASE is only for testing against a local mock server.
const GRAPH_BASE = process.env.FB_GRAPH_BASE ?? 'https://graph.facebook.com';
const EXCERPT_CHARS = 220;

export interface FacebookPost {
  url: string;
  date: string; // e.g. "December 4, 2026"
  iso: string;
  text: string; // shortened to EXCERPT_CHARS
  image?: string;
}

interface GraphPost {
  message?: string;
  created_time: string;
  permalink_url?: string;
  full_picture?: string;
}

function excerpt(s: string): string {
  const flat = s.replace(/\s+/g, ' ').trim();
  if (flat.length <= EXCERPT_CHARS) return flat;
  const cut = flat.slice(0, EXCERPT_CHARS);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:!?-]+$/, '') + '…';
}

// Astro only copies images from hosts allowed in astro.config.mjs, and fails
// the build on any other, so images from elsewhere are dropped.
function allowedImage(url: string): boolean {
  try {
    const { protocol, hostname } = new URL(url);
    if (protocol === 'https:' && hostname.endsWith('.fbcdn.net')) return true;
    return Boolean(process.env.FB_GRAPH_BASE) && hostname === 'localhost';
  } catch {
    return false;
  }
}

async function get(url: string): Promise<Response> {
  return fetch(url, { signal: AbortSignal.timeout(10_000) });
}

let cache: Promise<FacebookPost[]> | undefined;

export function getFacebookPosts(limit = 3): Promise<FacebookPost[]> {
  cache ??= load(limit);
  return cache;
}

async function load(limit: number): Promise<FacebookPost[]> {
  const token = process.env.FB_PAGE_TOKEN;
  if (!token) {
    console.warn('[facebook] FB_PAGE_TOKEN is not set, so the Facebook section is left out.');
    return [];
  }
  try {
    const q = new URLSearchParams({
      fields: 'message,created_time,permalink_url,full_picture',
      limit: String(limit * 3), // some posts have no text, so ask for extra
      access_token: token,
    });
    const res = await get(`${GRAPH_BASE}/${GRAPH_VERSION}/me/posts?${q}`);
    if (!res.ok) {
      const err = await res.text();
      console.warn(`[facebook] Graph API returned ${res.status}: ${err.slice(0, 300)}`);
      return [];
    }
    const { data } = (await res.json()) as { data: GraphPost[] };
    const posts: FacebookPost[] = [];
    for (const p of data) {
      if (!p.message?.trim() || !p.permalink_url) continue;
      const d = new Date(p.created_time);
      let image = p.full_picture;
      // Facebook image links expire, so the build copies each image into the
      // site. Drop any image that can't be downloaded right now.
      if (image && !allowedImage(image)) image = undefined;
      if (image) {
        try {
          if (!(await get(image)).ok) image = undefined;
        } catch {
          image = undefined;
        }
      }
      posts.push({
        url: p.permalink_url,
        iso: d.toISOString(),
        date: d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }),
        text: excerpt(p.message),
        image,
      });
      if (posts.length === limit) break;
    }
    return posts;
  } catch (e) {
    console.warn(`[facebook] Could not load posts: ${(e as Error).message}`);
    return [];
  }
}
