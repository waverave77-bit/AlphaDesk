import type { Metadata } from 'next'
import { COPY, LANGS, LANG_LOCALES, type Lang } from '@/lib/landing-copy'

/** Title, description and hreflang links for a homepage in the given language. */
export function landingMetadata(lang: Lang): Metadata {
  const t = COPY[lang]
  const path = lang === 'en' ? '/' : `/${lang}`
  const languages = Object.fromEntries(LANGS.map((l) => [l, l === 'en' ? '/' : `/${l}`]))
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: path, languages: { ...languages, 'x-default': '/' } },
    openGraph: { type: 'website', siteName: 'Mr. Guy Invests', locale: LANG_LOCALES[lang], url: path, title: t.title, description: t.description },
  }
}
