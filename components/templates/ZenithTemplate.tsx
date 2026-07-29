'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';

export function ZenithTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-[#1c1917] antialiased selection:bg-black/10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          className="absolute left-1/2 top-0 h-[60vh] w-[70vw] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{ background: `radial-gradient(circle, ${theme.secondary} 0%, transparent 70%)` }}
        />
        <motion.div
          animate={{ x: [0, -15, 0], y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
          className="absolute bottom-0 right-0 h-[40vh] w-[50vw] rounded-full opacity-30 blur-[100px]"
          style={{ background: `radial-gradient(circle, ${theme.primary} 0%, transparent 70%)` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <section className="flex min-h-[90vh] flex-col items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="absolute -inset-6 rounded-full opacity-60 blur-2xl" style={{ background: theme.accent }} />
              <img
                src={token.image ?? `https://pump.fun/${token.mint}.png`}
                alt={token.name}
                className="relative h-28 w-28 rounded-full border border-black/5 object-cover shadow-sm sm:h-36 sm:w-36"
              />
            </div>

            <div className="space-y-3">
              <h1 className="text-5xl font-bold tracking-tight text-stone-900 sm:text-7xl">{token.name}</h1>
              <p className="text-lg font-medium tracking-wide text-stone-500">${token.ticker}</p>
            </div>

            <p className="max-w-md text-lg leading-relaxed text-stone-600">{config.heroCopy}</p>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://pump.fun/${token.mint}`}
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.03]"
                style={{ boxShadow: '0 10px 30px rgba(28,25,23,0.15)' }}
              >
                Open Pump.fun
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>

            <p className="mt-4 font-mono text-xs text-stone-400">
              <span className="text-stone-300">{token.mint}</span>
            </p>
          </motion.div>
        </section>

        {config.sections.about && (
          <section className="py-24">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mx-auto max-w-3xl overflow-hidden rounded-[32px] border border-stone-200 bg-white p-10 shadow-sm sm:p-14">
              <div className="space-y-2">
                <h2 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">{token.name} 简介</h2>
                <p className="text-lg leading-relaxed text-stone-600">{token.description ?? 'Minimal design for a maximal token.'}</p>
                <div className="pt-8 grid grid-cols-2 gap-4">
                  {token.marketCap != null && <Pill label="Market Cap" value={`$${token.marketCap.toLocaleString()}`} />}
                  {token.holders != null && <Pill label="Holders" value={token.holders.toLocaleString()} />}
                </div>
              </div>
            </motion.div>
          </section>
        )}

        {config.sections.community && (
          <section className="py-24">
            <div className="mx-auto max-w-3xl">
              <h3 className="text-xs uppercase tracking-[0.3em] text-stone-400">Links</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { label: 'Twitter', href: token.twitter },
                  { label: 'Telegram', href: token.telegram },
                  { label: 'Website', href: token.website },
                  { label: 'Pump.fun', href: `https://pump.fun/${token.ticker}` },
                ]
                  .filter((x) => x.href)
                  .map((l) => (
                    <a key={l.label} href={l.href!} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-stone-400 hover:shadow-lg">
                      <span className="text-sm font-medium text-stone-800">{l.label}</span>
                      <svg className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                  ))}
              </div>
            </div>
          </section>
        )}

        <footer className="border-t border-stone-200 pt-16 text-center text-[11px] uppercase tracking-[0.2em] text-stone-400">
          Built on Solana — ${token.ticker}
        </footer>
      </main>
    </div>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
      <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">{label}</p>
      <p className="mt-1 font-mono text-sm text-stone-800">{value}</p>
    </div>
  );
}
