'use client'

import { ThreeDBackground } from '@/components/3d-background'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { MarketsSection } from '@/components/markets-section'
import { FeaturesSection } from '@/components/features-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-ai-purple-50/20 to-white">
      {/* 3D Animated Background */}
      <ThreeDBackground />
      
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Markets Section */}
      <MarketsSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}