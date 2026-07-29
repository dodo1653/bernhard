import { TokenData } from './types';
import { analyzeContext } from './token-data';

type ThemePalette = {
  gradient: string;
  glow: string;
};

const PALETTES: Record<string, ThemePalette> = {
  memecoin: { gradient: 'from-blush via-rose-500 to-orange-400', glow: '#ff4d8d' },
  defi: { gradient: 'from-cyan-400 via-blue-500 to-indigo-500', glow: '#00f2ff' },
  gaming: { gradient: 'from-fuchsia-500 via-purple-500 to-sky-400', glow: '#bf5af2' },
  ai: { gradient: 'from-blue-400 via-indigo-400 to-cyan-300', glow: '#64d2ff' },
  lifestyle: { gradient: 'from-amber-300 via-orange-400 to-rose-400', glow: '#ff9f0a' },
  generic: { gradient: 'from-zinc-300 via-zinc-400 to-zinc-500', glow: '#8a8a99' },
};

type ThemeKey = keyof typeof PALETTES;

export function buildAesthetic(token: TokenData) {
  const context = analyzeContext(token) as ThemeKey;
  const palette: ThemePalette = PALETTES[context] ?? PALETTES.generic;

  const heroStyle =
    token.name?.toLowerCase().includes('bernhard')
      ? 'bernhard'
      : context === 'memecoin'
        ? 'aurora'
        : context === 'defi'
          ? 'zenith'
          : context === 'gaming'
            ? 'nebula'
            : 'void';

  return { context, palette, heroStyle };
}
