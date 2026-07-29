'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';
import { cn } from '@/lib/utils';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function VoidTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  return (
    <div className="relative min-h-screen bg-[#060608] antialiased selection:bg-white/10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 h-[40vw] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[140px]"
          style={{ background: theme.secondary }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20256%20256%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22n%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.65%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23n)%22%20opacity=%220.04%22/%3E%3C/svg%3E')] opacity-60 mix-blend-overlay" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <motion.section variants={stagger} initial="hidden" animate="show" className="flex min-h-[90vh] flex-col items-center justify-center text-center">
          <motion.div variants={item} className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60">
            <span className="relative h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-white/60" />
              <span className="absolute inset-0 rounded-full bg-white/60 animate-ping opacity-75" />
            </span>
            Now live
          </motion.div>

          <motion.h1 variants={item} className="max-w-5xl text-5xl font-bold tracking-tight text-white sm:text-7xl">
            {token.name}
            <span className="block mt-2 bg-gradient-to-r from-white/90 via-white/60 to-white/30 bg-clip-text text-transparent" />
          </motion.h1>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-sm tracking-wide text-white/70">
              ${token.ticker}
            </span>
            <span className="h-px w-6 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="font-mono text-xs text-white/40">
              CA: <span className="text-white/70">{token.mint.slice(0, 6)}...{token.mint.slice(-4)}</span>
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-10 max-w-xl text-xl leading-relaxed text-white/50">
            {config.heroCopy}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {token.website && (
              <a href={token.website} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:scale-[1.03]">
                Visit website
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
            )}
            {token.twitter && (
              <a href={token.twitter} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10">
                Twitter
              </a>
            )}
          </motion.div>
        </motion.section>

        {config.sections.about && (
          <section className="py-24">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-2xl"
            >
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">关于 ${token.ticker}</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/55">{token.description ?? token.name + ' is a next-generation token for the community.'}</p>
            </motion.div>
          </section>
        )}

        {config.sections.community && (
          <section className="py-24">
            <div className="mx-auto max-w-2xl">
              <h3 className="text-xs uppercase tracking-[0.3em] text-white/40">Community</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Telegram', href: token.telegram },
                  { label: 'Twitter', href: token.twitter },
                  { label: 'Website', href: token.website },
                  { label: 'Pump.fun', href: `https://pump.fun/${token.ticker}` },
                ]
                  .filter((x) => x.href)
                  .map((l) => (
                    <a key={l.label} href={l.href ?? '#'} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04]">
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
