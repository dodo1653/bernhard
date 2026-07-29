'use client';

import { useState } from 'react';

const CA = 'GRtQ5uL4865792LD3uEX8mSdpbXKbPY7VbTBV9Xupump';

const GRAIN =
  "data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={copy}
      className="border px-2 py-1 text-[10px] font-bold uppercase tracking-wider transition hover:opacity-70"
      style={{ borderColor: 'rgba(13, 148, 136, 0.3)', color: '#14b8a6' }}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function BernhardTemplate() {
  return (
    <div
      className="relative min-h-screen antialiased selection:bg-teal-500/30 selection:text-white"
      style={{ background: '#0a0a0a' }}
    >
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: `url("${GRAIN}")` }}
      />

      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm"
        style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(10,10,10,0.85)' }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
            >
              $BERNHARD
            </span>
          </div>
          <a
            href={`https://pump.fun/${CA}`}
            target="_blank"
            rel="noreferrer"
            className="border px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest transition hover:opacity-70"
            style={{ borderColor: 'rgba(255,255,255,0.15)', color: '#ffffff', borderRadius: '4px' }}
          >
            Pump.fun
          </a>
        </div>
      </nav>

      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-16 text-center"
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/theme.jpg"
            alt=""
            className="h-full w-full object-cover opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.85) 50%, rgba(10,10,10,1) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 40%, rgba(13,148,136,0.12) 0%, transparent 60%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <div className="mx-auto mb-8 w-full max-w-xs overflow-hidden border-2"
            style={{ borderColor: 'rgba(13,148,136,0.3)', borderRadius: '4px' }}
          >
            <img
              src="/bernard.png"
              alt="Bernhard"
              className="block w-full object-cover"
            />
          </div>

          <h1
            className="text-5xl font-black leading-none tracking-tight sm:text-6xl md:text-7xl"
            style={{
              color: '#ffffff',
              fontFamily: '"Space Mono", monospace',
              textShadow: '0 0 40px rgba(20,184,166,0.15)',
            }}
          >
            BERNHARD
          </h1>
          <p
            className="mt-3 text-base font-bold uppercase tracking-[0.3em] sm:text-lg"
            style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
          >
            The Imperial Moustached Tamarin
          </p>
          <p
            className="mt-1 text-xs uppercase tracking-[0.25em]"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            Saguinus imperator &middot; Solana
          </p>

          <div
            className="mx-auto mt-8 flex max-w-md items-center justify-between gap-3 border p-3"
            style={{
              borderColor: 'rgba(13,148,136,0.15)',
              backgroundColor: 'rgba(13,148,136,0.04)',
              borderRadius: '4px',
            }}
          >
            <span
              className="font-mono text-xs tracking-wide truncate"
              style={{ color: 'rgba(255,255,255,0.6)' }}
            >
              {CA.slice(0, 12)}...{CA.slice(-8)}
            </span>
            <CopyButton text={CA} />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://pump.fun/${CA}`}
              target="_blank"
              rel="noreferrer"
              className="border px-7 py-3 text-sm font-bold uppercase tracking-widest transition hover:opacity-80"
              style={{
                background: '#0d9488',
                borderColor: '#0d9488',
                color: '#000000',
                borderRadius: '4px',
              }}
            >
              Buy on Pump.fun
            </a>
            <a
              href="https://x.com/search?q=bernhard+tamarin"
              target="_blank"
              rel="noreferrer"
              className="border px-7 py-3 text-sm font-bold uppercase tracking-widest transition hover:opacity-70"
              style={{
                borderColor: 'rgba(255,255,255,0.15)',
                color: '#ffffff',
                borderRadius: '4px',
              }}
            >
              X / Twitter
            </a>
          </div>
        </div>
      </section>

      <section className="border-t py-24 md:py-32" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="mx-auto max-w-3xl px-6">
          <p
            className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em]"
            style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
          >
            // ABOUT
          </p>
          <h2
            className="text-2xl font-bold sm:text-3xl"
            style={{ color: '#ffffff', fontFamily: '"Space Mono", monospace' }}
          >
            Who is Bernhard?
          </h2>
          <div
            className="mt-6 max-w-xl space-y-4 text-sm leading-relaxed sm:text-base"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            <p>
              An Emperor Tamarin (<span className="italic" style={{ color: 'rgba(255,255,255,0.7)' }}>Saguinus imperator</span>) named Bernhard. 
              Known for his distinctive white moustache. Smol. Regal. Unforgettable.
            </p>
            <p>
              His image spread across X at an extraordinary pace — over 4 million views in days. 
              The internet crowned him the Imperial Moustached Tamarin.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {[
              { label: 'Species', value: 'Emperor Tamarin' },
              { label: 'Alias', value: 'Imperial Moustached Tamarin' },
              { label: 'First Seen', value: 'July 2026' },
              { label: 'Views on X', value: '4M+' },
            ].map((item) => (
              <div
                key={item.label}
                className="border p-5 transition hover:border-teal-500/30 hover:bg-teal-500/5"
                style={{
                  borderColor: 'rgba(255,255,255,0.08)',
                  backgroundColor: 'rgba(13,148,136,0.03)',
                  borderRadius: '4px',
                }}
              >
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
                >
                  {item.label}
                </p>
                <p
                  className="mt-1.5 font-semibold"
                  style={{ color: '#ffffff', fontFamily: '"Space Mono", monospace' }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t py-24 md:py-32" style={{ borderColor: 'rgba(255,255,255,0.06)', backgroundColor: '#0d0d0d' }}>
        <div className="mx-auto max-w-3xl px-6">
          <p
            className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em]"
            style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
          >
            // TOKEN
          </p>
          <h2
            className="text-2xl font-bold sm:text-3xl"
            style={{ color: '#ffffff', fontFamily: '"Space Mono", monospace' }}
          >
            $BERNHARD
          </h2>

          <div
            className="mt-8 border p-4 md:p-5"
            style={{
              borderColor: 'rgba(13,148,136,0.15)',
              backgroundColor: 'rgba(13,148,136,0.04)',
              borderRadius: '4px',
            }}
          >
            <p
              className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
            >
              Contract Address
            </p>
            <div className="flex items-center justify-between gap-3">
              <span
                className="break-all font-mono text-xs sm:text-sm"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                {CA}
              </span>
              <CopyButton text={CA} />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Network', value: 'Solana' },
              { label: 'Standard', value: 'SPL' },
              { label: 'Status', value: 'Live', accent: true },
              { label: 'Tax', value: '0 / 0' },
            ].map((item) => (
              <div
                key={item.label}
                className="border p-4"
                style={{
                  borderColor: 'rgba(255,255,255,0.08)',
                  borderRadius: '4px',
                }}
              >
                <p
                  className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
                >
                  {item.label}
                </p>
                <p
                  className="text-sm font-semibold"
                  style={{
                    color: item.accent ? '#14b8a6' : '#ffffff',
                    fontFamily: '"Space Mono", monospace',
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t py-24 md:py-32" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="mx-auto max-w-3xl px-6">
          <p
            className="mb-6 text-[11px] font-bold uppercase tracking-[0.25em]"
            style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
          >
            // COMMUNITY
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://pump.fun/${CA}`}
              target="_blank"
              rel="noreferrer"
              className="border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:opacity-70"
              style={{
                background: '#0d9488',
                borderColor: '#0d9488',
                color: '#000',
                borderRadius: '4px',
              }}
            >
              Pump.fun
            </a>
            <a
              href="https://x.com/search?q=bernhard+tamarin"
              target="_blank"
              rel="noreferrer"
              className="border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:opacity-70"
              style={{
                borderColor: 'rgba(255,255,255,0.15)',
                color: '#ffffff',
                borderRadius: '4px',
              }}
            >
              X / Twitter
            </a>
          </div>
        </div>
      </section>

      <footer
        className="border-t py-8"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: '#14b8a6', fontFamily: '"Space Mono", monospace' }}
            >
              $BERNHARD
            </p>
            <p
              className="text-[10px] uppercase tracking-[0.2em]"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              Solana &middot; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
