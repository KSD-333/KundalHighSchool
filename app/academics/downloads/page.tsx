import type { Metadata } from "next"
import { Download, FileText, Calendar, Clock } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Timetable & Downloads",
  description:
    "Download timetables, syllabus, academic calendar, and other resources for Academic High & Jr. College, Kundal.",
}

const downloads = [
  {
    category: "Timetables",
    items: [
      { name: "High School Timetable (VI-X)", file: "/downloads/hs-timetable.pdf", size: "245 KB" },
      { name: "Jr. College Science Timetable", file: "/downloads/jc-science-timetable.pdf", size: "198 KB" },
      { name: "Jr. College Commerce Timetable", file: "/downloads/jc-commerce-timetable.pdf", size: "185 KB" },
      { name: "Jr. College Arts Timetable", file: "/downloads/jc-arts-timetable.pdf", size: "172 KB" },
    ],
  },
  {
    category: "Syllabus",
    items: [
      { name: "Class VI-VIII Syllabus", file: "/downloads/syllabus-6-8.pdf", size: "1.2 MB" },
      { name: "Class IX-X Syllabus (SSC)", file: "/downloads/syllabus-9-10.pdf", size: "1.5 MB" },
      { name: "Class XI-XII Science Syllabus", file: "/downloads/syllabus-science.pdf", size: "2.1 MB" },
      { name: "Class XI-XII Commerce Syllabus", file: "/downloads/syllabus-commerce.pdf", size: "1.8 MB" },
      { name: "Class XI-XII Arts Syllabus", file: "/downloads/syllabus-arts.pdf", size: "1.6 MB" },
    ],
  },
  {
    category: "Academic Calendar",
    items: [
      { name: "Academic Calendar 2025-26", file: "/downloads/academic-calendar.pdf", size: "320 KB" },
      { name: "Examination Schedule", file: "/downloads/exam-schedule.pdf", size: "156 KB" },
      { name: "Holiday List 2025-26", file: "/downloads/holiday-list.pdf", size: "98 KB" },
    ],
  },
  {
    category: "Forms & Documents",
    items: [
      { name: "Admission Form", file: "/downloads/admission-form.pdf", size: "420 KB" },
      { name: "Transfer Certificate Application", file: "/downloads/tc-application.pdf", size: "85 KB" },
      { name: "Bonafide Certificate Application", file: "/downloads/bonafide-application.pdf", size: "72 KB" },
      { name: "Character Certificate Application", file: "/downloads/character-cert-application.pdf", size: "68 KB" },
    ],
  },
]

const schoolTimings = [
  { section: "High School (VI-X)", timing: "8:00 AM - 3:30 PM" },
  { section: "Junior College (XI-XII)", timing: "7:30 AM - 1:30 PM" },
  { section: "Office Hours", timing: "9:00 AM - 5:00 PM" },
  { section: "Library", timing: "8:00 AM - 5:00 PM" },
]

export default function DownloadsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Timetable & Downloads"
          description="Access academic resources, timetables, syllabus, and important documents"
        />

        {/* School Timings */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="mb-12 rounded-xl border bg-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="h-6 w-6 text-accent" />
                <h2 className="font-serif text-xl font-bold">School Timings</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {schoolTimings.map((item) => (
                  <div key={item.section} className="rounded-lg bg-secondary p-4">
                    <p className="text-sm text-muted-foreground">{item.section}</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {item.timing}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Downloads */}
            <div className="space-y-10">
              {downloads.map((category) => (
                <div key={category.category}>
                  <h2 className="font-serif text-xl font-bold mb-6">
                    {category.category}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex items-center justify-between rounded-lg border bg-card p-4 transition-all hover:shadow-md hover:border-accent/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground text-sm">
                              {item.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              PDF, {item.size}
                            </p>
                          </div>
                        </div>
                        <Button
                          asChild
                          size="icon"
                          variant="ghost"
                          className="shrink-0"
                        >
                          <a
                            href={item.file}
                            download
                            aria-label={`Download ${item.name}`}
                          >
                            <Download className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Note */}
        <section className="pb-16">
          <div className="container-wide">
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Note:</strong> All documents
                are in PDF format. If you have trouble downloading or viewing any
                document, please contact the school office. Documents are updated
                at the beginning of each academic session.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
