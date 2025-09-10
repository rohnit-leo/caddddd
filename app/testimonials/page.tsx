import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Star, Quote, User, Briefcase, MapPin } from "lucide-react"

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Mechanical Engineer",
      company: "Tata Motors",
      location: "Mumbai",
      rating: 5,
      text: "CADD Crafter transformed my career completely. The AutoCAD and SolidWorks training was exceptional. Within 3 months of completing the course, I got placed at Tata Motors with a 40% salary hike.",
      course: "Mechanical Design Course",
    },
    {
      name: "Priya Sharma",
      role: "Architect",
      company: "DLF Limited",
      location: "Delhi",
      rating: 5,
      text: "The Revit and 3D visualization course exceeded my expectations. The instructors are industry experts who provided practical insights. Now I'm working on premium residential projects.",
      course: "Architecture Design Course",
    },
    {
      name: "Amit Patel",
      role: "Interior Designer",
      company: "Godrej Interio",
      location: "Bangalore",
      rating: 5,
      text: "Best decision I made for my career! The 3ds Max and V-Ray training was comprehensive. The job placement support helped me land my dream job in interior design.",
      course: "Interior Design Course",
    },
    {
      name: "Sneha Reddy",
      role: "Civil Engineer",
      company: "L&T Construction",
      location: "Hyderabad",
      rating: 5,
      text: "STAAD Pro and ETABS training at CADD Crafter was outstanding. The practical approach and real project work prepared me well for the industry challenges.",
      course: "Structural Design Course",
    },
    {
      name: "Vikram Singh",
      role: "Design Engineer",
      company: "Mahindra & Mahindra",
      location: "Pune",
      rating: 5,
      text: "The CATIA and Fusion 360 course was exactly what I needed. The flexible timing allowed me to continue my job while learning. Highly recommend CADD Crafter!",
      course: "Product Design Course",
    },
    {
      name: "Kavya Nair",
      role: "BIM Specialist",
      company: "Shapoorji Pallonji",
      location: "Chennai",
      rating: 5,
      text: "The BIM course with Revit MEP was comprehensive and industry-focused. The certification helped me get a specialized role in BIM coordination with excellent package.",
      course: "BIM Course",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-green-600 to-secondary">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold text-white mb-6">Student Success Stories</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Hear from our successful students who transformed their careers with CADD Crafter's comprehensive training
              programs and expert guidance.
            </p>
            <div className="flex justify-center items-center space-x-8 text-white">
              <div className="text-center">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-green-200">Happy Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">95%</div>
                <div className="text-green-200">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">4.9/5</div>
                <div className="text-green-200">Average Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-primary"
                >
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-primary mr-3" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>

                  <div className="border-t pt-4">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mr-4">
                        <User className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-secondary">{testimonial.name}</div>
                        <div className="text-sm text-gray-600 flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          {testimonial.role} at {testimonial.company}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                    <div className="bg-green-50 text-primary text-sm font-medium px-3 py-1 rounded-full inline-block">
                      {testimonial.course}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-secondary to-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Join Our Success Stories?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Start your journey today and become the next success story. Get personalized guidance and
              industry-standard training that guarantees results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-secondary px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Enroll Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-secondary transition-colors">
                Book Free Demo
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
