import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Award, BookOpen } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background to-muted py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">About CADD Crafter</h1>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
                We CADD Crafter provide all the program courses related to engineering, architecture and interior
                designing. We believe in providing practical and theoretical knowledge. We provide the best software
                training & interior design programs. The trainers are professional experts in their designated fields.
                Our mission is to provide the students as well as the professionals in depth knowledge of the program
                for the better future.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Why Choose CADD Crafter?</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center p-6">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <Users className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Expert Trainers</h3>
                  <p className="text-muted-foreground text-pretty">
                    Learn from professional experts with years of industry experience in their designated fields.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <BookOpen className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Practical Learning</h3>
                  <p className="text-muted-foreground text-pretty">
                    We combine practical and theoretical knowledge to provide comprehensive training programs.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <Award className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Industry Standards</h3>
                  <p className="text-muted-foreground text-pretty">
                    Our courses are designed to meet current industry standards and market demands.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">
                    <Target className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Career Focus</h3>
                  <p className="text-muted-foreground text-pretty">
                    We provide in-depth knowledge to help students and professionals build a better future.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
                  Our Mission & Vision
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-accent">Mission</h3>
                    <p className="text-muted-foreground text-pretty">
                      To provide students and professionals with comprehensive, practical training in engineering,
                      architecture, and interior design software, empowering them with the skills needed for successful
                      careers in their respective fields.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-accent">Vision</h3>
                    <p className="text-muted-foreground text-pretty">
                      To be the leading training institute that bridges the gap between academic learning and industry
                      requirements, creating skilled professionals who contribute to the growth of engineering and
                      design industries.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/placeholder.svg?height=400&width=500"
                  alt="CADD Crafter Training Environment"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
