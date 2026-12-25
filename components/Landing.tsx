import Link from 'next/link'
import { COPY, LANGS, LANG_NAMES, type Lang } from '@/lib/landing-copy'
import { TERMS, termToSlug } from '@/lib/glossary-terms'

// High-intent beginner terms people actually Google — surfaced from the homepage
// (our highest-authority page) so Google has strong internal links to crawl them.
const POPULAR_TERMS = ['Stock', 'ETF', 'Dividend', 'Bull Market', 'Bear Market', 'Index', 'IPO', 'Market Cap', 'Day Trading', 'Blue Chip Stock', 'REIT', 'Compound Interest']
  .map((name) => TERMS.find((t) => t.term === name))
  .filter((t): t is (typeof TERMS)[number] => Boolean(t))

// ── Mr. Guy pixel head — SVG version (works in server components) ─────────────
const N = null
const HEAD_PIXELS: Array<Array<string | null>> = [
  [N,N,'#2b1604','#2b1604','#2b1604','#2b1604','#2b1604','#2b1604','#2b1604','#2b1604','#2b1604',N],
  [N,'#2b1604','#5c2e0a','#5c2e0a','#5c2e0a','#5c2e0a','#5c2e0a','#5c2e0a','#5c2e0a','#5c2e0a','#2b1604','#2b1604'],
  ['#2b1604','#5c2e0a','#8b4c1a','#8b4c1a','#8b4c1a','#8b4c1a','#8b4c1a','#8b4c1a','#8b4c1a','#5c2e0a','#5c2e0a','#2b1604'],
  ['#2b1604','#5c2e0a','#5c2e0a','#8b4c1a','#8b4c1a','#8b4c1a','#8b4c1a','#8b4c1a','#5c2e0a','#5c2e0a','#5c2e0a','#2b1604'],
  ['#2b1604','#5c2e0a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#5c2e0a','#2b1604'],
  ['#2b1604','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#2b1604'],
  ['#2b1604','#111118','#111118','#1e3a8a','#1e3a8a','#f5c49a','#f5c49a','#1e3a8a','#1e3a8a','#111118','#111118','#2b1604'],
  ['#2b1604','#111118','#111118','#1e3a8a','#1e3a8a','#111118','#111118','#1e3a8a','#1e3a8a','#111118','#111118','#2b1604'],
  ['#2b1604','#111118','#111118','#111118','#111118','#f5c49a','#f5c49a','#111118','#111118','#111118','#111118','#2b1604'],
  ['#2b1604','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#2b1604'],
  [N,'#f5c49a','#f5c49a','#f5c49a','#c47a50','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a',N],
  [N,'#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a','#f5c49a',N,N],
  [N,N,'#f5c49a','#f0f0f0','#f0f0f0','#c01010','#c01010','#f0f0f0','#f0f0f0','#f5c49a',N,N],
  ['#f0f0f0','#f0f0f0','#f0f0f0','#f0f0f0','#c01010','#c01010','#7a0000','#7a0000','#f0f0f0','#f0f0f0','#f0f0f0','#222236'],
]

function MrGuyLogoSvg({ px = 3 }: { px?: number }) {
  return (
    <svg width={12 * px} height={14 * px} style={{ imageRendering: 'pixelated', display: 'block', flexShrink: 0 }} shapeRendering="crispEdges">
      {HEAD_PIXELS.flatMap((row, r) =>
        row.map((color, c) =>
          color ? <rect key={`${r}-${c}`} x={c * px} y={r * px} width={px + 0.5} height={px + 0.5} fill={color} /> : null
        )
      )}
    </svg>
  )
}

// ── Brand primitives (blue-arcade: thick ink border + hard "sticker" shadow) ──
const sticker = 'border-[3px] border-[#16130a] shadow-[5px_5px_0_#16130a]'
const stickerHover = 'transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#16130a]'

function Btn({ href, children, variant = 'blue', size = 'md' }: { href: string; children: React.ReactNode; variant?: 'blue' | 'white' | 'yellow'; size?: 'md' | 'lg' }) {
  const v = { blue: 'bg-[#2563eb] text-[#fff]', white: 'bg-[#fff] text-[#16130a]', yellow: 'bg-[#ffd23f] text-[#16130a]' }[variant]
  const s = size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-5 py-2.5 text-sm'
  return (
    <Link href={href} className={`inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-tight ${v} ${s} ${sticker} ${stickerHover}`}>
      {children}
    </Link>
  )
}

// Colored code-tile that stands in for an icon (no lucide, no emoji)
function Tile({ code, color }: { code: string; color: string }) {
  return (
    <span className="grid place-items-center h-12 w-12 border-[3px] border-[#16130a] font-mono font-bold text-sm text-[#16130a] shrink-0" style={{ background: color }}>
      {code}
    </span>
  )
}

// Icon tile + colour per feature; the words come from lib/landing-copy.ts.
const FEATURE_TILES = [
  { code: 'XP',  color: '#ffd23f' },
  { code: '100K',color: '#3ef08f' },
  { code: 'AI',  color: '#ff7a59' },
  { code: 'A-Z', color: '#2f9bff' },
  { code: 'P/E', color: '#c084fc' },
  { code: 'S&P', color: '#f472b6' },
]

export default function Landing({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  return (
    <div lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} translate={lang === 'en' ? undefined : 'no'} className={`${lang === 'en' ? '' : 'notranslate '}min-h-screen bg-[#fdf3d7] text-[#16130a]`}>

      {/* Language switcher */}
      <div className="flex flex-wrap justify-end gap-x-3 px-6 pt-3 max-w-6xl mx-auto font-mono text-xs">
        {LANGS.map((l) => (
          <Link key={l} href={l === 'en' ? '/' : `/${l}`} hrefLang={l} className={l === lang ? 'font-bold underline underline-offset-4' : 'opacity-60 hover:opacity-100'}>
            {LANG_NAMES[l]}
          </Link>
        ))}
      </div>

      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <span className={`bg-[#fff] p-1 ${sticker}`}><MrGuyLogoSvg px={2} /></span>
          <span className="font-mono font-bold text-base uppercase tracking-tight">Mr. Guy Invests</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="font-mono font-bold text-sm uppercase hover:opacity-70">{t.signIn}</Link>
          <Btn href="/register">{t.start}</Btn>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-12 pb-16 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-center">
          <div>
            <h1 className="font-display uppercase leading-[0.98] text-5xl sm:text-6xl">
              {t.heroA}{' '}
              <span className={`inline-block bg-[#ffd23f] px-2 ${sticker}`}>{t.heroB}</span>
            </h1>
            <p className="font-mono text-[15px] leading-relaxed mt-7 mb-8 max-w-md font-bold">
              {t.heroSub}
            </p>
            <div className="flex flex-wrap gap-4">
              <Btn href="/register" size="lg">{t.startFree}</Btn>
              <Btn href="/dashboard" variant="white" size="lg">{t.lookAround}</Btn>
            </div>
            <p className="font-mono text-xs mt-5 opacity-70">{t.noAccount}{t.note && ` ${t.note}`}</p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-[#fff] border-[4px] border-[#16130a] shadow-[10px_10px_0_#16130a] p-7">
              <MrGuyLogoSvg px={11} />
              <p className="font-mono font-bold text-center text-sm uppercase mt-4">Mr. Guy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#2563eb] text-[#fff] border-y-[3px] border-[#16130a]">
        <div className="px-6 py-16 max-w-6xl mx-auto">
          <h2 className="font-display uppercase text-3xl sm:text-4xl mb-3">{t.featuresTitle}</h2>
          <p className="font-mono text-sm mb-10 max-w-xl">{t.featuresSub}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURE_TILES.map((tile, i) => {
              const f = { ...tile, ...t.features[i] }
              return (
              <div key={f.title} className={`bg-[#fff] text-[#16130a] p-5 ${sticker} ${stickerHover}`}>
                <div className="flex items-start justify-between mb-4">
                  <Tile code={f.code} color={f.color} />
                  {f.badge && <span className="font-mono font-bold text-[10px] uppercase bg-[#ffd23f] border-[2px] border-[#16130a] px-2 py-0.5">{f.badge}</span>}
                </div>
                <h3 className="font-display uppercase text-lg mb-1.5">{f.title}</h3>
                <p className="font-mono text-[12.5px] leading-relaxed font-bold">{f.desc}</p>
              </div>
              )
            })}
          </div>
          <p className="font-mono text-[11px] mt-8 opacity-80 max-w-2xl">{t.disclaimer}</p>
        </div>
      </section>

      {/* $100K Challenge banner */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <div className={`bg-[#ffd23f] p-8 flex flex-col md:flex-row items-center gap-7 text-center md:text-left ${sticker}`}>
          <span className={`bg-[#fff] p-3 shrink-0 ${sticker}`}><MrGuyLogoSvg px={5} /></span>
          <div className="flex-1">
            <p className="font-mono font-bold text-xs uppercase tracking-widest mb-1">{t.challengeTag}</p>
            <h3 className="font-display uppercase text-2xl sm:text-3xl mb-2">{t.challengeTitle}</h3>
            <p className="font-mono text-[13px] font-bold leading-relaxed max-w-xl">
              {t.challengeDesc}
            </p>
          </div>
          <Btn href="/register" size="lg">{t.challengeBtn}</Btn>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <h2 className="font-display uppercase text-3xl sm:text-4xl text-center mb-3">{t.faqTitle}</h2>
        <p className="font-mono text-sm text-center mb-10">{t.faqSub}</p>
        <div className="space-y-4">
          {t.faq.map(({ q, a }) => (
            <details key={q} className={`bg-[#fff] group ${sticker}`}>
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none select-none">
                <span className="font-mono font-bold text-sm sm:text-base">{q}</span>
                <svg className="h-4 w-4 shrink-0 ml-3 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-5 -mt-1">
                <p className="text-sm leading-relaxed">{a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <h2 className="font-display uppercase text-3xl sm:text-4xl text-center mb-3">{t.pricingTitle}</h2>
        <p className="font-mono text-sm text-center mb-10">{t.pricingSub}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Free */}
          <div className={`bg-[#fff] p-7 ${sticker}`}>
            <p className="font-mono font-bold text-sm uppercase tracking-wider mb-2">{t.free}</p>
            <div className="flex items-end gap-1 mb-1"><span className="font-display text-4xl">$0</span><span className="font-mono text-sm mb-1 opacity-60">{t.perMonth}</span></div>
            <p className="font-mono text-xs opacity-60 mb-6">{t.noCard}</p>
            <ul className="space-y-2.5 mb-7">
              {t.freeList.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm"><span className="h-3 w-3 bg-[#2563eb] border-[2px] border-[#16130a] shrink-0" />{f}</li>
              ))}
            </ul>
            <Btn href="/register" variant="white">{t.startForFree}</Btn>
          </div>
          {/* Pro */}
          <div className={`bg-[#2563eb] text-[#fff] p-7 relative ${sticker}`}>
            <span className="absolute -top-3 right-5 font-mono font-bold text-[10px] uppercase bg-[#ffd23f] text-[#16130a] border-[3px] border-[#16130a] px-2 py-0.5">{t.mostPopular}</span>
            <p className="font-mono font-bold text-sm uppercase tracking-wider mb-2">{t.pro}</p>
            <div className="flex items-end gap-1 mb-1"><span className="font-display text-4xl">$4.99</span><span className="font-mono text-sm mb-1 opacity-80">{t.perMonth}</span></div>
            <p className="font-mono text-xs opacity-80 mb-6">{t.cancelAnytime}</p>
            <ul className="space-y-2.5 mb-7">
              {t.proList.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm"><span className="h-3 w-3 bg-[#ffd23f] border-[2px] border-[#16130a] shrink-0" />{f}</li>
              ))}
            </ul>
            <Btn href="/register" variant="yellow">{t.unlockPro}</Btn>
          </div>
        </div>
      </section>

      {/* Popular dictionary terms — internal links to the glossary */}
      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <h2 className="font-display uppercase text-3xl sm:text-4xl text-center mb-3">{t.termsTitle}</h2>
        <p className="font-mono text-sm text-center mb-8">{t.termsSub}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {POPULAR_TERMS.map((term) => (
            <Link key={term.term} href={`/glossary/${termToSlug(term.term)}`} className={`bg-[#fff] font-mono font-bold text-sm px-4 py-2.5 ${sticker} ${stickerHover}`}>
              {term.term}
            </Link>
          ))}
        </div>
        <div className="text-center mt-7">
          <Btn href="/glossary" variant="white">{t.browseDict}</Btn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20 max-w-2xl mx-auto text-center">
        <h2 className="font-display uppercase text-3xl sm:text-4xl mb-4">{t.finalTitle}</h2>
        <p className="font-mono text-sm mb-8">{t.finalSub}</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Btn href="/register" size="lg">{t.startFree}</Btn>
          <Btn href="/dashboard" variant="white" size="lg">{t.lookAround}</Btn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-[3px] border-[#16130a] px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <MrGuyLogoSvg px={2} />
            <span className="font-mono font-bold text-sm uppercase">Mr. Guy Invests</span>
          </div>
          <p className="font-mono text-[11px] opacity-70 max-w-md text-center">{t.disclaimer}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center font-mono text-xs uppercase">
            <Link href="/glossary" className="hover:opacity-70">{t.nav.dictionary}</Link>
            <Link href="/guides" className="hover:opacity-70">{t.nav.guides}</Link>
            <Link href="/learn" className="hover:opacity-70">{t.nav.learn}</Link>
            <Link href="/trading-simulator" className="hover:opacity-70">{t.nav.challenge}</Link>
            <Link href="/markets" className="hover:opacity-70">{t.nav.markets}</Link>
            <Link href="/privacy" className="hover:opacity-70">{t.nav.privacy}</Link>
            <Link href="/terms" className="hover:opacity-70">{t.nav.terms}</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
