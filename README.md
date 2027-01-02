# t3-pilot

A disposable order-pricing service for the supervised T3 Orchestrator pilot. It holds no real data.

- `GET /health` returns `{ "ok": true, "version": "0.1.0" }`. `version` is read from `package.json`.
- `POST /total` takes `{ "items": [{ "unitPrice": 1000, "quantity": 2 }], "coupon": "SAVE10" }` and returns the total in cents.
- `POST /total` with an unknown coupon returns status 422 and `{ "error": "Unknown coupon" }`. A missing or empty coupon means no coupon.
- A line with 10 or more units gets 5% off. Coupons apply afterwards.

Run `npm test`. No dependencies are needed.
