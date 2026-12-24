import { notFound } from 'next/navigation'
import Landing from '@/components/Landing'
import { LANGS, type Lang } from '@/lib/landing-copy'
import { landingMetadata } from '@/lib/landing-metadata'

// Translated homepages: /es, /fr, /pt, /de. Anything else is a 404.
// (No `dynamicParams = false`: the root layout reads the session, so these render
// per request and Next 14 answers unknown paths with a 500 under that flag.)
function isTranslated(lang: string): lang is Lang {
  return lang !== 'en' && (LANGS as readonly string[]).includes(lang)
}

export function generateMetadata({ params }: { params: { lang: string } }) {
  return isTranslated(params.lang) ? landingMetadata(params.lang) : {}
}

export default function TranslatedLandingPage({ params }: { params: { lang: string } }) {
  if (!isTranslated(params.lang)) notFound()
  return <Landing lang={params.lang} />
}
