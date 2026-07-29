import { TokenData } from './types';

const THEME_KEYWORDS: Record<string, string[]> = {
  memecoin: ['doge', 'shib', 'pepe', 'frog', 'moon', 'coin', 'token', 'pump', 'chad', 'woj', 'wojak'],
  defi: ['swap', 'yield', 'farm', 'stake', 'dex', 'liquidity', 'protocol', 'finance'],
  gaming: ['game', 'play', 'relic', 'guild', 'quest', 'player', 'spin', 'arena'],
  ai: ['ai', 'neural', 'model', 'gpt', 'llm', 'intelligence', 'bot', 'agent'],
  lifestyle: ['style', 'wear', 'fashion', 'club', 'social', 'vibe', 'life', 'event'],
};

const STYLE_PROFILES: Record<string, TokenData['theme']> = {
  memecoin: 'memecoin',
  defi: 'defi',
  gaming: 'gaming',
  ai: 'ai',
  lifestyle: 'lifestyle',
};

export async function fetchTokenData(mint: string): Promise<TokenData> {
  let token = await fetchFromPumpFun(mint);
  if (!token) token = await fetchFromBirdeye(mint);
  if (!token) token = generateMock(mint);
  token.theme = analyzeContext(token);
  return token;
}

async function fetchFromPumpFun(mint: string): Promise<TokenData | null> {
  try {
    const res = await fetch(`https://api.pump.fun/api/memecoin/${encodeURIComponent(mint)}`, {
      headers: { accept: 'application/json' },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.name) return null;
    const theme = enhanceTheme(data.theme, data.name, data.description);
    return {
      mint,
      name: String(data.name),
      ticker: String(data.symbol ?? data.ticker ?? data.name.slice(0, 6)).toUpperCase(),
      description: String(data.description ?? ''),
      image: String(data.image ?? data.thumbnail ?? data.logoURI ?? ''),
      website: String(data.website ?? data.urls?.website ?? ''),
      twitter: String(data.twitter ?? `https://x.com/search?q=${encodeURIComponent(data.name)}`),
      telegram: String(data.telegram ?? ''),
      discord: String(data.discord ?? ''),
      marketCap: typeof data.marketCap === 'number' ? data.marketCap : typeof data.usd_market_cap === 'number' ? data.usd_market_cap : undefined,
      holders: typeof data.holders === 'number' ? data.holders : undefined,
      createdAt: String(data.createdAt ?? data.created_at ?? ''),
      theme,
    };
  } catch {
    return null;
  }
}

async function fetchFromBirdeye(mint: string): Promise<TokenData | null> {
  try {
    const url = `https://public-api.birdeye.so/public/token/${encodeURIComponent(mint)}`;
    const res = await fetch(url, {
      headers: { accept: 'application/json', 'X-Chain': 'solana' },
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const t = data?.data;
    if (!t) return null;
    const name = String(t.name ?? t.symbol ?? mint.slice(0, 8));
    const ticker = String(t.symbol ?? t.name ?? mint.slice(0, 6)).toUpperCase();
    const theme = enhanceTheme(t.theme, name, t.description);
    return {
      mint,
      name,
      ticker,
      description: String(t.description ?? ''),
      image: String(t.icon ?? t.logoURI ?? ''),
      website: '',
      twitter: String(t.twitter ?? ''),
      telegram: String(t.telegram ?? ''),
      discord: String(t.discord ?? ''),
      marketCap: typeof t.usdMarketCap === 'number' ? t.usdMarketCap : typeof t.marketCap === 'number' ? t.marketCap : undefined,
      holders: typeof t.holderCount === 'number' ? t.holderCount : undefined,
      createdAt: String(t.listedAt ?? ''),
      theme,
    };
  } catch {
    return null;
  }
}

function enhanceTheme(rawTheme: unknown, name: string, desc: string): TokenData['theme'] {
  if (typeof rawTheme === 'string' && rawTheme && rawTheme !== 'unknown') return rawTheme as TokenData['theme'];
  return analyzeContext({ name, ticker: '', description: desc, theme: 'generic' });
}

function getThemeNames(theme: TokenData['theme']) {
  const map: Record<string, { name: string; ticker: string; description: string }[]> = {
    memecoin: [
      { name: 'Chad Pumper', ticker: 'CHAD', description: 'The only token you need.社区的骄傲， Pump 之王。WAGMI.' },
      { name: 'Moon Rabbit', ticker: 'MRAB', description: 'Hopping to the moon and beyond. Community driven.' },
      { name: 'Pepe Prime', ticker: 'PRIME', description: 'Rare Pepe energy on-chain. Memes meet finance.' },
    ],
    defi: [
      { name: 'Aurora Swap', ticker: 'AURORA', description: 'Lightning-fast swaps with zero slippage and no boundaries.' },
      { name: 'Yield Flow', ticker: 'YIELD', description: 'Grow your portfolio with next-gen yield strategies.' },
    ],
    gaming: [
      { name: 'Relic Play', ticker: 'RELIC', description: 'Play, earn, and collect in the ultimate on-chain game.' },
      { name: 'Quest Guild', ticker: 'QUEST', description: 'Join the guild. Complete quests. Earn rewards.' },
    ],
    ai: [
      { name: 'Neural Mind', ticker: 'NEURAL', description: 'AI-powered insights for on-chain traders and degens.' },
      { name: 'Agent X', ticker: 'AGNT', description: 'Autonomous agents executing strategies 24/7.' },
    ],
    lifestyle: [
      { name: 'Vibe Club', ticker: 'VIBE', description: 'The social token for creators, collectors, and dreamers.' },
      { name: 'Eco Loom', ticker: 'LOOM', description: 'Sustainable lifestyle token for conscious builders.' },
    ],
  };
  const fallback = map.lifestyle ?? map.memecoin ?? map.defi ?? [];
  return map[theme] ?? fallback;
}

function generateMock(mint: string): TokenData {
  const hash = hashCode(mint);
  const themes = Object.keys(THEME_KEYWORDS) as TokenData['theme'][];
  const theme = themes[Math.abs(hash) % themes.length];
  const names = getThemeNames(theme);
  const pick = names[Math.abs((hash >> 2) % names.length)];

  return {
    mint,
    name: pick.name,
    ticker: pick.ticker,
    description: pick.description,
    image: `https://pump.fun/${mint}.png`,
    website: `https://${pick.ticker.toLowerCase()}.fun`,
    twitter: `https://x.com/${pick.ticker.toLowerCase()}`,
    telegram: `https://t.me/${pick.ticker.toLowerCase()}`,
    marketCap: 5000 + (Math.abs(hash) % 950000),
    holders: 10 + (Math.abs(hash >> 4) % 9900),
    theme,
  };
}

function hashCode(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return h;
}

export function analyzeContext(token: Pick<TokenData, 'name' | 'ticker' | 'description' | 'theme'>): TokenData['theme'] {
  if (token.theme && token.theme !== 'generic') return token.theme;
  const haystack = `${token.name} ${token.ticker} ${token.description ?? ''}`.toLowerCase();
  let best: TokenData['theme'] = 'generic';
  let bestScore = 0;
  for (const [theme, keywords] of Object.entries(THEME_KEYWORDS)) {
    const score = keywords.filter((k) => haystack.includes(k)).length;
    if (score > bestScore) {
      bestScore = score;
      best = theme as TokenData['theme'];
    }
  }
  return best;
}
