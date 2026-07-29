'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';

export function CipherTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040406] text-white antialiased selection:bg-white/10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-[50vw] w-[50vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[140px]"
          style={{ background: theme.primary }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#040406_70%)]" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <section className="flex min-h-[90vh] flex-col items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="relative mb-12">
            <div className="absolute -inset-10 rounded-full opacity-70 blur-3xl" style={{ background: `radial-gradient(circle, ${theme.primary}44, transparent 70%)` }} />
            <motion.img
              src={token.image ?? `https://pump.fun/${token.mint}.png`}
              alt={token.name}
              className="relative h-36 w-36 rounded-full border border-white/10 object-cover shadow-[0_0_60px_rgba(255,255,255,0.08)] sm:h-44 sm:w-44"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: `0 0 80px ${theme.primary}55, inset 0 0 40px ${theme.primary}22` }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/30" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/50">Decoded</span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-white/30" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
              <span className="bg-gradient-to-r from-white via-white to-white/50 bg-clip-text text-transparent">{token.name}</span>
            </h1>
            <p className="mx-auto max-w-md text-lg leading-relaxed text-white/40">{config.heroCopy}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={`https://pump.fun/${token.mint}`} className="group relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10">
              Open Pump.fun
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <code className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-white/50">
              {token.mint.slice(0, 12)}...
            </code>
          </motion.div>
        </section>

        {config.sections.about && (
          <section className="py-24">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mx-auto max-w-2xl">
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-2xl">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl" style={{ background: theme.primary }} />
                <h2 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold text-transparent">关于 ${token.ticker}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/55">{token.description ?? token.name + ' decoded.'}</p>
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
            <div className="mx-auto max-w-2xl">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/40">Links</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Twitter', href: token.twitter },
                  { label: 'Telegram', href: token.telegram },
                  { label: 'Website', href: token.website },
                ].filter((x) => x.href).map((l) => (
                  <a key={l.label} href={l.href!} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:border-white/20 hover:bg-white/[0.04]">
                    <span className="text-sm font-medium text-white/80">{l.label}</span>
                    <svg className="h-4 w-4 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </a>
                ))}
              </div>
            </div>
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
      <p className="mt-1 font-mono text-sm text-white/80 break-all">{value}</p>
    </div>
  );
}
