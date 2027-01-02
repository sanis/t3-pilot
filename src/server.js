import { createServer } from 'node:http';
import pkg from '../package.json' with { type: 'json' };
import { orderTotal, UnknownCouponError } from './price.js';

export const server = createServer(async (request, response) => {
  const reply = (status, body) => {
    response.writeHead(status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(body));
  };
  if (request.method === 'GET' && request.url === '/health') return reply(200, { ok: true, version: pkg.version });
  if (request.method !== 'POST' || request.url !== '/total') return reply(404, { error: 'Not found' });
  let text = '';
  for await (const chunk of request) text += chunk;
  try {
    const { items, coupon } = JSON.parse(text);
    reply(200, { total: orderTotal(items, coupon) });
  } catch (error) {
    if (error instanceof UnknownCouponError) return reply(422, { error: 'Unknown coupon' });
    reply(400, { error: 'Invalid order' });
  }
});

if (import.meta.main) server.listen(Number(process.env.PORT ?? 3000), '127.0.0.1');
