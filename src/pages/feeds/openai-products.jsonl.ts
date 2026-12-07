import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PRODUCT_COLLECTIONS } from '../../lib/collections';
import { OPENAI_CATEGORIES } from '../../lib/facts';
import { BUSINESS } from '../../data/business';
import { FEED_PRICES } from '../../data/prices';

export const GET: APIRoute = async () => {
  const lines: string[] = [];
  for (const c of PRODUCT_COLLECTIONS) {
    const items = (await getCollection(c as any)).sort((a: any, b: any) =>
      a.data.slug.localeCompare(b.data.slug),
    );
    for (const entry of items as any[]) {
      const d = entry.data;
      const itemId =
        d.itemId ||
        `SG-${c.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${d.slug.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 14)}`;
      const priceEntry = FEED_PRICES[itemId];
      const priceStr =
        priceEntry?.priceInr && priceEntry.priceInr > 0
          ? `${priceEntry.priceInr.toFixed(2)} INR`
          : 'REPLACE_WITH_PRICE INR';
      const firstImg = d.images?.[0]?.src;
      const imageUrl =
        firstImg && firstImg.format !== 'svg' && firstImg.src
          ? `${BUSINESS.url}${firstImg.src}`
          : `${BUSINESS.url}/og-image.png`;
      const record = {
        item_id: itemId,
        title: d.name,
        description: (d.seo?.description || d.summary || d.overview || d.name).slice(0, 5000),
        url: `${BUSINESS.url}/${c}/${d.slug}/`,
        brand: priceEntry?.brand || d.brand || BUSINESS.name,
        seller_name: BUSINESS.name,
        image_url: imageUrl,
        availability: priceEntry?.availability || 'in_stock',
        price: priceStr,
        target_countries: ['IN'],
        store_country: 'IN',
        product_category: OPENAI_CATEGORIES[c] || 'Industrial',
        condition: 'new',
        is_eligible_search: true,
        seller_url: `${BUSINESS.url}/`,
      };
      lines.push(JSON.stringify(record));
    }
  }
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8' },
  });
};
