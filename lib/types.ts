export interface TokenData {
  mint: string;
  name: string;
  ticker: string;
  description?: string;
  image?: string;
  banner?: string;
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
  marketCap?: number;
  holders?: number;
  createdAt?: string;
  theme: 'memecoin' | 'defi' | 'gaming' | 'ai' | 'lifestyle' | 'generic';
}

export interface SiteConfig {
  templateId: string;
  theme: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  heroCopy: string;
  sections: {
    about: boolean;
    tokenomics: boolean;
    community: boolean;
    faq: boolean;
  };
  animations: {
    hero: string[];
    global: string[];
  };
}
