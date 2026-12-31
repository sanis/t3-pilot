# t3-pilot

A disposable order-pricing service for the supervised T3 Orchestrator pilot. It holds no real data.

- `GET /health` returns `{ "ok": true }`.
- `POST /total` takes `{ "items": [{ "unitPrice": 1000, "quantity": 2 }], "coupon": "SAVE10" }` and returns the total in cents.
- A line with 10 or more units gets 5% off. Coupons apply afterwards.

Run `npm test`. No dependencies are needed.
