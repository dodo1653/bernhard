'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';

export function EchoTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06080c] text-white antialiased selection:bg-white/10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${theme.primary}66, transparent, ${theme.secondary}66, transparent)`,
            filter: 'blur(80px)',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,#06080c_60%)]" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <section className="flex min-h-[90vh] flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-10"
          >
            <div className="relative h-36 w-36 sm:h-44 sm:w-44">
              <div className="absolute inset-0 rounded-full border border-white/10" style={{ background: `radial-gradient(circle, ${theme.primary}22, transparent 70%)` }} />
              <div className="absolute inset-2 rounded-full border border-white/[0.06]" style={{ background: `radial-gradient(circle, ${theme.secondary}22, transparent 70%)` }} />
              <img src={token.image ?? `https://pump.fun/${token.mint}.png`} alt={token.name} className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-full object-cover" />
              <motion.div
                className="absolute -inset-4 rounded-full"
                style={{ border: `1px solid ${theme.primary}33` }}
                animate={{ rotate: [0, 360] }}
                transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
              />
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-5xl font-bold tracking-tight sm:text-7xl">
            {token.name}
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-5 flex items-center gap-3">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-white/30" />
            <span className="font-mono text-sm text-white/60">${token.ticker}</span>
            <span className="h-px w-6 bg-gradient-to-l from-transparent to-white/30" />
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 max-w-md text-lg leading-relaxed text-white/45">
            {config.heroCopy}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`https://pump.fun/${token.mint}`} className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10">
              Open Pump.fun
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6">
            <code className="font-mono text-xs text-white/30">{token.mint}</code>
          </motion.div>
        </section>

        {config.sections.about && (
          <section className="py-24">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mx-auto max-w-2xl">
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-white">About ${token.ticker}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/55">{token.description ?? token.name + ' echoes through the chain.'}</p>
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
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: 'Twitter', href: token.twitter },
                  { label: 'Telegram', href: token.telegram },
                  { label: 'Website', href: token.website },
                ].filter((x) => x.href).map((l) => (
                  <a key={l.label} href={l.href!} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center transition hover:border-white/20 hover:bg-white/[0.04]">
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
