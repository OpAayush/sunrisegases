import { getCollection } from 'astro:content';
import { PRODUCT_COLLECTIONS } from './collections';
import { OPENAI_CATEGORIES } from './facts';
import { BUSINESS } from '../data/business';
import { FEED_PRICES } from '../data/prices';

export interface OpenAiFeedRecord {
  item_id: string;
  title: string;
  description: string;
  url: string;
  brand: string;
  seller_name: string;
  seller_url: string;
  image_url: string;
  availability: string;
  price: string;
  target_countries: string[];
  store_country: string;
  product_category: string;
  condition: string;
  is_eligible_search: boolean;
}

export async function buildOpenAiFeedRecords(): Promise<OpenAiFeedRecord[]> {
  const records: OpenAiFeedRecord[] = [];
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
      const firstRaster = d.images?.find((img: any) => img?.src?.format !== 'svg' && img?.src?.src);
      const imageUrl = firstRaster
        ? `${BUSINESS.url}${firstRaster.src.src}`
        : `${BUSINESS.url}/og-image.png`;
      const rawDesc = (d.seo?.description || d.summary || d.overview || d.name)
        .replace(/\s+/g, ' ')
        .trim();
      records.push({
        item_id: itemId,
        title: String(d.name).slice(0, 150),
        description: rawDesc.slice(0, 5000),
        url: `${BUSINESS.url}/${c}/${d.slug}/`,
        brand: priceEntry?.brand || d.brand || BUSINESS.name,
        seller_name: BUSINESS.name,
        seller_url: `${BUSINESS.url}/`,
        image_url: imageUrl,
        availability: priceEntry?.availability || 'in_stock',
        price: priceStr,
        target_countries: ['IN'],
        store_country: 'IN',
        product_category: OPENAI_CATEGORIES[c] || 'Industrial & Scientific > Industrial Gases',
        condition: 'new',
        is_eligible_search: true,
      });
    }
  }
  return records;
}

export function recordsToJsonl(records: OpenAiFeedRecord[]): string {
  return records.map((r) => JSON.stringify(r)).join('\n') + '\n';
}

function csvEscape(val: string): string {
  if (/[",\r\n]/.test(val)) {
    return '"' + val.replace(/"/g, '""') + '"';
  }
  return val;
}

export function recordsToCsv(records: OpenAiFeedRecord[]): string {
  const cols: (keyof OpenAiFeedRecord)[] = [
    'item_id',
    'title',
    'description',
    'url',
    'brand',
    'seller_name',
    'seller_url',
    'image_url',
    'availability',
    'price',
    'target_countries',
    'store_country',
    'product_category',
    'condition',
    'is_eligible_search',
  ];
  const lines = [cols.join(',')];
  for (const r of records) {
    const row = cols.map((k) => {
      const v = r[k];
      if (Array.isArray(v)) return csvEscape(JSON.stringify(v));
      if (typeof v === 'boolean') return v ? 'true' : 'false';
      return csvEscape(String(v ?? ''));
    });
    lines.push(row.join(','));
  }
  return lines.join('\n') + '\n';
}
