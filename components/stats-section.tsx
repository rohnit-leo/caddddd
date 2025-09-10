import { TrendingUp, Users, Award, Building } from "lucide-react"

export function StatsSection() {
  const stats = [
    {
      icon: <Users className="h-12 w-12 text-white" />,
      number: "500+",
      label: "Students Trained",
      description: "Successfully completed courses",
    },
    {
      icon: <Award className="h-12 w-12 text-white" />,
      number: "15+",
      label: "Course Programs",
      description: "Comprehensive training modules",
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-white" />,
      number: "95%",
      label: "Success Rate",
      description: "Job placement assistance",
    },
    {
      icon: <Building className="h-12 w-12 text-white" />,
      number: "50+",
      label: "Industry Partners",
      description: "Placement opportunities",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-primary via-green-600 to-secondary relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Success Story</h2>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Numbers that speak for our commitment to excellence in technical education
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-xl font-semibold text-green-100 mb-2">{stat.label}</div>
              <div className="text-green-200 text-sm">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
