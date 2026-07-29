'use client';

import { motion } from 'framer-motion';
import { TokenData, SiteConfig } from '@/lib/types';
import { useMemo } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const CHAPTERS = [
  {
    title: 'The Dawn of the Meme Economy',
    period: 'circa 2021–2024',
    content:
      'Scholars mark the genesis of the Meme Economy with the rise of Dogecoin — a token born of jest that would reshape global finance. What began as internet satire soon revealed a profound truth: in the digital age, collective belief is the most potent form of value.',
    artifact: 'DOGE',
    artifactLabel: 'First Specimen',
  },
  {
    title: 'The Great Equalizer',
    period: 'January 2024',
    content:
      'Pump.fun emerged as the singular force that democratized token creation. For the first time in human history, any individual could instantiate a tradable asset with a few keystrokes. The barriers that had protected traditional finance for centuries crumbled overnight.',
    artifact: 'PUMP',
    artifactLabel: 'The Enabler',
  },
  {
    title: 'The Bonding Curve',
    period: 'Mathematical Innovation',
    content:
      'A discovery rivaling the calculus of Newton: the bonding curve. This elegant mechanism automated price discovery, removing the need for liquidity negotiations. Tokens would rise or fall on pure supply dynamics — a perfect, frictionless market.',
    artifact: '∫',
    artifactLabel: 'The Curve',
  },
  {
    title: 'The Graduation',
    period: 'The $69k Threshold',
    content:
      'Only the worthy ascend. Fewer than 2% of tokens survive the crucible of the bonding curve to graduate to PumpSwap. Those that do enter the pantheon of traded assets, their liquidity locked forever. A Darwinian filter for financial specimens.',
    artifact: '✦',
    artifactLabel: 'Ascension',
  },
  {
    title: 'The Golden Age',
    period: '2024–2025',
    content:
      'Peak financial evolution. Over 11 million tokens created. $800M in revenue. A $1.3B ICO that sold out in 12 minutes. The world watched as memes transcended art, politics, and culture to become the dominant asset class of the new millennium.',
    artifact: '👑',
    artifactLabel: 'The Peak',
  },
];

const GRAIN = "data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E";

const STAIN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3CradialGradient id='s'%3E%3Cstop offset='0' stop-color='%23b8860b' stop-opacity='0.15'/%3E%3Cstop offset='1' stop-color='%23b8860b' stop-opacity='0'/%3E%3C/radialGradient%3E%3Crect width='200' height='200' fill='url(%23s)'/%3E%3C/svg%3E";

export function ChronicleTemplate({ token, config }: { token: TokenData; config: SiteConfig }) {
  const { theme } = config;
  const chapters = useMemo(() => CHAPTERS, []);

  return (
    <div className="relative min-h-screen overflow-hidden antialiased selection:bg-amber-700/40 selection:text-amber-100">
      <div
        className="fixed inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, #2a1f0e 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, #2a1f0e 0%, transparent 50%),
            linear-gradient(180deg, #1a1208 0%, #0f0a04 50%, #1a1208 100%)
          `,
        }}
      />
      <div className="pointer-events-none fixed inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: `url("${GRAIN}")` }} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-32 sm:px-8">
        <section className="flex min-h-screen flex-col items-center justify-center py-20 text-center">
          <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center gap-8">
            <motion.div variants={fadeUp} className="relative">
              <div
                className="absolute -inset-8 rounded-full opacity-30 blur-3xl"
                style={{ background: `radial-gradient(circle, ${theme.primary}44, transparent)` }}
              />
              <div className="relative flex flex-col items-center">
                <div className="mb-4 text-[10px] font-semibold tracking-[0.4em] uppercase" style={{ color: theme.primary }}>
                  The National Museum of Financial Evolution
                </div>
                <div
                  className="relative h-32 w-32 overflow-hidden rounded-full ring-2 sm:h-40 sm:w-40"
                  style={{
                    boxShadow: `0 0 0 1px ${theme.primary}44, 0 0 40px ${theme.primary}22`,
                  }}
                >
                  <div className="absolute inset-0 rounded-full" style={{ background: `linear-gradient(135deg, ${theme.primary}22, transparent)` }} />
                  <img
                    src={token.image ?? `https://pump.fun/${token.mint}.png`}
                    alt={token.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase" style={{ color: theme.primary }}>
                <span className="h-px w-8" style={{ background: theme.primary }} />
                Volume {new Date().getFullYear()} Edition
                <span className="h-px w-8" style={{ background: theme.primary }} />
              </div>
              <h1
                className="font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl"
                style={{
                  color: '#f2e8d5',
                  textShadow: `0 2px 4px rgba(0,0,0,0.5)`,
                }}
              >
                The Great<br />Meme Era
              </h1>
              <p className="font-serif text-lg italic leading-relaxed sm:text-xl" style={{ color: '#c4a97d' }}>
                A Study of the Peak of Financial Evolution
              </p>
              <div className="mt-2 flex items-center gap-3 text-xs" style={{ color: '#8a7a5a' }}>
                <span>By the Future Historical Society</span>
                <span className="h-3 w-px" style={{ background: '#8a7a5a' }} />
                <span className="font-mono">Vol. {token.ticker}</span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="relative mx-auto mt-6 max-w-2xl rounded-sm border p-8 text-center backdrop-blur-sm"
              style={{
                borderColor: `${theme.primary}33`,
                background: `linear-gradient(135deg, ${theme.primary}08, transparent)`,
              }}
            >
              <div
                className="pointer-events-none absolute -inset-px rounded-sm opacity-20"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}44, transparent, ${theme.primary}22)`,
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'exclude',
                  WebkitMaskComposite: 'xor',
                  padding: '1px',
                }}
              />
              <svg className="mx-auto mb-4 h-6 w-6" style={{ color: theme.primary }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <blockquote className="font-serif text-lg italic leading-relaxed sm:text-xl" style={{ color: '#e8dcc8' }}>
                &ldquo;I simply cannot think of a scenario in which our memes aren&apos;t studied in the history books as the peak of financial evolution.&rdquo;
              </blockquote>
              <p className="mt-3 text-xs tracking-widest uppercase" style={{ color: theme.primary }}>
                — Pump.fun, The Founding Prophecy
              </p>
              <svg className="mx-auto mt-4 h-6 w-6 rotate-180" style={{ color: theme.primary }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </motion.div>
          </motion.div>
        </section>

        <div className="mx-auto mb-16 h-px max-w-lg" style={{ background: `linear-gradient(90deg, transparent, ${theme.primary}44, transparent)` }} />

        <div className="mx-auto mb-16 max-w-xl text-center">
          <div
            className="mb-4 inline-block rounded-full px-4 py-1 text-[10px] font-semibold tracking-[0.3em] uppercase"
            style={{
              color: theme.primary,
              border: `1px solid ${theme.primary}33`,
            }}
          >
            Table of Contents
          </div>
          <div className="flex flex-col gap-1 text-sm" style={{ color: '#8a7a5a' }}>
            {chapters.map((ch, i) => (
              <a
                key={i}
                href={`#chapter-${i + 1}`}
                className="flex items-center justify-between gap-4 border-b py-2 font-serif italic transition hover:opacity-80"
                style={{ borderColor: `${theme.primary}15` }}
              >
                <span>
                  <span style={{ color: theme.primary }}>{String(i + 1).padStart(2, '0')}.</span> {ch.title}
                </span>
                <span className="text-xs not-italic" style={{ color: '#6a5a3a' }}>{ch.period}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Chapter I - Token Info */}
        <section id="chapter-1" className="py-16">
          <ChapterPage
            number={1}
            chapter={chapters[0]}
            theme={theme}
            token={token}
            config={config}
          />
        </section>

        {config.sections.about && (
          <section id="chapter-2" className="py-16">
            <ChapterPage
              number={2}
              chapter={chapters[1]}
              theme={theme}
              token={token}
              config={config}
            />
          </section>
        )}

        {config.sections.tokenomics && (
          <section id="chapter-3" className="py-16">
            <ChapterPage
              number={3}
              chapter={chapters[2]}
              theme={theme}
              token={token}
              config={config}
            />
          </section>
        )}

        <section id="chapter-4" className="py-16">
          <ChapterPage
            number={4}
            chapter={chapters[3]}
            theme={theme}
            token={token}
            config={config}
          >
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Tokens Created', value: '11.9M+' },
                { label: 'Graduation Rate', value: '<2%' },
                { label: 'Revenue Generated', value: '$800M+' },
                { label: 'Graduation Cap', value: '$69k' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-sm border p-4 text-center backdrop-blur-sm"
                  style={{
                    borderColor: `${theme.primary}22`,
                    background: `${theme.primary}08`,
                  }}
                >
                  <div className="font-serif text-2xl font-bold" style={{ color: '#f2e8d5' }}>{s.value}</div>
                  <div className="mt-1 text-[10px] tracking-widest uppercase" style={{ color: '#8a7a5a' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </ChapterPage>
        </section>

        <section id="chapter-5" className="py-16">
          <ChapterPage
            number={5}
            chapter={chapters[4]}
            theme={theme}
            token={token}
            config={config}
          >
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[token.twitter, token.telegram, token.website].filter(Boolean).map((link, i) => (
                <a
                  key={i}
                  href={link ?? '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase transition hover:scale-[1.02]"
                  style={{
                    borderColor: `${theme.primary}44`,
                    color: theme.primary,
                    background: `${theme.primary}08`,
                  }}
                >
                  {['Twitter / X', 'Telegram', 'Website'][i]}
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ))}
            </div>
          </ChapterPage>
        </section>

        {/* Closing page */}
        <section className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="h-px w-20" style={{ background: `linear-gradient(90deg, transparent, ${theme.primary})` }} />
            <p className="font-serif text-2xl italic sm:text-3xl" style={{ color: '#c4a97d' }}>
              &ldquo;The blockchain remembers what history forgets.&rdquo;
            </p>
            <div className="flex items-center gap-3 text-xs" style={{ color: '#6a5a3a' }}>
              <span className="font-mono">{token.mint.slice(0, 8)}...{token.mint.slice(-4)}</span>
              <span className="h-3 w-px" style={{ background: '#6a5a3a' }} />
              <span>Preserved on Solana</span>
              <span className="h-3 w-px" style={{ background: '#6a5a3a' }} />
              <span>${token.ticker}</span>
            </div>
            <div className="h-px w-20" style={{ background: `linear-gradient(90deg, ${theme.primary}, transparent)` }} />
          </motion.div>
        </section>

        <footer className="border-t pt-12 text-center" style={{ borderColor: '#1a1208' }}>
          <div className="flex flex-col items-center gap-3 text-[10px] tracking-[0.2em] uppercase" style={{ color: '#5a4a2a' }}>
            <a
              href={`https://pump.fun/${token.ticker}`}
              target="_blank"
              rel="noreferrer"
              className="transition hover:opacity-80"
              style={{ color: theme.primary }}
            >
              View on Pump.fun →
            </a>
            <span>Minted for posterity • {new Date().getFullYear()}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ChapterPage({
  number,
  chapter,
  theme,
  token,
  config,
  children,
}: {
  number: number;
  chapter: (typeof CHAPTERS)[number];
  theme: SiteConfig['theme'];
  token: TokenData;
  config: SiteConfig;
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto max-w-4xl"
    >
      <div
        className="relative overflow-hidden rounded-sm border p-8 backdrop-blur-sm sm:p-12 lg:p-16"
        style={{
          borderColor: `${theme.primary}22`,
          background: `linear-gradient(180deg, ${theme.primary}06 0%, transparent 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full opacity-10 blur-3xl"
          style={{ background: theme.primary }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full opacity-10 blur-3xl"
          style={{ background: theme.secondary ?? theme.primary }}
        />

        <div className="relative">
          {/* Chapter header */}
          <div className="mb-8 flex items-center gap-4">
            <div
              className="flex h-12 w-12 items-center justify-center font-serif text-lg font-bold"
              style={{
                color: theme.primary,
                border: `1px solid ${theme.primary}44`,
              }}
            >
              {String(number).padStart(2, '0')}
            </div>
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase" style={{ color: '#8a7a5a' }}>
                Chapter {number}
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: '#5a4a2a' }}>
                {chapter.period}
              </div>
            </div>
          </div>

          {/* Title */}
          <h2
            className="font-serif text-3xl font-bold leading-tight sm:text-4xl"
            style={{ color: '#f2e8d5' }}
          >
            {chapter.title}
          </h2>

          {/* Artifact */}
          <div
            className="my-6 inline-flex items-center gap-3 rounded-sm border px-4 py-2"
            style={{
              borderColor: `${theme.primary}33`,
              background: `${theme.primary}06`,
            }}
          >
            <span className="text-xl">{chapter.artifact}</span>
            <span className="text-[10px] tracking-widest uppercase" style={{ color: '#8a7a5a' }}>
              {chapter.artifactLabel}
            </span>
          </div>

          {/* Body text */}
          <p className="font-serif text-base leading-relaxed sm:text-lg" style={{ color: '#d4c8b0' }}>
            {chapter.content}
          </p>

          {/* Token-specific insert for chapter 1 */}
          {number === 1 && (
            <div
              className="mt-8 border-l-2 pl-6"
              style={{ borderColor: theme.primary }}
            >
              <p className="font-serif text-sm italic leading-relaxed" style={{ color: '#b8a88a' }}>
                &ldquo;{token.description ?? `${token.name} ($${token.ticker}) stands as a testament to this new era — a digital artifact born of the Great Meme Renaissance.`}&rdquo;
              </p>
              <div className="mt-3 flex flex-wrap gap-6 text-xs">
                {token.marketCap && (
                  <div>
                    <span className="tracking-widest uppercase" style={{ color: '#6a5a3a' }}>Market Cap</span>
                    <p className="mt-0.5 font-mono" style={{ color: '#f2e8d5' }}>${token.marketCap.toLocaleString()}</p>
                  </div>
                )}
                {token.holders && (
                  <div>
                    <span className="tracking-widest uppercase" style={{ color: '#6a5a3a' }}>Holders</span>
                    <p className="mt-0.5 font-mono" style={{ color: '#f2e8d5' }}>{token.holders.toLocaleString()}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {children}
        </div>
      </div>
    </motion.div>
  );
}
