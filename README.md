# Token Sites

Automatically generates ultra-aesthetic, animated websites for any pump.fun token.

## Usage

1. Install dependencies
2. Run dev server
3. Open `http://localhost:3000`

```bash
npm install
npm run dev
```

## Extend data sources

Currently uses **mock data**. To connect real on-chain data, replace calls in `lib/token-data.ts` with:

- **pump.fun API**: query `https://前端前端前端前端前端...` (replace with actual endpoints)
- **Birdeye / Helius**: fetch market data by mint address
- **RPC**: resolve `mintAccount` metadata and token metadata accounts

Once you have real data, update `TokenData` in `lib/types.ts` and the fetcher in `lib/token-data.ts`. The rest of the pipeline (`lib/templates.ts`, `lib/style-generator.ts`, components) adapts automatically.

## Templates

- **Aurora** — Dark, glassmorphism, aurora gradients
- **Void** — Minimal brutalist, glitch reveals
- **Nebula** — Cosmic, parallax, purple/pink
- **Zenith** — Light/minimal luxury, cream tones

## Commands

- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run lint` — lint
