import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"
import Link from "next/link"

const courses = [
  {
    title: "Master Certification in Interior Design",
    description: "Complete interior design mastery with AutoCAD, 3DS Max, Revit Architecture, SketchUp & V-Ray",
    duration: "6 months",
    level: "Master",
    tools: ["AutoCAD", "3DS Max", "Revit Architecture", "SketchUp", "V-Ray"],
    category: "Interior Design",
  },
  {
    title: "Professional Certification in Project Management",
    description: "Master project management with Primavera P6 and Microsoft Project",
    duration: "2 months",
    level: "Professional",
    tools: ["Primavera P6", "Microsoft Project"],
    category: "Project Management",
  },
  {
    title: "Master Certification in Civil Building Design",
    description: "Comprehensive civil engineering design training with industry-standard software",
    duration: "6 months",
    level: "Master",
    tools: ["AutoCAD", "Revit Architecture", "Revit Structure", "Staad Pro", "Primavera P6"],
    category: "Civil Engineering",
  },
  {
    title: "AutoCAD",
    description: "Master the fundamentals of computer-aided design with AutoCAD",
    duration: "45–60 days",
    level: "Beginner",
    tools: ["AutoCAD"],
    category: "CAD Software",
  },
  {
    title: "Revit Architecture",
    description: "Learn building information modeling for architectural design",
    duration: "45–60 days",
    level: "Intermediate",
    tools: ["Revit Architecture"],
    category: "BIM",
  },
  {
    title: "Revit Structure",
    description: "Structural design and analysis using Revit Structure",
    duration: "45–60 days",
    level: "Intermediate",
    tools: ["Revit Structure"],
    category: "BIM",
  },
  {
    title: "3DS Max + V-Ray",
    description: "3D modeling, animation, and photorealistic rendering",
    duration: "45–60 days",
    level: "Intermediate",
    tools: ["3DS Max", "V-Ray"],
    category: "3D Modeling",
  },
  {
    title: "SketchUp + V-Ray",
    description: "Quick 3D modeling and professional rendering techniques",
    duration: "30 days",
    level: "Beginner",
    tools: ["SketchUp", "V-Ray"],
    category: "3D Modeling",
  },
  {
    title: "Primavera P6",
    description: "Professional project management and scheduling software",
    duration: "30 days",
    level: "Professional",
    tools: ["Primavera P6"],
    category: "Project Management",
  },
  {
    title: "Microsoft Project",
    description: "Project planning, tracking, and resource management",
    duration: "20 days",
    level: "Beginner",
    tools: ["Microsoft Project"],
    category: "Project Management",
  },
  {
    title: "Staad Pro",
    description: "Structural analysis and design software training",
    duration: "45 days",
    level: "Advanced",
    tools: ["Staad Pro"],
    category: "Structural Analysis",
  },
  {
    title: "Professional Diploma in Interior Design (3DS Max)",
    description: "Comprehensive interior design training with AutoCAD, 3DS Max & V-Ray",
    duration: "3 months",
    level: "Professional",
    tools: ["AutoCAD", "3DS Max", "V-Ray"],
    category: "Interior Design",
  },
  {
    title: "Professional Diploma in Interior Design (SketchUp)",
    description: "Interior design training with AutoCAD, SketchUp & V-Ray",
    duration: "3 months",
    level: "Professional",
    tools: ["AutoCAD", "SketchUp", "V-Ray"],
    category: "Interior Design",
  },
]

const categories = [
  "All",
  "Interior Design",
  "Project Management",
  "Civil Engineering",
  "CAD Software",
  "BIM",
  "3D Modeling",
  "Structural Analysis",
]

export default function CoursesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background to-muted py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">Our Course Programs</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                Choose from our comprehensive range of certification programs and individual courses designed to advance
                your career in engineering, architecture, and design.
              </p>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary">{course.level}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.duration}
                      </div>
                    </div>
                    <CardTitle className="text-xl text-balance">{course.title}</CardTitle>
                    <CardDescription className="text-pretty">{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Badge variant="outline" className="mb-3">
                          {course.category}
                        </Badge>
                        <h4 className="font-semibold mb-2 text-sm">Software Covered:</h4>
                        <div className="flex flex-wrap gap-2">
                          {course.tools.map((tool, toolIndex) => (
                            <Badge key={toolIndex} variant="outline" className="text-xs">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button asChild className="w-full">
                        <Link href="/contact">Enroll Now</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
