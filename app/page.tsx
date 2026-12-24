import Landing from '@/components/Landing'
import { landingMetadata } from '@/lib/landing-metadata'

export const metadata = landingMetadata('en')

export default function LandingPage() {
  return <Landing lang="en" />
}
