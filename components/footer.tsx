import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">CADD Crafter</h3>
            <p className="text-primary-foreground/80 text-pretty">
              Providing comprehensive training in engineering, architecture, and interior design with practical and
              theoretical knowledge.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <Link
                href="/"
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/courses"
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Courses
              </Link>
              <Link
                href="/contact"
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Popular Courses</h4>
            <div className="space-y-2 text-sm">
              <div className="text-primary-foreground/80">AutoCAD Training</div>
              <div className="text-primary-foreground/80">Revit Architecture</div>
              <div className="text-primary-foreground/80">3DS Max + V-Ray</div>
              <div className="text-primary-foreground/80">Interior Design</div>
              <div className="text-primary-foreground/80">Project Management</div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4" />
                <div className="text-sm">
                  <div>+91 8826909092</div>
                  <div>+91 7838241045</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:info.caddcrafter@gmail.com"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground"
                >
                  info.caddcrafter@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-1" />
                <div className="text-sm text-primary-foreground/80">
                  B-3/114 FF Sector-16,
                  <br />
                  Rohini, Delhi-110089
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 CADD Crafter. All rights reserved. | Developed by{" "}
            <a
              href="https://nexturex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent font-semibold hover:underline"
            >
              NextureX
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
