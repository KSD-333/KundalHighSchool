"use client"

import * as React from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { FacultyCard } from "@/components/faculty/faculty-card"
import { faculty } from "@/lib/data"

const departments = [
  "All",
  "Administration",
  "Science",
  "Commerce",
  "Arts",
  "Mathematics",
]

export default function FacultyPage() {
  const [selectedDepartment, setSelectedDepartment] = React.useState("All")

  const filteredFaculty =
    selectedDepartment === "All"
      ? faculty
      : faculty.filter((member) => member.department === selectedDepartment)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Faculty Directory"
          description="Meet our dedicated team of experienced educators committed to nurturing academic excellence"
        />

        <section className="section-padding">
          <div className="container-wide">
            {/* Filter */}
            <div className="mb-10 flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-ring ${
                    selectedDepartment === dept
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {/* Faculty Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFaculty.map((member) => (
                <FacultyCard
                  key={member.id}
                  name={member.name}
                  designation={member.designation}
                  department={member.department}
                  qualification={member.qualification}
                  experience={member.experience}
                  image={member.image}
                />
              ))}
            </div>

            {filteredFaculty.length === 0 && (
              <div className="rounded-xl border bg-card p-12 text-center">
                <p className="text-muted-foreground">
                  No faculty members found in this department.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
