# Sentinel — Smart Contract Webhook & Settlement Alerting

**Never miss a settlement.**

Real-time smart contract webhook ingestion and intelligent settlement alerting for DeFi protocols and on-chain applications.

![License](https://img.shields.io/badge/license-MIT-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Features

- **Beautiful landing page** with modern dark UI, gradients, and smooth animations
- **Webhook receiver** (`POST /api/webhook`) compatible with Alchemy Notify, QuickNode, and custom indexers
- **Settlement detection** — large transfers, liquidations, and custom event heuristics
- **Live dashboard** — monitored contracts, real-time event feed, alert rules, webhook config
- **HMAC signature verification** for secure webhook endpoints
- **Multi-chain ready** (Ethereum, Polygon, Arbitrum, Optimism, Base)
- **Fully open source** and self-hostable

## Quick Start

```bash
git clone https://github.com/teamalethia17-max/smart-contract-webhook-alerter.git
cd smart-contract-webhook-alerter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- Landing page → `/`
- Dashboard → `/dashboard`
- Docs → `/docs`
- Webhook endpoint → `POST /api/webhook`

## Webhook Usage

```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "Transfer",
    "address": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    "txHash": "0xabc...",
    "blockNumber": 21234567,
    "from": "0x111...",
    "to": "0x222...",
    "value": "2500000.00",
    "chainId": 1
  }'
```

When `value` ≥ 1,000,000 (or the event name suggests a settlement), the response includes queued alert metadata.

### Signature verification

```bash
export WEBHOOK_SECRET=your-secret
```

Send the HMAC-SHA256 of the raw body in `x-webhook-signature`, `x-alchemy-signature`, or `x-signature`.

## Project Structure

```
src/
  app/
    page.tsx              # Landing page
    dashboard/page.tsx    # App dashboard
    docs/page.tsx         # Documentation
    api/webhook/route.ts  # Webhook + settlement logic
  components/             # Navbar, Footer, …
  lib/                    # Types, utils, sample data
```

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS** + **Framer Motion**
- **Lucide React** icons

## Extending

1. Wire the `alerts` array in the webhook handler to Discord webhooks, Slack, Resend/SendGrid, etc.
2. Persist events and rules in Postgres or Redis.
3. Add more sophisticated matching (ABI decoding, The Graph, custom rules engine).

## License

MIT

---

Built with ❤️ for the open web.
