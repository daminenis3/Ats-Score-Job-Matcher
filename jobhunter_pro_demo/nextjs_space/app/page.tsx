
import { Suspense } from 'react'
import { HeroSection } from '@/components/landing/hero-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { HowItWorksSection } from '@/components/landing/how-it-works-section'
import { TechStackSection } from '@/components/landing/tech-stack-section'
import { GitHubSection } from '@/components/landing/github-section'
import { Footer } from '@/components/landing/footer'
import { Header } from '@/components/layout/header'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16"> {/* Account for fixed header */}
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TechStackSection />
        <GitHubSection />
        <Footer />
      </div>
    </main>
  )
}
