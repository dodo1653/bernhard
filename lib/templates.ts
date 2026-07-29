import { SiteConfig, TokenData } from './types';

export const THEME_PALETTES: Record<string, SiteConfig['theme']> = {
  memecoin: {
    primary: '#ff4d8d',
    secondary: '#ff8a3d',
    background: '#0a0a0f',
    text: '#f7f7f8',
    accent: '#00f2ff',
  },
  defi: {
    primary: '#00f2ff',
    secondary: '#2563eb',
    background: '#02040a',
    text: '#eaf2ff',
    accent: '#00ff9d',
  },
  gaming: {
    primary: '#bf5af2',
    secondary: '#ff375f',
    background: '#080010',
    text: '#f6f6ff',
    accent: '#ffd60a',
  },
  ai: {
    primary: '#64d2ff',
    secondary: '#bf5af2',
    background: '#05070a',
    text: '#f2f6ff',
    accent: '#ff9f0a',
  },
  lifestyle: {
    primary: '#ff9f0a',
    secondary: '#ff453a',
    background: '#0b0805',
    text: '#fff7ed',
    accent: '#34d399',
  },
  generic: {
    primary: '#8a8a99',
    secondary: '#5c5c6d',
    background: '#08080b',
    text: '#f2f2f3',
    accent: '#a78bfa',
  },
};

export function selectTemplate(token: TokenData): SiteConfig {
  const t = token.theme ?? 'generic';
  const theme = THEME_PALETTES[t] ?? THEME_PALETTES.generic;
  const templateId = pickTemplate(t, token.name);
  const heroCopy = pickHeroCopy(t, token);
  return {
    templateId,
    theme,
    heroCopy,
    sections: { about: true, tokenomics: true, community: true, faq: false },
    animations: { hero: ['fade-up', 'reveal'], global: ['noise', 'gradient-shift'] },
  };
}

function pickTemplate(theme: string, name?: string): string {
  if (name?.toLowerCase().includes('bernhard')) return 'bernhard';
  const map: Record<string, string> = {
    memecoin: 'chronicle',
    defi: 'zenith',
    gaming: 'nebula',
    ai: 'void',
    lifestyle: 'prism',
  };
  return map[theme] ?? 'chronicle';
}

function pickHeroCopy(theme: string, token: TokenData): string {
  const copies: Record<string, string[]> = {
    memecoin: [
      `$${token.ticker} is not just a token. It is a movement.`,
      `Join the $${token.ticker} revolution. No borders, no limits.`,
    ],
    defi: [
      `${token.name}: Capital markets, reimagined for the open web.`,
      `The future of ${token.ticker} is permissionless and unstoppable.`,
    ],
    gaming: [
      `${token.name} turns play time into real yield.`,
      `Enter the ${token.name} arena. Level up. Earn forever.`,
    ],
    ai: [
      `${token.name}: Intelligence, automated. Yield, amplified.`,
      `${token.ticker} is the brain behind your on-chain alpha.`,
    ],
    lifestyle: [
      `${token.name} is culture, tokenized.`,
      `Welcome to the ${token.ticker} lifestyle. Community first.`,
    ],
  };
  const arr = copies[theme] ?? copies.generic ?? ['$' + token.ticker + ' takes it to the next level.'];
  return arr[Math.abs(token.mint.charCodeAt(2)) % arr.length];
}
