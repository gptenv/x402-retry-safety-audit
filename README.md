# x402 Retry Safety Audit

Find duplicate settlements and ambiguous timeout retries in a supplied x402 call trace.

**Paid endpoint (paused):** `POST /v1/audit` — 0.04 USDC on Base through x402. This route currently returns HTTP 503 until a safe Base payout address is configured.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

Hashes and statuses are analyzed as supplied and are not independently checked against a chain or facilitator.

## Try the free example

```sh
curl -sS https://x402-retry-safety-audit.defcronyke.workers.dev/example
```

The paid route currently fails closed with HTTP 503 while the payout address is being rotated. Do not send a payment until the endpoint is re-enabled and its quote shows the reviewed recipient.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
