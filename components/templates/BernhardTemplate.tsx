'use client';

export function BernhardTemplate() {
  const CA = 'GRtQ5uL4865792LD3uEX8mSdpbXKbPY7VbTBV9Xupump';

  return (
    <div className="relative min-h-screen antialiased selection:bg-[#ff6b4a]/30 selection:text-[#f0ebe3]"
      style={{ background: '#0a0a0c' }}
    >
      <div className="mx-auto max-w-6xl px-5">

        <nav className="flex items-center justify-between border-b-2 py-4"
          style={{ borderColor: '#1e1e22' }}
        >
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center border-2 text-[10px] font-bold uppercase"
              style={{ borderColor: '#ff6b4a', color: '#ff6b4a' }}
            >
              B
            </span>
            <span className="text-xs font-bold uppercase tracking-widest"
              style={{ color: '#6b6b73' }}
            >
              $BERNHARD
            </span>
          </div>
          <a href={`https://pump.fun/${CA}`} target="_blank" rel="noreferrer"
            className="border-2 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition hover:opacity-80"
            style={{ borderColor: '#ff6b4a', color: '#ff6b4a' }}
          >
            Pump.fun
          </a>
        </nav>

        <section className="flex min-h-[90vh] flex-col items-center justify-center py-16 text-center">
          <div className="w-full max-w-md">
            <div className="border-2 p-2"
              style={{ borderColor: '#ff6b4a' }}
            >
              <div className="overflow-hidden border-2"
                style={{ borderColor: '#1e1e22' }}
              >
                <img
                  src="/bernard.png"
                  alt="Bernhard"
                  className="block w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3">
            <h1 className="text-6xl font-black leading-none tracking-tighter sm:text-7xl md:text-8xl"
              style={{ color: '#f0ebe3' }}
            >
              BERNHARD
            </h1>
            <p className="text-base font-bold uppercase tracking-[0.25em]"
              style={{ color: '#ff6b4a' }}
            >
              The Imperial Moustached Tamarin
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="border-2 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider"
              style={{ borderColor: '#1e1e22', color: '#6b6b73' }}
            >
              CA: {CA.slice(0, 6)}...{CA.slice(-4)}
            </span>
            <span className="border-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wider"
              style={{ borderColor: '#1e1e22', color: '#f0ebe3' }}
            >
              Saguinus imperator
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`https://pump.fun/${CA}`} target="_blank" rel="noreferrer"
              className="border-2 px-6 py-3 text-sm font-bold uppercase tracking-wider transition hover:opacity-80"
              style={{ borderColor: '#ff6b4a', background: '#ff6b4a', color: '#0a0a0c' }}
            >
              Buy on Pump.fun
            </a>
            <a href="https://x.com/search?q=bernhard+tamarin" target="_blank" rel="noreferrer"
              className="border-2 px-6 py-3 text-sm font-bold uppercase tracking-wider transition hover:opacity-80"
              style={{ borderColor: '#1e1e22', color: '#f0ebe3' }}
            >
              X / Twitter
            </a>
          </div>
        </section>

        <section className="border-t-2 py-20"
          style={{ borderColor: '#1e1e22' }}
        >
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl"
              style={{ color: '#f0ebe3' }}
            >
              Who is Bernhard?
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed"
              style={{ color: '#8b8b93' }}
            >
              <p>
                An Emperor Tamarin (<span className="italic" style={{ color: '#f0ebe3' }}>Saguinus imperator</span>) from the zoo, named Bernhard. Distinguished by his white moustache. Smol. Regal. Unforgettable.
              </p>
              <p>
                His image spread across X at an extraordinary pace — over 4 million views in days. The internet crowned him.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="border-2 p-5"
                style={{ borderColor: '#1e1e22' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#6b6b73' }}
                >
                  Species
                </p>
                <p className="mt-1 text-base font-bold"
                  style={{ color: '#f0ebe3' }}
                >
                  Emperor Tamarin
                </p>
              </div>
              <div className="border-2 p-5"
                style={{ borderColor: '#1e1e22' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#6b6b73' }}
                >
                  Alias
                </p>
                <p className="mt-1 text-base font-bold"
                  style={{ color: '#f0ebe3' }}
                >
                  Imperial Moustached Tamarin
                </p>
              </div>
              <div className="border-2 p-5"
                style={{ borderColor: '#1e1e22' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#6b6b73' }}
                >
                  First Seen
                </p>
                <p className="mt-1 text-base font-bold"
                  style={{ color: '#f0ebe3' }}
                >
                  July 2026
                </p>
              </div>
              <div className="border-2 p-5"
                style={{ borderColor: '#1e1e22' }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#6b6b73' }}
                >
                  Views on X
                </p>
                <p className="mt-1 text-base font-bold"
                  style={{ color: '#f0ebe3' }}
                >
                  4M+
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t-2 py-20"
          style={{ borderColor: '#1e1e22' }}
        >
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl"
              style={{ color: '#f0ebe3' }}
            >
              Links
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`https://pump.fun/${CA}`} target="_blank" rel="noreferrer"
                className="border-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition hover:opacity-80"
                style={{ borderColor: '#1e1e22', color: '#f0ebe3' }}
              >
                Pump.fun
              </a>
              <a href="https://x.com/search?q=bernhard+tamarin" target="_blank" rel="noreferrer"
                className="border-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition hover:opacity-80"
                style={{ borderColor: '#1e1e22', color: '#f0ebe3' }}
              >
                X / Twitter
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t-2 py-8 text-center"
          style={{ borderColor: '#1e1e22' }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.25em]"
            style={{ color: '#6b6b73' }}
          >
            Solana &middot; {new Date().getFullYear()} &middot; ${CA.slice(0, 4)}...{CA.slice(-4)}
          </p>
        </footer>
      </div>
    </div>
  );
}
