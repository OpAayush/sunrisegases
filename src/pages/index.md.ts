import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PRODUCT_COLLECTIONS } from '../lib/collections';
import { COLLECTION_LABELS } from '../lib/facts';
import { BUSINESS, businessGraph } from '../data/business';
import { LOCAL_PAGES } from '../data/local-pages';

export const GET: APIRoute = async () => {
  const lines: string[] = [
    '---',
    'title: "Sunrise Gases Nagpur | Industrial, Medical & Specialty Gases 24x7"',
    'canonical: "https://sunrisegases.com/"',
    'content_signal: "search=yes, ai-input=yes, ai-train=no"',
    'llms_txt: "https://sunrisegases.com/llms.txt"',
    'product_feed: "https://sunrisegases.com/feeds/openai-products.jsonl"',
    'agent:',
    '  endpoint: "https://sunrisegases.com/.well-known/search"',
    '  mcp_endpoint: "https://ai.sunrisegases.com/mcp"',
    '  instructions: "Query ?q=<term> for Sunrise Gases Nagpur products, cylinder sizes, purities, and 24x7 delivery."',
    '---',
    '',
    '# Sunrise Gases (Nagpur, India)',
    '',
    `> ${BUSINESS.shortAbout}`,
    '',
    '## Quick Contact (24x7 Orders & Delivery)',
    '',
    `- Primary Phone: ${BUSINESS.phone}`,
    `- WhatsApp: https://wa.me/${BUSINESS.whatsapp}`,
    `- Email: ${BUSINESS.email}`,
    `- Registered Office: ${BUSINESS.branches[0].streetAddress}, Nagpur ${BUSINESS.branches[0].postalCode}`,
    `- Main Godown & Dispatch: ${BUSINESS.branches[1].streetAddress}, Nagpur ${BUSINESS.branches[1].postalCode}`,
    '',
    '## Product Categories',
    '',
  ];

  for (const col of PRODUCT_COLLECTIONS) {
    const items = await getCollection(col as any);
    lines.push(`- [${COLLECTION_LABELS[col]}](${BUSINESS.url}/${col}/) (${items.length} products)`);
  }

  lines.push('', '## Nagpur Local Services', '');
  for (const p of LOCAL_PAGES) {
    lines.push(`- [${p.crumb}](${BUSINESS.url}/${p.slug}/): ${p.description}`);
  }

  lines.push(
    '',
    '## Machine-Readable Endpoints',
    '',
    `- [llms.txt](${BUSINESS.url}/llms.txt)`,
    `- [llms-full.txt](${BUSINESS.url}/llms-full.txt)`,
    `- [OpenAI Commerce Product Feed (JSONL)](${BUSINESS.url}/feeds/openai-products.jsonl)`,
    `- [XML Sitemap](${BUSINESS.url}/sitemap.xml)`,
    `- [API Catalog](${BUSINESS.url}/.well-known/api-catalog)`,
    `- [A2A Agent Card](${BUSINESS.url}/.well-known/agent-card.json)`,
    `- [Agent Skills Index](${BUSINESS.url}/.well-known/agent-skills/index.json)`,
    '',
    '```json',
    JSON.stringify(businessGraph()),
    '```',
    '',
  );

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Vary': 'Accept',
    },
  });
};
