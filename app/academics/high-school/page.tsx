import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, CheckCircle } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "High School (Grades 6-10)",
  description:
    "Explore our High School program offering quality education from Grade 6 to 10 with Maharashtra State Board curriculum.",
}

const subjects = {
  languages: ["English", "Hindi", "Marathi"],
  core: ["Mathematics", "Science", "Social Studies"],
  additional: ["Physical Education", "Art & Craft", "Computer Science"],
}

const highlights = [
  "MSBSHSE affiliated and recognized",
  "Experienced and qualified faculty",
  "Modern teaching methodologies",
  "Regular parent-teacher meetings",
  "Personalized attention with 25:1 student-teacher ratio",
  "Comprehensive assessment system",
  "Co-curricular activities integration",
  "Career guidance from Class 9",
]

export default function HighSchoolPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="High School"
          description="Building strong foundations for academic excellence from Grade VI to X"
        />

        {/* Overview */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-serif text-2xl font-bold md:text-3xl">
                  Comprehensive Secondary Education
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Our High School program follows the Maharashtra State Board of
                  Secondary and Higher Secondary Education (MSBSHSE) curriculum,
                  providing students with a strong academic foundation while
                  nurturing their overall development.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  We believe in creating a balanced learning environment where
                  students can explore their interests, develop critical thinking
                  skills, and prepare for higher education.
                </p>

                <div className="mt-8">
                  <h3 className="font-semibold text-lg">Program Highlights</h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted lg:aspect-auto">
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="h-24 w-24 text-muted-foreground/20" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <h2 className="font-serif text-2xl font-bold text-center md:text-3xl">
              Curriculum Structure
            </h2>
            <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
              A well-rounded curriculum designed to develop academic proficiency
              and life skills
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-primary">
                  Languages
                </h3>
                <ul className="mt-4 space-y-2">
                  {subjects.languages.map((subject) => (
                    <li
                      key={subject}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-primary">
                  Core Subjects
                </h3>
                <ul className="mt-4 space-y-2">
                  {subjects.core.map((subject) => (
                    <li
                      key={subject}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-primary">
                  Additional Subjects
                </h3>
                <ul className="mt-4 space-y-2">
                  {subjects.additional.map((subject) => (
                    <li
                      key={subject}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Grade-wise Overview */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="font-serif text-2xl font-bold text-center md:text-3xl">
              Grade-wise Overview
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  grades: "VI - VII",
                  title: "Foundation Years",
                  description:
                    "Building strong fundamentals in all subjects with focus on conceptual clarity and developing good study habits.",
                },
                {
                  grades: "VIII",
                  title: "Transition Year",
                  description:
                    "Preparing students for the rigor of board examination pattern with introduction to advanced concepts.",
                },
                {
                  grades: "IX - X",
                  title: "Board Preparation",
                  description:
                    "Intensive preparation for SSC Board examinations with regular tests, revision, and career counseling.",
                },
              ].map((item) => (
                <div
                  key={item.grades}
                  className="rounded-xl border bg-card p-6 transition-all hover:shadow-md"
                >
                  <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
                    Class {item.grades}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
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
                  Ready to Join Our High School?
                </h2>
                <p className="mt-2 text-primary-foreground/80">
                  Admissions are open for the academic year 2025-26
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
