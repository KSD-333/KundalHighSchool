import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Lock,
  FileText,
  Scale,
  AlertCircle,
  Cookie,
  ChevronRight,
} from "lucide-react"

const policies = [
  {
    title: "Privacy Policy",
    description: "Learn how we collect, use, and protect your personal information",
    icon: Lock,
    href: "/policies/privacy",
    lastUpdated: "January 2026",
  },
  {
    title: "Terms & Conditions",
    description: "Terms of use for our website and services",
    icon: FileText,
    href: "/policies/terms",
    lastUpdated: "January 2026",
  },
  {
    title: "Code of Conduct",
    description: "Behavioral expectations and guidelines for students",
    icon: Scale,
    href: "/policies/code-of-conduct",
    lastUpdated: "December 2025",
  },
  {
    title: "Anti-Ragging Policy",
    description: "Our strict stance against ragging and harassment",
    icon: AlertCircle,
    href: "/policies/anti-ragging",
    lastUpdated: "December 2025",
  },
  {
    title: "Grievance Redressal",
    description: "Process for addressing complaints and concerns",
    icon: Shield,
    href: "/policies/grievance",
    lastUpdated: "November 2025",
  },
  {
    title: "Cookie Policy",
    description: "How we use cookies on our website",
    icon: Cookie,
    href: "/policies/cookies",
    lastUpdated: "January 2026",
  },
]

export default function PoliciesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Policies & Guidelines"
          description="Our institutional policies ensure a safe, fair, and transparent environment for all students, parents, and staff."
          breadcrumbs={[{ label: "Policies", href: "/policies" }]}
        />

        <section className="section-padding">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {policies.map((policy) => {
                const Icon = policy.icon
                return (
                  <Card key={policy.title} className="group hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-2 group-hover:bg-accent/20 transition-colors">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <CardTitle className="text-lg">{policy.title}</CardTitle>
                      <CardDescription>{policy.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          Updated: {policy.lastUpdated}
                        </span>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={policy.href}>
                            Read More
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Additional Information */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="max-w-3xl mx-auto text-center">
              <Shield className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold">
                Our Commitment to You
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                At Academic High & Jr. College, Kundal, we are committed to maintaining the
                highest standards of integrity, safety, and transparency. Our policies are
                designed to protect the interests of our students, parents, and staff while
                fostering an environment conducive to learning and growth.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                If you have any questions about our policies or need clarification on any
                point, please don&apos;t hesitate to contact our administration office.
              </p>
              <Button className="mt-8" asChild>
                <Link href="/contact">Contact Administration</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
