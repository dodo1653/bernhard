'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';

export function NebulaTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], ['0%', '30%']);
  const textY = useTransform(scrollY, [0, 500], ['0%', '60px']);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06000f] text-white antialiased selection:bg-fuchsia-500/30 selection:text-white">
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[90vh] w-[90vw] -translate-x-1/2 opacity-60" style={{ background: `radial-gradient(ellipse at center, ${theme.primary} 0%, transparent 70%)`, filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] opacity-50" style={{ background: `radial-gradient(circle at 30% 100%, ${theme.secondary} 0%, transparent 60%)`, filter: 'blur(100px)' }} />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20200%20200%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.8%22%20numOctaves=%223%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23n)%22%20opacity=%220.05%22/%3E%3C/svg%3E')] opacity-40 mix-blend-screen" />
      </motion.div>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-28">
        <motion.section style={{ y: textY }} className="flex min-h-[90vh] flex-col items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="relative">
            <div className="absolute -inset-8 rounded-full opacity-80 blur-3xl" style={{ background: `conic-gradient(from 0deg, ${theme.primary}, ${theme.secondary}, ${theme.primary})` }} />
            <img src={token.image ?? `https://pump.fun/${token.mint}.png`} alt={token.name} className="relative h-32 w-32 rounded-full border border-white/20 object-cover shadow-[0_0_40px_rgba(191,90,242,0.25)] sm:h-40 sm:w-40" />
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="mt-10 text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-white via-fuchsia-200 to-sky-200 bg-clip-text text-transparent">{token.name}</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-4 flex items-center gap-3">
            <span className="rounded-full border border-white/15 bg-white/5 px-5 py-2 font-mono text-base text-white/80 backdrop-blur-md">
              ${token.ticker}
            </span>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 max-w-md text-lg leading-relaxed text-white/50">
            {config.heroCopy}
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`https://pump.fun/${token.mint}`} className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition hover:scale-105" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`, boxShadow: `0 0 20px ${theme.primary}66` }}>
              Open Pump.fun
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            {(token.twitter ?? token.telegram) && (
              <span className="flex items-center gap-2 text-xs text-white/40">
                <span className="h-1 w-1 rounded-full bg-white/60" />
                <span className="font-mono">CA: {token.mint.slice(0, 8)}...</span>
              </span>
            )}
          </motion.div>
        </motion.section>

        {config.sections.about && (
          <section className="py-24">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mx-auto max-w-2xl">
              <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-white/[0.03] p-10 backdrop-blur-2xl">
                <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: theme.primary }} />
                <h2 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold text-transparent">关于 $${token.ticker}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/55">{token.description ?? token.name + ' is an immersive on-chain experience.'}</p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {token.marketCap != null && <Stat label="Market Cap" value={`$${token.marketCap.toLocaleString()}`} />}
                  {token.holders != null && <Stat label="Holders" value={token.holders.toLocaleString()} />}
                </div>
              </div>
            </motion.div>
          </section>
        )}

        {config.sections.community && (
          <section className="py-24">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mx-auto max-w-2xl">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/40">Community</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Twitter / X', href: token.twitter, color: theme.primary },
                  { label: 'Telegram', href: token.telegram, color: theme.secondary },
                  { label: 'Website', href: token.website, color: theme.accent },
                  { label: 'Pump.fun', href: `https://pump.fun/${token.ticker}`, color: '#bf5af2' },
                ]
                  .filter((x) => x.href)
                  .map((l) => (
                    <a key={l.label} href={l.href!} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:border-white/20 hover:bg-white/[0.04]">
                      <div className="absolute inset-0 bg-gradient-to-br opacity-0 transition group-hover:opacity-100" style={{ background: `linear-gradient(135deg, ${l.color}22, transparent)` }} />
                      <span className="relative text-2xl">{l.label === 'Twitter / X' ? '𝕏' : l.label === 'Telegram' ? '✈' : '◈'}</span>
                      <span className="relative mt-2 block text-sm font-medium text-white/80">{l.label}</span>
                    </a>
                  ))}
              </div>
            </motion.div>
          </section>
        )}

        <footer className="border-t border-white/5 pt-16 text-center text-[11px] uppercase tracking-[0.2em] text-white/20">
          Built on Solana — ${token.ticker}
        </footer>
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
      <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</p>
      <p className="mt-1 font-mono text-sm text-white/80">{value}</p>
    </div>
  );
}
