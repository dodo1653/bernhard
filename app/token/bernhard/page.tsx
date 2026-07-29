'use client';

import { BernhardTemplate } from '@/components/templates/BernhardTemplate';
import { TokenData, SiteConfig } from '@/lib/types';

const MINT = 'GRtQ5uL4865792LD3uEX8mSdpbXKbPY7VbTBV9Xupump';

const TOKEN: TokenData = {
  mint: MINT,
  name: 'Bernhard',
  ticker: 'BERNHARD',
  description:
    'A cute Emperor Tamarin known for his distinctive white moustache. Went viral with over 4M views on X. Nicknamed "The Imperial Moustached Tamarin." His name was revealed by the zoo in a recent video.',
  image: '/bernard.png',
  website: `https://pump.fun/${MINT}`,
  twitter: 'https://x.com/search?q=bernhard+tamarin',
  telegram: '',
  marketCap: 420690,
  holders: 1337,
  theme: 'memecoin',
};

const CONFIG: SiteConfig = {
  templateId: 'bernhard',
  theme: {
    primary: '#b8860b',
    secondary: '#8a7a5a',
    background: '#080604',
    text: '#f2e8d5',
    accent: '#d4a84b',
  },
  heroCopy: 'The Imperial Moustached Tamarin — a digital sovereign on Solana.',
  sections: { about: true, tokenomics: false, community: true, faq: false },
  animations: { hero: [], global: [] },
};

export default function BernhardPage() {
  return <BernhardTemplate token={TOKEN} config={CONFIG} />;
}
