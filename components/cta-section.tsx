import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-secondary via-blue-700 to-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of successful professionals who transformed their careers with CADD Crafter. Get personalized
            guidance and start building your future today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now: +91 9876543210
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-secondary px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 bg-transparent"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-2xl font-bold text-white mb-2">Free Demo</div>
              <div className="text-blue-100">Experience our teaching methodology</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-2xl font-bold text-white mb-2">Flexible Batches</div>
              <div className="text-blue-100">Morning, Evening & Weekend options</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-2xl font-bold text-white mb-2">Job Support</div>
              <div className="text-blue-100">Career guidance & placement assistance</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
