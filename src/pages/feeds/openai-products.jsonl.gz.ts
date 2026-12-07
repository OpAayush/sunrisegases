import type { APIRoute } from 'astro';
import { gzipSync } from 'node:zlib';
import { buildOpenAiFeedRecords, recordsToJsonl } from '../../lib/openai-feed';

export const GET: APIRoute = async () => {
  const records = await buildOpenAiFeedRecords();
  const gz = gzipSync(Buffer.from(recordsToJsonl(records), 'utf-8'), { level: 9 });
  return new Response(new Uint8Array(gz), {
    headers: {
      'Content-Type': 'application/gzip',
    },
  });
};
