'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { LANGS, LANG_NAMES, type Lang } from '@/lib/landing-copy'

/**
 * Site-wide language menu. The homepages (/es, /ar, …) are hand-translated;
 * every other page is translated in the browser by Google's website translator,
 * which is only loaded once someone picks a language other than English.
 * The choice lives in Google's own `googtrans` cookie.
 */

function readCookie(): Lang {
  const code = document.cookie.match(/(?:^|; )googtrans=\/en\/([a-z]{2})/)?.[1]
  return (LANGS as readonly string[]).includes(code ?? '') ? (code as Lang) : 'en'
}

function writeCookie(lang: Lang) {
  const value = lang === 'en' ? 'googtrans=; max-age=0' : `googtrans=/en/${lang}; max-age=31536000`
  // Google reads it host-wide or domain-wide depending on the page, so set both.
  const domain = location.hostname.replace(/^www\./, '')
  document.cookie = `${value}; path=/`
  if (domain.includes('.')) document.cookie = `${value}; path=/; domain=.${domain}`
}

/**
 * The translator swaps text nodes underneath React, which then throws when it
 * tries to remove or insert next to a node that moved. Ignore those cases.
 */
function guardDom() {
  const w = window as unknown as { __domGuard?: boolean }
  if (w.__domGuard) return
  w.__domGuard = true
  const remove = Node.prototype.removeChild
  const insert = Node.prototype.insertBefore
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    return child.parentNode === this ? (remove.call(this, child) as T) : child
  }
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    return insert.call(this, node, ref && ref.parentNode !== this ? null : ref) as T
  }
}

function loadTranslator() {
  if (document.getElementById('gt-script')) return
  guardDom()
  const host = document.createElement('div')
  host.id = 'gt-host'
  host.style.display = 'none'
  document.body.appendChild(host)
  const w = window as unknown as Record<string, any>
  w.gtInit = () => new w.google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'gt-host')
  const script = document.createElement('script')
  script.id = 'gt-script'
  script.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit'
  document.body.appendChild(script)
}

export default function LanguagePicker() {
  const pathname = usePathname()
  const [lang, setLang] = useState<Lang>('en')
  const pageLang = LANGS.find((l) => l !== 'en' && pathname === `/${l}`)

  useEffect(() => {
    // Landing on /ar etc. also sets the language for the rest of the site.
    if (pageLang) writeCookie(pageLang)
    const current = pageLang ?? readCookie()
    setLang(current)
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr'
    if (!pageLang && current !== 'en') loadTranslator()
  }, [pathname, pageLang])

  const choose = (next: Lang) => {
    writeCookie(next)
    // A full load gives the translator a clean page to work on.
    if (pageLang || pathname === '/') location.assign(next === 'en' ? '/' : `/${next}`)
    else location.reload()
  }

  return (
    <label translate="no" className="notranslate fixed left-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-40 flex items-center gap-1 rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-900 shadow-md">
      <span aria-hidden="true">🌐</span>
      <span className="sr-only">Language</span>
      <select value={lang} onChange={(e) => choose(e.target.value as Lang)} className="bg-white text-gray-900 outline-none">
        {LANGS.map((l) => (
          <option key={l} value={l}>{LANG_NAMES[l]}</option>
        ))}
      </select>
    </label>
  )
}
