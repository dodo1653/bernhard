'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';

export function FluxTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#031108] text-white antialiased selection:bg-white/10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          className="absolute -bottom-1/4 -left-1/4 h-[80vw] w-[80vw] rounded-full opacity-40 blur-[120px]"
          style={{ background: theme.primary }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
          className="absolute -top-1/4 -right-1/4 h-[60vw] w-[60vw] rounded-full opacity-30 blur-[100px]"
          style={{ background: theme.secondary }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.05%22/%3E%3C/svg%3E')] opacity-40 mix-blend-screen" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <section className="flex min-h-[90vh] flex-col items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="relative mb-10">
            <div className="absolute -inset-8 rounded-full opacity-80 blur-3xl" style={{ background: `radial-gradient(circle, ${theme.primary}66, transparent 70%)` }} />
            <img src={token.image ?? `https://pump.fun/${token.mint}.png`} alt={token.name} className="relative h-32 w-32 rounded-full border border-white/10 object-cover shadow-[0_0_40px_rgba(16,185,129,0.2)] sm:h-40 sm:w-40" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/50">Organic</span>
              <span className="h-px w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
              <span className="bg-gradient-to-b from-white via-white to-white/50 bg-clip-text text-transparent">{token.name}</span>
            </h1>
            <p className="mx-auto max-w-md text-lg leading-relaxed text-white/40">{config.heroCopy}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={`https://pump.fun/${token.mint}`} className="group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition hover:scale-105" style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`, boxShadow: `0 0 20px ${theme.primary}66` }}>
              Open Pump.fun
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <span className="font-mono text-xs text-white/30">CA: {token.mint.slice(0, 12)}...</span>
          </motion.div>
        </section>

        {config.sections.about && (
          <section className="py-24">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mx-auto max-w-2xl">
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-2xl">
                <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl" style={{ background: theme.secondary }} />
                <h2 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-3xl font-semibold text-transparent">关于 $${token.ticker}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/55">{token.description ?? token.name + ' grows naturally on-chain.'}</p>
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
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/40">Community</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Twitter', href: token.twitter },
                  { label: 'Telegram', href: token.telegram },
                  { label: 'Website', href: token.website },
                ].filter((x) => x.href).map((l) => (
                  <a key={l.label} href={l.href!} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:border-white/20 hover:bg-white/[0.04]">
                    <span className="relative text-sm font-medium text-white/80">{l.label}</span>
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
      <p className="mt-1 font-mono text-sm text-white/80">{value}</p>
    </div>
  );
}
