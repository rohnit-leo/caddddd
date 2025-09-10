import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { StatsSection } from "@/components/stats-section"
import { SoftwareSection } from "@/components/software-section"
import { CoursesPreview } from "@/components/courses-preview"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <SoftwareSection />
        <CoursesPreview />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
