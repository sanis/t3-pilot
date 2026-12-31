import assert from 'node:assert/strict';
import test from 'node:test';
import { orderTotal } from '../src/price.js';

test('applies a coupon to the order total', () => {
  assert.equal(orderTotal([{ unitPrice: 1000, quantity: 2 }], 'SAVE10'), 1800);
});
test('applies the volume discount to a large line', () => {
  assert.equal(orderTotal([{ unitPrice: 100, quantity: 20 }]), 1900);
});
test('applies the volume discount from exactly 10 units', () => {
  assert.equal(orderTotal([{ unitPrice: 100, quantity: 10 }]), 950);
  assert.equal(orderTotal([{ unitPrice: 100, quantity: 9 }]), 900);
});
