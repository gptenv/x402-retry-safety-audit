# x402 Retry Safety Audit

Find duplicate settlements and ambiguous timeout retries in a supplied x402 call trace.

**Paid endpoint:** `POST /v1/audit` — 0.04 USDC on Base through x402.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

Hashes and statuses are analyzed as supplied and are not independently checked against a chain or facilitator.

## Try the free example

```sh
curl -sS https://x402-retry-safety-audit.defcronyke.workers.dev/example
```

An unsigned request to the paid route returns the x402 quote without charging. Use a funded wallet only after reviewing the amount, network and recipient shown in the response.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
