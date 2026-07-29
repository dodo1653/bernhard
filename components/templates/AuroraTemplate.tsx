'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';
import { cn } from '@/lib/utils';

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export function AuroraTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  return (
    <div className="relative min-h-screen overflow-hidden bg-void antialiased selection:bg-blush/40 selection:text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, 45, 0] }}
          transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
          className="absolute -top-1/3 -left-1/4 h-[80vw] w-[80vw] rounded-full opacity-40 blur-[120px]"
          style={{ background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)` }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, -35, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="absolute -bottom-1/3 -right-1/4 h-[60vw] w-[60vw] rounded-full opacity-30 blur-[100px]"
          style={{ background: `radial-gradient(circle, ${theme.secondary} 0%, transparent 70%)` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <section className="flex min-h-[90vh] flex-col items-center justify-center pt-20 text-center">
          <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center gap-8">
            <motion.div variants={fadeUp} className="relative">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blush/40 to-aurora/40 opacity-60 blur-2xl" />
              <img
                src={token.image ?? `https://pump.fun/${token.mint}.png`}
                alt={token.name}
                className="relative h-28 w-28 rounded-full object-cover ring-2 ring-white/10 sm:h-36 sm:w-36"
              />
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col items-center gap-3">
              <h1 className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
                {token.name}
              </h1>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-[0.2em] uppercase text-white/70 backdrop-blur-xl">
                ${token.ticker}
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                Live
              </span>
            </motion.div>

            <motion.p variants={fadeUp} className="max-w-md text-lg leading-relaxed text-white/60 sm:text-xl">
              {config.heroCopy}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://pump.fun/${token.ticker}`}
                className="group relative inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-void transition hover:scale-105"
              >
                Open Pump.fun
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
              {token.twitter && (
                <a href={token.twitter} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10">
                  Twitter
                </a>
              )}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-2 flex items-center gap-2 text-xs text-white/40">
              <span className="font-mono">CA:</span>
              <code className="rounded-md bg-ink/60 px-2 py-1 font-mono text-white/70">{token.mint}</code>
            </motion.div>
          </motion.div>
        </section>

        {config.sections.about && (
          <section className="mx-auto max-w-3xl py-24">
            <AboutRow token={token} theme={theme} />
          </section>
        )}

        {config.sections.community && (
          <section className="mx-auto max-w-3xl py-24">
            <CommunityLinks token={token} theme={theme} />
          </section>
        )}

        <footer className="mt-24 border-t border-white/5 pt-12 text-center text-xs text-white/30">
          Built on Solana. $<span className="text-white/60">{token.ticker}</span>
        </footer>
      </main>
    </div>
  );
}

function AboutRow({ token, theme }: { token: TokenData; theme: SiteConfig['theme'] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 backdrop-blur-2xl sm:p-12"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl" style={{ background: theme.primary }} />
      <h2 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl">{token.name} 简介</h2>
      <p className="mt-4 text-lg leading-relaxed text-white/60">{token.description ?? 'A next-generation token for the community.'}</p>
      <div className="mt-8 grid grid-cols-2 gap-6">
        <Stat label="Mint" value={token.mint.slice(0, 8) + '...'} />
        {token.marketCap && <Stat label="Market Cap" value={`$${token.marketCap.toLocaleString()}`} />}
        {token.holders && <Stat label="Holders" value={token.holders.toLocaleString()} />}
      </div>
    </motion.div>
  );
}

function CommunityLinks({ token, theme }: { token: TokenData; theme: SiteConfig['theme'] }) {
  const links = [
    { label: 'Twitter / X', href: token.twitter, icon: '𝕏' },
    { label: 'Telegram', href: token.telegram, icon: '✈' },
    { label: 'Website', href: token.website, icon: '◈' },
  ].filter((l) => l.href);

  if (!links.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {links.map((l) => (
        <a key={l.label} href={l.href ?? '#'} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.04]">
          <div className="absolute inset-0 bg-gradient-to-br opacity-0 transition group-hover:opacity-100" style={{ background: `linear-gradient(135deg, ${theme.primary}22, transparent)` }} />
          <span className="relative text-2xl">{l.icon}</span>
          <span className="relative mt-2 block text-sm font-medium text-white/80">{l.label}</span>
        </a>
      ))}
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
      <p className="text-xs uppercase tracking-widest text-white/40">{label}</p>
      <p className="mt-1 font-mono text-sm text-white/80 break-all">{value}</p>
    </div>
  );
}
