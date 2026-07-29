'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';

const GRAIN = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E";

const SPECIMEN_DATA = [
  { label: 'Taxonomy', value: 'Saguinus imperator' },
  { label: 'Common Name', value: 'Emperor Tamarin' },
  { label: 'Alias', value: 'The Imperial Moustached Tamarin' },
  { label: 'Known For', value: 'Distinguished white moustache, diminutive stature, viral sovereignty' },
  { label: 'First Documented', value: 'July 2026 — 4M+ views on X' },
  { label: 'Origin', value: 'Pump.fun — GRtQ5uL4865792LD3uEX8mSdpbXKbPY7VbTBV9Xupump' },
];

const EXHIBIT_SECTIONS = [
  {
    id: 'discovery',
    title: 'Discovery',
    period: '2026',
    content: 'In the digital frontiers of Pump.fun, a new lifeform was documented. Bernhard — an Emperor Tamarin of impeccable bearing — emerged from the depths of the Solana blockchain. His distinctive white moustache, a trait reminiscent of imperial regalia, immediately captured the collective imagination of the internet.',
    footnote: 'Specimen first observed by the zoo keeping team, name revealed via public broadcast.',
  },
  {
    id: 'viral',
    title: 'Viral Sovereignty',
    period: '4M+ Views',
    content: 'The specimen\'s likeness spread across the social networks at unprecedented velocity. Over four million impressions in a matter of days. Bernhard\'s image — smol, moustached, staring directly into the lens with an expression of quiet authority — became an instant archetype. The people spoke: this was their emperor.',
    footnote: 'Engagement metrics verified across X (formerly Twitter) network.',
  },
  {
    id: 'token',
    title: 'Tokenization',
    period: 'Mint Event',
    content: 'The natural evolution of internet sovereignty: Bernhard was immortalized as a tradable asset on the Pump.fun protocol. The bonding curve — a mathematical innovation of the modern era — enabled any person to acquire a share of the imperial legacy. The token, like its namesake, is small in unit size but immense in cultural gravity.',
    footnote: 'CA: GRtQ5uL4865792LD3uEX8mSdpbXKbPY7VbTBV9Xupump',
  },
];

function SpecimenCard({ token }: { token: TokenData }) {
  return (
    <div className="relative">
      <div
        className="relative overflow-hidden rounded-sm border p-1"
        style={{
          borderColor: '#3a2a18',
          background: 'linear-gradient(135deg, #1a1208, #0f0a04)',
        }}
      >
        <div
          className="overflow-hidden rounded-sm"
          style={{ background: '#0f0a04' }}
        >
          <img
            src="/bernard.png"
            alt={token.name}
            className="block w-full object-cover"
            style={{ maxHeight: '70vh', minHeight: '320px' }}
          />
        </div>
      </div>
      <div
        className="mt-3 border-l-2 pl-4 py-2"
        style={{ borderColor: '#8a7a5a' }}
      >
        <p className="font-sans text-[10px] tracking-[0.15em] uppercase"
          style={{ color: '#8a7a5a' }}>
          Fig. 1 — {token.name} ({token.ticker})
        </p>
        <p className="font-sans text-[10px] tracking-[0.15em] uppercase"
          style={{ color: '#6a5a3a' }}>
          Saguinus imperator — Digital Specimen
        </p>
      </div>
    </div>
  );
}

function SpecimenLabel({ data }: { data: { label: string; value: string } }) {
  return (
    <div
      className="flex items-baseline gap-3 border-b py-2.5 text-sm"
      style={{ borderColor: 'rgba(138, 122, 90, 0.15)' }}
    >
      <span
        className="w-36 shrink-0 text-[10px] font-semibold tracking-[0.15em] uppercase"
        style={{ color: '#8a7a5a' }}
      >
        {data.label}
      </span>
      <span className="font-sans leading-snug" style={{ color: '#d4c8b0' }}>
        {data.value}
      </span>
    </div>
  );
}

function ExhibitSection({
  section,
  index,
}: {
  section: (typeof EXHIBIT_SECTIONS)[number];
  index: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-12 first:pt-0"
    >
      <div className="flex items-start gap-6">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center border text-xs font-semibold"
          style={{
            borderColor: '#3a2a18',
            color: '#8a7a5a',
            background: '#0f0a04',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-4">
            <h2
              className="font-serif text-2xl font-bold leading-tight sm:text-3xl"
              style={{ color: '#f2e8d5' }}
            >
              {section.title}
            </h2>
            <span
              className="shrink-0 font-sans text-[9px] tracking-[0.2em] uppercase"
              style={{ color: '#6a5a3a' }}
            >
              {section.period}
            </span>
          </div>
          <p
            className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: '#c4b89a' }}
          >
            {section.content}
          </p>
          <p
            className="mt-3 text-xs italic leading-relaxed"
            style={{ color: '#7a6a4a' }}
          >
            {section.footnote}
          </p>
        </div>
      </div>
    </motion.section>
  );
}

export function BernhardTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  return (
    <div
      className="relative min-h-screen overflow-hidden antialiased selection:bg-amber-700/30 selection:text-amber-100"
      style={{ background: '#080604' }}
    >
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: `url("${GRAIN}")` }}
      />

      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 15% 30%, rgba(74, 52, 24, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 70%, rgba(74, 52, 24, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(20, 14, 8, 0.5) 0%, transparent 60%)
          `,
        }}
      />

      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm"
        style={{
          borderColor: 'rgba(58, 42, 24, 0.3)',
          background: 'rgba(8, 6, 4, 0.85)',
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-6 w-6 items-center justify-center border text-[8px]"
              style={{ borderColor: '#3a2a18', color: '#8a7a5a' }}
            >
              B
            </div>
            <span
              className="text-[10px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: '#8a7a5a' }}
            >
              Imperial Museum of Digital Natural History
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`https://pump.fun/${token.ticker}`}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] tracking-[0.15em] uppercase transition hover:opacity-70"
              style={{ color: '#b8a88a' }}
            >
              View on Pump.fun
            </a>
            <span
              className="hidden border px-3 py-1 text-[9px] tracking-[0.2em] uppercase sm:inline-block"
              style={{
                borderColor: '#3a2a18',
                color: '#6a5a3a',
                background: '#0f0a04',
              }}
            >
              Exhibit {token.ticker}
            </span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-32">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <div className="sticky top-28">
              <SpecimenCard token={token} />
            </div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="mb-2 inline-block border px-3 py-1 text-[9px] tracking-[0.25em] uppercase"
                style={{
                  borderColor: '#3a2a18',
                  color: '#6a5a3a',
                  background: '#0f0a04',
                }}
              >
                Imperial Museum of Digital Natural History
              </div>

              <h1
                className="font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
                style={{ color: '#f2e8d5' }}
              >
                Bernhard
              </h1>
              <p
                className="mt-2 font-serif text-xl italic sm:text-2xl"
                style={{ color: '#b8a88a' }}
              >
                The Imperial Moustached Tamarin
              </p>
              <p
                className="mt-1 font-sans text-sm"
                style={{ color: '#6a5a3a' }}
              >
                Saguinus imperator — A Study in Digital Sovereignty
              </p>

              <div
                className="mt-2 mb-10 flex items-center gap-4 border-y py-3"
                style={{ borderColor: 'rgba(58, 42, 24, 0.3)' }}
              >
                <span
                  className="text-[9px] font-semibold tracking-[0.2em] uppercase"
                  style={{ color: '#8a7a5a' }}
                >
                  ${token.ticker}
                </span>
                <span
                  className="h-3 w-px"
                  style={{ background: '#3a2a18' }}
                />
                <span
                  className="font-mono text-[10px]"
                  style={{ color: '#6a5a3a' }}
                >
                  CA: {token.mint.slice(0, 8)}...{token.mint.slice(-4)}
                </span>
                {token.marketCap && (
                  <>
                    <span
                      className="h-3 w-px"
                      style={{ background: '#3a2a18' }}
                    />
                    <span
                      className="text-[9px] tracking-[0.15em] uppercase"
                      style={{ color: '#6a5a3a' }}
                    >
                      MC: ${(token.marketCap / 1000).toFixed(1)}K
                    </span>
                  </>
                )}
              </div>

              <div className="space-y-0">
                {SPECIMEN_DATA.map((d, i) => (
                  <SpecimenLabel key={i} data={d} />
                ))}
              </div>

              <div
                className="mt-12 border-t pt-2"
                style={{ borderColor: 'rgba(58, 42, 24, 0.3)' }}
              >
                <div
                  className="flex items-baseline gap-3 py-2.5 text-sm"
                  style={{ borderColor: 'rgba(138, 122, 90, 0.15)' }}
                >
                  <span
                    className="w-36 shrink-0 text-[10px] font-semibold tracking-[0.15em] uppercase"
                    style={{ color: '#8a7a5a' }}
                  >
                    Links
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Twitter / X', href: token.twitter },
                      { label: 'Telegram', href: token.telegram },
                      { label: 'Website', href: token.website },
                      { label: 'Pump.fun', href: `https://pump.fun/${token.ticker}` },
                    ]
                      .filter((l) => l.href)
                      .map((l, i) => (
                        <a
                          key={i}
                          href={l.href ?? '#'}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 border px-3 py-1 text-[10px] font-medium tracking-[0.1em] uppercase transition hover:opacity-70"
                          style={{
                            borderColor: '#3a2a18',
                            color: '#b8a88a',
                            background: '#0f0a04',
                          }}
                        >
                          {l.label}
                          <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <div
              className="my-16 h-px w-full"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(138, 122, 90, 0.2), transparent)',
              }}
            />

            <div
              className="mb-10 inline-block border px-4 py-1.5 text-[9px] tracking-[0.25em] uppercase"
              style={{
                borderColor: '#3a2a18',
                color: '#6a5a3a',
                background: '#0f0a04',
              }}
            >
              Exhibit Contents
            </div>

            {EXHIBIT_SECTIONS.map((section, i) => (
              <ExhibitSection key={section.id} section={section} index={i} />
            ))}

            <div
              className="my-16 h-px w-full"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(138, 122, 90, 0.2), transparent)',
              }}
            />

            <footer className="pt-4 pb-12 text-center">
              <div
                className="flex flex-col items-center gap-2 text-[9px] tracking-[0.2em] uppercase"
                style={{ color: '#5a4a2a' }}
              >
                <p className="font-serif text-base italic normal-case" style={{ color: '#7a6a4a' }}>
                  &ldquo;Even the smallest creature may wear a crown.&rdquo;
                </p>
                <p>
                  Preserved on the Solana blockchain &middot; {new Date().getFullYear()}
                </p>
                <p>
                  Imperial Museum of Digital Natural History &middot; Exhibit ${token.ticker}
                </p>
                <a
                  href={`https://pump.fun/${token.ticker}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 border px-4 py-2 text-[10px] font-medium tracking-[0.15em] uppercase transition hover:opacity-70"
                  style={{
                    borderColor: '#3a2a18',
                    color: '#b8a88a',
                    background: '#0f0a04',
                  }}
                >
                  Visit on Pump.fun
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
