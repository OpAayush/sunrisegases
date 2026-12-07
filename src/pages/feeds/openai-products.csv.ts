import type { APIRoute } from 'astro';
import { buildOpenAiFeedRecords, recordsToCsv } from '../../lib/openai-feed';

export const GET: APIRoute = async () => {
  const records = await buildOpenAiFeedRecords();
  return new Response(recordsToCsv(records), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
};
