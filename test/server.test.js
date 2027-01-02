import assert from 'node:assert/strict';
import { once } from 'node:events';
import test, { after, before } from 'node:test';
import { server } from '../src/server.js';

const items = [{ unitPrice: 1000, quantity: 2 }];
let url;

before(async () => {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  url = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function post(order) {
  const response = await fetch(`${url}/total`, { method: 'POST', body: JSON.stringify(order) });
  return [response.status, await response.json()];
}

test('reports health and the package version', async () => {
  const response = await fetch(`${url}/health`);
  assert.deepEqual([response.status, await response.json()], [200, { ok: true, version: '0.1.0' }]);
});

for (const coupon of ['NOPE', 'toString']) {
  test(`rejects the unknown coupon ${coupon}`, async () => {
    assert.deepEqual(await post({ items, coupon }), [422, { error: 'Unknown coupon' }]);
  });
}

test('keeps totals for a valid, missing or empty coupon', async () => {
  assert.deepEqual(await post({ items }), [200, { total: 2000 }]);
  assert.deepEqual(await post({ items, coupon: null }), [200, { total: 2000 }]);
  assert.deepEqual(await post({ items, coupon: '' }), [200, { total: 2000 }]);
  assert.deepEqual(await post({ items, coupon: 'SAVE10' }), [200, { total: 1800 }]);
  assert.deepEqual(await post({ items, coupon: 'SAVE25' }), [200, { total: 1500 }]);
});
