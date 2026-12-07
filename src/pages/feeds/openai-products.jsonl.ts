import type { APIRoute } from 'astro';
import { buildOpenAiFeedRecords, recordsToJsonl } from '../../lib/openai-feed';

export const GET: APIRoute = async () => {
  const records = await buildOpenAiFeedRecords();
  return new Response(recordsToJsonl(records), {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8' },
  });
};
