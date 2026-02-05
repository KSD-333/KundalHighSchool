import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, GraduationCap, FlaskConical, Calculator, BookOpen } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = {
  title: "Junior College (XI-XII)",
  description:
    "Explore our Junior College programs with Science, Commerce, and Arts streams. Prepare for higher education and competitive examinations.",
}

const streams = {
  science: {
    title: "Science Stream",
    icon: FlaskConical,
    description:
      "Ideal for students aspiring to pursue engineering, medicine, or pure sciences. Our Science stream provides rigorous preparation for JEE, NEET, and other competitive examinations.",
    subjects: {
      compulsory: ["Physics", "Chemistry", "English", "Mathematics/Biology"],
      optional: ["Computer Science", "Electronics", "Information Technology"],
    },
    careerPaths: [
      "Engineering (IITs, NITs)",
      "Medicine (MBBS, BDS)",
      "Pure Sciences (BSc)",
      "Architecture",
      "Pharmacy",
      "Biotechnology",
    ],
    highlights: [
      "JEE/NEET integrated coaching",
      "State-of-the-art laboratories",
      "Regular mock tests and analysis",
      "Expert faculty with IIT/AIIMS background",
      "Doubt clearing sessions",
      "Career counseling and guidance",
    ],
  },
  commerce: {
    title: "Commerce Stream",
    icon: Calculator,
    description:
      "Perfect for students interested in business, finance, and accounting. Prepares students for CA, CS, CMA, and management courses.",
    subjects: {
      compulsory: [
        "Accountancy",
        "Business Studies",
        "Economics",
        "English",
      ],
      optional: ["Mathematics", "Computer Science", "Information Technology"],
    },
    careerPaths: [
      "Chartered Accountancy (CA)",
      "Company Secretary (CS)",
      "Cost Accountancy (CMA)",
      "BBA/MBA",
      "Banking & Finance",
      "Entrepreneurship",
    ],
    highlights: [
      "CA/CS foundation preparation",
      "Practical accounting training",
      "Industry visits and guest lectures",
      "Mock stock market sessions",
      "Business plan competitions",
      "Internship opportunities",
    ],
  },
  arts: {
    title: "Arts Stream",
    icon: BookOpen,
    description:
      "Designed for students passionate about humanities, social sciences, and creative fields. Excellent foundation for civil services, law, and media careers.",
    subjects: {
      compulsory: ["English", "History", "Political Science"],
      optional: [
        "Geography",
        "Economics",
        "Psychology",
        "Sociology",
        "Hindi/Marathi Literature",
      ],
    },
    careerPaths: [
      "Civil Services (IAS, IPS)",
      "Law (LLB)",
      "Journalism & Mass Communication",
      "Psychology",
      "Teaching & Academia",
      "Public Administration",
    ],
    highlights: [
      "UPSC foundation guidance",
      "Debate and MUN participation",
      "Creative writing workshops",
      "Field visits and research projects",
      "Communication skills development",
      "Current affairs sessions",
    ],
  },
}

export default function JuniorCollegePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Junior College"
          description="Comprehensive higher secondary education in Science, Commerce, and Arts streams"
        />

        {/* Overview */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-serif text-2xl font-bold md:text-3xl">
                Choose Your Path to Success
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our Junior College offers three distinct streams designed to
                prepare students for diverse career paths. With experienced
                faculty, modern facilities, and a focus on both board
                examinations and competitive exams, we ensure comprehensive
                preparation for higher education.
              </p>
            </div>

            {/* Stream Cards */}
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {Object.entries(streams).map(([key, stream]) => {
                const Icon = stream.icon
                return (
                  <div
                    key={key}
                    className="group rounded-xl border bg-card p-6 transition-all hover:shadow-lg hover:border-accent/50"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold">
                      {stream.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                      {stream.description}
                    </p>
                    <a
                      href={`#${key}`}
                      className="mt-4 inline-flex items-center text-sm font-medium text-accent hover:underline"
                    >
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Detailed Stream Information */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <Tabs defaultValue="science" className="w-full">
              <TabsList className="mx-auto mb-8 grid w-full max-w-lg grid-cols-3">
                <TabsTrigger value="science">Science</TabsTrigger>
                <TabsTrigger value="commerce">Commerce</TabsTrigger>
                <TabsTrigger value="arts">Arts</TabsTrigger>
              </TabsList>

              {Object.entries(streams).map(([key, stream]) => (
                <TabsContent key={key} value={key} id={key}>
                  <div className="rounded-xl border bg-card p-6 md:p-8">
                    <div className="grid gap-8 lg:grid-cols-2">
                      <div>
                        <h3 className="font-serif text-2xl font-bold">
                          {stream.title}
                        </h3>
                        <p className="mt-4 text-muted-foreground leading-relaxed">
                          {stream.description}
                        </p>

                        <div className="mt-6">
                          <h4 className="font-semibold">Compulsory Subjects</h4>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {stream.subjects.compulsory.map((subject) => (
                              <li
                                key={subject}
                                className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                              >
                                {subject}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4">
                          <h4 className="font-semibold">Optional Subjects</h4>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {stream.subjects.optional.map((subject) => (
                              <li
                                key={subject}
                                className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground"
                              >
                                {subject}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div>
                        <div className="rounded-lg bg-secondary p-6">
                          <h4 className="font-semibold">Career Opportunities</h4>
                          <ul className="mt-3 space-y-2">
                            {stream.careerPaths.map((path) => (
                              <li
                                key={path}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                {path}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6">
                          <h4 className="font-semibold">Program Highlights</h4>
                          <ul className="mt-3 space-y-2">
                            {stream.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2 text-sm"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="font-serif text-2xl font-bold text-center md:text-3xl">
              Why Choose Our Junior College?
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  stat: "98%",
                  label: "Board Results",
                  description: "Consistently high pass percentage",
                },
                {
                  stat: "50+",
                  label: "JEE/NEET Selections",
                  description: "Yearly in top institutes",
                },
                {
                  stat: "25:1",
                  label: "Student Ratio",
                  description: "Personalized attention",
                },
                {
                  stat: "15+",
                  label: "Expert Faculty",
                  description: "Experienced educators",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border bg-card p-6 text-center"
                >
                  <span className="font-serif text-3xl font-bold text-accent">
                    {item.stat}
                  </span>
                  <h3 className="mt-2 font-semibold">{item.label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-primary-foreground">
          <div className="container-wide py-12 md:py-16">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <h2 className="font-serif text-2xl font-bold md:text-3xl">
                  Start Your Junior College Journey
                </h2>
                <p className="mt-2 text-primary-foreground/80">
                  Admissions open for Science, Commerce, and Arts streams
                </p>
              </div>
              <div className="flex gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link href="/admissions/apply">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
