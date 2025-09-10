import { Monitor, Layers, Zap, Settings } from "lucide-react"

export function SoftwareSection() {
  const software = [
    {
      category: "CAD Software",
      icon: <Monitor className="h-8 w-8 text-primary" />,
      tools: ["AutoCAD", "SolidWorks", "Fusion 360", "Inventor", "CATIA"],
      color: "from-green-500 to-green-600",
    },
    {
      category: "Architecture",
      icon: <Layers className="h-8 w-8 text-blue-600" />,
      tools: ["Revit", "ArchiCAD", "SketchUp", "Lumion", "V-Ray"],
      color: "from-blue-500 to-blue-600",
    },
    {
      category: "Interior Design",
      icon: <Zap className="h-8 w-8 text-purple-600" />,
      tools: ["3ds Max", "Maya", "Blender", "Corona", "Enscape"],
      color: "from-purple-500 to-purple-600",
    },
    {
      category: "Engineering",
      icon: <Settings className="h-8 w-8 text-orange-600" />,
      tools: ["ANSYS", "STAAD Pro", "ETABS", "Primavera", "MS Project"],
      color: "from-orange-500 to-orange-600",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Industry-Standard Software Training</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the most in-demand software tools used by professionals worldwide. Get hands-on experience with
            industry-leading applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {software.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                <div className="flex items-center justify-center mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold text-center">{category.category}</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {category.tools.map((tool, toolIndex) => (
                    <li key={toolIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
