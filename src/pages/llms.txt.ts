// /llms.txt: a plain-text summary of the business for AI assistants and
// their crawlers (the llms.txt convention). Built from the same facts the
// pages use, so it never drifts from the site.
import type { APIRoute } from 'astro';
import { BUSINESS, SERVICES, LOCATIONS, AREAS } from '../config';
import { POSTS } from '../data/posts';
import { PRICE_GROUPS, PRICES_CHECKED, formatPrice } from '../data/prices';
import { SITE } from '../data/seo';

export const GET: APIRoute = () => {
  const u = (p: string) => `${SITE}${p}`;
  const lines = [
    `# ${BUSINESS.name}`,
    '',
    `> Local, woman owned upholstery, carpet, tile and grout, area rug and pet odor cleaning in ${BUSINESS.city}, Florida, serving Amelia Island, Yulee, North Jacksonville, the Jacksonville Beaches and Ponte Vedra Beach. The owner, Katrina Bowser, answers the phone and does every job herself. IICRC certified, in business over 20 years, ${BUSINESS.googleRating} stars from ${BUSINESS.googleReviewCount} Google reviews.`,
    '',
    '## Key facts',
    '',
    `- Owner: Katrina Bowser, IICRC certified. She does every cleaning herself.`,
    `- Phone (call or text): ${BUSINESS.phoneDisplay}`,
    `- Email: ${BUSINESS.email}`,
    `- Book online: ${BUSINESS.bookingUrl}`,
    `- Facebook: ${BUSINESS.facebookUrl}`,
    `- Based in: ${BUSINESS.city}, ${BUSINESS.state} ${BUSINESS.zip}. Service is at the customer's home or business.`,
    `- Hours: ${BUSINESS.hours.map((h) => `${h.days} ${h.time}`).join('; ')}`,
    '- Pricing: the price quoted is the price paid on arrival, with no bait and switch. Satisfaction guaranteed before she leaves.',
    '- Method: hot water extraction with a truck mount on the van. No soapy residue.',
    `- ${BUSINESS.legalNote}`,
    '',
    '## Services',
    '',
    ...SERVICES.map((s) => `- [${s.name}](${u(`/services/${s.slug}/`)}): ${s.meta}${s.offer ? ` Current offer: ${s.offer}` : ''}`),
    '',
    `## Prices (as of ${PRICES_CHECKED}; full list at ${u('/prices/')})`,
    '',
    ...PRICE_GROUPS.flatMap((g) => [
      `### ${g.title}`,
      ...(g.intro ? [g.intro] : []),
      ...g.items.map((i) => `- ${i.name}: ${formatPrice(i)}${i.note ? ` (${i.note})` : ''}`),
      '',
    ]),
    '## Service areas',
    '',
    ...LOCATIONS.map((l) => `- [${l.name}](${u(`/areas/${l.slug}/`)}): ${l.meta}`),
    `- Also: ${[...AREAS.nassau, ...AREAS.georgia].join(', ')}. Full list: ${u('/service-areas/')}`,
    '',
    '## Guides by Katrina',
    '',
    ...POSTS.map((p) => `- [${p.title}](${u(`/blog/${p.slug}/`)}): ${p.summary}`),
    '',
    '## More',
    '',
    `- [My Promise](${u('/my-promise/')}): who Katrina is and what she guarantees`,
    `- [Reviews](${u('/reviews/')}): customer reviews from Google and elsewhere`,
    `- [Specials](${u('/specials/')}): current offers`,
    `- [Before & After](${u('/before-and-after/')}): photos from real jobs`,
    `- [Contact](${u('/contact/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
