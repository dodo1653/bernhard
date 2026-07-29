'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import { cn } from '@/lib/utils';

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

export default function Home() {
  const [mint, setMint] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ token: TokenData; config: SiteConfig } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!mint.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mint: mint.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Generation failed');
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-void">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blush to-aurora" />
          <span className="text-sm font-semibold tracking-wide text-white/80">token<span className="text-white/50">sites</span></span>
        </div>
        <a href="https://x.com" target="_blank" rel="noreferrer" className="text-xs font-medium text-white/40 transition hover:text-white/70">
          Docs
        </a>
      </header>

      <section className="mx-auto max-w-4xl px-6 pt-16 pb-32 text-center sm:pt-28">
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl font-bold tracking-tight sm:text-7xl"
        >
          <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">Premium sites</span>
          <br />
          <span className="bg-gradient-to-r from-white/70 via-white/40 to-white/10 bg-clip-text text-transparent">for every token</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/50"
        >
          Drop a token mint. Get a stunning, animated website — no design required. Each site is unique, ultra-aesthetic, and built to convert.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-12 max-w-2xl"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={mint}
              onChange={(e) => setMint(e.target.value)}
              placeholder="Paste token contract address or mint..."
              className="flex-1 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-4 text-sm font-medium text-white placeholder:text-white/30 backdrop-blur-xl outline-none transition focus:border-white/20 focus:bg-white/[0.05]"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !mint.trim()}
              className="group relative inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-semibold text-void transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" /></svg>
                  Generating
                </span>
              ) : (
                <>
                  Generate
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </>
              )}
            </button>
          </div>
          <AnimatePresence>
            {error && (
              <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-3 text-sm text-red-400/90">
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-20 text-left"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Preview — {result.config.templateId}</p>
                <div className="flex gap-2">
                  {(['aurora', 'void', 'nebula', 'zenith', 'cipher', 'echo', 'flux', 'prism', 'chronicle', 'bernhard'] as TemplateId[]).map((id) => (
                    <button
                      key={id}
                      onClick={() =>
                        setResult((prev) =>
                          prev
                            ? {
                                token: prev.token,
                                config: { ...prev.config, templateId: id },
                              }
                            : prev
                        )
                      }
                      className={cn(
                        'rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest transition',
                        result.config.templateId === id
                          ? 'border-white/30 bg-white/10 text-white'
                          : 'border-white/[0.08] text-white/40 hover:border-white/20 hover:text-white/70'
                      )}
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 overflow-hidden rounded-[32px] border border-white/[0.08] shadow-2xl">
                {(() => {
                  const Comp = templates[result.config.templateId as TemplateId];
                  return <Comp token={result.token} config={result.config} />;
                })()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
