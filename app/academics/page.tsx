import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, GraduationCap, Users, FileDown } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore our academic programs - High School (Grades 6-10) and Junior College (XI-XII) with Science, Commerce, and Arts streams.",
}

export default function AcademicsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Academics"
          description="Comprehensive education programs designed to nurture intellectual curiosity, critical thinking, and academic excellence."
        />

        {/* Academic Overview */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* High School Card */}
              <div className="group relative overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg">
                <div className="absolute right-0 top-0 h-32 w-32 bg-accent/5 rounded-bl-full" />
                <div className="p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <BookOpen className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 font-serif text-2xl font-bold">
                    High School
                  </h2>
                  <p className="mt-1 text-accent font-medium">Grades VI - X</p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    Our High School program provides a strong foundation in core
                    subjects following the Maharashtra State Board curriculum.
                    Students develop critical thinking skills, creativity, and a
                    love for learning.
                  </p>
                  <ul className="mt-6 space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      MSBSHSE affiliated curriculum
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Focus on conceptual learning
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Regular assessments and parent communication
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      Co-curricular activities integration
                    </li>
                  </ul>
                  <Button asChild className="mt-6">
                    <Link href="/academics/high-school">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Junior College Card */}
              <div className="group relative overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg">
                <div className="absolute right-0 top-0 h-32 w-32 bg-accent/5 rounded-bl-full" />
                <div className="p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 font-serif text-2xl font-bold">
                    Junior College
                  </h2>
                  <p className="mt-1 text-accent font-medium">Classes XI - XII</p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    Prepare for higher education and competitive examinations with
                    our comprehensive Junior College programs. Choose from Science,
                    Commerce, or Arts streams based on your career aspirations.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                      Science
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                      Commerce
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                      Arts
                    </span>
                  </div>
                  <Button asChild className="mt-6">
                    <Link href="/academics/junior-college">
                      Explore Streams
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/academics/faculty"
                className="group rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50"
              >
                <Users className="h-8 w-8 text-accent" />
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent transition-colors">
                  Faculty Directory
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Meet our experienced and dedicated teaching staff
                </p>
              </Link>
              <Link
                href="/academics/downloads"
                className="group rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50"
              >
                <FileDown className="h-8 w-8 text-accent" />
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent transition-colors">
                  Timetable & Downloads
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Access class schedules, syllabus, and academic resources
                </p>
              </Link>
              <Link
                href="/achievements"
                className="group rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50"
              >
                <svg
                  className="h-8 w-8 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent transition-colors">
                  Results & Achievements
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  View our board results and student accomplishments
                </p>
              </Link>
              <Link
                href="/admissions"
                className="group rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50"
              >
                <svg
                  className="h-8 w-8 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  />
                </svg>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-accent transition-colors">
                  Admissions
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Learn about admission process and apply online
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* Academic Calendar Highlights */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="font-serif text-2xl font-bold text-center md:text-3xl">
              Academic Calendar Highlights
            </h2>
            <p className="mt-3 text-center text-muted-foreground">
              Key dates for the academic year 2025-26
            </p>
            <div className="mt-10 mx-auto max-w-2xl">
              <div className="rounded-xl border bg-card overflow-hidden">
                <table className="w-full">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold">
                        Event
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      { event: "Academic Session Begins", date: "June 15, 2025" },
                      { event: "First Unit Test", date: "August 1-10, 2025" },
                      { event: "First Semester Exam", date: "October 15-30, 2025" },
                      { event: "Winter Break", date: "December 25 - January 1" },
                      { event: "Second Unit Test", date: "January 15-25, 2026" },
                      { event: "Annual Examination", date: "March 1-15, 2026" },
                      { event: "Result Declaration", date: "April 15, 2026" },
                    ].map((item) => (
                      <tr key={item.event} className="hover:bg-secondary/50">
                        <td className="px-6 py-4 text-sm text-foreground">
                          {item.event}
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {item.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
