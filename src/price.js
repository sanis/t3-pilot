const coupons = { SAVE10: 0.1, SAVE25: 0.25 };

export class UnknownCouponError extends Error {}

// Prices are whole cents. A volume discount applies from 10 units of one item.
export function lineTotal({ unitPrice, quantity }) {
  const total = unitPrice * quantity;
  return quantity >= 10 ? Math.round(total * 0.95) : total;
}

export function orderTotal(items, coupon) {
  if (Array.isArray(items) && items.some((item) => item?.quantity < 0)) throw new Error('Negative quantity');
  const hasCoupon = coupon != null && coupon !== '';
  if (hasCoupon && !Object.hasOwn(coupons, coupon)) throw new UnknownCouponError();
  const subtotal = items.reduce((sum, item) => sum + lineTotal(item), 0);
  return Math.round(subtotal * (1 - (hasCoupon ? coupons[coupon] : 0)));
}
