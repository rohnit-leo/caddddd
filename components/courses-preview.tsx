import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Clock, ArrowRight } from "lucide-react"

const featuredCourses = [
  {
    title: "Master Certification in Interior Design",
    description: "Complete interior design mastery with AutoCAD, 3DS Max, Revit Architecture, SketchUp & V-Ray",
    duration: "6 months",
    level: "Advanced",
    tools: ["AutoCAD", "3DS Max", "Revit", "SketchUp", "V-Ray"],
  },
  {
    title: "Master Certification in Civil Building Design",
    description: "Comprehensive civil engineering design training with industry-standard software",
    duration: "6 months",
    level: "Advanced",
    tools: ["AutoCAD", "Revit Arch", "Revit Structure", "Staad Pro", "Primavera P6"],
  },
  {
    title: "Professional Certification in Project Management",
    description: "Master project management with Primavera P6 and Microsoft Project",
    duration: "2 months",
    level: "Professional",
    tools: ["Primavera P6", "MS Project"],
  },
]

export function CoursesPreview() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            Featured Certification Programs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Choose from our comprehensive certification programs designed by industry experts to advance your career in
            engineering, architecture, and design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredCourses.map((course, index) => (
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
                    <h4 className="font-semibold mb-2 text-sm">Software Covered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {course.tools.map((tool, toolIndex) => (
                        <Badge key={toolIndex} variant="outline" className="text-xs">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <Link href="/courses">
              View All Courses <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
