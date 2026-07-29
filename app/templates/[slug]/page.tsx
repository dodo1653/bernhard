'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AuroraTemplate } from '@/components/templates/AuroraTemplate';
import { VoidTemplate } from '@/components/templates/VoidTemplate';
import { NebulaTemplate } from '@/components/templates/NebulaTemplate';
import { ZenithTemplate } from '@/components/templates/ZenithTemplate';
import { CipherTemplate } from '@/components/templates/CipherTemplate';
import { EchoTemplate } from '@/components/templates/EchoTemplate';
import { FluxTemplate } from '@/components/templates/FluxTemplate';
import { PrismTemplate } from '@/components/templates/PrismTemplate';
import { ChronicleTemplate } from '@/components/templates/ChronicleTemplate';
import { BernhardTemplate } from '@/components/templates/BernhardTemplate';
import { SiteConfig, TokenData } from '@/lib/types';
import { buildAesthetic } from '@/lib/style-generator';
import { selectTemplate } from '@/lib/templates';

type TemplateId = 'aurora' | 'void' | 'nebula' | 'zenith' | 'cipher' | 'echo' | 'flux' | 'prism' | 'chronicle' | 'bernhard';

const templates: Record<TemplateId, React.FC<{ token: TokenData; config: SiteConfig }>> = {
  aurora: AuroraTemplate,
  void: VoidTemplate,
  nebula: NebulaTemplate,
  zenith: ZenithTemplate,
  cipher: CipherTemplate,
  echo: EchoTemplate,
  flux: FluxTemplate,
  prism: PrismTemplate,
  chronicle: ChronicleTemplate,
  bernhard: BernhardTemplate,
};

export default function TemplatePage() {
  const searchParams = useSearchParams();
  const mint = searchParams.get('mint') ?? '';
  const [token, setToken] = useState<TokenData | null>(null);
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!mint) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mint }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        const t: TokenData = data.token;
        const c: SiteConfig = data.config;
        if (!cancelled) {
          setToken(t);
          setConfig(c);
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [mint]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    );
  }

  if (!token || !config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void text-center">
        <div>
          <p className="text-white/60">Missing token data.</p>
          <a href="/" className="mt-4 inline-block rounded-full border border-white/10 px-6 py-3 text-sm text-white/70 transition hover:border-white/20">
            Go home
          </a>
        </div>
      </div>
    );
  }

  const aesthetic = buildAesthetic(token);
  const templateId = (config.templateId as TemplateId) || (aesthetic.palette.gradient.includes('blush') ? 'aurora' : 'void');
  const resolved: SiteConfig = {
    ...config,
    templateId,
  };

  const Comp = templates[templateId] || VoidTemplate;
  return <Comp token={token} config={resolved} />;
}
