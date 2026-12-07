// Optional indicative INR prices for OpenAI Commerce Product Feed (/feeds/openai-products.jsonl).
// Fill in your actual positive INR prices below before submitting the feed to OpenAI Business Hub.
// OpenAI requires a positive decimal price with currency code (example: "450.00 INR").

export interface FeedPriceEntry {
  priceInr?: number;
  availability?: 'in_stock' | 'out_of_stock' | 'pre_order' | 'backorder' | 'unknown';
  brand?: string;
}

export const FEED_PRICES: Record<string, FeedPriceEntry> = {
  // Example:
  // 'SG-CRYO-DRYICE': { priceInr: 70, availability: 'in_stock' },
  // 'SG-CRYO-LN2': { priceInr: 70, availability: 'in_stock' },
  'SG-CRYO-BA3': { brand: 'IOCL', availability: 'in_stock' },
};
