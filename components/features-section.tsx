import { CheckCircle, Users, Award, Clock, BookOpen, Briefcase } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "Industry-Standard Curriculum",
      description: "Learn with the latest software and techniques used by top professionals worldwide.",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Expert Instructors",
      description: "Learn from certified professionals with 10+ years of industry experience.",
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Certification Programs",
      description: "Get globally recognized certifications that boost your career prospects.",
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Flexible Timings",
      description: "Choose from morning, evening, or weekend batches that fit your schedule.",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "Hands-on Projects",
      description: "Work on real-world projects that build your portfolio and practical skills.",
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: "Job Placement Support",
      description: "Get career guidance and placement assistance to land your dream job.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Why Choose CADD Crafter?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive training that combines theoretical knowledge with practical skills, ensuring you're
            ready for the professional world.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-primary"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-secondary mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
